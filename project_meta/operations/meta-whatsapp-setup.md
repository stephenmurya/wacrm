# Meta and WhatsApp setup

There are two levels. Our Meta app is set up **once** and every client
shares it. Each client's WhatsApp Business Account and number is set up
**once per client** (see `client-onboarding.md`).

## Once: our Meta app

1. In Meta for Developers, the app has the **WhatsApp** product.
2. **App Settings → Basic → App Secret** goes into Vercel as
   `META_APP_SECRET`.
3. **WhatsApp → Configuration → Webhook**:
   - Callback URL: `https://tethr.team/api/whatsapp/webhook`
   - Verify token: one string we made up and use for every client. Keep it
     in a password manager.
   - Subscribe to the **`messages`** field.

### The verify-token order (catch-22)

Meta's **Verify and save** only passes once **some** Tethr account has
saved a WhatsApp configuration with the same verify token. Tethr's save in
turn needs a real Phone Number ID. So the order is:

1. Add a phone number in Meta first. Meta's checklist sections can be done
   in any order, or use the free test number.
2. Save that number's configuration in a Tethr account.
3. Then verify the webhook in Meta.

How it works in code (`src/app/api/whatsapp/webhook/route.ts`): Meta sends
`hub.verify_token`. The route decrypts every `whatsapp_config.verify_token`
and compares. If one matches, it echoes `hub.challenge`; otherwise it
returns 403.

## Tokens: which one is which

| Token | Who makes it | Where it goes |
|---|---|---|
| Verify token | **We invent it.** Any random string. | Tethr settings and Meta webhook settings, identical in both |
| Permanent access token | **Meta generates it**, from a System User | Tethr settings, "Permanent Access Token" |
| App secret | Meta (App Settings → Basic) | Vercel `META_APP_SECRET` |

**Permanent access token:** Business Settings → Users → System Users.

1. Create an Admin system user.
2. **Assign assets**: the app and the client's WhatsApp account, both with
   full control.
3. Click **Generate token**: choose the app, set expiry to **Never**, and
   tick `whatsapp_business_messaging` and `whatsapp_business_management`.
4. Copy the token immediately; Meta shows it only once.

The token on the API Setup page expires in 24 hours. Don't use it.

**Gotcha:** Meta rejects some system user names with "invalid system user
name". "Wacrm User" was rejected. Use a plain business name (for example
"Tethr Integration"), with no "WA" and no "user".

## Phone numbers

- The number can't stay active in the regular WhatsApp or WhatsApp Business
  app. It has to be deleted from the app first, which loses that chat
  history. Meta's "Coexistence" feature keeps the app working, but it comes
  through partner Embedded Signup, which Tethr doesn't have.
- **Meta test number**: free, pre-registered (no PIN), can message only up
  to 5 verified recipients. Good for proving the setup works.
- **"Display name with a virtual number"**: an option in Meta's flow.
  Meta assigns the number. Unverified details: it may be a +1 555 number,
  and the display name needs approval. Fine for our own account.
- **For clients**, prefer a number the client owns (a cheap prepaid SIM
  works). It's portable, and customers can save and call it.
- The **display name** must match the business's name. Meta reviews it.
- **PIN**: the number's 6-digit two-step verification PIN, set in WhatsApp
  Manager. Not used for test numbers.

## What Meta charges (Nigeria, mid-2026 rates; check Meta's current rate card)

- Replying within 24 hours of the customer's last message: free (1,000
  free service conversations per number per month).
- Business-initiated templates: per message. Marketing about $0.052;
  utility and authentication about $0.0067.
- Meta bills the card on each client's own WhatsApp Business Account, not
  us.

## Scale path

Meta expects a company that onboards other businesses' WhatsApp accounts
to become a **Tech Provider** (the "Become Tech Provider" item in the Meta
dashboard; needs business verification). That unlocks the
partner-initiated / Embedded Signup flow. Until then, setup is manual.
