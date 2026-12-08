"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Play, Youtube } from "lucide-react";
import { Reveal, SectionHead } from "./section";
import { AnalyzerVisual } from "./visuals/Analyzer";
import { ChatVisual } from "./visuals/Chat";

const VIDEOS = [
  { title: "Unit 2 · CPU scheduling", length: "18:42" },
  { title: "Unit 3 · Banker's algorithm", length: "24:10" },
  { title: "Unit 4 · Page replacement", length: "21:05" },
];

function Playlist() {
  return (
    <div className="mx-auto flex w-full max-w-[330px] flex-col gap-2">
      <div className="flex items-center gap-3 rounded-[14px] border border-line bg-card p-3 shadow-card">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Youtube size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="eyebrow block text-[9.5px]">For this subject</span>
          <span className="block truncate text-[14px] font-bold tracking-[-0.015em]">Operating Systems playlist</span>
        </span>
        <span className="btn-ink h-8 shrink-0 px-3 text-[12px]">Watch</span>
      </div>
      {VIDEOS.map((video) => (
        <div
          key={video.title}
          className="flex items-center gap-3 rounded-[12px] border border-line bg-card p-2 shadow-card"
        >
          <span className="grid h-10 w-16 shrink-0 place-items-center rounded-[8px] bg-sunken text-muted">
            <Play size={13} fill="currentColor" />
          </span>
          <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold">{video.title}</span>
          <span className="text-[11px] font-semibold tabular-nums text-muted">{video.length}</span>
        </div>
      ))}
    </div>
  );
}

function FeatureCard({
  title,
  text,
  href,
  cta,
  children,
  delay = 0,
}: {
  title: string;
  text: string;
  href: string;
  cta: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <article className="group/card flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-card shadow-card transition-[transform,box-shadow] duration-300 ease-glide hover:-translate-y-1 hover:shadow-hover">
        <div className="flex min-h-[250px] flex-1 items-center justify-center overflow-hidden bg-sunken p-5 sm:p-6">{children}</div>
        <div className="flex flex-col items-start p-6 pt-5">
          <h3 className="font-display text-[25px] font-medium leading-tight tracking-[-0.035em]">{title}</h3>
          <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
          <Link href={href} className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:decoration-foreground">
            {cta} <ArrowRight size={15} className="transition-transform duration-200 group-hover/card:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        eyebrow="In your study toolkit"
        title={<>Useful beyond the <span className="text-muted">study session.</span></>}
        lead="A few focused tools for understanding the material, asking questions, and finding a good explanation."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="Find the questions that repeat"
          text="Compare past papers, including scanned pages, and spot the topics that appear most often."
          href="/analyze"
          cta="Try the PYQ Analyzer"
        >
          <AnalyzerVisual />
        </FeatureCard>
        <FeatureCard
          title="Ask as you study"
          text="A study chatbot is there when a concept needs another explanation."
          href="/chatbot"
          cta="Open the chatbot"
          delay={0.06}
        >
          <ChatVisual />
        </FeatureCard>
        <FeatureCard
          title="Keep lectures close to your notes"
          text="Find a subject playlist beside the material you are already reviewing."
          href="/notes"
          cta="Find your subject"
          delay={0.12}
        >
          <Playlist />
        </FeatureCard>
      </div>
    </section>
  );
}
