import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Guards for the private Sanity dataset (docs/system/sanity-privacy.md). These
 * read the source code itself, so a new page or route that would break once
 * the dataset is private, or leak a key to the browser, fails here first.
 */
const ROOT = path.resolve(__dirname, "..");
const DIRS = ["app", "lib", "components", "sanity"];
const SKIP = /(\.test\.tsx?$|[\\/]generated[\\/])/;

function sourceFiles(): Array<{ file: string; text: string }> {
  const out: Array<{ file: string; text: string }> = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);

      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name) && !SKIP.test(full)) {
        out.push({ file: path.relative(ROOT, full), text: fs.readFileSync(full, "utf8") });
      }
    }
  };

  for (const dir of DIRS) walk(path.join(ROOT, dir));

  return out;
}

const files = sourceFiles();

/** The full text of each createClient(...) call, brackets matched. */
function createClientCalls(text: string) {
  const calls: string[] = [];
  let at = text.indexOf("createClient(");

  while (at !== -1) {
    let depth = 0;
    let end = at + "createClient".length;

    for (; end < text.length; end++) {
      if (text[end] === "(") depth++;
      if (text[end] === ")" && --depth === 0) break;
    }

    calls.push(text.slice(at, end + 1));
    at = text.indexOf("createClient(", end);
  }

  return calls;
}

describe("Sanity clients (the dataset is private)", () => {
  it("finds the source files it checks", () => {
    expect(files.length).toBeGreaterThan(50);
    expect(files.some((f) => f.file === path.join("lib", "sanity-read.ts"))).toBe(true);
  });

  it("creates every Sanity client with a key, or through lib/sanity-read", () => {
    const keyless = files
      .filter((f) => f.file !== path.join("lib", "sanity-read.ts"))
      .flatMap((f) => createClientCalls(f.text).filter((call) => !/\btoken\s*:/.test(call)).map(() => f.file));

    expect(keyless, "use sanityReadClient / sanityLiveReadClient from @/lib/sanity-read instead").toEqual([]);
  });

  it("never reads Sanity from the browser, where there is no key", () => {
    const browserReads = files.filter(
      (f) =>
        /^\s*["']use client["']/.test(f.text) &&
        /from\s+["'](@\/sanity\/lib\/client|@\/lib\/sanity-read|@sanity\/client)["']/.test(f.text),
    );

    expect(
      browserReads.map((f) => f.file),
      "fetch through an API route instead",
    ).toEqual([]);
  });

  it("never exposes a Sanity key to the browser", () => {
    const exposed = files.filter((f) => /NEXT_PUBLIC_SANITY_[A-Z_]*TOKEN/.test(f.text));

    expect(exposed.map((f) => f.file)).toEqual([]);
  });

  it("names Sanity orders only through lib/sanity-private-ids, so none land at a public id", () => {
    // `order-<id>` was readable by anyone; orderDocId gives the private `orders.<id>`
    const publicIds = files.filter(
      (f) => f.file !== path.join("lib", "sanity-private-ids.ts") && /(^|[^\w])_id:\s*`order-\$\{|replace\(\s*["'`]order-/m.test(f.text),
    );

    expect(publicIds.map((f) => f.file)).toEqual([]);
  });
});
