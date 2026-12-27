import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { inviteLink } from "@/lib/pos/passkey-http";
import { devicePersonKey, listDevices, relyingParty, removeDevice } from "@/lib/pos/passkeys";
import { canManageDevicesOf, personByKey } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";

export const dynamic = "force-dynamic";

const notYours = () =>
  NextResponse.json(
    { error: "Only the owner can change the owner's or another admin's devices", code: "owner_only" },
    { status: 403 },
  );

/**
 * Admin → Devices: everyone who can sign in and their devices, each marked
 * `manageable` if the signed-in person may invite or remove their phones
 * (canManageDevicesOf: an admin only staff and their own).
 */
export async function GET() {
  const { person: me, denied, passkeyId } = await requirePosManager();

  if (denied) return denied;

  try {
    const settings = (await getPosSettings()).people;
    const people = (await listDevices(prismaWrite, settings)).map((entry) => ({
      ...entry,
      manageable: canManageDevicesOf(me, entry.person.key, settings),
    }));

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
  const { person: me, denied, passkeyId } = await requirePosManager();

  if (denied) return denied;

  const body = await request.json().catch(() => null);

  try {
    const settings = (await getPosSettings()).people;

    if (typeof body?.invite === "string") {
      if (!canManageDevicesOf(me, body.invite, settings)) return notYours();
      const person = personByKey(body.invite, settings);
      const rp = relyingParty(request.headers.get("host"));

      if (!person || !rp) return NextResponse.json({ error: "That person can't sign in", code: "invalid_request" }, { status: 400 });

      return NextResponse.json(await inviteLink(rp.origin, person, me.name));
    }

    if (typeof body?.remove === "string") {
      if (body.remove === passkeyId) {
        return NextResponse.json(
          { error: "This is the phone you're using. Remove it from another device.", code: "invalid_request" },
          { status: 400 },
        );
      }
      const whose = await devicePersonKey(prismaWrite, body.remove);

      if (!whose) return NextResponse.json({ error: "That device was already removed", code: "sale_not_found" }, { status: 404 });
      if (!canManageDevicesOf(me, whose, settings)) return notYours();
      await removeDevice(prismaWrite, body.remove, me.name, new Date());

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Nothing to do", code: "invalid_request" }, { status: 400 });
  } catch (error) {
    return posErrorResponse(error);
  }
}
