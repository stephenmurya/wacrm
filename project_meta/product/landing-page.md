# Landing page

The public page at `https://tethr.team/` (PR #2). It's written for
business owners: no technical words.

## Files

| File | What it holds |
|---|---|
| `src/app/page.tsx` | The page: hero with an illustrated inbox, problems, features, how it works, pricing, setup packages, FAQ, final call to action |
| `src/lib/landing/pricing.ts` | **All prices and plan features.** Change prices here only. |
| `src/lib/landing/contact.ts` | The sales WhatsApp number and the messages typed in for each button |
| `src/components/landing/pricing-plans.tsx` | The monthly/yearly switch and the plan card |
| `src/middleware.ts` | Sends signed-in users from `/` to `/dashboard` |

## Calls to action

Every button opens `wa.me/2349166334633` (0916 633 4633) in a new tab,
with a message already typed in that names what the visitor clicked
(general, monthly, yearly, Guided setup, Done for you). The message
prices come from `pricing.ts`, so they never drift. Setting
`NEXT_PUBLIC_SALES_WHATSAPP` in Vercel overrides the number.

## Search engines

The root layout marks the whole app `noindex`. The landing page overrides
that with `robots: index, follow`, so only the landing page can appear in
Google.

## Rules for editing the copy

- Plain words for business owners. Avoid: API, webhook, WABA, token,
  integration, dashboard jargon.
- Be honest about WhatsApp's own fees (billed by Meta to the client,
  replies free).
- Don't promise features the app doesn't have, and don't promise limits it
  doesn't enforce.
