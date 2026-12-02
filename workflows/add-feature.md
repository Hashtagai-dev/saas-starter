# Add a product feature
1. API contract under `/orgs/{slug}` (`api/`).
2. Migration with RLS (skill `new-tenant-resource`).
3. Backend module; plan gating if paid (skill `add-plan-feature`).
4. Pages with role-aware UI.
5. Tests for isolation, roles and limits.
