import type Stripe from "stripe";

import type { PaymentCandidate } from "@/lib/pos/payment-match";
import type { PaymentGateway } from "@/lib/pos/sales";

// Enough for a busy event: payments since a few minutes before the sale
const MAX_PAYMENTS = 300;

/** Stripe calls behind POS "Mark paid", on the platform account. */
export function stripeAppGateway(stripe: Stripe): PaymentGateway {
  return {
    async listRecent(since) {
      const payments: PaymentCandidate[] = [];

      for await (const intent of stripe.paymentIntents.list({
        created: { gte: Math.floor(since.getTime() / 1000) },
        limit: 100,
        expand: ["data.latest_charge"],
      })) {
        payments.push(toCandidate(intent));
        if (payments.length >= MAX_PAYMENTS) break;
      }

      return payments;
    },

    async transfer({ amountCents, destination, sourceTransaction, orderId, orderNumber }) {
      // source_transaction: the transfer waits for this charge's funds, so it
      // can't overdraw the platform balance. The idempotency key stops a retry
      // from paying the client twice.
      const transfer = await stripe.transfers.create(
        {
          amount: amountCents,
          currency: "usd",
          destination,
          source_transaction: sourceTransaction,
          transfer_group: orderNumber,
          metadata: { order_id: orderId, order_number: orderNumber, channel: "pos" },
        },
        { idempotencyKey: `pos-transfer-${orderId}` },
      );

      return { id: transfer.id };
    },
  };
}

export function toCandidate(intent: Stripe.PaymentIntent): PaymentCandidate {
  const charge = intent.latest_charge;
  const card = typeof charge === "object" && charge ? charge.payment_method_details?.card_present : null;

  return {
    id: intent.id,
    amount: intent.amount,
    currency: intent.currency,
    status: intent.status,
    created: intent.created,
    paymentMethodTypes: intent.payment_method_types,
    chargeId: typeof charge === "string" ? charge : (charge?.id ?? null),
    cardBrand: card?.brand ?? null,
    last4: card?.last4 ?? null,
  };
}
