import { createClient } from "@sanity/client";
import { NextResponse } from "next/server";

import { requirePosManager } from "@/lib/pos/http";
import { checkSanityPrivacy } from "@/lib/sanity-health";
import { readTokenSource, sanityReadConfig, sanityLiveReadClient } from "@/lib/sanity-read";

export const dynamic = "force-dynamic";

/**
 * Owner-only check of the private Sanity dataset (sign in to /pos as the owner
 * first). Returns whether orders are hidden from the public, and whether the
 * site can still see its products, without drafts. See docs/system/sanity-privacy.md.
 */
export async function GET() {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  // Deliberately keyless: what anyone on the internet would see
  const anonymous = createClient({ ...sanityReadConfig(process.env, { cdn: false }), token: undefined });

  try {
    const report = await checkSanityPrivacy({ reader: sanityLiveReadClient, anonymous, tokenSource: readTokenSource() });

    return NextResponse.json(report, { status: report.ok ? 200 : 503, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[sanity] health-failed", error);

    return NextResponse.json({ ok: false, error: "Couldn't reach Sanity" }, { status: 503 });
  }
}
