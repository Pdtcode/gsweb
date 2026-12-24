import type Stripe from "stripe";

import type { PaymentCandidate } from "@/lib/pos/payment-match";
import type { CheckoutGateway, CheckoutState } from "@/lib/pos/qr";
import { ReaderUnavailableError, type ReaderGateway, type ReaderPaymentState } from "@/lib/pos/reader";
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
        // QR and card-reader sales link their own payments
        if (intent.metadata?.pos_order_id) continue;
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
    async create({ orderId, orderNumber, lines, serviceFeeCents, discount, applicationFeeCents, destination, expiresAt, successUrl }) {
      // A POS discount: a one-off amount-off coupon, so the page shows it and its total matches the sale
      const coupon = discount
        ? await stripe.coupons.create(
            { amount_off: discount.amountCents, currency: "usd", duration: "once", name: discount.name.slice(0, 40), max_redemptions: 1 },
            { idempotencyKey: `pos-discount-${orderId}` },
          )
        : null;
      const item = (name: string, unitAmount: number, quantity: number) => ({
        quantity,
        price_data: { currency: "usd", unit_amount: unitAmount, product_data: { name } },
      });
      const session = await stripe.checkout.sessions.create(
        {
          mode: "payment",
          // Rendered on our own page, /pos/pay/<id>, with Stripe Elements: an Apple Pay /
          // Google Pay button first, a card form below
          ui_mode: "custom",
          // Cards include Apple Pay and Google Pay; no slow methods like bank debits
          payment_method_types: ["card"],
          line_items: [
            ...lines.map((line) => item(line.name, line.unitAmountCents, line.quantity)),
            ...(serviceFeeCents > 0 ? [item("Service fee", serviceFeeCents, 1)] : []),
          ],
          ...(coupon ? { discounts: [{ coupon: coupon.id }] } : {}),
          expires_at: Math.floor(expiresAt.getTime() / 1000),
          return_url: successUrl,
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

      if (!session.client_secret) throw new Error("Stripe returned no Checkout client secret");

      return { id: session.id, url: session.url ?? null, clientSecret: session.client_secret };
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

function toCheckoutState(session: Pick<Stripe.Checkout.Session, "status" | "payment_status" | "payment_intent" | "url" | "client_secret">): CheckoutState {
  const intent = session.payment_intent;

  return {
    status: session.status === "complete" ? "complete" : session.status === "expired" ? "expired" : "open",
    paid: session.payment_status === "paid",
    paymentIntentId: typeof intent === "string" ? intent : (intent?.id ?? null),
    url: session.url ?? null,
    // Only an open session can still be paid
    clientSecret: session.status === "open" ? (session.client_secret ?? null) : null,
  };
}

export interface PosReader {
  id: string;
  label: string | null;
  status: "online" | "offline" | null;
  deviceType: string;
}

// Bluetooth/USB readers and phones are driven by an app, not by our server
const APP_ONLY_READERS = new Set(["bbpos_chipper2x", "bbpos_wisepad3", "stripe_m2", "mobile_phone_reader", "tap_to_pay_device"]);

const READER_ERRORS: Record<string, string> = {
  terminal_reader_offline: "The reader is offline. Check that it's on and connected to Wi-Fi.",
  terminal_reader_busy: "The reader is busy with another payment. Finish or cancel that one first.",
  terminal_reader_timeout: "The reader didn't respond. Check its connection and try again.",
  resource_missing: "That reader isn't on this Stripe account any more. Pick another reader.",
};

/**
 * Stripe smart readers (WisePOS E, S700) behind POS "Charge on reader", driven
 * from the server: a card_present PaymentIntent, a destination charge like web
 * checkout, which the reader collects.
 */
export function stripeReaderGateway(stripe: Stripe): ReaderGateway & { listReaders(): Promise<PosReader[]> } {
  // What the reader is doing for this payment: asking for the card, or showing its review
  const readerAction = async (readerId: string, paymentIntentId: string) => {
    const reader = await stripe.terminal.readers.retrieve(readerId);
    const action = "action" in reader ? reader.action : null;

    if (action?.type === "collect_inputs") {
      return action.collect_inputs?.metadata?.pos_payment_intent === paymentIntentId ? action : null;
    }

    const target = action?.process_payment_intent?.payment_intent;
    const targetId = typeof target === "string" ? target : target?.id;

    return action?.type === "process_payment_intent" && targetId === paymentIntentId ? action : null;
  };

  const get = async ({ readerId, paymentIntentId }: { readerId: string; paymentIntentId: string }): Promise<ReaderPaymentState> => {
    const intent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (intent.status === "succeeded") return { status: "succeeded", failureMessage: null };
    if (intent.status === "canceled") return { status: "canceled", failureMessage: null };
    // Card read, being approved
    if (intent.status === "processing" || intent.status === "requires_capture") return { status: "waiting", failureMessage: null };

    const action = await readerAction(readerId, paymentIntentId).catch(() => null);

    if (action?.type === "collect_inputs") {
      if (action.status === "in_progress") return { status: "reviewing", failureMessage: null };
      if (action.status === "succeeded") {
        const answer = action.collect_inputs?.inputs?.[0]?.selection?.id;

        return { status: answer === "pay" ? "approved" : "declined", failureMessage: null };
      }

      return {
        status: "failed",
        stage: "review",
        failureMessage:
          action.failure_code === "collect_inputs_timeout"
            ? "The customer didn't tap Pay within 2 minutes."
            : action.failure_message || "The reader stopped showing the review.",
      };
    }

    if (action?.status === "in_progress" || action?.status === "succeeded") return { status: "waiting", failureMessage: null };
    if (action?.status === "failed") return { status: "failed", failureMessage: action.failure_message ?? null };

    return { status: "failed", failureMessage: "The reader isn't asking for this payment any more." };
  };

  return {
    async listReaders() {
      const readers = await stripe.terminal.readers.list({ limit: 100 });

      return readers.data
        .filter((reader) => !APP_ONLY_READERS.has(reader.device_type))
        .map((reader) => ({
          id: reader.id,
          label: reader.label ?? null,
          status: (reader.status as PosReader["status"]) ?? null,
          deviceType: reader.device_type,
        }));
    },

    async createPayment({ orderId, orderNumber, amountCents, applicationFeeCents, destination }) {
      const intent = await stripe.paymentIntents.create(
        {
          amount: amountCents,
          currency: "usd",
          payment_method_types: ["card_present"],
          capture_method: "automatic",
          ...(destination && applicationFeeCents > 0 ? { application_fee_amount: applicationFeeCents } : {}),
          ...(destination ? { transfer_data: { destination } } : {}),
          // Refunds find the client's transfer by this group
          transfer_group: orderNumber,
          description: `Grail Seekers ${orderNumber}`,
          // The Stripe webhook completes the sale from these
          metadata: { pos_order_id: orderId, order_number: orderNumber, channel: "pos" },
        },
        { idempotencyKey: `pos-reader-${orderId}` },
      );

      return { id: intent.id };
    },

    async showCart({ readerId, lines, totalCents }) {
      const reader = await stripe.terminal.readers.retrieve(readerId);
      const action = "action" in reader ? reader.action : null;

      // A payment or a review in progress is never covered by a cart
      if ((action?.type === "process_payment_intent" || action?.type === "collect_inputs") && action.status === "in_progress") {
        return "busy";
      }

      await stripe.terminal.readers.setReaderDisplay(readerId, {
        type: "cart",
        cart: {
          currency: "usd",
          // Products only: Stripe puts a quantity on every line, so a fee or discount
          // would read "1 Service fee". The total includes them, and the review lists them.
          line_items: lines.map((line) => ({ description: line.name, amount: line.unitAmountCents, quantity: line.quantity })),
          total: totalCents,
        },
      });

      return "shown";
    },

    async clearCart(readerId) {
      const reader = await stripe.terminal.readers.retrieve(readerId);
      const action = "action" in reader ? reader.action : null;

      // cancelAction would also stop a payment: only ever clear a cart
      if (action?.type === "set_reader_display") await stripe.terminal.readers.cancelAction(readerId);
    },

    async review({ readerId, paymentIntentId, orderId, title, description, payLabel }) {
      try {
        await stripe.terminal.readers.collectInputs(readerId, {
          inputs: [
            {
              type: "selection",
              // No Skip button: the customer answers Pay or Cancel
              required: true,
              custom_text: { title, description },
              selection: {
                choices: [
                  { id: "pay", text: payLabel, style: "primary" },
                  { id: "cancel", text: "Cancel", style: "secondary" },
                ],
              },
            },
          ],
          // How get() tells this sale's review from any other
          metadata: { pos_order_id: orderId, pos_payment_intent: paymentIntentId },
        });
      } catch (error) {
        const message = READER_ERRORS[(error as { code?: string })?.code ?? ""];

        if (message) throw new ReaderUnavailableError(message);
        throw error;
      }
    },

    async collect({ readerId, paymentIntentId }) {
      // No cart screen first: the card prompt replaces it at once, so it only cost a round trip to the reader
      try {
        await stripe.terminal.readers.processPaymentIntent(readerId, { payment_intent: paymentIntentId });
      } catch (error) {
        const message = READER_ERRORS[(error as { code?: string })?.code ?? ""];

        if (message) throw new ReaderUnavailableError(message);
        throw error;
      }
    },

    get,

    async cancel({ readerId, paymentIntentId }) {
      // Only stop the reader if it's busy with this sale, not someone else's
      const action = await readerAction(readerId, paymentIntentId).catch(() => null);

      if (action?.status === "in_progress") await stripe.terminal.readers.cancelAction(readerId).catch(() => {});

      try {
        await stripe.paymentIntents.cancel(paymentIntentId);

        return { status: "canceled", failureMessage: null };
      } catch {
        // Fails once the payment succeeded or is being approved
        const intent = await stripe.paymentIntents.retrieve(paymentIntentId);

        if (intent.status === "succeeded") return { status: "succeeded", failureMessage: null };
        if (intent.status === "canceled") return { status: "canceled", failureMessage: null };

        return { status: "waiting", failureMessage: null };
      }
    },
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
