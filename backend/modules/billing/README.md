# billing module
- `examples/stripe-webhook.controller.ts`: raw body, signature check, store event, 200 fast.
- `examples/billing-events.worker.ts`: processes stored events, re-reads the subscription, updates the mirror.
- `examples/entitlements.ts`: `can(org, feature)` and `assertWithinLimit(org, limit, current)`.
- `contracts/plans.ts`: plan configuration.

Test with the provider CLI (`stripe listen --forward-to …`, `stripe trigger …`), including
events delivered twice and out of order.
