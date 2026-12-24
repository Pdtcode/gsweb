import type { PrismaClient } from "@/lib/generated/prisma";
import { posLog, posLogError } from "@/lib/pos/log";
import { cancelSale, createPosSale, PosSaleError, type CreateSaleDeps, type SaleInput } from "@/lib/pos/sales";

/**
 * A sale paid in cash at the till. No service fee (nothing goes through Stripe
 * to split it off, so the customer pays the items and the client keeps it all).
 * The order is created and held like any POS sale, then paid at once: stock
 * taken, hold released. The change due is worked out on the POS screen and
 * isn't stored. Refunds (owner only) go through refundStripeAppSale, which
 * skips Stripe for cash.
 */
export async function createCashSale(
  deps: CreateSaleDeps & { onPaid?: (orderId: string) => Promise<void> },
  input: SaleInput,
) {
  // A hold for the moment between saving the sale and taking the stock
  const sale = await createPosSale(deps, input, { paymentMethod: "cash", holdMinutes: 5 });

  try {
    await takeCashPayment(deps.db, sale.orderId);
  } catch (error) {
    await cancelSale({ db: deps.db }, sale.orderId, "failed").catch(() => {});
    posLogError("cash.failed", { order: sale.orderNumber }, error);
    throw new PosSaleError("cash_failed", "Couldn't record the cash sale. Try again.");
  }

  posLog("paid", { order: sale.orderNumber, via: "cash", total: sale.totalCents / 100 });

  if (deps.onPaid) {
    try {
      await deps.onPaid(sale.orderId);
    } catch (error) {
      posLogError("sanity-sync.failed", { order: sale.orderNumber }, error);
    }
  }

  return { ...sale, status: "paid" as const };
}

async function takeCashPayment(db: PrismaClient, orderId: string) {
  await db.$transaction(async (tx) => {
    const { count } = await tx.order.updateMany({
      where: { id: orderId, channel: "pos", paymentMethod: "cash", status: "PENDING" },
      data: { status: "PROCESSING" },
    });

    if (count === 0) throw new Error("The cash sale is no longer waiting to be paid");

    const items = await tx.orderItem.findMany({ where: { orderId }, select: { variantId: true, quantity: true } });

    for (const item of items) {
      if (!item.variantId) continue;
      await tx.$executeRaw`
        UPDATE "ProductVariant" SET stock = GREATEST(0, stock - ${item.quantity}) WHERE id = ${item.variantId}`;
    }

    await tx.stockHold.deleteMany({ where: { orderId } });
  });
}
