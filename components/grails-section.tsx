import GrailChapterView from "@/components/grail-chapter";
import GrailJoin from "@/components/grail-join";
import GrailNext from "@/components/grail-next";
import GrailVideo from "@/components/grail-video";
import { grailChapters, openerVideo } from "@/lib/grails";
import { studioGrailsQuery, studioGrailToChapter, type StudioGrail } from "@/lib/grails-studio";
import { client } from "@/sanity/lib/client";

// The homepage's Grails section. Chapters come from the Studio (Grails), in
// story order. While the Studio has none yet, the chapters written in
// lib/grails.ts still show.
export default async function GrailsSection() {
  let studioGrails: StudioGrail[] = [];

  try {
    studioGrails = await client.fetch<StudioGrail[]>(studioGrailsQuery);
  } catch (error) {
    console.error("[grails] Couldn't load the Grails from Sanity:", error);
  }

  const chapters = studioGrails.length > 0 ? studioGrails.map(studioGrailToChapter) : grailChapters;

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

      <h2 className="grail-header" id="grails-heading">
        Grails
      </h2>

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
