import type { SanityClient } from "@sanity/client";

import { formatLogLine } from "@/lib/log-line";

/**
 * Private Sanity ids (docs/system/sanity-privacy.md).
 *
 * The production dataset is public on Sanity's free plan, but a document whose
 * id contains a dot is never returned to anonymous visitors. Orders (customer
 * names, emails, addresses) and the drop password therefore live under dotted
 * ids: `orders.<database order id>` and `settings.dropPassword`. The Studio,
 * the server token and webhooks still see them.
 *
 * Orders used to be `order-<id>` (public). `upsertOrderInSanity` moves any it
 * meets, and `movePrivateDocs` moves the rest in one go.
 */
export const orderDocId = (neonOrderId: string) => `orders.${neonOrderId}`;
export const legacyOrderDocId = (neonOrderId: string) => `order-${neonOrderId}`;
export const DROP_PASSWORD_DOC_ID = "settings.dropPassword";

/** The database order id behind a Sanity order id, old or new, draft or not. */
export function neonOrderIdFromDocId(docId: string): string | null {
  const id = docId.replace(/^drafts\./, "");
  const neonId = id.startsWith("orders.") ? id.slice("orders.".length) : id.startsWith("order-") ? id.slice("order-".length) : "";

  return neonId || null;
}

type SanityLike = Pick<SanityClient, "getDocument" | "transaction" | "fetch">;

const SYSTEM_FIELDS = new Set(["_id", "_rev", "_createdAt", "_updatedAt"]);
const fieldsOf = (doc: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(doc).filter(([key]) => !SYSTEM_FIELDS.has(key)));

/**
 * Moves a document (and its open Studio draft) to a new id in one transaction:
 * the copy is created and the old one deleted together, or neither happens.
 * If the new id already exists, fields it lacks are filled from the old copy.
 */
export async function moveDocToId(client: SanityLike, fromId: string, toId: string): Promise<"moved" | "merged" | "none"> {
  const [doc, draft, existing, existingDraft] = await Promise.all([
    client.getDocument(fromId),
    client.getDocument(`drafts.${fromId}`),
    client.getDocument(toId),
    client.getDocument(`drafts.${toId}`),
  ]);

  if (!doc && !draft) return "none";

  const tx = client.transaction();
  const copy = (from: Record<string, unknown>, to: string, exists: boolean) => {
    const fields = fieldsOf(from) as { _type: string } & Record<string, unknown>;

    if (exists) tx.patch(to, (p) => p.setIfMissing(fields));
    else tx.createIfNotExists({ ...fields, _id: to });
  };

  if (doc) {
    copy(doc, toId, Boolean(existing));
    tx.delete(fromId);
  }
  if (draft) {
    copy(draft, `drafts.${toId}`, Boolean(existingDraft));
    tx.delete(`drafts.${fromId}`);
  }
  await tx.commit();

  return existing ? "merged" : "moved";
}

export interface MoveReport {
  public: number;
  moved: number;
  failed: Array<{ id: string; error: string }>;
}

/**
 * The owner's one-off (GET /api/health/sanity/private-ids reports, POST applies):
 * every order and drop password still at a public id moves to its private id.
 * Safe to run again; a failure leaves that document where it was.
 */
export async function movePrivateDocs(client: SanityLike, { apply }: { apply: boolean }) {
  const publicIds = async (type: string) =>
    ((await client.fetch<string[]>(`*[_type == $type]._id`, { type })) ?? []).filter((id) => !id.includes("."));

  const run = async (ids: string[], target: (id: string, index: number) => string): Promise<MoveReport> => {
    const report: MoveReport = { public: ids.length, moved: 0, failed: [] };

    if (!apply) return report;
    for (const [index, id] of ids.entries()) {
      try {
        await moveDocToId(client, id, target(id, index));
        report.moved += 1;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);

        report.failed.push({ id, error: message });
        console.error(formatLogLine("sanity", "private-id-failed", { id, error: message }));
      }
    }

    return report;
  };

  const orders = await run(await publicIds("order"), (id) => orderDocId(neonOrderIdFromDocId(id) ?? id));
  const dropPassword = await run(await publicIds("dropPassword"), (_id, index) =>
    index === 0 ? DROP_PASSWORD_DOC_ID : `${DROP_PASSWORD_DOC_ID}-${index + 1}`,
  );

  console.info(
    formatLogLine("sanity", "private-ids", {
      applied: apply,
      "orders-public": orders.public,
      "orders-moved": orders.moved,
      "drop-password-public": dropPassword.public,
      "drop-password-moved": dropPassword.moved,
      failed: orders.failed.length + dropPassword.failed.length,
    }),
  );

  return { applied: apply, orders, dropPassword };
}
