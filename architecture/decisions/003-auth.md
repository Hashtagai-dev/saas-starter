# 003: Sessions in cookies for the web, API keys for machines

## Decision
- Web: server-side sessions (opaque id in an `HttpOnly; Secure; SameSite=Lax` cookie), stored in
  the database or Redis, revocable. Avoid long-lived JWTs in localStorage.
- Mobile/CLI: short-lived access token + refresh token rotation.
- Machine access: organization API keys with scopes.
- SSO (SAML/OIDC) and SCIM are enterprise-plan features; use a library or a provider
  (e.g. BoxyHQ Jackson, WorkOS, Auth0) rather than writing SAML yourself.
- Using a hosted auth provider (Clerk, Auth0, Supabase Auth) is fine: keep `users` and
  `memberships` in your database keyed by the provider's user id.
