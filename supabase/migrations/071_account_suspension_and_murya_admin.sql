-- ============================================================
-- 071_account_suspension_and_murya_admin.sql
--
-- Support for the Murya control plane's admin API
-- (src/app/internal/admin/v1, project_meta/integrations/murya.md):
--
--   1. Account suspension. A suspended account keeps all its data,
--      but its members fail every membership check, so RLS hides the
--      account's rows and the membership-checking RPCs refuse them.
--      Only the service role can suspend or restore.
--   2. my_account_suspension(): lets a signed-in member see that their
--      account is paused (the account row itself is hidden from them).
--   3. admin_list_accounts(): one-query account summary for the admin
--      API. Service role only.
--   4. murya_admin_nonces: shared replay cache for signed requests
--      (Vercel runs many instances, so memory won't do).
--   5. murya_admin_audit: local audit of every admin mutation, keyed by
--      idempotency key so a retried request is not applied twice.
-- ============================================================

-- 1. Suspension columns ---------------------------------------------
ALTER TABLE public.accounts
  ADD COLUMN IF NOT EXISTS suspended_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS suspended_reason TEXT,
  ADD COLUMN IF NOT EXISTS suspended_by TEXT;

-- Members cannot change their own suspension state. Only the service
-- role (the admin API) and postgres (migrations) may.
CREATE OR REPLACE FUNCTION public.enforce_account_suspension_columns()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF (NEW.suspended_at IS DISTINCT FROM OLD.suspended_at
      OR NEW.suspended_reason IS DISTINCT FROM OLD.suspended_reason
      OR NEW.suspended_by IS DISTINCT FROM OLD.suspended_by)
     AND current_user NOT IN ('service_role', 'postgres', 'supabase_admin')
  THEN
    RAISE EXCEPTION 'account suspension can only be changed by an administrator'
      USING ERRCODE = 'insufficient_privilege';
  END IF;
  RETURN NEW;
END;
$$;

ALTER FUNCTION public.enforce_account_suspension_columns() OWNER TO postgres;

DROP TRIGGER IF EXISTS enforce_account_suspension_columns ON public.accounts;
CREATE TRIGGER enforce_account_suspension_columns
  BEFORE UPDATE ON public.accounts
  FOR EACH ROW EXECUTE FUNCTION public.enforce_account_suspension_columns();

-- Membership helper (first defined in 017): unchanged, except that a
-- suspended account has no effective members. Every RLS policy and
-- membership-checking RPC goes through this function.
CREATE OR REPLACE FUNCTION public.is_account_member(
  target_account_id UUID,
  min_role account_role_enum DEFAULT 'viewer'
) RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM profiles p
    JOIN accounts a ON a.id = p.account_id
    WHERE p.user_id = auth.uid()
      AND p.account_id = target_account_id
      AND a.suspended_at IS NULL
      AND CASE p.account_role
            WHEN 'owner'  THEN 4
            WHEN 'admin'  THEN 3
            WHEN 'agent'  THEN 2
            WHEN 'viewer' THEN 1
          END
        >=
          CASE min_role
            WHEN 'owner'  THEN 4
            WHEN 'admin'  THEN 3
            WHEN 'agent'  THEN 2
            WHEN 'viewer' THEN 1
          END
  );
$$;

ALTER FUNCTION public.is_account_member(UUID, account_role_enum) OWNER TO postgres;
GRANT EXECUTE ON FUNCTION public.is_account_member(UUID, account_role_enum) TO authenticated, service_role;

-- 2. Suspension status for the signed-in member ----------------------
CREATE OR REPLACE FUNCTION public.my_account_suspension()
RETURNS TABLE (suspended_at TIMESTAMPTZ)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT a.suspended_at
  FROM profiles p
  JOIN accounts a ON a.id = p.account_id
  WHERE p.user_id = auth.uid();
$$;

