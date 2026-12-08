// Prep's quick product overview. Only its poster loads until someone presses play.
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { VIDEO } from "./content";
import { Marker } from "./kit";
import { Reveal, SectionHead } from "./section";

export function VideoOverview() {
  return (
    <section id="video" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        eyebrow={`Product video · ${VIDEO.length}`}
        title={
          <>
            From study time to <Marker>a clear plan.</Marker>
          </>
        }
        lead="A short walkthrough of the library, study flow, and tools."
      />
      <Reveal className="mx-auto mt-14 max-w-5xl">
        <div className="rounded-[24px] border border-line bg-card p-1.5 shadow-lift sm:rounded-[28px] sm:p-2">
          <VideoPlayer src={VIDEO.src} poster={VIDEO.poster} big label={`See Prep in action · ${VIDEO.length}`} title="Prep product video" className="aspect-video rounded-[22px]" />
        </div>
      </Reveal>
    </section>
  );
}
