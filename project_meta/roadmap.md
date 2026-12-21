# Roadmap

## Now

1. **Finish the WhatsApp connection on our Meta app.** Add a number (test
   number or the founding client's), save it in a Tethr account, verify
   the webhook, and subscribe to `messages`. See
   `operations/meta-whatsapp-setup.md`.
2. **Onboard the founding client.** Follow
   `operations/client-onboarding.md`.
3. **Murya integration.** Tethr admin API, then the Tethr screens in
   Murya. See `integrations/murya.md`.
4. **Supabase auth settings.**
   - Site URL `https://tethr.team`, with redirect URL `https://tethr.team/**`.
   - Turn off email confirmation, or add SMTP, so staff sign-ups don't
     stall on Supabase's email limit.

## Next (before 10 clients)

- Turn off public sign-up once the founding client's team is in. We create
  client logins ourselves.
- Give Vercel's Preview environment the Supabase variables, so preview
  builds stop failing.
- Set `AUTOMATION_CRON_SECRET` and an hourly pinger if a client uses
  automations with wait steps.
- Start Meta business verification and the Tech Provider application.

## Deferred on purpose

| Item | Revisit when |
|---|---|
| Tiers (Starter / Growth / Business) and in-app feature gating | After 10 paying businesses |
| Self-serve sign-up and payment | After 10 paying businesses |
| Meta Embedded Signup ("Connect with Facebook") | Once we're a Tech Provider |
| Per-client branding | A client asks and pays for it |
| One login across several client accounts | Murya covers admin needs first |

The draft tier idea we shelved: Starter ₦25k (3 seats), Growth ₦45k
(10 seats, broadcasts, automations), Business ₦90k (unlimited seats, AI).
Seat limits are the easiest gate; AI is the clearest premium.
