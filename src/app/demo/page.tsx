// /demo: the link to share. The product video first, centred and whole on the first screen of any size, sized from the
// viewport (.demo-video in globals.css); a small line above it; the next steps below.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, ListChecks, NotebookPen, Repeat } from "lucide-react";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { VIDEO } from "@/components/landing/content";
import { Calm } from "@/components/landing/kit";
import { BTN } from "@/components/landing/styles";

const TITLE = "See Prep in action";
const DESCRIPTION =
  "A quick tour of Prep's library and study tools: topic patterns, focused planning, lecture moments, answer feedback, and oral revision.";

export const metadata: Metadata = {
  title: `${TITLE} · Prep`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "video.other",
    images: [{ url: VIDEO.poster, width: 1920, height: 1080, alt: "Prep's study library and planning tools" }],
    videos: [{ url: VIDEO.src, width: 1920, height: 1080, type: "video/mp4" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [VIDEO.poster] },
};

const LINKS = [
  { icon: NotebookPen, label: "Notes", href: "/notes" },
  { icon: ListChecks, label: "Syllabus", href: "/syllabus" },
  { icon: FileText, label: "Past papers", href: "/pyqs" },
  { icon: Repeat, label: "PYQ Analyzer", href: "/analyze" },
];

export default function Demo() {
  return (
    <Calm>
      <div className="prep-landing relative overflow-x-clip">
        <Nav base="/" />
        <main>
          {/* The first screen: a short title, then the product video */}
          <section className="demo-stage relative flex flex-col items-center justify-center px-4 pb-5 sm:px-6">
            <div className="relative flex h-16 flex-col items-center justify-end text-center">
              <span className="text-[12px] font-semibold leading-4 text-muted">Prep · product video · {VIDEO.length}</span>
              <h1 className="mt-1.5 text-[28px] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-[34px]">
                See Prep in action.
              </h1>
            </div>
            <div className="demo-video relative mt-5">
              <VideoPlayer src={VIDEO.src} poster={VIDEO.poster} preload="metadata" big label={`Watch Prep · ${VIDEO.length}`} title="Prep product video" className="aspect-video w-full rounded-[18px] shadow-lift ring-1 ring-line sm:rounded-[22px]" />
            </div>
          </section>

          {/* Explore the library */}
          <section className="px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <h2 className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">Start with the subject in front of you.</h2>
              <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
                Find notes, syllabus, and past papers for your university, branch, and subject, then use Prep&apos;s tools to plan what to study next.
              </p>
              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                <Link href="/sign-up" className={BTN.ink}>
                  Get started <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link href="/#tonight" className={BTN.outline}>
                  See every feature
                </Link>
              </div>
              <p className="mt-10 text-[14px] font-semibold text-muted">Or open the library now, no account needed</p>
              <div className="mt-4 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
                {LINKS.map((l) => {
                  const Icon = l.icon;
                  return (
                    <Link key={l.label} href={l.href} className="surface-link group flex items-center gap-3 rounded-[16px] p-3 text-left">
                      <span className="icon-box size-10 rounded-[11px] group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon size={18} strokeWidth={1.9} />
                      </span>
                      <span className="text-[15px] font-bold tracking-[-0.02em]">{l.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
        <Footer base="/" />
      </div>
    </Calm>
  );
}
