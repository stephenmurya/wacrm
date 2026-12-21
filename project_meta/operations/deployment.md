# Deployment

## Pieces

| Piece | Where | Notes |
|---|---|---|
| App | Vercel project `stephenmuryas-projects/wacrm` | Production deploys from `main` of `stephenmurya/wacrm` |
| Domain | `tethr.team` | Points at Vercel |
| Database and auth | Supabase project **WaCRM**, ref `gzehclmihjkdqvahzcus`, eu-west-1, Postgres 17 | |
| WhatsApp | Our Meta app (WhatsApp product) | Webhook: `https://tethr.team/api/whatsapp/webhook` |

## How a change goes live

1. Commit on a branch and open a PR into `main`.
2. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`
   locally. The repo's PR template asks for all four.
3. Merge. Vercel builds `main` and deploys production in about a minute.
4. Check the deploy status on the merge commit (GitHub shows Vercel's
   status), or in the Vercel dashboard.

**Vercel preview builds currently fail.** The build needs
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, which are
set for Production only. To fix it: Vercel → Settings → Environment
Variables → also tick **Preview** on those two. Production is unaffected.

## Environment variables (set in Vercel)

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | From Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Same place |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server only. Never expose. |
| `ENCRYPTION_KEY` | Yes | 64 hex chars. **Never change it once clients are connected.** Every WhatsApp token and AI key is encrypted with it. To rotate, see `docs/encryption-key-rotation.md`. |
| `META_APP_SECRET` | Yes | Our Meta app's secret. Without it every incoming WhatsApp message is rejected. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `https://tethr.team`. Baked in at build time, so redeploy after changing it. |
| `NEXT_PUBLIC_APP_LOCALE` | Optional | `en` |
| `META_APP_ID` | Optional | Needed for message templates with an image header |
| `AUTOMATION_CRON_SECRET` | Optional | Needed for automations with wait steps |
| `NEXT_PUBLIC_SALES_WHATSAPP` | Optional | Overrides the landing page's sales number (default `2349166334633`) |
| `WHATSAPP_TEMPLATES_DRY_RUN` | Must be unset in production | `true` only in local development |
| Murya variables | When the integration ships | See `integrations/murya.md` |

## Database migrations

Migrations live in `supabase/migrations/` and run in filename order. To
apply new ones to production, from a clone on a machine signed in to the
Supabase CLI:

```
npx supabase@2.113.0 login          # once per machine
npx supabase@2.113.0 link --project-ref gzehclmihjkdqvahzcus
npx supabase@2.113.0 db push --linked --dry-run   # see what will run
npx supabase@2.113.0 db push --linked
npx supabase@2.113.0 db query --linked --file supabase/ci/verify-schema.sql
```

On Stephen's PC the CLI is signed in, and the clone lives in
`C:\Users\USER\Documents\dev\wacrm`.

## Supabase auth settings (dashboard)

- Authentication → URL Configuration:
  - Site URL `https://tethr.team`.
  - Redirect URL `https://tethr.team/**`. The `/**` is required; see
    `docs/auth-emails.md`.
- Supabase's built-in email sender is heavily rate-limited. Before inviting
  a client's team, either turn off **Confirm email** or add SMTP (for
  example Resend).
- Once clients are onboarded manually, turn off **Allow new users to sign
  up**, and create logins under Authentication → Users → Add user. The
  signup trigger still gives each new user their own account.

## Running locally

```
npm ci
cp .env.example .env.local     # fill in values
npx supabase@2.113.0 start     # local database in Docker, applies all migrations
npm run dev                    # http://localhost:3000
```

`npm run dev` deletes `AGENTS.md` at startup (see `known-issues.md`).
Restore it with `git checkout -- AGENTS.md`.
