import { describe, expect, it } from "vitest";

import { studioGrailToChapter, type StudioGrail } from "@/lib/grails-studio";

const photo = (n: number, width = 640, height = 800) => ({
  url: `https://cdn.sanity.io/images/p/d/photo-${n}.jpg`,
  alt: `Photo ${n}`,
  width,
  height,
});

const grail = (over: Partial<StudioGrail> = {}): StudioGrail => ({
  _id: "grail-crewneck",
  slug: "crewneck",
  title: "First Cut & Sewn",
  quote: "Thank you for supporting my bad habits.",
  description: "A lightweight, oversized crewneck.",
  images: [photo(1), photo(2), photo(3)],
  videoUrl: null,
  videoDescription: null,
  linkUrl: "/store/products/crewneck",
  linkLabel: "Shop the crewneck",
  ...over,
});

describe("a Studio Grail as a homepage chapter", () => {
  it("shows its photos, quote and an on-site link", () => {
    expect(studioGrailToChapter(grail())).toEqual({
      id: "crewneck",
      headline: "First Cut & Sewn",
      quote: "Thank you for supporting my bad habits.",
      intro: "A lightweight, oversized crewneck.",
      link: { href: "/store/products/crewneck", label: "Shop the crewneck", external: false },
      wide: false,
      media: [photo(1), photo(2), photo(3)],
    });
  });

  it("marks links to other sites as external and gives them a default label", () => {
    const chapter = studioGrailToChapter(grail({ linkUrl: "https://soundcloud.com/x", linkLabel: null }));

    expect(chapter.link).toEqual({ href: "https://soundcloud.com/x", label: "Learn more", external: true });
  });

  it("leads with the video, using the first image as its poster and shape", () => {
    const chapter = studioGrailToChapter(
      grail({
        images: [photo(9, 1276, 718)],
        videoUrl: "https://cdn.sanity.io/files/p/d/clip.mp4",
        videoDescription: "Malcolm skating in Tokyo",
      }),
    );

    expect(chapter.media).toEqual([
      {
        videoUrl: "https://cdn.sanity.io/files/p/d/clip.mp4",
        posterUrl: photo(9).url,
        label: "Malcolm skating in Tokyo",
        width: 1276,
        height: 718,
      },
    ]);
    // Wider than tall, so phones show it above the text
    expect(chapter.wide).toBe(true);
  });

  it("describes a video by the title when no description is given", () => {
    const chapter = studioGrailToChapter(grail({ videoUrl: "https://cdn.sanity.io/files/p/d/v.mp4", videoDescription: null }));

    expect(chapter.media[0]).toMatchObject({ label: "First Cut & Sewn" });
  });

  it("uses the document id when there is no slug, and leaves out empty parts", () => {
    const chapter = studioGrailToChapter(grail({ slug: null, quote: null, linkUrl: null }));

    expect(chapter.id).toBe("grail-crewneck");
    expect(chapter.quote).toBeNull();
    expect(chapter.link).toBeNull();
  });
});
