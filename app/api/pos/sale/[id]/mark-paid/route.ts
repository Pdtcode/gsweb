import { NextResponse } from "next/server";

import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { markStripeAppSalePaid } from "@/lib/pos/sales";
import { stripeAppGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Links the Stripe Dashboard app payment to this sale, takes the stock and
 * sends the client their share. Body (optional): { paymentIntentId } when
 * staff picked one of several matching payments.
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const paymentIntentId = typeof body?.paymentIntentId === "string" ? body.paymentIntentId : undefined;
    const result = await markStripeAppSalePaid(
      {
        db: prismaWrite,
        payments: stripeAppGateway(posStripe()),
        connectedAccountId: process.env.STRIPE_CONNECTED_ACCOUNT_ID,
        // Mirror the paid order to Sanity for the Order Manager
        onPaid: async (orderId) => {
          await DualSyncService.syncExistingOrderToSanity(orderId);
        },
      },
      (await params).id,
      { paymentIntentId },
    );

    return NextResponse.json(result);
  } catch (error) {
    return posErrorResponse(error);
  }
}
