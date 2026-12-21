# Decision log

Newest first. Each entry says what was decided and why. Add new entries
at the top; don't rewrite old ones. If a decision is reversed, add a new
entry that says so.

## 2026-12-21

**Build the Murya control-plane integration now.**
Murya (`stephenmurya/murya.io`) is the internal admin tool for the
portfolio. Tethr plugs into it so we can see every client account and
suspend or restore access without opening Supabase. See
`integrations/murya.md`.

**Keep project notes in `project_meta/`, and make the repo private.**
The notes include pricing strategy and client details. The fork is public,
so the `business/` notes stay out of git until the repo is private.

**Use any OpenAI-compatible AI provider, e.g. OpenRouter.**
WaCRM already supports a custom server address for AI
("OpenAI-compatible API"), so no code change is needed. See
`operations/ai-assistant.md`.

**One plan, no tiers, until the first 10 businesses.**
Tiers and self-serve sign-up come after we've learned from 10 paying
clients. The landing page shows a single plan.

**Prices.**
- Tethr plan: ₦45,000/month, or ₦450,000/year (pay 10 months, get 2 free).
- Guided setup: ₦150,000 one-time, for clients who already have a Meta
  business portfolio.
- Done for you: ₦950,000 one-time. We do the whole Meta setup, and it
  includes 3 months of Tethr.
- Founding client: see `business/pricing.md`.

**The landing page lives at `/` on tethr.team.**
Its calls to action open WhatsApp chat with our sales number (0916 633 4633)
with a message already typed in. Signed-in users visiting `/` go straight
to their dashboard. The page is indexable; the app stays noindex.

**White-label everything as Tethr, under one brand.**
Each client sees the Tethr brand. Per-client branding was considered and
deferred. The MIT `LICENSE` keeps the original copyright line, as the
licence requires; customers never see it.

**Each client gets their own Meta business portfolio.**
Their WhatsApp Business Account, number and payment card stay in their own
portfolio, not ours. The reasons: display-name approval needs the names to
match, business verification is per portfolio, Meta bills the account
owner, and clients can leave cleanly. Long term we become a Meta Tech
Provider, which allows a partner-initiated setup flow.

**Screen clients for Meta know-how; sell the rest Done for you.**
We ask whether they've run ads from Ads Manager and whether they can find
their business portfolio ID. Clients who can't are offered the Done for you
package rather than turned away. See `business/client-screening.md`.

**Run the migrations on the hosted database from the Supabase CLI.**
Production showed "Could not load your permissions" because no migrations
had ever run. All 68 were pushed with `supabase db push --linked`.
Migration 017 created the missing profile and account for the existing
user.
