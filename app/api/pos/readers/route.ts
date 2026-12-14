import { NextResponse } from "next/server";

import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { stripeReaderGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/** The Stripe smart readers registered to the account, for "Charge on reader". */
export async function GET() {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    return NextResponse.json({ readers: await stripeReaderGateway(posStripe()).listReaders() });
  } catch (error) {
    return posErrorResponse(error);
  }
}
