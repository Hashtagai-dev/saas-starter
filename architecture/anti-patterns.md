# Anti-patterns

| Common mistake | Do this instead |
|---|---|
| `WHERE organization_id = ?` remembered by hand in every query | A tenant-scoped repository/ORM extension + RLS as a safety net |
| Users table with `organization_id` (one org per user) | `memberships(user_id, organization_id, role)`: users join many orgs |
| Granting the plan on the Checkout success redirect | Only webhooks change subscription state |
| `plan === 'pro'` checks scattered in code | Entitlements: features and limits per plan, checked through one service |
| Storing card data | Let the provider's hosted pages handle cards (PCI scope stays with them) |
| Processing webhooks synchronously with long work | Verify, store event, return 200, process in a worker |
| Hard-coded prices | Prices come from the provider (price ids in config), shown from the API |
| Deleting an org with `DELETE CASCADE` immediately | Soft delete + grace period + background purge + export option |
| Role checks inside controllers with `if` statements | Declarative guard/policy: `@Roles('admin')` / `can(user, 'invite', org)` |
| Sending emails inside the request | Queue them; retries with backoff |
