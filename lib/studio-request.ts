/**
 * Proof that a request comes from someone signed in to the Sanity Studio.
 *
 * The Studio has no secret of its own to send, so before calling a protected
 * route it creates a small document with the editor's own Sanity login (only
 * project members can write to the dataset) and sends us that document's id.
 * We read it back with our server token: if it exists, is the right type, is
 * fresh and hasn't been used, the caller was a Studio user. Each one works
 * once, and is removed afterwards.
 *
 * The id has a dot (`exportRequests.<uuid>`), so like orders it can't be read
 * without a key and can't be fished out of the public dataset.
 * Same idea as `/api/inventory-adjustment`, which reads its own document type.
 */

export const STUDIO_REQUEST_MAX_AGE_MS = 2 * 60 * 1000;

// Clocks differ a little between the Studio's computer, Sanity and us
const CLOCK_SKEW_MS = 30 * 1000;

interface StudioRequestDoc {
  _id: string;
  _type: string;
  _rev: string;
  _createdAt: string;
  usedAt?: string;
}

interface Patch {
  ifRevisionId(rev: string): Patch;
  set(fields: Record<string, unknown>): Patch;
  commit(): Promise<unknown>;
}

export interface StudioRequestClient {
  getDocument(id: string): Promise<unknown>;
  patch(id: string): Patch;
  delete(id: string): Promise<unknown>;
}

export type StudioRequestResult = { ok: true } | { ok: false; status: 400 | 403; error: string };

const refused = (error: string): StudioRequestResult => ({ ok: false, status: 403, error });

/** Checks and uses up the Studio request `id`, of document type `type`. */
export async function claimStudioRequest(
  client: StudioRequestClient,
  id: unknown,
  { type, now = Date.now() }: { type: string; now?: number }
): Promise<StudioRequestResult> {
  const pattern = new RegExp(`^${type}s\\.[A-Za-z0-9-]{16,64}$`);
  if (typeof id !== "string" || !pattern.test(id)) {
    return { ok: false, status: 400, error: "Missing or invalid request id" };
  }

  const doc = (await client.getDocument(id)) as StudioRequestDoc | undefined;
  if (!doc || doc._type !== type) return refused("Request not found: try again from the Studio");
  if (doc.usedAt) return refused("This request was already used: try again from the Studio");

  const age = now - Date.parse(doc._createdAt);
  if (!(age <= STUDIO_REQUEST_MAX_AGE_MS && age >= -CLOCK_SKEW_MS)) {
    await client.delete(id).catch(() => {});
    return refused("This request has expired: try again from the Studio");
  }

  // Claim it: if two calls race with the same id, only one revision check passes
  try {
    await client.patch(id).ifRevisionId(doc._rev).set({ usedAt: new Date(now).toISOString() }).commit();
  } catch {
    return refused("This request was already used: try again from the Studio");
  }

  await client.delete(id).catch(() => {});
  return { ok: true };
}
