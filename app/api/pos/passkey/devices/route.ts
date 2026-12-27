import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { inviteLink } from "@/lib/pos/passkey-http";
import { listDevices, relyingParty, removeDevice } from "@/lib/pos/passkeys";
import { personByKey } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";

export const dynamic = "force-dynamic";

/** Owner's Admin → Devices: everyone who can sign in and their devices. */
export async function GET() {
  const { denied, passkeyId } = await requirePosManager();

  if (denied) return denied;

  try {
    const people = await listDevices(prismaWrite, (await getPosSettings()).people);

    return NextResponse.json({ people, thisDevice: passkeyId });
  } catch (error) {
    return posErrorResponse(error);
  }
}

/**
 * { invite: personKey } → a one-time setup link + QR for that person;
 * { remove: passkeyId } → that device can't sign in any more (and is signed out).
 */
export async function POST(request: Request) {
  const { person: owner, denied, passkeyId } = await requirePosManager();

  if (denied) return denied;

  const body = await request.json().catch(() => null);

  try {
    if (typeof body?.invite === "string") {
      const person = personByKey(body.invite, (await getPosSettings()).people);
      const rp = relyingParty(request.headers.get("host"));

      if (!person || !rp) return NextResponse.json({ error: "That person can't sign in", code: "invalid_request" }, { status: 400 });

      return NextResponse.json(await inviteLink(rp.origin, person, owner.name));
    }

    if (typeof body?.remove === "string") {
      if (body.remove === passkeyId) {
        return NextResponse.json(
          { error: "This is the phone you're using. Remove it from another device.", code: "invalid_request" },
          { status: 400 },
        );
      }
      await removeDevice(prismaWrite, body.remove, owner.name, new Date());

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Nothing to do", code: "invalid_request" }, { status: 400 });
  } catch (error) {
    return posErrorResponse(error);
  }
}
