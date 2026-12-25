import { NextResponse } from "next/server";

import { posLog } from "@/lib/pos/log";
import { inviteLink } from "@/lib/pos/passkey-http";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { OWNER_KEY, personByKey } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";
import { claimStudioRequest } from "@/lib/studio-request";

export const dynamic = "force-dynamic";

/**
 * Owner recovery, from Studio → Store Setup → POS → "Invite a new owner
 * device". Only for Studio users: the button first creates a
 * `posInviteRequest` document under the editor's own Sanity login and posts
 * its id (lib/studio-request.ts). Returns a one-time owner setup link.
 */
const SITE_ORIGIN = "https://gsdesignresearch.com";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { requestId?: unknown } | null;
  const claim = await claimStudioRequest(posSanityWriter, body?.requestId, { type: "posInviteRequest" });

  if (!claim.ok) return NextResponse.json({ error: claim.error }, { status: claim.status, headers: corsHeaders });

  const settings = await getPosSettings();
  const owner = personByKey(OWNER_KEY, settings.people);

  if (!settings.enabled || !owner) {
    return NextResponse.json({ error: "Switch the POS on first, then try again." }, { status: 403, headers: corsHeaders });
  }

  const { url, qr, expiresAt } = await inviteLink(SITE_ORIGIN, owner, null);

  posLog("passkey.studio-invite", {});

  return NextResponse.json({ url, qr, expiresAt }, { headers: { ...corsHeaders, "Cache-Control": "private, no-store" } });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}
