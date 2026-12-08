"use client";

// The new features as one night, from ten at night to the bus to college. Wide screens: the section stays pinned
// while you scroll, a story-style bar fills step by step (click a step to jump to it), the time of night, a big
// number and the words change on the left, and the live picture on the right turns to the next one inside a frame
// with the highlighter's light running round it. Phones and tablets: a timeline whose line fills as you scroll;
// each step lights up and plays its picture when it comes into view.
import { useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { CalendarClock, Check, Flame, GraduationCap, Moon, PenLine, PlayCircle, Sunrise, type LucideIcon } from "lucide-react";
import { EASE, Frame, Marker, NewTag, useStill } from "./kit";
import { SectionHead } from "./section";
import { HeatmapVisual } from "./visuals/Heatmap";
import { PlanVisual } from "./visuals/Plan";
import { MinuteVisual } from "./visuals/Minute";
import { MarkVisual } from "./visuals/MarkAnswer";
import { ProfVisual } from "./visuals/Prof";

type Step = {
  /** The label under the progress bar */
  short: string;
  /** The time of night it happens */
  clock: string;
  title: string;
  text: string;
  /** What it does, as chips */
  does: string[];
  /** The note floating by the picture */
  chip: { icon: LucideIcon; text: string };
  visual: ComponentType;
};

const STEPS: Step[] = [
  {
    short: "Heatmap",
    clock: "10:04 PM",
    title: "The syllabus lights up",
    text: "Open a subject, and the syllabus lights up. The hotter the topic, the more often it comes in the exam.",
    does: ["Every topic", "The last 8 papers", "Hottest first"],
    chip: { icon: Flame, text: "Asked in 7 of the last 8" },
    visual: HeatmapVisual,
  },
  {
    short: "Tonight's plan",
    clock: "10:10 PM",
    title: "Five hours, planned",
    text: "Tell Prep you have five hours. It plans them, biggest marks first, and shows how much of the paper you've covered.",
    does: ["Biggest marks first", "Part A and Part B", "Paper covered"],
    chip: { icon: CalendarClock, text: "73% of the paper covered" },
    visual: PlanVisual,
  },
  {
    short: "The minute",
    clock: "11:40 PM",
    title: "Three minutes, not three hours",
    text: "Stuck on a question? Prep plays the three minutes of a lecture that explain it. Not the three hours.",
    does: ["Your question", "The right lecture", "The right minute"],
    chip: { icon: PlayCircle, text: "Plays from 1:42:10" },
    visual: MinuteVisual,
  },
  {
    short: "Marking",
    clock: "1:30 AM",
    title: "Snap it. Get it marked.",
    text: "Write an answer on paper and snap a photo. Prep marks it like your examiner, and shows what's missing.",
    does: ["A photo of your answer", "Marked like the examiner", "What's missing"],
    chip: { icon: PenLine, text: "6/10 · add the diagram" },
    visual: MarkVisual,
  },
  {
    short: "Prof Mode",
    clock: "8:30 AM",
    title: "Prof Mode asks out loud",
    text: "On the way to college, Prof Mode asks you the likely questions out loud, so you know you're ready.",
    does: ["Out loud", "The likely questions", "On the way"],
    chip: { icon: GraduationCap, text: "You're ready" },
    visual: ProfVisual,
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

function Does({ items, play = true }: { items: string[]; play?: boolean }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {items.map((d, k) => (
        <motion.li
          key={d}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={play ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ delay: 0.25 + k * 0.08, type: "spring", stiffness: 380, damping: 24 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 text-[14px] font-bold shadow-card"
        >
          <Check size={14} strokeWidth={3} /> {d}
        </motion.li>
      ))}
    </ul>
  );
}

function Clock({ step }: { step: Step }) {
  const Icon = step.clock.endsWith("AM") && step.clock.startsWith("8") ? Sunrise : Moon;
  return (
    <span className="flex items-center gap-2">
      <span className="badge-soft px-3 py-1 text-[12.5px] font-bold">
        <Icon size={13} /> {step.clock}
      </span>
      <NewTag />
    </span>
  );
}

/** One part of the story-style bar: fills while its step is on screen */
function Segment({ i, progress, active, label, onPick }: { i: number; progress: MotionValue<number>; active: boolean; label: string; onPick: () => void }) {
  const fill = useTransform(progress, (p) => Math.min(1, Math.max(0, p * STEPS.length - i)));
  return (
    <button type="button" onClick={onPick} className="group flex min-w-0 flex-1 cursor-pointer flex-col gap-3 text-left focus-visible:outline-none">
      <span className="relative h-1.5 overflow-hidden rounded-full bg-line">
        <motion.span style={{ scaleX: fill }} className="absolute inset-0 origin-left rounded-full bg-foreground" />
      </span>
      <span className={`flex items-center gap-2 text-[14px] font-bold transition-colors duration-300 ${active ? "text-foreground" : "text-faint group-hover:text-muted"}`}>
        <span className="tabular-nums">{num(i)}</span> <span className="truncate">{label}</span>
      </span>
    </button>
  );
}

/** Wide screens: pinned while you scroll through the five steps */
function Pinned() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length)))));
  const step = STEPS[active];
  const Visual = step.visual;
  const ChipIcon = step.chip.icon;

  // Jump to the start of a step
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / STEPS.length) * (el.offsetHeight - window.innerHeight) + 4, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div ref={ref} className="relative mx-auto hidden max-w-6xl lg:block" style={{ height: `${STEPS.length * 95}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 pt-16">
        <div className="flex gap-4">
          {STEPS.map((s, i) => (
            <Segment key={s.title} i={i} progress={scrollYProgress} active={i === active} label={s.short} onPick={() => go(i)} />
          ))}
        </div>

        {/* A fixed height, so the progress bar above stays put while steps of different heights swap */}
        <div className="grid min-h-[520px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-14">
          {/* The words */}
          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={still ? false : { opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Clock step={step} />
                <div className="mt-5 flex items-end gap-2">
                  <span className="pr-2 text-[120px] font-extrabold leading-[0.85] tracking-[-0.07em] tabular-nums">
                    <Marker on delay={0.2}>
                      {num(active)}
                    </Marker>
                  </span>
                  <span className="mb-2 text-lg font-extrabold tabular-nums text-faint">/ {num(STEPS.length - 1)}</span>
                </div>
                <h3 className="mt-6 text-balance text-[40px] font-extrabold leading-[1.05] tracking-[-0.04em]">{step.title}</h3>
                <p className="mt-3 max-w-md text-pretty text-lg leading-relaxed text-muted">{step.text}</p>
                <Does items={step.does} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* The picture */}
          <div className="fit-short relative isolate [perspective:1400px]">
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-full opacity-90 blur-3xl dark:opacity-25" style={{ background: "radial-gradient(closest-side, rgb(var(--marker-soft)), transparent)" }} />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={still ? false : { opacity: 0, rotateY: -12, x: 50, scale: 0.95, filter: "blur(8px)" }}
                animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, rotateY: 12, x: -50, scale: 0.95, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Frame>
                  <Visual />
                </Frame>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={still ? false : { opacity: 0, scale: 0.6, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ delay: 0.35, type: "spring", stiffness: 320, damping: 20 }}
                className="absolute -right-5 -top-6 z-10 flex items-center gap-2.5 rounded-[16px] border border-line bg-card py-2 pl-2 pr-4 shadow-lift"
              >
                <span className="grid size-9 place-items-center rounded-[11px] bg-primary text-primary-foreground">
                  <ChipIcon size={17} strokeWidth={2} />
                </span>
                <span className="text-[14px] font-extrabold">{step.chip.text}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phones and tablets: one step of the timeline; its picture plays when it comes into view */
function TimelineStep({ step, i }: { step: Step; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  const V = step.visual;
  return (
    <li ref={ref} className="relative pl-14">
      <span
        className={`absolute left-0 top-0 z-10 grid size-10 place-items-center rounded-full text-sm font-extrabold tabular-nums transition-all duration-500 ${
          seen ? "bg-primary text-primary-foreground ring-[6px] ring-marker/40" : "border border-line bg-card text-faint"
        }`}
      >
        {num(i)}
      </span>
      <Clock step={step} />
      <h3 className="mt-3 text-[28px] font-extrabold leading-tight tracking-[-0.035em]">{step.title}</h3>
      <p className="mt-2 text-pretty text-muted">{step.text}</p>
      <Does items={step.does} play={seen} />
      {/* The picture uses the full width; the timeline's line runs behind it */}
      <div className="relative -ml-14 mt-6">
        <Frame inner="p-3 sm:p-5">
          <V />
        </Frame>
      </div>
    </li>
  );
}

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  return (
    <div className="relative mx-auto mt-14 max-w-2xl lg:hidden">
      <span aria-hidden className="absolute bottom-0 left-5 top-0 w-0.5 -translate-x-1/2 rounded-full bg-line" />
      <motion.span aria-hidden style={{ scaleY: scrollYProgress, x: "-50%" }} className="absolute bottom-0 left-5 top-0 w-0.5 origin-top rounded-full bg-foreground" />
      <ol ref={ref} className="flex flex-col gap-16">
        {STEPS.map((s, i) => (
          <TimelineStep key={s.title} step={s} i={i} />
        ))}
      </ol>
    </div>
  );
}

export function Tonight() {
  return (
    <section id="tonight" className="scroll-mt-16 px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHead
        eyebrow="New in Prep"
        title={
          <>
            The night before, <Marker>sorted.</Marker>
          </>
        }
        lead="Five new features that take you from ten at night to the exam hall, knowing what's coming."
      />
      <Pinned />
      <Timeline />
    </section>
  );
}
