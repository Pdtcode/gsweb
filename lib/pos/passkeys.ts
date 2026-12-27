import crypto from "crypto";

import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
  type AuthenticationResponseJSON,
  type RegistrationResponseJSON,
} from "@simplewebauthn/server";

import type { PrismaClient } from "@/lib/generated/prisma";
import { posLog } from "@/lib/pos/log";
import { PosSaleError } from "@/lib/pos/sales";
import { OWNER_KEY, personByKey, posAccounts, type PosPeople, type PosPerson } from "@/lib/pos/session";

/**
 * POS sign-in with passkeys, the only way in (docs/system/pos.md):
 *
 *   1. createInvite        the owner (POS Admin) or the Studio (owner recovery)
 *                          makes a one-time link for one person, valid 15 min
 *   2. startRegistration   that person's phone asks for a passkey (Face ID or
 *      finishRegistration  fingerprint), saved for them; the invite is used up
 *   3. startSignIn /       any time after: the phone proves it holds the
 *      finishSignIn        passkey, and whoever it belongs to is signed in
 *   4. removeDevice        the owner takes a phone away; it's signed out at once
 *
 * Only public keys are stored, and invites only as a SHA-256 of their code.
 */
export const INVITE_MINUTES = 15;
const RP_NAME = "GS POS";

export interface WebAuthnLib {
  generateRegistrationOptions: typeof generateRegistrationOptions;
  verifyRegistrationResponse: typeof verifyRegistrationResponse;
  generateAuthenticationOptions: typeof generateAuthenticationOptions;
  verifyAuthenticationResponse: typeof verifyAuthenticationResponse;
}

const simpleWebAuthn: WebAuthnLib = {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
};

export interface PasskeyDeps {
  db: PrismaClient;
  webauthn?: WebAuthnLib;
  now?: () => Date;
}

export interface RelyingParty {
  rpID: string;
  origin: string;
}

const SITE = "gsdesignresearch.com";

/** Passkeys belong to a site: ours (any of its hostnames) or localhost while developing. Null anywhere else. */
export function relyingParty(host: string | null | undefined): RelyingParty | null {
  const hostname = (host ?? "").toLowerCase().trim();

  if (hostname === SITE || hostname === `www.${SITE}`) return { rpID: SITE, origin: `https://${hostname}` };
  if (/^localhost(:\d+)?$/.test(hostname)) return { rpID: "localhost", origin: `http://${hostname}` };

  return null;
}

const lib = (deps: PasskeyDeps) => deps.webauthn ?? simpleWebAuthn;
const clock = (deps: { now?: () => Date }) => (deps.now ?? (() => new Date()))();
const hash = (token: string) => crypto.createHash("sha256").update(token).digest("hex");
const invalidInvite = () =>
  new PosSaleError("invite_invalid", "This invite has expired or was already used. Ask the owner or a manager for a new one.");

// ---------------------------------------------------------------------------
// Invites
// ---------------------------------------------------------------------------

export async function createInvite(
  db: PrismaClient,
  { person, createdBy, now }: { person: PosPerson; createdBy: string | null; now: Date },
) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(now.getTime() + INVITE_MINUTES * 60_000);

  await db.posPasskeyInvite.create({
    data: { tokenHash: hash(token), personKey: person.key, personName: person.name, createdBy, createdAt: now, expiresAt },
  });
  posLog("passkey.invited", { person: person.name, by: createdBy ?? "studio" });

  return { token, expiresAt };
}

/** The open invite for this link and who it's for (as the Studio has them now). */
export async function readInvite(db: PrismaClient, token: unknown, people: PosPeople, now: Date) {
  if (typeof token !== "string" || token.length < 20 || token.length > 200) throw invalidInvite();

  const invite = await db.posPasskeyInvite.findUnique({ where: { tokenHash: hash(token) } });

  if (!invite || invite.usedAt || invite.expiresAt.getTime() <= now.getTime()) throw invalidInvite();

  const person = personByKey(invite.personKey, people);

  if (!person) throw invalidInvite();

  return { invite, person, expiresAt: invite.expiresAt };
}

