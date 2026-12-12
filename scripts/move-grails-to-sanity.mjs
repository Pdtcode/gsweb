// One-off (2026-12-12): copies the Grails chapters written in lib/grails.ts,
// with their photos and videos from public/grails, into Sanity as "project"
// documents, so they can be edited in the Studio (Grails).
//
//   node --env-file=.env scripts/move-grails-to-sanity.mjs --dry   # list only
//   node --env-file=.env scripts/move-grails-to-sanity.mjs        # upload
//
// Uses createIfNotExists with fixed ids (grail-<chapter id>), so running it
// again never overwrites entries that were edited in the Studio since.
import { createReadStream } from "node:fs";
import path from "node:path";

import { createClient } from "@sanity/client";

import { grailChapters } from "../lib/grails.ts";

const dry = process.argv.includes("--dry");
const token = process.env.SANITY_API_TOKEN;

if (!token && !dry) throw new Error("SANITY_API_TOKEN is not set");

const client = createClient({
  projectId: "arbp7h2s",
  dataset: "production",
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

const isVideo = (media) => "videoUrl" in media;
const publicFile = (url) => path.join(process.cwd(), "public", url);

async function upload(kind, url) {
  if (dry) return `dry-${kind}-${path.basename(url)}`;
  const asset = await client.assets.upload(kind, createReadStream(publicFile(url)), { filename: path.basename(url) });

  return asset._id;
}

const imageRef = (assetId, alt, key) => ({
  _type: "image",
  _key: key,
  alt,
  asset: { _type: "reference", _ref: assetId },
});

for (const [index, chapter] of grailChapters.entries()) {
  const lead = chapter.media[0];
  let images;
  let video;
  let videoDescription;

  if (isVideo(lead)) {
    if (!lead.posterUrl) throw new Error(`${chapter.id}: a video chapter needs a poster`);
    images = [imageRef(await upload("image", lead.posterUrl), lead.label, "poster")];
    video = { _type: "file", asset: { _type: "reference", _ref: await upload("file", lead.videoUrl) } };
    videoDescription = lead.label;
  } else {
    images = [];
    for (const [n, item] of chapter.media.entries()) {
      if (isVideo(item)) continue;
      images.push(imageRef(await upload("image", item.url), item.alt, `photo${n}`));
    }
  }

  const doc = {
    _id: `grail-${chapter.id}`,
    _type: "project",
    title: chapter.headline,
    slug: { _type: "slug", current: chapter.id },
    order: (index + 1) * 10,
    ...(chapter.quote ? { quote: chapter.quote } : {}),
    description: chapter.intro ?? "",
    images,
    ...(video ? { video, videoDescription } : {}),
    ...(chapter.link ? { linkUrl: chapter.link.href, linkLabel: chapter.link.label } : {}),
    isActive: true,
  };

  if (dry) {
    console.log(JSON.stringify({ ...doc, images: images.map((i) => i.asset._ref) }));
  } else {
    await client.createIfNotExists(doc);
    console.log(`✓ ${doc._id} (#${doc.order}, ${images.length} image(s)${video ? " + video" : ""})`);
  }
}
