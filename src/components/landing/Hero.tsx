"use client";

// The first screen: the exam ticking closer, the promise in two lines (other apps know your notes, Prep knows your
// exam), the two actions, and Prep at work: Operating Systems' syllabus lighting up in the app's window, tilted
// back, turning a little towards the pointer and settling flat as you scroll. Three notes float beside it with the
// rest of the night: the plan, the marked answer, Prof Mode.
import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, GraduationCap, Play } from "lucide-react";
import { EASE, EdgeLight, Marker, RED, Window, hms, useCountdown, useStill } from "./kit";
import { BTN } from "./styles";
import { HeatmapVisual } from "./visuals/Heatmap";
import { hand } from "./fonts";

const LINE_1 = ["Other", "apps", "know", "your", "notes."];
const LINE_2 = ["Prep", "knows", "your"];

function Word({ text, i, children }: { text?: string; i: number; children?: ReactNode }) {
  const still = useStill();
  return (
    <motion.span
      className="inline-block"
      initial={still ? false : { opacity: 0, y: 36, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay: 0.12 + i * 0.07, ease: EASE }}
    >
      {children ?? text}
    </motion.span>
  );
}

/** The line above the headline: the exam, counting down */
function Countdown() {
  const still = useStill();
  const left = useCountdown(12 * 3600);
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative overflow-hidden rounded-full bg-line p-[1.5px] shadow-[0_12px_34px_rgba(20,20,20,0.08)]"
    >
      <EdgeLight speed={4} size="160%" />
      <div className="relative flex items-center gap-2.5 rounded-full bg-card py-1.5 pl-1.5 pr-4 text-left">
        <span className="badge-ink h-7 gap-1.5 px-3 text-[12px]">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-marker" />
            <span className="relative size-1.5 rounded-full bg-marker" />
          </span>
          Exam in <span className="w-[52px] tabular-nums">{hms(left)}</span>
        </span>
        <span className="text-[13px] font-semibold text-foreground/80">
          Operating Systems<span className="hidden sm:inline"> · Tomorrow, 10:00 AM</span>
        </span>
      </div>
    </motion.div>
  );
}

