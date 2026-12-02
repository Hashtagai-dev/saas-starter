---
name: new-tenant-resource
description: Add a new product resource (table, endpoints, pages) that is isolated per organization, permission-checked and counted against plan limits when needed.
---

# Add a tenant-scoped resource
1. Migration: table with `organization_id NOT NULL` + index + RLS policy (copy the pattern in `data/schema.sql`).
2. Repository: every query runs inside `withOrg()`; ids from the URL are always filtered by org.
3. Endpoints under `/orgs/{slug}/…` with `OrgGuard` and the minimum role.
4. If the plan limits it: `assertWithinLimit()` in the same transaction as the insert.
5. Audit log for create/delete if it matters for security.
6. Tests: member of another org gets 404; role below minimum gets 404/403; limit reached returns `PLAN_LIMIT_REACHED`.
