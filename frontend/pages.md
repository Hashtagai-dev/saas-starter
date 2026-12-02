# Pages

| Route | Notes |
|---|---|
| `/signup`, `/login`, `/forgot`, `/reset` | Clear errors without revealing whether an email exists |
| `/onboarding` | Create first organization (name → slug suggestion), invite teammates (skippable) |
| `/org/{slug}` | Product home; organization switcher in the header |
| `/org/{slug}/settings/general` | Name, slug, delete (type the name to confirm) |
| `/org/{slug}/settings/members` | List, roles, invite, pending invitations (resend/revoke) |
| `/org/{slug}/settings/billing` | Current plan, usage vs limits, upgrade (Checkout), manage (portal), invoices |
| `/org/{slug}/settings/api-keys` | Create (shown once, copy button), revoke, last used |
| `/org/{slug}/settings/audit-log` | Plan feature; filters |
| `/account` | Profile, password, MFA, sessions (revoke) |
| `/invite/{token}` | Accept; if logged in with another email, explain and offer to switch |
| `/pricing` | Public; plans from the API, monthly/yearly toggle |

## UX rules
- Limits: show usage ("2 of 3 projects") before the user hits the wall; the upgrade button sits next to the limit.
- `past_due`: banner for owners/billing with a link to the portal; never lock data without warning.
- Role-aware UI hides actions the user cannot do, but the API still enforces them.
- After Checkout, show "Processing your upgrade…" and poll `/billing` until the webhook lands.
