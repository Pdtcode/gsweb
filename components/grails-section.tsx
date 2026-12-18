import Image from "next/image";

import GrailChapterView from "@/components/grail-chapter";
import GrailJoin from "@/components/grail-join";
import GrailNext from "@/components/grail-next";
import GrailVideo from "@/components/grail-video";
import { openerVideo } from "@/lib/grails";
import { studioGrailsQuery, studioGrailToChapter, type StudioGrail } from "@/lib/grails-studio";
import { client } from "@/sanity/lib/client";

// The homepage's Grails section. Chapters come from the Studio (Grails), in
// story order. If Sanity can't be reached, the section shows without them and
// the page tries again on its next refresh.
export default async function GrailsSection() {
  let studioGrails: StudioGrail[] = [];

  try {
    studioGrails = await client.fetch<StudioGrail[]>(studioGrailsQuery);
  } catch (error) {
    console.error("[grails] Couldn't load the Grails from Sanity:", error);
  }

  const chapters = studioGrails.map(studioGrailToChapter);

  return (
    <section aria-labelledby="grails-heading" className="grails">
      <div className="grail-opener">
        <div className="grail-opener-video">
          <GrailVideo
            decorative
            label={openerVideo.label}
            poster={openerVideo.posterUrl}
            src={openerVideo.videoUrl}
          />
        </div>
        <div className="grail-opener-copy">
          <p className="grail-opener-statement">Not a commodity.</p>
          <p className="grail-opener-line">Seek until you find.</p>
        </div>
      </div>

      {/* Logo 4 in place of the word; the alt text keeps the heading readable */}
      <h2 className="grail-header" id="grails-heading">
        <Image
          alt="Grails"
          className="grail-header-logo"
          height={1080}
          src="/01 Logo Exports/Logo 4/02 white/GS-04-White.svg"
          width={1080}
        />
      </h2>
      {/* Chapters run in story order, from "Position in the story" in the Studio */}

      {chapters.map((chapter, index) => (
        <GrailChapterView
          key={chapter.id}
          chapter={chapter}
          flip={index % 2 === 1}
          number={index + 1}
        />
      ))}

      <GrailNext />
      <GrailJoin />
    </section>
  );
}
