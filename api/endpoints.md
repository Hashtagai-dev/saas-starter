# Endpoints

| Method | Path | Role | Notes |
|---|---|---|---|
| POST | `/auth/signup` | public | Sends verification email |
| POST | `/auth/login` | public | Rate limited; MFA challenge if enabled |
| POST | `/auth/logout` | user | Revokes session |
| POST | `/auth/password/forgot` · `/reset` | public | Same response whether or not the email exists |
| GET | `/me` | user | User + memberships |
| POST | `/orgs` | user | Creates org; caller becomes owner |
| GET/PATCH | `/orgs/{slug}` | member / admin | |
| DELETE | `/orgs/{slug}` | owner | Soft delete |
| GET | `/orgs/{slug}/members` | member | |
| PATCH/DELETE | `/orgs/{slug}/members/{userId}` | admin (owner for owners) | Last owner protected |
| POST | `/orgs/{slug}/invitations` | admin | Checks `members` limit |
| POST | `/invitations/{token}/accept` | user | Email must match |
| POST | `/orgs/{slug}/billing/checkout` | owner, billing | Returns provider Checkout URL |
| POST | `/orgs/{slug}/billing/portal` | owner, billing | Returns customer portal URL |
| GET | `/orgs/{slug}/billing` | member | Plan, status, limits and usage |
| POST | `/webhooks/stripe` | provider | Raw body, signature check |
| GET/POST/DELETE | `/orgs/{slug}/api-keys` | admin | Key shown once on creation |
| GET | `/orgs/{slug}/audit-log` | admin (plan feature) | |
