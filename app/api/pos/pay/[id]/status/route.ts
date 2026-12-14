import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { qrPaymentStatus } from "@/lib/pos/qr";

export const dynamic = "force-dynamic";

/**
 * Polled by the customer's QR pay page (/pos/pay/<id>), so it closes when
 * staff cancel the sale. Public like the page itself: the order id is a random
 * UUID, and the answer is only open, paid or closed.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const status = await qrPaymentStatus({ db: prismaWrite }, (await params).id);

    return NextResponse.json({ status }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[pos] Pay page status check failed:", error);

    // Unknown: the page keeps what it shows and asks again
    return NextResponse.json({ status: "unknown" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
