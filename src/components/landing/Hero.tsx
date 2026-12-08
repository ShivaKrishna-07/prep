"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useStill, Window } from "./kit";
import { BTN } from "./styles";
import { HeatmapVisual } from "./visuals/Heatmap";

export function Hero() {
  const still = useStill();

  return (
    <section id="top" className="prep-hero relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-10">
        <motion.div
          initial={still ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <p className="mb-6 text-[14px] font-semibold text-muted">For JNTUH and VBIT engineering students</p>
          <h1 className="max-w-[10ch] font-display text-[clamp(3.4rem,7.5vw,6.6rem)] font-medium leading-[0.94] tracking-[-0.055em]">
            Know what to study next.
          </h1>
          <p className="mt-6 max-w-[42ch] text-[17px] leading-7 text-muted sm:text-[18px]">
            Find notes, syllabus topics, past papers, and lectures by subject. See what repeats and make your next study hour count.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/notes" className={BTN.ink}>
              <BookOpen size={17} /> Browse the library
            </Link>
            <a href="#tonight" className={BTN.outline}>
              How Prep helps <ArrowDown size={16} />
            </a>
          </div>
          <p className="mt-5 text-[14px] text-muted">
            Notes, syllabus, and past papers are open without an account.
          </p>
        </motion.div>

        <motion.div
          initial={still ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
          aria-label="Example syllabus heatmap"
        >
          <Window
            url="prep / syllabus / operating systems"
            active="Home"
            className="prep-hero-window h-[350px] sm:h-[410px] lg:h-[430px]"
          >
            <HeatmapVisual page rows={6} />
          </Window>
          <div className="mt-4 flex items-center justify-between gap-4 px-1 text-[13px] text-muted">
            <span>Topics mapped to past-paper questions</span>
            <span className="shrink-0 font-semibold text-foreground">Operating systems</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