// ---------------------------------------------------------------------------
// Registration
// ---------------------------------------------------------------------------

export async function startRegistration(
  deps: PasskeyDeps,
  { token, rp, people }: { token: unknown; rp: RelyingParty; people: PosPeople },
) {
  const { invite, person } = await readInvite(deps.db, token, people, clock(deps));
  const existing = await deps.db.posPasskey.findMany({
    where: { personKey: person.key, revokedAt: null },
    select: { credentialId: true, transports: true },
  });
  const options = await lib(deps).generateRegistrationOptions({
    rpName: RP_NAME,
    rpID: rp.rpID,
    userName: person.name,
    userDisplayName: `${person.name} (GS POS)`,
    // Stable per person, so a phone keeps one passkey per person rather than piling them up
    userID: new TextEncoder().encode(person.key),
    attestationType: "none",
    excludeCredentials: existing.map((c) => ({ id: c.credentialId, transports: c.transports })),
    authenticatorSelection: { residentKey: "required", userVerification: "required" },
  });

  await deps.db.posPasskeyInvite.update({ where: { id: invite.id }, data: { challenge: options.challenge } });

  return options;
}

export async function finishRegistration(
  deps: PasskeyDeps,
  {
    token,
    response,
    deviceLabel,
    rp,
    people,
  }: { token: unknown; response: RegistrationResponseJSON; deviceLabel: string | null; rp: RelyingParty; people: PosPeople },
) {
  const now = clock(deps);
  const { invite, person } = await readInvite(deps.db, token, people, now);

  if (!invite.challenge) throw invalidInvite();

  let verification;

  try {
    verification = await lib(deps).verifyRegistrationResponse({
      response,
      expectedChallenge: invite.challenge,
      expectedOrigin: rp.origin,
      expectedRPID: rp.rpID,
      requireUserVerification: true,
    });
  } catch {
    verification = { verified: false as const };
  }

  if (!verification.verified) {
    throw new PosSaleError("passkey_failed", "The passkey couldn't be set up. Try again.");
  }

  const { credential } = verification.registrationInfo;
  const label = typeof deviceLabel === "string" ? deviceLabel.trim().slice(0, 60) || null : null;

  // Use the invite up and save the passkey together: a second try with the same link gets nothing
  const passkey = await deps.db.$transaction(async (tx) => {
    const { count } = await tx.posPasskeyInvite.updateMany({
      where: { id: invite.id, usedAt: null },
      data: { usedAt: now },
    });

    if (count === 0) throw invalidInvite();

    return tx.posPasskey.create({
      data: {
        credentialId: credential.id,
        publicKey: Buffer.from(credential.publicKey),
        counter: credential.counter,
        transports: credential.transports ?? [],
        personKey: person.key,
        personName: person.name,
        deviceLabel: label,
        createdAt: now,
        createdBy: invite.createdBy,
      },
    });
  });

  posLog("passkey.added", { person: person.name, device: label ?? "unnamed" });

  return { person, passkeyId: passkey.id };
}

// ---------------------------------------------------------------------------
// Sign-in
// ---------------------------------------------------------------------------

/** Options for "Sign in with passkey": the phone offers whichever POS passkey it holds. */
export async function startSignIn(deps: PasskeyDeps, { rp }: { rp: RelyingParty }) {
  return lib(deps).generateAuthenticationOptions({ rpID: rp.rpID, userVerification: "required", allowCredentials: [] });
}

