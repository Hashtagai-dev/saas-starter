# Security

| Threat | Control |
|---|---|
| Cross-tenant data leak | Scoped repositories + RLS policies using `current_setting('app.org_id')`; tests that try to read another org's ids |
| Privilege escalation | Role checks in one guard; only `owner` can change owners or delete the org; last owner cannot leave |
| Account takeover | Argon2id/bcrypt; rate-limited login; MFA (TOTP/WebAuthn); sessions revoked on password change |
| Invitation abuse | Token is random 32 bytes, stored hashed, single use, bound to the invited email, expires |
| Forged billing webhooks | Verify the provider signature on the raw body; deduplicate by event id |
| Granting paid features from the client | Entitlements read only from the server-side subscription mirror |
| API key leaks | Show the key once; store `sha256(key)`; prefix for identification (`sk_live_ab12…`); scopes; revoke |
| CSRF | SameSite=Lax cookies + CSRF token for cookie-authenticated mutations |
| Impersonation misuse | Staff only, reason required, banner in the UI, audit log entry, time-limited |
| Enumeration | Same response for "email exists / does not exist" on reset and sign-up |
