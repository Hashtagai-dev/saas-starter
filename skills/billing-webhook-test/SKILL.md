---
name: billing-webhook-test
description: Test the billing webhook flow end to end, including duplicate and out-of-order events.
---

# Test billing webhooks
1. Run the provider CLI to forward events to the local webhook endpoint (test mode keys only).
2. Trigger: checkout completed, subscription updated (upgrade/downgrade), payment failed, subscription deleted.
3. Replay the same event twice: state changes once.
4. Deliver `updated` before `created`: final state still matches the provider (the worker re-reads it).
5. Send a request with a bad signature: 400 and nothing stored.
6. Check entitlements after each step.
