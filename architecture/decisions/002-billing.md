# 002: Billing through a provider, mirrored by webhooks

## Decision
- Stripe (or Paddle/Lemon Squeezy as merchant of record when you do not want to handle VAT/sales
  tax yourself) holds customers, subscriptions and invoices.
- One provider customer **per organization**, not per user.
- Local tables mirror what the app needs: `subscriptions(status, price_id, current_period_end,
  cancel_at_period_end, seats)`.
- Webhooks are the only writer of that mirror. Events are stored with their id first
  (deduplication), then processed by a worker, reading the latest object from the API when order
  matters.
- Access rule: status `active` or `trialing` → plan entitlements; `past_due` → grace period
  (e.g. 7 days) with a banner; `canceled`/`unpaid` → Free plan.

## Consequences
Payment pages, invoices, taxes and card storage stay with the provider. The app works even if
webhooks arrive late or out of order, because it re-reads the subscription.
