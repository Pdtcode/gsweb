import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { posReport } from "@/lib/pos/reports";
import { getPosSettings } from "@/lib/pos/settings";

export const dynamic = "force-dynamic";

/**
 * Owner only: sales and staff report for ?from=&to= (ISO times; the POS sends
 * the start and end of the owner's local days). PINs are never included.
 */
export async function GET(request: Request) {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const url = new URL(request.url);
    const { people } = await getPosSettings();

    return NextResponse.json(
      await posReport(prismaWrite, {
        from: new Date(url.searchParams.get("from") ?? ""),
        to: new Date(url.searchParams.get("to") ?? ""),
        people,
      }),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
