"use client";

// What Prep already does, as a bento: the PYQ Analyzer finding the most repeated questions, the study chatbot,
// the lecture playlists, the branches and universities, light and dark (try it), and the library's doors, open
// without an account. Each card has its own small live picture.
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { ArrowRight, FileText, ListChecks, Moon, NotebookPen, Play, Repeat, Sun, Youtube, type LucideIcon } from "lucide-react";
import { BRANCHES } from "./content";
import { EASE, Marker, POP, useBeats, useStill } from "./kit";
import { Reveal, SectionHead } from "./section";
import { AnalyzerVisual } from "./visuals/Analyzer";
import { ChatVisual } from "./visuals/Chat";

function Card({ title, text, href, cta, children, className = "", delay = 0 }: { title: string; text: string; href?: string; cta?: string; children: ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="group/card flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-card shadow-card transition-[transform,box-shadow] duration-300 ease-glide hover:-translate-y-1 hover:shadow-hover">
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-sunken to-card p-5 sm:p-6">{children}</div>
        <div className="flex flex-col gap-1.5 p-6 pt-5">
          <h3 className="text-[21px] font-extrabold tracking-[-0.03em]">{title}</h3>
          <p className="text-muted">{text}</p>
          {href && cta && (
            <Link href={href} className="mt-2 inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:decoration-foreground">
              {cta} <ArrowRight size={15} className="transition-transform duration-200 group-hover/card:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </Reveal>
  );
}

const VIDEOS = [
  { title: "Unit 2 · CPU scheduling", length: "18:42" },
  { title: "Unit 3 · Banker's algorithm", length: "24:10" },
  { title: "Unit 4 · Page replacement", length: "21:05" },
];

/** A playlist beside the notes, as the subject page shows it */
function Playlist() {
  const still = useStill();
  return (
    <div className="flex w-full max-w-[320px] flex-col gap-2">
      <div className="flex items-center gap-3 rounded-[14px] border border-line bg-gradient-to-r from-[#EFEBE1]/70 via-card to-card p-3 shadow-card dark:from-sunken">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Youtube size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="eyebrow block text-[9.5px]">Recommended</span>
          <span className="block truncate text-[14px] font-bold tracking-[-0.015em]">Operating Systems playlist</span>
        </span>
        <span className="btn-ink h-8 shrink-0 px-3 text-[12px]">Watch</span>
      </div>
      {VIDEOS.map((v, i) => (
        <motion.div
          key={v.title}
          className="flex items-center gap-3 rounded-[12px] border border-line bg-card p-2 shadow-card"
          initial={still ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: EASE }}
        >
          <span className="relative grid h-10 w-16 shrink-0 place-items-center rounded-[8px] bg-gradient-to-br from-[#EFEBE1] to-[#E2DCCD] dark:from-white/[0.08] dark:to-white/[0.02]">
            <Play size={13} fill="currentColor" className="ml-0.5 text-[#0A0A0A] transition-transform duration-300 group-hover/card:scale-125 dark:text-foreground" />
          </span>
          <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold">{v.title}</span>
          <span className="text-[11px] font-semibold tabular-nums text-muted">{v.length}</span>
        </motion.div>
      ))}
    </div>
  );
}

const SPOT = [1100, 1100, 1100, 1100, 1100, 1100, 1100, 1100, 1100] as const;

/** The nine branches, one lit at a time, and the two universities */
function Branches() {
  const { ref, beat } = useBeats(SPOT, 0);
  const still = useStill();
  return (
    <div ref={ref} className="flex flex-col items-center gap-4">
      <div className="grid grid-cols-3 gap-2">
        {BRANCHES.map((b, i) => (
          <motion.span
            key={b}
            className={`grid h-11 w-[72px] place-items-center rounded-[12px] border text-[14px] font-extrabold shadow-card transition-colors duration-300 ${beat === i ? "border-primary bg-primary text-primary-foreground" : "border-line bg-card"}`}
            initial={still ? false : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...POP, delay: 0.05 + i * 0.05 }}
          >
            {b}
          </motion.span>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[12px] font-bold text-muted">
        Past papers from
        <span className="badge-soft px-2.5 py-0.5 text-[12px] font-bold">JNTUH</span>
        <span className="badge-soft px-2.5 py-0.5 text-[12px] font-bold">VBIT</span>
      </div>
    </div>
  );
}

/** Light or dark, for real: the switch changes the page */
function Theme() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  const page = (isDark: boolean) => (
    <div className={`w-[150px] rounded-[14px] border p-3 shadow-hover ${isDark ? "border-white/10 bg-[#171716] text-[#EEEEEA]" : "border-[#ECECEC] bg-white text-[#0A0A0A]"}`}>
      <div className="flex items-center gap-1.5">
        <span className={`grid size-4 place-items-center rounded-[4px] text-[9px] font-extrabold ${isDark ? "bg-[#EEEEEA] text-[#0D0D0C]" : "bg-[#0A0A0A] text-white"}`}>P</span>
        <span className="text-[11px] font-extrabold tracking-[-0.04em]">Prep</span>
      </div>
      <div className="mt-2 text-[13px] font-extrabold leading-tight tracking-[-0.03em]">
        Know your{" "}
        <span className="rounded-[3px] px-0.5" style={{ background: isDark ? "rgba(255,216,77,0.35)" : "#FFD84D" }}>
          exam.
        </span>
      </div>
      <div className={`mt-2 h-1.5 w-full rounded-full ${isDark ? "bg-white/10" : "bg-[#F0EEE8]"}`} />
      <div className={`mt-1 h-1.5 w-2/3 rounded-full ${isDark ? "bg-white/10" : "bg-[#F0EEE8]"}`} />
    </div>
  );
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative h-[118px] w-[230px]">
        <motion.div className="absolute left-0 top-0" animate={{ zIndex: dark ? 1 : 2, scale: dark ? 0.92 : 1, rotate: -5, y: dark ? 4 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
          {page(false)}
        </motion.div>
        <motion.div className="absolute right-0 top-3" animate={{ zIndex: dark ? 2 : 1, scale: dark ? 1 : 0.92, rotate: 5, y: dark ? 0 : 4 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
          {page(true)}
        </motion.div>
      </div>
      <button
        type="button"
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label={dark ? "Switch to light" : "Switch to dark"}
        className="relative flex h-11 w-[120px] items-center rounded-full border border-line bg-card p-1 shadow-card transition-transform duration-200 ease-spring active:scale-95"
      >
        <motion.span className="absolute top-1 h-9 w-[56px] rounded-full bg-primary" animate={{ left: dark ? 60 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
        <span className={`relative grid h-9 flex-1 place-items-center transition-colors ${dark ? "text-muted" : "text-primary-foreground"}`}>
          <Sun size={16} />
        </span>
        <span className={`relative grid h-9 flex-1 place-items-center transition-colors ${dark ? "text-primary-foreground" : "text-muted"}`}>
          <Moon size={16} />
        </span>
      </button>
    </div>
  );
}

const DOORS: { icon: LucideIcon; title: string; href: string }[] = [
  { icon: NotebookPen, title: "Notes", href: "/notes" },
  { icon: ListChecks, title: "Syllabus", href: "/syllabus" },
  { icon: FileText, title: "Past papers", href: "/pyqs" },
  { icon: Repeat, title: "PYQ Analyzer", href: "/analyze" },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        eyebrow="Already in Prep"
        title={
          <>
            Built for the night before. <span className="text-muted">Useful all semester.</span>
          </>
        }
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
        <Card
          className="md:col-span-2"
          title="Finds the most repeated questions"
          text="Drop in 2 to 10 past papers. Prep reads them, scanned pages too, and AI lists the questions and topics that keep coming back."
          href="/analyze"
          cta="Try the PYQ Analyzer"
        >
          <AnalyzerVisual />
        </Card>
        <Card title="A study chatbot" text="Ask anything, any time. Sign in and your chats are kept." href="/chatbot" cta="Open the chatbot" delay={0.05}>
          <ChatVisual />
        </Card>
        <Card title="Lectures beside your notes" text="A playlist picked for each subject, right next to its notes." href="/notes" cta="Find your subject" delay={0.05}>
          <Playlist />
        </Card>
        <Card title="Your branch, your university" text="Nine branches, CSE to EEE. Past papers from JNTUH and VBIT." delay={0.1}>
          <Branches />
        </Card>
        <Card title="Light or dark" text="Paper white for the day. Dark for 2 AM. Try it." delay={0.15}>
          <Theme />
        </Card>

        {/* The library's doors */}
        <Reveal className="md:col-span-3">
          <div className="flex flex-col gap-6 rounded-[24px] border border-line bg-card p-6 shadow-card sm:p-8 lg:flex-row lg:items-center">
            <div className="lg:max-w-sm">
              <h3 className="text-[26px] font-extrabold leading-tight tracking-[-0.035em]">
                Open it tonight. <Marker>No account needed.</Marker>
              </h3>
              <p className="mt-2 text-muted">Notes, syllabus, past papers and the analyzer open for everyone.</p>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
              {DOORS.map((d) => {
                const Icon = d.icon;
                return (
                  <Link key={d.title} href={d.href} className="surface-link group flex flex-col gap-6 rounded-[16px] p-4">
                    <span className="icon-box size-11 rounded-[12px] group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <span className="flex items-center justify-between gap-2 text-[16px] font-extrabold tracking-[-0.02em]">
                      {d.title}
                      <ArrowRight size={16} className="text-faint transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
