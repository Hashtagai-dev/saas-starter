import { type Feature, type Limit, PLANS } from '../contracts/plans.js';

export class PlanLimitError extends Error {
  readonly code = 'PLAN_LIMIT_REACHED';
}

interface SubscriptionRow {
  status: string;
  planCode: keyof typeof PLANS;
  currentPeriodEnd: Date | null;
}

const PAST_DUE_GRACE_DAYS = 7;

/** The plan an organization can use right now, from the server-side mirror only. */
export function effectivePlan(subscription: SubscriptionRow | undefined, now = new Date()) {
  if (!subscription) return PLANS.free;
  const { status, planCode, currentPeriodEnd } = subscription;
  if (status === 'active' || status === 'trialing') return PLANS[planCode];
  if (status === 'past_due' && currentPeriodEnd) {
    const graceEnds = new Date(currentPeriodEnd.getTime() + PAST_DUE_GRACE_DAYS * 86_400_000);
    if (now < graceEnds) return PLANS[planCode];
  }
  return PLANS.free;
}

export function can(subscription: SubscriptionRow | undefined, feature: Feature): boolean {
  return effectivePlan(subscription).features.includes(feature);
}

/** Call before creating something counted by the plan (inside the same DB transaction). */
export function assertWithinLimit(subscription: SubscriptionRow | undefined, limit: Limit, currentCount: number): void {
  const max = effectivePlan(subscription).limits[limit];
  if (max !== null && currentCount >= max) {
    throw new PlanLimitError(`Your plan allows ${max} ${limit}. Upgrade to add more.`);
  }
}
