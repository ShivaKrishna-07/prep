// Prep's quick product overview, in a frame. Only its poster loads until someone presses play.
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { VIDEO } from "./content";
import { Marker } from "./kit";
import { Reveal, SectionHead } from "./section";

export function VideoOverview() {
  return (
    <section id="video" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        eyebrow="Prep in a minute"
        title={
          <>
            From study time to <Marker>a clear plan.</Marker>
          </>
        }
      />
      <Reveal className="relative mx-auto mt-14 max-w-5xl">
        {/* A warm light behind the frame */}
        <div aria-hidden className="absolute -inset-8 rounded-[48px] opacity-90 blur-2xl dark:opacity-30" style={{ background: "radial-gradient(60% 60% at 50% 50%, rgb(var(--marker-soft)), transparent 70%)" }} />
        <div className="relative rounded-[30px] border border-line bg-card p-2 shadow-lift sm:p-2.5">
          <VideoPlayer src={VIDEO.src} poster={VIDEO.poster} big label={`See Prep in action · ${VIDEO.length}`} title="Prep product video" className="aspect-video rounded-[22px]" />
        </div>
      </Reveal>
      <Reveal className="mt-6 flex justify-center">
        <Link href="/demo" className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px] font-semibold text-muted transition-colors hover:text-foreground">
          Open the video on its own page <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </section>
  );
}
