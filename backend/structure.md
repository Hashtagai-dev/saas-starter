# Structure (NestJS reference)
```
src/
├── shared/           db.ts (transaction per request with app.org_id), guards, errors, mailer
├── modules/
│   ├── auth/
│   ├── tenancy/      OrgContext, OrgGuard (membership), RLS setup
│   ├── members/      memberships, roles, invitations
│   ├── billing/      checkout, portal, webhooks, entitlements
│   ├── api-keys/
│   ├── audit/
│   └── <product>/    your product modules, all tenant-scoped
└── workers/          emails, billing events, purge deleted orgs
```
Product modules depend on `tenancy` (for the current org) and `billing` (for entitlements),
never the other way round.

With Next.js instead of NestJS: same modules as folders under `lib/`, route handlers call them,
and a `withOrg()` wrapper does what `OrgGuard` does here.
