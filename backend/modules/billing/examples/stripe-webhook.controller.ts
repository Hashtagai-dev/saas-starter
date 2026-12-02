import { BadRequestException, Controller, Headers, HttpCode, Post, Req } from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import Stripe from 'stripe';

/**
 * Needs `NestFactory.create(AppModule, { rawBody: true })`: the signature is computed over the
 * exact bytes Stripe sent, not over re-serialized JSON.
 */
@Controller('webhooks/stripe')
export class StripeWebhookController {
  private readonly stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  constructor(private readonly events: { storeOnce(id: string, type: string, payload: unknown): Promise<boolean>; enqueue(id: string): Promise<void> }) {}

  @Post()
  @HttpCode(200)
  async handle(@Req() request: RawBodyRequest<Request>, @Headers('stripe-signature') signature: string) {
    let event: Stripe.Event;
    try {
      event = this.stripe.webhooks.constructEvent(request.rawBody!, signature, process.env.STRIPE_WEBHOOK_SECRET!);
    } catch {
      throw new BadRequestException('Invalid signature');
    }

    // Insert with the event id as primary key: a redelivered event is ignored.
    const isNew = await this.events.storeOnce(event.id, event.type, event);
    if (isNew) await this.events.enqueue(event.id);
    return { received: true };
  }
}
