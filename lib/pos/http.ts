import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { posLog } from "@/lib/pos/log";
import { PosSaleError } from "@/lib/pos/sales";
import { POS_SESSION_COOKIE, verifySessionToken, type PosPerson } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";

/** Signs POS session cookies. Falls back to the Sanity token, like the site password gate. */
export function posSessionSecret(): string {
  return process.env.POS_SESSION_SECRET || process.env.SANITY_API_TOKEN || "";
}

type PosAuth = { person: PosPerson; denied: null } | { person: null; denied: NextResponse };

/**
 * Who is signed in to the POS, or the response to send if nobody is. Every
 * /api/pos route except login calls this (or requirePosOwner) first.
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
  const person = verifySessionToken(token, settings.people, secret, new Date());

  if (!person) {
    return deny(NextResponse.json({ error: "Please sign in", code: "signed_out" }, { status: 401 }));
  }

  return { person, denied: null };
}

/** Null if anyone is signed in; otherwise the response to send. */
export async function requirePosSession(): Promise<NextResponse | null> {
  return (await requirePosPerson()).denied;
}

/** Like requirePosPerson, but only the owner (refunds). */
export async function requirePosOwner(): Promise<PosAuth> {
  const auth = await requirePosPerson();

  if (auth.person && auth.person.role !== "owner") {
    return {
      person: null,
      denied: NextResponse.json({ error: "Only the owner can do this", code: "owner_only" }, { status: 403 }),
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
