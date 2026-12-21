# Client onboarding runbook

How a business goes from "interested" to "team replying in Tethr".

## How accounts work (the mental model)

tethr.team is an apartment building. **Every sign-up creates a new
apartment** (an account), and whoever signs up owns it. Inside, the owner
connects their WhatsApp line (Settings → WhatsApp) and hands keys to staff
(invite links). Accounts can't see each other. There is no "add business"
admin screen in the app; Murya is where we will manage every account (see
`../integrations/murya.md`).

Each login belongs to exactly **one** account. To support several clients,
ask each client to invite us using a different email per client, for
example `stephen+clientname@...` (Gmail delivers `+` addresses to the same
inbox). Give that login the **admin** role.

## 0. Qualify (before taking payment)

Ask the screening questions in `../business/client-screening.md`. Clients
who can't handle Meta's tools get the **Done for you** package.

## 1. Client's homework (Meta side)

Have the client do these the day before. For Done for you, we do them.

1. Create a **Meta business portfolio** at business.facebook.com. It must
   be in the client's name, not ours.
2. Create a **WhatsApp Business Account** in it, and add the **phone
   number** (see `meta-whatsapp-setup.md` for number rules). Submit the
   **display name**, which must match the business name.
3. Set the number's **two-step verification PIN** (6 digits).
4. Add the client's **payment card** to the WhatsApp Business Account.
5. Give **our Meta app** access to that WhatsApp Business Account (add us
   as a partner), and give a **system user** with access to it a
   **permanent token**.
6. Collect:
   - Phone Number ID
   - WhatsApp Business Account ID
   - The permanent token
   - The PIN

   The IDs are on the app's WhatsApp → API Setup page; use the numeric
   IDs, not the phone number.

## 2. Create the account in Tethr

7. Sign up at **tethr.team/signup** with the **client's** email. The client
   types it, or we do while they watch. If public sign-up is off, use
   Supabase → Authentication → Users → Add user instead.
8. Logged in as the client: **Settings → WhatsApp**. Enter:
   - Phone Number ID
   - WABA ID
   - Token
   - Our standard verify token
   - PIN

   Save, then click **Verify with Meta**.

## 3. Bring in the team

9. **Settings → Team → Invite**. Copy one link per staff member and send it
   on WhatsApp (Tethr doesn't email invites). Staff get the **agent** role;
   only trusted people get **admin**.
10. Invite our own support login (step "How accounts work") as **admin**.

## 4. Prove it works

11. Message the client's number from a personal phone. The chat must appear
    in the inbox.
12. Reply from the inbox, assign the chat to a teammate, and move a deal on
    the sales board.
13. Create one **message template** and submit it. Without an approved
    template, the team can't message anyone who hasn't written to them in
    the last 24 hours.

## 5. After go-live

- Collect payment, then diary the renewal date.
- Optional: set up the AI assistant (`ai-assistant.md`).
- If the client uses automations with wait steps, make sure the cron is
  configured (`deployment.md`).

## If something goes wrong

- "Could not load your permissions" banner: the user has no profile row.
  Check that the migrations ran, then run `sql/repair-missing-profiles.sql`.
  It creates the missing account and profile, the same way the signup
  trigger does.
- WhatsApp errors on save: `docs/whatsapp-connection-troubleshooting.md`
  covers each Meta error code.
- Messages not arriving: check `META_APP_SECRET`, that the webhook is
  subscribed to `messages`, and **Verify with Meta** in the client's
  settings.
