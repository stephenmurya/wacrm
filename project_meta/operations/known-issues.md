# Known issues and limits

| Issue | What to do |
|---|---|
| `npm run dev` / `next build` deletes `AGENTS.md` (Next's `agentRules` feature) | `git checkout -- AGENTS.md`. Never commit the deletion. |
| Vercel **preview** builds fail | Preview has no Supabase variables. Add them for Preview in Vercel, or ignore it. Production is fine. |
| Plans and limits aren't enforced in the app | Everyone gets every feature. Set clients up according to what they paid for. |
| One login belongs to one account | Use a `+alias` email per client for our support login. |
| No "add business" screen in the app | New accounts come from sign-up (or Supabase → Add user). Murya will add an admin view. |
| Invites aren't emailed | Copy the invite link and send it on WhatsApp. |
| Supabase's built-in email sender is heavily rate-limited | Turn off email confirmation, or add SMTP, before inviting a team. |
| `supabase/.branches/` appears after running the CLI | Ignored by `.gitignore`. |
| A number can't be in the WhatsApp app and in Tethr at the same time | Delete it from the app first (losing that chat history), or use a new number. |
| Image-header message templates need `META_APP_ID` | Set it in Vercel, or create those templates in WhatsApp Manager. |
| Meta rejects some system user names | Use a plain name, e.g. "Tethr Integration". |
