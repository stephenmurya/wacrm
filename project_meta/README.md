# Tethr project notes

Tethr is a WhatsApp CRM sold as a managed service to Nigerian businesses.
It runs on our fork of the open-source WaCRM project
(`stephenmurya/wacrm`), rebranded as Tethr and hosted at
**https://tethr.team**.

These notes record what has been set up, what was decided and why, and
what comes next. Read this file first, and update it whenever something
changes.

## Where things stand (last updated 2026-12-21)

| Area | Status |
|---|---|
| App deployed at tethr.team (Vercel, from `main`) | Live |
| Supabase database (project `gzehclmihjkdqvahzcus`, "WaCRM", eu-west-1) | All 68 migrations applied |
| Tethr branding (name, logo, brand blue #352FFF) | Live (PR #1) |
| Landing page at `/` with one plan and WhatsApp sales links | Live (PR #2) |
| Meta app and WhatsApp webhook | In progress: needs a phone number, then the webhook verified |
| First client (founding client) | Onboarding |
| Murya control-plane integration | In progress (see `integrations/murya.md`) |
| Tiers and self-serve sign-up | Deferred until the first 10 businesses |

## Map of these notes

| File | What's in it |
|---|---|
| `decisions.md` | Dated log of every product and business decision, with the reason |
| `roadmap.md` | What's next, in order, and what is deliberately deferred |
| `operations/deployment.md` | Hosting, database, environment variables, how deploys work |
| `operations/meta-whatsapp-setup.md` | One-time Meta app and webhook setup, and the gotchas |
| `operations/client-onboarding.md` | Step-by-step runbook for onboarding a business |
| `operations/ai-assistant.md` | Setting up the AI assistant (OpenRouter and others) |
| `operations/known-issues.md` | Quirks and limits to remember |
| `product/landing-page.md` | How the landing page and its prices are built and edited |
| `product/branding.md` | Brand assets, colours and where the branding lives in code |
| `integrations/murya.md` | Integration with the Murya control plane |
| `business/` | Pricing rationale, competitors and client screening. **Private: kept out of git until the repo is private.** |

## Golden rules

1. **Clients own their Meta assets.** Each business has its own Meta
   business portfolio, WhatsApp Business Account, number and payment
   card. We get access as a partner; we never hold their accounts.
2. **Never change `ENCRYPTION_KEY` in production.** Every saved
   WhatsApp token is encrypted with it. See `operations/deployment.md`.
3. **One plan until 10 businesses.** No tiers, no self-serve, no feature
   gating until then.
4. **Keep the wording plain for customers.** Business owners, not
   developers, read the landing page and the app.
