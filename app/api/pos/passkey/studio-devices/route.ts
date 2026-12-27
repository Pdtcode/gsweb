import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posLog } from "@/lib/pos/log";
import { inviteLink } from "@/lib/pos/passkey-http";
import { listDevices, removeDevice } from "@/lib/pos/passkeys";
import { PosSaleError } from "@/lib/pos/sales";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { personByKey } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";
import { claimStudioRequest } from "@/lib/studio-request";

export const dynamic = "force-dynamic";

/**
 * POS devices on Studio → Store Setup → POS (studio components/PosDevices.tsx):
 *   { action: "list" }                       everyone and their devices
 *   { action: "remove", passkeyId }          that phone can't sign in any more
 *   { action: "invite", personKey }          a one-time setup link for that person
 * Only for Studio users: each call first creates a `posDevicesRequest` doc
 * under the editor's own Sanity login and posts its id (lib/studio-request.ts).
 */
const SITE_ORIGIN = "https://gsdesignresearch.com";
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "private, no-store",
};
const reply = (body: unknown, status = 200) => NextResponse.json(body, { status, headers });

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { requestId?: unknown; action?: unknown; passkeyId?: unknown; personKey?: unknown }
    | null;
  const claim = await claimStudioRequest(posSanityWriter, body?.requestId, { type: "posDevicesRequest" });

  if (!claim.ok) return reply({ error: claim.error }, claim.status);

  const { people } = await getPosSettings();

  try {
    if (body?.action === "list") return reply({ people: await listDevices(prismaWrite, people) });

    if (body?.action === "remove" && typeof body.passkeyId === "string") {
      await removeDevice(prismaWrite, body.passkeyId, "Studio", new Date());

      return reply({ ok: true });
    }

    if (body?.action === "invite" && typeof body.personKey === "string") {
      const person = personByKey(body.personKey, people);

      if (!person) return reply({ error: "That person is switched off or not in the staff list" }, 400);
      posLog("passkey.studio-invite", { person: person.name });

      return reply(await inviteLink(SITE_ORIGIN, person, "Studio"));
    }

    return reply({ error: "Nothing to do" }, 400);
  } catch (error) {
    if (error instanceof PosSaleError) return reply({ error: error.message }, error.status);
    console.error("[pos] studio-devices", error);

    return reply({ error: "Something went wrong. Try again." }, 500);
  }
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers });
}
