---
name: add-plan-feature
description: Gate a feature or a usage limit behind a subscription plan, on the server and in the UI.
---

# Gate a feature behind a plan
1. Add the feature or limit to `contracts/plans.ts` for each plan.
2. Server: check with `can()` / `assertWithinLimit()` from the subscription mirror. Never trust the client.
3. UI: show the feature as locked with an upgrade call to action; show usage vs limit.
4. Downgrade behaviour: decide what happens to existing data above the new limit (read-only, not deleted).
5. Tests for each plan, plus `past_due` within and after the grace period.
