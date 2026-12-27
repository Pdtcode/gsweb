import { NextResponse } from "next/server";

import { requirePosManager } from "@/lib/pos/http";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { movePrivateDocs } from "@/lib/sanity-private-ids";

export const dynamic = "force-dynamic";

/**
 * Owner-only (sign in to /pos as the owner first). Moves orders and the drop
 * password from public ids to private dotted ids. See docs/system/sanity-privacy.md.
 * GET reports what would move; POST moves it. Safe to run again.
 */
async function run(apply: boolean) {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const report = await movePrivateDocs(posSanityWriter, { apply });
    const failed = report.orders.failed.length + report.dropPassword.failed.length;

    return NextResponse.json(report, { status: failed ? 502 : 200, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[sanity] private-ids-failed", error);

    return NextResponse.json({ error: "Couldn't reach Sanity" }, { status: 503 });
  }
}

export const GET = () => run(false);
export const POST = () => run(true);
