# infra/
| Process | Role |
|---|---|
| web / api | Stateless, horizontal scaling |
| worker | Emails, billing events, purge of deleted orgs, usage aggregation |
| PostgreSQL | Managed; daily backups + PITR; app connects as non-owner role (RLS) |
| Redis (optional) | Sessions, rate limits, queue |

Environments: `local` (provider test mode + CLI webhook forwarding), `staging` (test mode),
`production` (live keys). Never share webhook secrets between environments.

Observability: error tracking, request logs with `organization_id` and `user_id` (no PII),
metrics for sign-ups, activations, upgrades, churn, failed payments and webhook lag.