ALTER FUNCTION public.my_account_suspension() OWNER TO postgres;
REVOKE ALL ON FUNCTION public.my_account_suspension() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_account_suspension() TO authenticated, service_role;

-- 3. Account summaries for the admin API ----------------------------
CREATE OR REPLACE FUNCTION public.admin_list_accounts(
  p_query TEXT DEFAULT NULL,
  p_account_id UUID DEFAULT NULL,
  p_limit INTEGER DEFAULT 25,
  p_offset INTEGER DEFAULT 0
) RETURNS TABLE (
  id UUID,
  name TEXT,
  created_at TIMESTAMPTZ,
  owner_user_id UUID,
  owner_email TEXT,
  owner_name TEXT,
  member_count BIGINT,
  whatsapp_connected BOOLEAN,
  whatsapp_status TEXT,
  whatsapp_phone_number_id TEXT,
  whatsapp_connected_at TIMESTAMPTZ,
  last_message_at TIMESTAMPTZ,
  suspended_at TIMESTAMPTZ,
  suspended_reason TEXT,
  suspended_by TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    a.id,
    a.name,
    a.created_at,
    a.owner_user_id,
    owner.email,
    owner.full_name,
    (SELECT count(*) FROM profiles m WHERE m.account_id = a.id),
    (w.id IS NOT NULL),
    w.status,
    w.phone_number_id,
    w.connected_at,
    (SELECT max(c.last_message_at) FROM conversations c WHERE c.account_id = a.id),
    a.suspended_at,
    a.suspended_reason,
    a.suspended_by
  FROM accounts a
  LEFT JOIN profiles owner ON owner.user_id = a.owner_user_id
  LEFT JOIN LATERAL (
    SELECT wc.id, wc.status, wc.phone_number_id, wc.connected_at
    FROM whatsapp_config wc
    WHERE wc.account_id = a.id
    ORDER BY wc.created_at DESC
    LIMIT 1
  ) w ON TRUE
  WHERE (p_account_id IS NULL OR a.id = p_account_id)
    AND (
      p_query IS NULL
      OR a.name ILIKE '%' || p_query || '%'
      OR owner.email ILIKE '%' || p_query || '%'
      OR owner.full_name ILIKE '%' || p_query || '%'
    )
  ORDER BY a.created_at DESC, a.id DESC
  LIMIT greatest(1, least(p_limit, 101))
  OFFSET greatest(0, p_offset);
$$;

ALTER FUNCTION public.admin_list_accounts(TEXT, UUID, INTEGER, INTEGER) OWNER TO postgres;
REVOKE ALL ON FUNCTION public.admin_list_accounts(TEXT, UUID, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_list_accounts(TEXT, UUID, INTEGER, INTEGER) TO service_role;

-- 4. Replay cache for signed admin requests --------------------------
CREATE TABLE IF NOT EXISTS public.murya_admin_nonces (
  key_id TEXT NOT NULL,
  nonce TEXT NOT NULL,
  seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (key_id, nonce)
);

CREATE INDEX IF NOT EXISTS idx_murya_admin_nonces_seen_at
  ON public.murya_admin_nonces(seen_at);

ALTER TABLE public.murya_admin_nonces ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.murya_admin_nonces FROM anon, authenticated;
GRANT ALL ON TABLE public.murya_admin_nonces TO service_role;

-- 5. Local audit of admin mutations ----------------------------------
CREATE TABLE IF NOT EXISTS public.murya_admin_audit (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key TEXT NOT NULL UNIQUE,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  reason TEXT NOT NULL,
  actor_id TEXT,
  actor_name TEXT,
  key_id TEXT NOT NULL,
  murya_request_id TEXT NOT NULL,
  result JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_murya_admin_audit_target
  ON public.murya_admin_audit(target_type, target_id, created_at DESC);

ALTER TABLE public.murya_admin_audit ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.murya_admin_audit FROM anon, authenticated;
GRANT ALL ON TABLE public.murya_admin_audit TO service_role;
