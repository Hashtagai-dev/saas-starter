# tenancy module
- `OrgGuard` resolves `{slug}` → organization, checks the caller's membership and role, and puts
  `{ organizationId, role }` on the request.
- `examples/org-transaction.ts` opens the request's DB transaction with `SET LOCAL app.org_id`,
  so RLS applies to every query in it.
Test: a member of org A requesting `/orgs/b/projects/{id-of-b}` gets 404, not 403 and not data.
