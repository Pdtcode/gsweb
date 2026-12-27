import { NextResponse } from "next/server";

import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, posStripe, requirePosManager } from "@/lib/pos/http";
import { refundStripeAppSale } from "@/lib/pos/sales";
import { stripeAppGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Refunds a paid POS sale in full: takes back the client's share, refunds the
 * card and puts the items back in stock. Body (optional): { restock: false }
 * to leave the items out of stock, e.g. when they come back damaged.
 * Only the owner, an admin or a manager can refund; staff get 403 owner_only.
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const result = await refundStripeAppSale(
      {
        db: prismaWrite,
        payments: stripeAppGateway(posStripe()),
        // Mirror the refunded order (status and refund date) to Sanity
        onRefunded: async (orderId) => {
          await DualSyncService.syncExistingOrderToSanity(orderId);
        },
      },
      (await params).id,
      { restock: body?.restock !== false },
    );

    return NextResponse.json(result);
  } catch (error) {
    return posErrorResponse(error);
  }
}
