# Murya integration

**Murya** (`stephenmurya/murya.io`, package `murya-control-plane`) is the
internal admin tool for Stephen's SaaS portfolio. Cuelio was its first
product; Tethr is the second. The goal is to see every Tethr client
account and **suspend or restore** one without opening Supabase.

Status: **in progress** (started 2026-12-21).

## How the two talk

Murya calls Tethr over HTTPS. There is no shared database. Every request
is HMAC-signed by Murya and verified by Tethr before anything runs.

```
Murya  ──signed GET/POST──▶  https://tethr.team/internal/admin/v1/*
```

### Wire protocol: matches Murya's real signer, not the written contract

Murya's contract document (`project_meta/integrations/product-integration-contract.md`
in murya.io) describes headers that differ from what Murya actually
sends. Tethr follows **the code**: `src/lib/adapter/admin-sign.ts` and
`src/lib/adapter/client.ts` in murya.io ("Murya HMAC v1", the protocol
Cuelio already runs).

Request headers:

| Header | Value |
|---|---|
| `Authorization` | `Murya v1` |
| `X-Murya-Key-Id` | credential key id |
| `X-Murya-Timestamp` | unix seconds (10 digits) |
| `X-Murya-Nonce` | 22–128 chars `[A-Za-z0-9_-]` |
| `X-Murya-Request-Id` | correlation id |
| `X-Murya-Signature` | lowercase hex HMAC-SHA256(secret, canonical) |
| `X-Tethr-Admin-Actor`, `X-Tethr-Admin-Name` | Murya admin id and name (optional) |
| `Idempotency-Key` | on mutations |

Canonical string (lines joined with `\n`):
`MURYA-HMAC-SHA256`, `v1`, METHOD, path, canonical query, timestamp,
keyId, nonce, requestId, actorId, actorName, sha256(body) hex.
The canonical query is URL-decoded, RFC 3986 encoded, then sorted by key
and value.

Response headers that Tethr must send: `X-Tethr-Request-Id`,
`X-Tethr-Api-Version: v1`, plus an echo of `X-Murya-Request-Id`.

Errors use `{ "error": { "code", "message", "details"? } }`, with Cuelio's
uppercase codes: `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`,
`VALIDATION`, `RATE_LIMITED`, `UNAVAILABLE`, `INTERNAL`.

Checks Tethr runs, in order, failing closed:
1. Known key id.
2. Authorization scheme.
3. Signature, compared in constant time.
4. Timestamp within ±300 s.
5. Nonce not seen before. Nonces are stored in Postgres
   (`murya_admin_nonces`), because Vercel runs many instances.

**Murya-side change needed:** Murya's adapter hard-codes `Cuelio` in the
actor and response header names. It needs a per-product header prefix
(default `Cuelio`, `Tethr` for Tethr).

## Endpoints Tethr exposes (v1)

| Method and path | What it does |
|---|---|
| `GET /manifest` | What Tethr supports (capabilities, limits) |
| `GET /health` | Database reachable, integration configured |
| `GET /accounts?q=&cursor=&limit=` | Client accounts: name, owner, member count, WhatsApp connected, suspended, created, last activity |
| `GET /accounts/{accountId}` | One account with its members |
| `POST /accounts/{accountId}/suspend` | Body `{ "reason" }`. Locks the account. |
| `POST /accounts/{accountId}/restore` | Body `{ "reason" }`. Unlocks it. |
| `GET /users?q=&cursor=&limit=` | Every user, with account and role |
| `GET /users/{userId}` | One user, including last sign-in |

Lists return
`{ data: [...], pagination: { pageSize, cursor, hasMore, nextCursor } }`.

## What "suspended" means

Migration 071 adds `accounts.suspended_at`, `suspended_reason` and
`suspended_by`, and redefines `is_account_member()` so a suspended
account's members fail every database access check. That covers all 122
policy uses and the membership-checking functions. As a result:

- The client's staff can still sign in, but see a "This account is paused"
  banner and no data.
- Nothing is deleted. Incoming WhatsApp messages keep being stored, because
  the webhook runs with the service role.
- Restore clears the columns, and everything comes back as it was.
- A trigger stops anyone but the service role from changing the
  suspension columns, so a client can't un-suspend themselves.

Every Murya call that changes something is written to
`murya_admin_audit`, with the Murya actor, request id, reason and
idempotency key. Replaying the same `Idempotency-Key` returns the original
result instead of acting twice.

## Configuration (Vercel)

| Variable | Value |
|---|---|
| `MURYA_ADMIN_KEYS` | `keyId:secret`, comma-separated for rotation overlap. Must match the credential registered in Murya. Unset means every endpoint answers 503 (integration off). |
| `MURYA_ENVIRONMENT` | `production` (default) |

In Murya, register the product: slug `tethr`, environment `production`,
endpoint `https://tethr.team/internal/admin/v1`. Then register the
credential, and put the same key id and secret in `MURYA_ADMIN_KEYS`.

## Murya side (in murya.io)

1. Adapter: per-product header prefix (`Cuelio` default, `Tethr`).
2. A Tethr integration service, modelled on `src/lib/integrations/cuelio.ts`
   but small: manifest, health, accounts, users, suspend and restore.
3. Admin API routes and dashboard screens under
   `/dashboard/products/tethr/...`, with permissions `tethr.accounts.read`,
   `tethr.accounts.suspend`, `tethr.users.read`. Suspend and restore
   require a reason, and are audited in Murya too.

## Later

- Usage numbers per account (messages per day, active conversations).
- Events pushed to Murya's ingest (sign-ups, suspensions).
- Stop automations and the AI auto-reply for suspended accounts. Today the
  webhook still runs them, because it uses the service role.
