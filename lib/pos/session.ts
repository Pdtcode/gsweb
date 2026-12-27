import crypto from "crypto";

/**
 * POS sign-in is by passkey only (lib/pos/passkeys.ts): no PINs anywhere.
 * Who may sign in comes from Studio → Store Setup → POS: the owner and the
 * staff list, each switchable off. Staff entries are "staff" (sell only) or
 * "admin" (like the owner: refunds, Admin screen, devices).
 *
 * The cookie holds an expiry, who signed in, which passkey they used and a
 * signature over those. lib/pos/http.ts also checks the passkey hasn't been
 * removed, so removing a device in Admin signs that phone out, and switching
 * someone off in the Studio signs them out everywhere.
 */
export const POS_SESSION_COOKIE = "pos_session";
export const POS_SESSION_HOURS = 12;
/** Holds the passkey sign-in challenge between "options" and "verify" */
export const POS_CHALLENGE_COOKIE = "pos_passkey_challenge";
export const POS_CHALLENGE_MINUTES = 5;

/** owner and admin can refund and use Admin; staff can only sell */
export type PosRole = "owner" | "admin" | "staff";

export const canManage = (role: PosRole | undefined) => role === "owner" || role === "admin";

export interface PosPerson {
  /** "owner", or "staff-<Studio key>" */
  key: string;
  name: string;
  role: PosRole;
}

export interface PosStaffMember {
  key: string;
  name: string;
  active: boolean;
  /** "admin": same powers as the owner, under their own name. Default staff. */
  role?: "staff" | "admin";
}

export interface PosPeople {
  ownerName: string;
  staff: PosStaffMember[];
}

export const OWNER_KEY = "owner";
const STAFF_PREFIX = "staff-";

const hmac = (secret: string, value: string) => crypto.createHmac("sha256", secret).update(value).digest("hex");

/** Everyone who can sign in right now. */
export function posAccounts(people: PosPeople): PosPerson[] {
  return [
    { key: OWNER_KEY, name: people.ownerName || "Owner", role: "owner" },
    ...people.staff
      .filter((member) => member.active && member.key)
      .map((member) => ({
        key: `${STAFF_PREFIX}${member.key}`,
        name: member.name || "Staff",
        role: member.role === "admin" ? ("admin" as const) : ("staff" as const),
      })),
  ];
}

/** The person with this key, if they can sign in now. */
export function personByKey(key: string, people: PosPeople): PosPerson | null {
  return (key && posAccounts(people).find((person) => person.key === key)) || null;
}

const sessionSignature = (secret: string, exp: string, key: string, passkeyId: string) =>
  hmac(secret, `pos-session:v2:${exp}:${key}:${passkeyId}`);

export function createSessionToken(who: PosPerson, passkeyId: string, secret: string, expiresAt: Date): string {
  if (!passkeyId || passkeyId.includes(".") || who.key.includes(".")) throw new Error("Bad session");
  const exp = String(expiresAt.getTime());

  return `${exp}.${who.key}.${passkeyId}.${sessionSignature(secret, exp, who.key, passkeyId)}`;
}

/** Who is signed in with this cookie (as the Studio has them now) and with which passkey; null if nobody. */
export function verifySessionToken(
  token: string | undefined,
  people: PosPeople,
  secret: string,
  now: Date,
): { person: PosPerson; passkeyId: string } | null {
  if (!token) return null;

  const [exp, key, passkeyId, sig, ...rest] = token.split(".");

  if (!exp || !key || !passkeyId || !sig || rest.length > 0 || !/^\d+$/.test(exp)) return null;
  if (Number(exp) <= now.getTime()) return null;
  if (!safeEqual(sig, sessionSignature(secret, exp, key, passkeyId))) return null;

  const person = personByKey(key, people);

  return person ? { person, passkeyId } : null;
}

export function signChallengeCookie(challenge: string, secret: string, expiresAt: Date): string {
  const exp = String(expiresAt.getTime());

  return `${exp}.${challenge}.${hmac(secret, `pos-challenge:${exp}:${challenge}`)}`;
}

export function readChallengeCookie(cookie: string | undefined, secret: string, now: Date): string | null {
  if (!cookie) return null;

  const [exp, challenge, sig, ...rest] = cookie.split(".");

  if (!exp || !challenge || !sig || rest.length > 0 || !/^\d+$/.test(exp) || Number(exp) <= now.getTime()) return null;

  return safeEqual(sig, hmac(secret, `pos-challenge:${exp}:${challenge}`)) ? challenge : null;
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return left.length === right.length && crypto.timingSafeEqual(left, right);
}
