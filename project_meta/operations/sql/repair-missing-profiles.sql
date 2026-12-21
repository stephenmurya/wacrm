-- Repair: give every signed-up user without a profile their own account,
-- the same way the signup trigger (handle_new_user, migration 017) would.
-- Fixes the "Could not load your permissions" banner for users created
-- before the migrations ran. Safe to run more than once.
--
-- Check first (should return no rows when healthy):
--   select u.email, p.id is null as missing_profile
--   from auth.users u left join public.profiles p on p.user_id = u.id
--   where p.id is null or p.account_id is null or p.account_role is null;
--
-- Run with: npx supabase@2.113.0 db query --linked --file project_meta/operations/sql/repair-missing-profiles.sql
-- Tested against a simulated orphaned user on 2026-12-21.

with missing as (
  select u.id, u.email, coalesce(u.raw_user_meta_data->>'full_name', '') as full_name
  from auth.users u
  where not exists (select 1 from public.profiles p where p.user_id = u.id)
),
new_accounts as (
  insert into public.accounts (name, owner_user_id)
  select coalesce(nullif(m.full_name, ''), m.email, 'My account'), m.id
  from missing m
  where not exists (select 1 from public.accounts a where a.owner_user_id = m.id)
  returning id, owner_user_id
)
insert into public.profiles (user_id, full_name, email, account_id, account_role)
select m.id, m.full_name, coalesce(m.email, ''),
       coalesce(na.id, (select a.id from public.accounts a where a.owner_user_id = m.id
                        order by a.created_at limit 1)),
       'owner'
from missing m
left join new_accounts na on na.owner_user_id = m.id;
