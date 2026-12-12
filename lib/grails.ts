// Types for the homepage's Grails section, and its opening video. The chapters
// themselves are edited in the Studio (Grails) and loaded by
// lib/grails-studio.ts.

export interface GrailImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface GrailVideoMedia {
  videoUrl: string;
  posterUrl?: string | null;
  label: string;
  width: number;
  height: number;
}

export type GrailMedia = GrailImage | GrailVideoMedia;

export interface GrailChapter {
  id: string;
  headline: string;
  quote?: string | null;
  intro?: string | null;
  link?: { href: string; label: string; external?: boolean } | null;
  // Wider than tall: on phones it sits above the text instead of filling the
  // screen, so the sides don't get cropped off.
  wide?: boolean;
  // The first item leads the chapter. Extra photos can be tapped to swap in.
  media: GrailMedia[];
}

// Different scenes from the Tokyo chapter's clip, so the two never repeat
export const openerVideo: GrailVideoMedia = {
  videoUrl: "/grails/malcolm-tokyo-loop.mp4",
  posterUrl: "/grails/malcolm-tokyo-loop.jpg",
  label: "Malcolm skating in Tokyo",
  width: 1276,
  height: 718,
};
