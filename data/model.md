# Data model

| Entity | Key fields | Notes |
|---|---|---|
| users | id, email (unique, citext), password_hash, email_verified_at, mfa | No organization here |
| organizations | id, slug (unique), name, deleted_at | Tenant |
| memberships | user_id, organization_id, role | Unique (user, org); at least one owner |
| invitations | id, organization_id, email, role, token_hash, expires_at, accepted_at | |
| sessions | id, user_id, expires_at, ip, user_agent | Revocable |
| plans | code, name, features (jsonb), limits (jsonb), provider_price_ids | Config, versioned |
| billing_customers | organization_id, provider_customer_id | 1:1 |
| subscriptions | organization_id, provider_subscription_id, status, plan_code, seats, current_period_end, cancel_at_period_end | Mirror of provider |
| billing_events | provider_event_id (unique), type, payload, processed_at | Webhook inbox |
| usage_records | organization_id, metric, quantity, period | For metered limits |
| api_keys | id, organization_id, prefix, key_hash, scopes, last_used_at, revoked_at | |
| audit_log | id, organization_id, actor_id, action, target, metadata, at | Append-only |

## Example plan config
```json
{
  "free":  { "limits": { "projects": 3,  "members": 2  }, "features": [] },
  "pro":   { "limits": { "projects": 50, "members": 20 }, "features": ["api", "export"] },
  "scale": { "limits": { "projects": null, "members": null }, "features": ["api", "export", "sso", "audit_export"] }
}
```
`null` means unlimited.
