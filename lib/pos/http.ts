import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { prismaWrite } from "@/lib/prismaClient";
import { posLog, posLogError } from "@/lib/pos/log";
import { passkeyIsActive } from "@/lib/pos/passkeys";
import { PosSaleError } from "@/lib/pos/sales";
import { POS_SESSION_COOKIE, canManage, verifySessionToken, type PosPerson } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";

/** Signs POS session and challenge cookies. Falls back to the Sanity token, like the site password gate. */
export function posSessionSecret(): string {
  return process.env.POS_SESSION_SECRET || process.env.SANITY_API_TOKEN || "";
}

type PosAuth = { person: PosPerson; passkeyId: string; denied: null } | { person: null; passkeyId?: undefined; denied: NextResponse };

/**
 * Who is signed in to the POS, or the response to send if nobody is. Every
 * /api/pos route except passkey sign-in/setup calls this (or requirePosManager) first.
 */
export async function requirePosPerson(): Promise<PosAuth> {
  const deny = (denied: NextResponse): PosAuth => ({ person: null, denied });
  const settings = await getPosSettings();

  if (!settings.enabled) {
    return deny(NextResponse.json({ error: "The POS is switched off in the Studio", code: "pos_disabled" }, { status: 403 }));
  }

  const secret = posSessionSecret();

  if (!secret) {
    return deny(NextResponse.json({ error: "POS is not configured", code: "pos_misconfigured" }, { status: 500 }));
  }

  const token = (await cookies()).get(POS_SESSION_COOKIE)?.value;
  const session = verifySessionToken(token, settings.people, secret, new Date());
  const signedOut = () => deny(NextResponse.json({ error: "Please sign in", code: "signed_out" }, { status: 401 }));

  if (!session) return signedOut();

  // A device removed in Admin is signed out at once. Fails closed: no database, no POS.
  const active = await passkeyIsActive(prismaWrite, session.passkeyId, session.person.key).catch((error) => {
    posLogError("session.passkey-check-failed", {}, error);
    return false;
  });

  if (!active) return signedOut();

  return { person: session.person, passkeyId: session.passkeyId, denied: null };
}

/** Null if anyone is signed in; otherwise the response to send. */
export async function requirePosSession(): Promise<NextResponse | null> {
  return (await requirePosPerson()).denied;
}

/** Like requirePosPerson, but only the owner, an admin or a manager (refunds, Admin screen, devices). */
export async function requirePosManager(): Promise<PosAuth> {
  const auth = await requirePosPerson();

  if (auth.person && !canManage(auth.person.role)) {
    return {
      person: null,
      denied: NextResponse.json({ error: "Only the owner, an admin or a manager can do this", code: "owner_only" }, { status: 403 }),
    };
  }

  return auth;
}

export function posErrorResponse(error: unknown): NextResponse {
  if (error instanceof PosSaleError) {
    // Anything the staff were told no to (out of stock, card declined…), so the log shows it too
    posLog("refused", { code: error.code, reason: error.message });

    return NextResponse.json({ error: error.message, code: error.code, details: error.details }, { status: error.status });
  }

  console.error("[pos] server-error", error);

  return NextResponse.json({ error: "Something went wrong. Try again.", code: "server_error" }, { status: 500 });
}

let stripeClient: Stripe | null = null;

export function posStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("Missing Stripe secret key");
  stripeClient ??= new Stripe(process.env.STRIPE_SECRET_KEY);

  return stripeClient;
}
