import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { stripeReaderGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * The Stripe smart readers registered to the account, for "Charge on reader".
 * The POS calls this when a sale gets its first item, so it also warms the
 * database connection (and wakes an idle Neon database) before "Charge" is tapped.
 */
export async function GET() {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const [readers] = await Promise.all([
      stripeReaderGateway(posStripe()).listReaders(),
      prismaWrite.$queryRaw`SELECT 1`.catch(() => null),
    ]);

    return NextResponse.json({ readers });
  } catch (error) {
    return posErrorResponse(error);
  }
}
