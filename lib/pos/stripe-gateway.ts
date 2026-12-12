import type Stripe from "stripe";

import type { PaymentCandidate } from "@/lib/pos/payment-match";
import type { CheckoutGateway, CheckoutState } from "@/lib/pos/qr";
import type { PaymentGateway } from "@/lib/pos/sales";

// Enough for a busy event: payments since a few minutes before the sale
const MAX_PAYMENTS = 300;

/** Stripe calls behind POS "Mark paid" and "Refund", on the platform account. */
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
          metadata: posMetadata(orderId, orderNumber),
        },
        { idempotencyKey: `pos-transfer-${orderId}` },
      );

      return { id: transfer.id };
    },

    async refund({ paymentIntentId, orderId, orderNumber }) {
      try {
        const refund = await stripe.refunds.create(
          { payment_intent: paymentIntentId, metadata: posMetadata(orderId, orderNumber) },
          { idempotencyKey: `pos-refund-${orderId}` },
        );

        return { id: refund.id };
      } catch (error) {
        // Already refunded, e.g. in the Stripe Dashboard: use that refund
        if ((error as { code?: string })?.code !== "charge_already_refunded") throw error;
        const existing = await stripe.refunds.list({ payment_intent: paymentIntentId, limit: 1 });

        if (!existing.data[0]) throw error;

        return { id: existing.data[0].id };
      }
    },

    async reverseTransfers({ orderId, orderNumber }) {
      // Every transfer for a sale carries its order number as transfer_group,
      // so a transfer whose id never got saved is still found
      const transfers = await stripe.transfers.list({ transfer_group: orderNumber, limit: 100 });
      const reversalIds: string[] = [];

      for (const transfer of transfers.data) {
        const left = transfer.amount - transfer.amount_reversed;

        if (left <= 0) continue;
        const reversal = await stripe.transfers.createReversal(
          transfer.id,
          { amount: left, metadata: posMetadata(orderId, orderNumber) },
          { idempotencyKey: `pos-reversal-${transfer.id}` },
        );

        reversalIds.push(reversal.id);
      }

      return { reversalIds };
    },
  };
}

/**
 * Stripe Checkout behind POS QR sales: a hosted page the customer opens by
 * scanning the QR code. A destination charge like web checkout: the platform
 * keeps the service fee and Stripe sends the rest to the client.
 */
export function stripeCheckoutGateway(stripe: Stripe): CheckoutGateway {
  const get = async (id: string) => toCheckoutState(await stripe.checkout.sessions.retrieve(id));

  return {
    async create({ orderId, orderNumber, lines, serviceFeeCents, applicationFeeCents, destination, expiresAt, successUrl }) {
      const item = (name: string, unitAmount: number, quantity: number) => ({
        quantity,
        price_data: { currency: "usd", unit_amount: unitAmount, product_data: { name } },
      });
      const session = await stripe.checkout.sessions.create(
        {
          mode: "payment",
          // Cards include Apple Pay and Google Pay; no slow methods like bank debits
          payment_method_types: ["card"],
          line_items: [
            ...lines.map((line) => item(line.name, line.unitAmountCents, line.quantity)),
            ...(serviceFeeCents > 0 ? [item("Service fee", serviceFeeCents, 1)] : []),
          ],
          expires_at: Math.floor(expiresAt.getTime() / 1000),
          success_url: successUrl,
          client_reference_id: orderId,
          metadata: posMetadata(orderId, orderNumber),
          payment_intent_data: {
            ...(destination && applicationFeeCents > 0 ? { application_fee_amount: applicationFeeCents } : {}),
            ...(destination ? { transfer_data: { destination } } : {}),
            // Refunds find the client's transfer by this group
            transfer_group: orderNumber,
            description: `Grail Seekers ${orderNumber}`,
            // The Stripe webhook completes the sale from these
            metadata: { pos_order_id: orderId, order_number: orderNumber, channel: "pos" },
          },
        },
        { idempotencyKey: `pos-checkout-${orderId}` },
      );

      if (!session.url) throw new Error("Stripe returned no Checkout page");

      return { id: session.id, url: session.url };
    },

    get,

    async expire(id) {
      try {
        return toCheckoutState(await stripe.checkout.sessions.expire(id));
      } catch (error) {
        // Fails when the session isn't open any more, e.g. paid a moment ago
        const state = await get(id);

        if (state.status === "open") throw error;

        return state;
      }
    },
  };
}

function toCheckoutState(session: Pick<Stripe.Checkout.Session, "status" | "payment_status" | "payment_intent" | "url">): CheckoutState {
  const intent = session.payment_intent;

  return {
    status: session.status === "complete" ? "complete" : session.status === "expired" ? "expired" : "open",
    paid: session.payment_status === "paid",
    paymentIntentId: typeof intent === "string" ? intent : (intent?.id ?? null),
    url: session.url ?? null,
  };
}

function posMetadata(orderId: string, orderNumber: string) {
  return { order_id: orderId, order_number: orderNumber, channel: "pos" };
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
