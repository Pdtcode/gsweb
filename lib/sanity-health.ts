import { formatLogLine } from "@/lib/log-line";
import type { ReadTokenSource } from "@/lib/sanity-read";

type Fetcher = { fetch: (query: string) => Promise<unknown> };

export interface SanityPrivacyReport {
  ok: boolean;
  tokenSource: ReadTokenSource;
  /** Published products the website can see (0 means pages would be empty) */
  productsVisible: number;
  /** True when the website's client sees no unpublished drafts */
  draftsHidden: boolean;
  /** Whether orders (or the drop password) can be read with no key at all */
  ordersPublic: boolean | "unknown";
  problems: string[];
}

/**
 * Checks the private-dataset setup (docs/system/sanity-privacy.md):
 * - reader: the website's own read client (key + published perspective)
 * - anonymous: a client with no key, as anyone on the internet would use
 * Logs one line, as info when healthy and as an error otherwise.
 */
export async function checkSanityPrivacy({
  reader,
  anonymous,
  tokenSource,
}: {
  reader: Fetcher;
  anonymous: Fetcher;
  tokenSource: ReadTokenSource;
}): Promise<SanityPrivacyReport> {
  const problems: string[] = [];

  const seen = (await reader.fetch(
    `{"products": count(*[_type == "product"]), "drafts": count(*[_id in path("drafts.**")])}`,
  )) as { products?: number; drafts?: number } | null;
  const productsVisible = seen?.products ?? 0;
  const draftsHidden = (seen?.drafts ?? 0) === 0;

  let ordersPublic: boolean | "unknown";

  try {
    ordersPublic = Number(await anonymous.fetch(`count(*[_type in ["order", "dropPassword"]])`)) > 0;
  } catch (error) {
    ordersPublic = "unknown";
    problems.push(`Couldn't check whether orders are public: ${error instanceof Error ? error.message : String(error)}`);
  }

  if (ordersPublic === true) problems.push(
      "Orders or the drop password can be read without a key: move them to private ids (POST /api/health/sanity/private-ids)",
    );
  if (productsVisible === 0) {
    problems.push("The site sees no products: set SANITY_READ_TOKEN in Netlify (a Viewer token) and redeploy");
  }
  if (!draftsHidden) {
    problems.push("The site can see unpublished drafts: its client must use the published perspective");
  }
  if (tokenSource === "none") problems.push("No Sanity key on the server: set SANITY_READ_TOKEN");

  const ok = problems.length === 0;
  const line = formatLogLine("sanity", "health", {
    ok,
    token: tokenSource,
    products: productsVisible,
    "drafts-hidden": draftsHidden,
    "orders-public": ordersPublic,
  });

  if (ok) console.info(line);
  else console.error(`${line} problems=${JSON.stringify(problems.join("; "))}`);

  return { ok, tokenSource, productsVisible, draftsHidden, ordersPublic, problems };
}
