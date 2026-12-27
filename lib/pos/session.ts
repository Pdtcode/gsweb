import crypto from "crypto";

/**
 * POS sign-in is by passkey only (lib/pos/passkeys.ts): no PINs anywhere.
 * Who may sign in comes from Studio → Store Setup → POS: the owner and the
 * staff list, each switchable off. Staff entries are "staff" (sell only),
 * "manager" (refunds, Admin screen, staff phones and their own) or "admin"
 * (the same as the owner under another title).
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

/** owner, admin and manager can refund and use Admin; staff can only sell */
export type PosRole = "owner" | "admin" | "manager" | "staff";
export type PosStaffRole = "staff" | "manager" | "admin";

export const canManage = (role: PosRole | undefined) => role === "owner" || role === "admin" || role === "manager";

/** A role as stored in the Studio; anything unknown is staff */
export const staffRole = (role: string | undefined): PosStaffRole => (role === "admin" || role === "manager" ? role : "staff");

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
  /** "admin": same powers as the owner; "manager": refunds, Admin, staff phones. Default staff. */
  role?: PosStaffRole;
}

export interface PosPeople {
  ownerName: string;
  staff: PosStaffMember[];
}

export const OWNER_KEY = "owner";
const STAFF_PREFIX = "staff-";

/** The role behind a person key, whether they're switched on or not (a key no longer in the Studio counts as staff). */
export function roleOfKey(key: string, people: PosPeople): PosRole {
  if (key === OWNER_KEY) return "owner";
  const member = key.startsWith(STAFF_PREFIX) ? people.staff.find((m) => `${STAFF_PREFIX}${m.key}` === key) : undefined;

  return staffRole(member?.role);
}

/**
 * Whose phones someone may invite or remove in POS Admin → Devices. The owner
 * and admins: everyone's. A manager: staff phones and their own, never the
 * owner's, an admin's or another manager's (else they could invite a phone as
 * someone above them and sign in as them). The Studio's Devices list is not
 * limited by this.
 */
export function canManageDevicesOf(actor: PosPerson, targetKey: string, people: PosPeople): boolean {
  if (actor.role === "owner" || actor.role === "admin") return true;
  if (actor.role !== "manager") return false;

  return targetKey === actor.key || roleOfKey(targetKey, people) === "staff";
}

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
        role: staffRole(member.role),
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