/** A note floating by the window */
function Float({ children, className, delay, drift }: { children: ReactNode; className: string; delay: number; drift: number }) {
  const still = useStill();
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1, y: still ? 0 : [0, drift, 0] }}
      transition={{ opacity: { delay, duration: 0.6 }, scale: { delay, duration: 0.6, ease: EASE }, y: { delay, duration: 5.5, repeat: Infinity, ease: "easeInOut" } }}
      className={`absolute z-10 hidden items-center gap-3 rounded-[18px] border border-line bg-card p-3 pr-4 shadow-lift lg:flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Tilted back at first, flat as you scroll into it
  const tilt = useTransform(scrollYProgress, [0, 0.45], [16, 0]);
  const lift = useTransform(scrollYProgress, [0, 0.45], [0, -30]);
  // A little turn towards the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const turnY = useSpring(useTransform(px, [-1, 1], [-5, 5]), { stiffness: 80, damping: 20 });
  const turnX = useSpring(useTransform(py, [-1, 1], [3, -3]), { stiffness: 80, damping: 20 });
  const rotateX = useTransform([tilt, turnX], ([a, b]: number[]) => a + b);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36"
      onPointerMove={(e) => {
        if (still) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      {/* Soft lights on the paper: warm from the top left, a paler one on the right */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 -top-48 size-[760px] rounded-full bg-marker-soft opacity-80 blur-[140px] dark:bg-marker/[0.07] dark:opacity-100" />
        <div className="absolute -right-48 top-72 size-[640px] rounded-full bg-[#FFE6C7] opacity-50 blur-[150px] dark:bg-white/[0.03] dark:opacity-100" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <Countdown />

        <h1 className="mt-8 flex flex-col items-center">
          <span className="flex flex-wrap justify-center gap-x-[0.25em] text-[24px] font-semibold leading-tight tracking-[-0.035em] text-muted sm:text-[34px] md:text-[42px]">
            {LINE_1.map((w, i) => (
              <Word key={w} text={w} i={i} />
            ))}
          </span>
          <span className="mt-1 flex flex-wrap justify-center gap-x-[0.24em] text-[56px] font-extrabold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-[86px] md:text-[112px]">
            {LINE_2.map((w, i) => (
              <Word key={w} text={w} i={i + 5} />
            ))}
            <Word i={8}>
              <Marker on delay={still ? 0 : 1.05}>exam.</Marker>
            </Word>
          </span>
        </h1>

        <motion.p
          initial={still ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
          className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
        >
          Notes, syllabus and past papers for your university, your branch and your subject. And AI that finds the questions your exam keeps asking.
        </motion.p>

        <motion.div
          initial={still ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Link href="/sign-up" className={BTN.ink}>
            Get started <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <a href="#video" className={BTN.outline}>
            <Play size={15} fill="currentColor" /> See Prep in action
          </a>
        </motion.div>
        <motion.p initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 1.1 }} className="mt-5 text-[14px] text-muted">
          No account needed to read.{" "}
          <Link href="/notes" className="font-semibold text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground">
            Open the library
          </Link>
        </motion.p>
      </div>

      {/* Prep at work */}
      <div className="relative mx-auto mt-14 max-w-5xl px-4 [perspective:1600px] sm:mt-20 sm:px-8">
        <motion.div
          initial={still ? false : { opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          style={still ? { rotateX: 0, rotateY: 0, y: 0 } : { rotateX, rotateY: turnY, y: lift, transformOrigin: "50% 0%" }}
        >
          <Window url="prep · Operating Systems · Syllabus" active="Home">
            <HeatmapVisual page />
          </Window>
        </motion.div>

        <Float className="-left-6 top-28" delay={1.3} drift={-8}>
          <span className="relative grid size-11 place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" className="stroke-line" />
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset={94.2 * (1 - 0.73)} className="stroke-foreground" />
            </svg>
            <span className="text-[10.5px] font-extrabold tabular-nums">73%</span>
          </span>
          <span className="flex flex-col text-left">
            <span className="text-[14px] font-extrabold">Tonight&apos;s plan</span>
            <span className="text-[12px] text-muted">5 hours · biggest marks first</span>
          </span>
        </Float>
        <Float className="-right-6 top-6" delay={1.5} drift={8}>
          <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
            <GraduationCap size={20} strokeWidth={1.9} />
          </span>
          <span className="flex flex-col text-left">
            <span className="text-[14px] font-extrabold">Prof Mode</span>
            <span className="flex items-center gap-1.5 text-[12px] text-muted">
              <span className="flex h-3 items-center gap-[2px]">
                {[0.5, 1, 0.7, 0.9, 0.4].map((h, i) => (
                  <motion.span
                    key={i}
                    className="w-[3px] rounded-full bg-foreground"
                    style={{ height: 12 }}
                    animate={still ? { scaleY: h } : { scaleY: [0.3, h, 0.4, h * 0.8, 0.3] }}
                    transition={{ duration: 1 + i * 0.12, repeat: Infinity, ease: "easeInOut" }}
                  />
                ))}
              </span>
              Asking you out loud
            </span>
          </span>
        </Float>
        <Float className="-bottom-7 right-14" delay={1.7} drift={-6}>
          <span className={`relative grid h-11 w-14 place-items-center ${hand.className}`} style={{ rotate: "-8deg" }}>
            <svg viewBox="0 0 56 44" className="absolute h-11 w-14" aria-hidden>
              <ellipse cx="28" cy="22" rx="25" ry="18" fill="none" stroke={RED} strokeWidth="2.5" />
            </svg>
            <span className="text-[22px] font-bold leading-none" style={{ color: RED }}>
              6/10
            </span>
          </span>
          <span className="flex flex-col text-left">
            <span className="text-[14px] font-extrabold">Answer marked</span>
            <span className="text-[12px] text-muted">Add the diagram for 2 more</span>
          </span>
        </Float>
        <Float className="-bottom-5 left-16" delay={1.9} drift={6}>
          <span className="icon-box size-11 rounded-[12px]">
            <Play size={17} strokeWidth={1.9} className="ml-0.5" />
          </span>
          <span className="flex flex-col text-left">
            <span className="text-[14px] font-extrabold">Plays from 1:42:10</span>
            <span className="text-[12px] text-muted">3 minutes, not 3 hours</span>
          </span>
        </Float>
      </div>
    </section>
  );
}
