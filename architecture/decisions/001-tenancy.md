# 001: Shared schema with organization_id and row-level security

## Options
| Option | When |
|---|---|
| Shared schema + `organization_id` (chosen) | Thousands of small/medium tenants, one codebase, simple ops |
| Schema per tenant | Few tenants needing customization; migrations get slow with many schemas |
| Database per tenant | Regulated/enterprise tenants requiring physical isolation; costly |

## Decision
Shared schema. Every tenant table has `organization_id NOT NULL` and an RLS policy. The API sets
`SET LOCAL app.org_id = '<uuid>'` at the start of each request transaction and connects with a
role that is subject to RLS (not the table owner).

## Consequences
One migration path, cheap tenants. A missed `WHERE` returns no rows instead of another tenant's
data. Large enterprise customers can later move to a dedicated database with the same schema.
