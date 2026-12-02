# Blueprint: saas-starter

A multi-tenant B2B SaaS foundation: sign-up and login, organizations (workspaces), members and
roles, invitations, subscription billing, plans and feature limits, API keys, audit log, emails
and an admin area. Build the product on top of this instead of reinventing it per project.

## Read only what the request needs
Always start with `architecture/overview.md` and `architecture/anti-patterns.md`.

| Request | Then read |
|---|---|
| Full SaaS from scratch | `architecture/` → `data/` → `api/` → `backend/` → `frontend/` → `infra/` |
| Multi-tenancy / data isolation | `architecture/decisions/001-tenancy.md` → `backend/modules/tenancy/` |
| Billing / Stripe | `architecture/decisions/002-billing.md` → `backend/modules/billing/` |
| Auth, roles, invitations | `backend/modules/auth/` → `backend/modules/members/` |
| Plans and limits | `backend/modules/billing/examples/entitlements.ts` |

## Map
```
saas-starter/
├── architecture/   overview, security, anti-patterns, references, decisions
├── data/           model and PostgreSQL schema with row-level security
├── api/            endpoints and conventions
├── backend/        structure, shared/ and modules with contracts/ and examples/
├── frontend/       pages and flows
├── infra/          processes, environments, observability
├── skills/         tasks the agent can run
└── workflows/      processes that cross layers
```

## Rules
- Reference, not a template: write your own code in the stack requested.
- Every table with customer data has `organization_id`, and every query is scoped by it.
- The payment provider is the source of truth for subscriptions; your database mirrors it via webhooks.
- No stack requested: TypeScript, NestJS (or Next.js route handlers), PostgreSQL, Stripe.
# saas-starter
