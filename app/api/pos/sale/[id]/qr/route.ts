import { NextResponse } from "next/server";

import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { checkQrSale } from "@/lib/pos/qr";
import { stripeCheckoutGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Polled by the POS screen while the customer pays: paid, waiting (with the
 * QR code), expired or cancelled. Records the payment itself if Stripe says
 * it's paid before the webhook arrives.
 */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    return NextResponse.json(
      await checkQrSale(
        {
          db: prismaWrite,
          checkout: stripeCheckoutGateway(posStripe()),
          siteUrl: new URL(request.url).origin,
          onPaid: async (orderId) => {
            await DualSyncService.syncExistingOrderToSanity(orderId);
          },
        },
        (await params).id,
      ),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
