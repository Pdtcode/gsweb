import { NextResponse } from "next/server";

import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { checkReaderSale, retryReaderSale } from "@/lib/pos/reader";
import { stripeReaderGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

const deps = () => ({
  db: prismaWrite,
  reader: stripeReaderGateway(posStripe()),
  onPaid: async (orderId: string) => {
    await DualSyncService.syncExistingOrderToSanity(orderId);
  },
});

/**
 * Polled by the POS screen while the customer pays on the reader: paid,
 * waiting, failed (with the reason, e.g. declined), expired or cancelled.
 * Records the payment itself if Stripe says it's paid before the webhook arrives.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    return NextResponse.json(await checkReaderSale(deps(), (await params).id));
  } catch (error) {
    return posErrorResponse(error);
  }
}

/** "Try again" after a decline: the reader asks for a card again. */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    return NextResponse.json(await retryReaderSale(deps(), (await params).id));
  } catch (error) {
    return posErrorResponse(error);
  }
}
