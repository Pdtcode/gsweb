import { NextResponse } from "next/server";

import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { cancelQrSale } from "@/lib/pos/qr";
import { cancelReaderSale } from "@/lib/pos/reader";
import { cancelSale, getSale } from "@/lib/pos/sales";
import { stripeCheckoutGateway, stripeReaderGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Cancels an unpaid sale and releases its stock holds. A QR sale's payment
 * page is closed first; a reader sale's reader is stopped and its payment cancelled.
 */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const id = (await params).id;
    const sale = await getSale(prismaWrite, id);

    if (sale.paymentMethod === "qr") {
      await cancelQrSale(
        {
          db: prismaWrite,
          checkout: stripeCheckoutGateway(posStripe()),
          onPaid: async (orderId) => {
            await DualSyncService.syncExistingOrderToSanity(orderId);
          },
        },
        id,
      );
    } else if (sale.paymentMethod === "reader") {
      await cancelReaderSale(
        {
          db: prismaWrite,
          reader: stripeReaderGateway(posStripe()),
          onPaid: async (orderId) => {
            await DualSyncService.syncExistingOrderToSanity(orderId);
          },
        },
        id,
      );
    } else {
      await cancelSale({ db: prismaWrite }, id);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return posErrorResponse(error);
  }
}
