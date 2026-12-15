import { generateOrderConfirmationEmail } from "@/lib/email-templates/order-confirmation";
import type { PrismaClient } from "@/lib/generated/prisma";
import { maskEmail, posLog, posLogError } from "@/lib/pos/log";
import { PosSaleError } from "@/lib/pos/sales";

export interface ReceiptMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export interface ReceiptDeps {
  db: PrismaClient;
  /** Sends the email; throws if it couldn't be sent */
  send: (message: ReceiptMessage) => Promise<void>;
  /** After the address is saved, e.g. mirror the order to Sanity. Failures are logged, not thrown. */
  onSent?: (orderId: string) => Promise<void>;
}

// Deliberately simple: something@domain.tld, no spaces, within the length email allows
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Emails the receipt for a paid POS sale (the web order email, in its
 * in-person "receipt" form) and saves the address on the order
 * (`shippingEmail`, mirrored to Sanity). Can be sent again, e.g. to a
 * corrected address; the last address is kept.
 */
export async function sendPosReceipt(deps: ReceiptDeps, orderId: string, rawEmail: string) {
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!EMAIL.test(email) || email.length > 254) {
    throw new PosSaleError("bad_request", "That email address doesn't look right");
  }

  const order = await deps.db.order.findFirst({
    where: { id: orderId, channel: "pos" },
    include: { OrderItem: { include: { Product: { select: { name: true } }, ProductVariant: { select: { size: true, color: true } } } } },
  });

  if (!order) throw new PosSaleError("sale_not_found", "Sale not found");
  if (order.status === "PENDING" || order.status === "CANCELLED" || order.refundedAt) {
    throw new PosSaleError("not_paid", "Receipts can only be sent for paid sales");
  }

  const serviceFee = Number(order.platformFeeAmount ?? 0);
  const { subject, html, text } = generateOrderConfirmationEmail({
    orderId: order.id,
    orderNumber: order.orderNumber,
    customerEmail: email,
    customerName: "there",
    total: Number(order.total),
    items: order.OrderItem.map((item) => ({
      name: item.Product.name,
      quantity: item.quantity,
      price: Number(item.price),
      variantInfo: variantInfo(item.ProductVariant),
    })),
    deliveryMethod: "inperson",
    pickupLocationName: null,
    shippingAddress: null,
    shippingApartment: null,
    shippingCity: null,
    shippingState: null,
    shippingZipCode: null,
    shippingCountry: null,
    paymentIntentId: order.stripePaymentIntentId ?? "",
    serviceFee: serviceFee > 0 ? { baseAmount: serviceFee, discount: 0, finalAmount: serviceFee } : undefined,
    // A POS discount is stored like Spend & Save, and shown the same way
    campaignDiscount:
      order.campaignDiscount && Number(order.campaignDiscount) > 0
        ? { name: order.campaignName ?? "Discount", amount: Number(order.campaignDiscount) }
        : undefined,
    createdAt: order.createdAt.toISOString(),
  });

  try {
    await deps.send({ to: email, subject, html, text });
  } catch (error) {
    posLogError("receipt.failed", { order: order.orderNumber, to: maskEmail(email) }, error);
    throw new PosSaleError("receipt_failed", "Couldn't send the receipt. Check the address and try again.");
  }

  await deps.db.order.update({ where: { id: orderId }, data: { shippingEmail: email } });
  posLog("receipt.sent", { order: order.orderNumber, to: maskEmail(email) });

  if (deps.onSent) {
    try {
      await deps.onSent(orderId);
    } catch (error) {
      posLogError("sanity-sync.failed", { order: order.orderNumber }, error);
    }
  }

  return { sentTo: email };
}

function variantInfo(variant: { size: string | null; color: string | null } | null) {
  const parts = [
    variant?.size && variant.size !== "Default" ? `Size: ${variant.size}` : null,
    variant?.color ? `Color: ${variant.color}` : null,
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : undefined;
}
