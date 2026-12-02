import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

interface Mirror {
  organizationForCustomer(customerId: string): Promise<string | undefined>;
  upsertSubscription(row: {
    organizationId: string;
    providerSubscriptionId: string;
    status: string;
    planCode: string;
    seats: number | null;
    currentPeriodEnd: Date;
    cancelAtPeriodEnd: boolean;
  }): Promise<void>;
  markProcessed(eventId: string): Promise<void>;
  planForPrice(priceId: string): string;
}

/**
 * Events can arrive late, twice or out of order. Instead of trusting the event payload, re-read
 * the subscription from Stripe and write its current state.
 */
export async function processBillingEvent(mirror: Mirror, event: Stripe.Event): Promise<void> {
  if (event.type.startsWith('customer.subscription.') || event.type === 'checkout.session.completed') {
    const subscriptionId =
      event.type === 'checkout.session.completed'
        ? ((event.data.object as Stripe.Checkout.Session).subscription as string | null)
        : (event.data.object as Stripe.Subscription).id;

    if (subscriptionId) {
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const organizationId = await mirror.organizationForCustomer(subscription.customer as string);
      if (organizationId) {
        const item = subscription.items.data[0];
        await mirror.upsertSubscription({
          organizationId,
          providerSubscriptionId: subscription.id,
          status: subscription.status,
          planCode: mirror.planForPrice(item.price.id),
          seats: item.quantity ?? null,
          currentPeriodEnd: new Date(item.current_period_end * 1000),
          cancelAtPeriodEnd: subscription.cancel_at_period_end,
        });
      }
    }
  }
  // invoice.payment_failed → email the billing contact; invoice.paid → clear past-due banner.
  await mirror.markProcessed(event.id);
}
