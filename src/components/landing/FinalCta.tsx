"use client";

// The last word, as the film ends: the mark springs open, the wordmark slides out beside it, "Know your exam."
// rises with the highlighter on "exam", the app's own line settles underneath, then the two actions.
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { EASE, Mark, Marker, useStill } from "./kit";
import { BTN } from "./styles";

const WORDS = ["Know", "your"];

export function FinalCta() {
  const still = useStill();
  const view = { once: true, margin: "-100px" } as const;
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-[120px] dark:opacity-30" style={{ background: "radial-gradient(closest-side, rgb(var(--marker-soft)), transparent)" }} />
      </div>
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex items-center gap-4">
          <motion.span initial={still ? false : { scale: 0.3, rotate: -12 }} whileInView={{ scale: 1, rotate: 0 }} viewport={view} transition={{ type: "spring", stiffness: 210, damping: 11 }}>
            <Mark size={64} className="shadow-lift" />
          </motion.span>
          <motion.span
            className="text-[52px] font-extrabold leading-none tracking-[-0.045em]"
            initial={still ? false : { opacity: 0, x: -24, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={view}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
          >
            Prep
          </motion.span>
        </div>

        <h2 className="mt-10 flex flex-wrap justify-center gap-x-[0.24em] text-[60px] font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-[96px] md:text-[128px]">
          {WORDS.map((w, i) => (
            <motion.span key={w} className="inline-block" initial={still ? false : { opacity: 0, y: 40, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={view} transition={{ duration: 0.8, delay: 0.4 + i * 0.08, ease: EASE }}>
              {w}
            </motion.span>
          ))}
          <motion.span className="inline-block" initial={still ? false : { opacity: 0, y: 40, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={view} transition={{ duration: 0.8, delay: 0.56, ease: EASE }}>
            <Marker delay={1.1}>exam.</Marker>
          </motion.span>
        </h2>
        <motion.p className="mt-6 text-[22px] font-semibold tracking-[-0.02em] text-muted sm:text-[26px]" initial={still ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.7, delay: 1.2, ease: EASE }}>
          Explore. Learn. Ace.
        </motion.p>

        <motion.div className="mt-10 flex flex-col items-center gap-3 sm:flex-row" initial={still ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.7, delay: 1.35, ease: EASE }}>
          <Link href="/sign-up" className={BTN.ink}>
            Get started <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link href="/notes" className={BTN.outline}>
            Open the library
          </Link>
        </motion.div>
        <Link href="/demo" className="group mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-muted transition-colors hover:text-foreground">
          <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 ease-spring group-hover:scale-110">
            <Play size={10} fill="currentColor" className="ml-px" />
          </span>
          Or see Prep in action first
        </Link>
      </div>
    </section>
  );
}
