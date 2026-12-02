# auth module
| Concern | Rule |
|---|---|
| Passwords | Argon2id (or bcrypt cost ≥ 12); minimum 10 chars; check against breached lists (k-anonymity API) |
| Sessions | Opaque id in HttpOnly cookie; rotate on login and privilege change; revoke all on password reset |
| Email verification | Required before creating paid resources or inviting others |
| MFA | TOTP and WebAuthn; recovery codes hashed; required for owners on paid plans (option) |
| Rate limits | Login and reset per IP and per account; exponential backoff |
| OAuth | Link by verified email only; never auto-link unverified provider emails |
Using a hosted provider is fine (see ADR 003).