export async function finishSignIn(
  deps: PasskeyDeps,
  {
    response,
    expectedChallenge,
    rp,
    people,
  }: { response: AuthenticationResponseJSON; expectedChallenge: string; rp: RelyingParty; people: PosPeople },
) {
  const now = clock(deps);
  const unknown = () =>
    new PosSaleError("passkey_unknown", "This passkey can't sign in to the POS. Ask the owner or a manager for a new invite.");
  const credentialId = typeof response?.id === "string" ? response.id : "";
  const passkey = credentialId
    ? await deps.db.posPasskey.findUnique({ where: { credentialId } })
    : null;

  if (!passkey || passkey.revokedAt) throw unknown();

  const person = personByKey(passkey.personKey, people);

  if (!person) throw unknown();

  let verification;

  try {
    verification = await lib(deps).verifyAuthenticationResponse({
      response,
      expectedChallenge,
      expectedOrigin: rp.origin,
      expectedRPID: rp.rpID,
      requireUserVerification: true,
      credential: {
        id: passkey.credentialId,
        publicKey: new Uint8Array(passkey.publicKey),
        counter: passkey.counter,
        transports: passkey.transports,
      },
    });
  } catch {
    verification = { verified: false as const };
  }

  if (!verification.verified) throw new PosSaleError("passkey_failed", "The passkey didn't check out. Try again.");

  await deps.db.posPasskey.update({
    where: { id: passkey.id },
    data: { counter: verification.authenticationInfo.newCounter, lastUsedAt: now, personName: person.name },
  });

  return { person, passkeyId: passkey.id };
}

// ---------------------------------------------------------------------------
// Devices (owner's Admin)
// ---------------------------------------------------------------------------

/**
 * Everyone who can sign in, with their devices (newest first), then anyone
 * switched off or removed in the Studio who still has devices (active: false;
 * those phones can't sign in, but can still be removed).
 */
export async function listDevices(db: PrismaClient, people: PosPeople) {
  const passkeys = await db.posPasskey.findMany({
    where: { revokedAt: null },
    orderBy: { createdAt: "desc" },
    select: { id: true, personKey: true, personName: true, deviceLabel: true, createdAt: true, lastUsedAt: true },
  });
  const device = (p: (typeof passkeys)[number]) => ({ id: p.id, label: p.deviceLabel, addedAt: p.createdAt, lastUsedAt: p.lastUsedAt });
  const accounts = posAccounts(people);
  const known = new Set(accounts.map((a) => a.key));
  const others = new Map<string, PosPerson>();

  for (const p of passkeys) {
    if (!known.has(p.personKey) && !others.has(p.personKey)) {
      others.set(p.personKey, { key: p.personKey, name: p.personName, role: p.personKey === OWNER_KEY ? "owner" : "staff" });
    }
  }

  return [
    ...accounts.map((person) => ({ person, active: true })),
    ...[...others.values()].map((person) => ({ person, active: false })),
  ].map(({ person, active }) => ({
    person,
    active,
    devices: passkeys.filter((p) => p.personKey === person.key).map(device),
  }));
}

export async function removeDevice(db: PrismaClient, id: string, by: string, now: Date) {
  const { count } = await db.posPasskey.updateMany({
    where: { id, revokedAt: null },
    data: { revokedAt: now, revokedBy: by },
  });

  if (count === 0) throw new PosSaleError("sale_not_found", "That device was already removed");
  posLog("passkey.removed", { device: id, by });
}

/** Whose device this is (removed or not), or null if there's no such device. */
export async function devicePersonKey(db: PrismaClient, id: string): Promise<string | null> {
  const passkey = await db.posPasskey.findUnique({ where: { id }, select: { personKey: true } });

  return passkey?.personKey ?? null;
}

/** For every POS request: is the passkey this session was signed in with still theirs and not removed? */
export async function passkeyIsActive(db: PrismaClient, passkeyId: string, personKey: string) {
  const passkey = await db.posPasskey.findUnique({ where: { id: passkeyId }, select: { personKey: true, revokedAt: true } });

  return Boolean(passkey && !passkey.revokedAt && passkey.personKey === personKey);
}
