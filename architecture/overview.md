# Overview

```
 browser ──► web app (SSR/SPA) ──► API ──► PostgreSQL (RLS by organization_id)
                                    │
                                    ├──► Stripe (checkout, portal)  ◄── webhooks ── Stripe
                                    ├──► email provider (transactional)
                                    └──► queue/worker: emails, webhooks out, usage sync, cleanups
```

## Modules
| Module | Owns |
|---|---|
| auth | Users, sessions, password/OAuth/magic link, MFA, password reset, email verification |
| tenancy | Organizations, current-organization resolution, RLS session variable |
| members | Memberships, roles (`owner`, `admin`, `member`, `billing`), invitations |
| billing | Customers, subscriptions mirror, plans, entitlements, usage records, webhooks |
| api-keys | Per-organization keys (hashed), scopes, last used |
| audit | Append-only log of security and admin actions |
| notifications | Email templates and sending through the queue |
| admin | Internal staff area: impersonation (audited), plan overrides |

## Key flows
1. **Sign-up**: create user → verify email → create first organization → user is `owner` →
   Free plan (or trial) entitlement.
2. **Invite**: admin invites email + role → signed, single-use token, expires in 7 days → accept
   creates membership (user signs up if needed).
3. **Upgrade**: Checkout Session with `client_reference_id = organization_id` → Stripe webhooks
   (`checkout.session.completed`, `customer.subscription.*`, `invoice.*`) → update the mirror →
   entitlements change. The redirect back from Checkout never grants access by itself.
4. **Limits**: every action that consumes a plan limit calls `entitlements.assert(org, feature)`.
5. **Delete organization**: soft delete → grace period → hard delete job (GDPR), cancel subscription.

## Tenancy model
Shared database, shared schema, `organization_id` on every tenant table, PostgreSQL row-level
security as a second line of defence (ADR 001). A user can belong to many organizations; the
current organization comes from the URL (`/org/{slug}/…`) or a header, and membership is checked
on every request.
