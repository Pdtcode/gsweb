import type { GrailChapter, GrailImage } from "@/lib/grails";

// The homepage's Grails chapters, edited in the Studio (Grails, type "project").
// Chapters run in story order: the "Position in the story" field, lowest first.

export interface StudioGrail {
  _id: string;
  slug: string | null;
  title: string;
  quote: string | null;
  description: string;
  images: GrailImage[];
  videoUrl: string | null;
  videoDescription: string | null;
  linkUrl: string | null;
  linkLabel: string | null;
}

export const studioGrailsQuery = `*[_type == "project" && isActive != false && count(images) > 0]
  | order(coalesce(order, 9999) asc, date desc){
  _id,
  "slug": slug.current,
  title,
  quote,
  description,
  "images": images[defined(asset)]{
    alt,
    "url": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  "videoUrl": video.asset->url,
  videoDescription,
  linkUrl,
  linkLabel
}`;

export function studioGrailToChapter(grail: StudioGrail): GrailChapter {
  // A video leads the chapter; the first image is its poster and gives its shape
  const lead = grail.images[0];
  const media: GrailChapter["media"] = grail.videoUrl
    ? [
        {
          videoUrl: grail.videoUrl,
          posterUrl: lead?.url ?? null,
          label: grail.videoDescription || grail.title,
          width: lead?.width ?? 9,
          height: lead?.height ?? 16,
        },
      ]
    : grail.images;
  const first = media[0];

  return {
    id: grail.slug || grail._id,
    headline: grail.title,
    quote: grail.quote || null,
    intro: grail.description,
    link: grail.linkUrl
      ? {
          href: grail.linkUrl,
          label: grail.linkLabel || "Learn more",
          external: /^https?:\/\//.test(grail.linkUrl),
        }
      : null,
    // Wider than tall: on phones it sits above the text instead of filling the screen
    wide: first ? first.width > first.height : false,
    media,
  };
}
