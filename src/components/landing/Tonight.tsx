"use client";

import { useRef, useState, type ComponentType } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { CalendarClock, Check, Flame, GraduationCap, PenLine, PlayCircle, type LucideIcon } from "lucide-react";
import { EASE, Frame, Marker, useStill } from "./kit";
import { SectionHead } from "./section";
import { HeatmapVisual } from "./visuals/Heatmap";
import { PlanVisual } from "./visuals/Plan";
import { MinuteVisual } from "./visuals/Minute";
import { MarkVisual } from "./visuals/MarkAnswer";
import { ProfVisual } from "./visuals/Prof";

type Step = {
  short: string;
  title: string;
  text: string;
  does: string[];
  chip: { icon: LucideIcon; text: string };
  visual: ComponentType;
};

const STEPS: Step[] = [
  {
    short: "Topic map",
    title: "Know where to start.",
    text: "See which syllabus topics appear most often across the past papers you are studying.",
    does: ["Topic frequency", "Past-paper context", "A clearer priority"],
    chip: { icon: Flame, text: "Topics, ranked by recurrence" },
    visual: HeatmapVisual,
  },
  {
    short: "Study plan",
    title: "Make a plan for the time you have.",
    text: "Build a focused schedule around your available study time, syllabus, and exam priorities.",
    does: ["Choose your time", "Prioritize topics", "Track coverage"],
    chip: { icon: CalendarClock, text: "A plan shaped around your exam" },
    visual: PlanVisual,
  },
  {
    short: "Lecture moments",
    title: "Find the part that explains it.",
    text: "Go from a question to a relevant lecture segment, instead of searching through the whole video.",
    does: ["Start with a question", "Find a relevant lecture", "Review the key moment"],
    chip: { icon: PlayCircle, text: "Jump to a useful explanation" },
    visual: MinuteVisual,
  },
  {
    short: "Answer feedback",
    title: "See what your answer could add.",
    text: "Upload a photo of a written answer and review feedback on what is clear and what is missing.",
    does: ["Use a handwritten answer", "Review feedback", "Find the next improvement"],
    chip: { icon: PenLine, text: "Feedback on your written work" },
    visual: MarkVisual,
  },
  {
    short: "Oral practice",
    title: "Practice questions out loud.",
    text: "Use Prof Mode to hear likely questions and practice answering while you are on the move.",
    does: ["Listen to a question", "Practice out loud", "Fit revision into your day"],
    chip: { icon: GraduationCap, text: "Revision that travels with you" },
    visual: ProfVisual,
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

function Does({ items, play = true }: { items: string[]; play?: boolean }) {
  const still = useStill();
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {items.map((item, index) => (
        <motion.li
          key={item}
          initial={still ? false : { opacity: 0, y: 8 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ delay: still ? 0 : 0.1 + index * 0.07, duration: 0.35, ease: EASE }}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-2 text-[13px] font-semibold shadow-card"
        >
          <Check size={14} strokeWidth={2.5} /> {item}
        </motion.li>
      ))}
    </ul>
  );
}

function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(progress * STEPS.length))));
  });

  const step = STEPS[active];
  const Visual = step.visual;
  const ChipIcon = step.chip.icon;

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-10 hidden max-w-6xl lg:block"
      style={{ height: `${STEPS.length * 85}vh` }}
    >
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col justify-center gap-7">
        <div
          role="progressbar"
          aria-label="Study flow"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={active + 1}
          className="h-1 overflow-hidden rounded-full bg-line"
        >
          <motion.span
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="block h-full origin-left rounded-full bg-foreground"
          />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-center gap-10 xl:gap-14">
          <div className="relative min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={still ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="text-sm font-bold text-muted" aria-current="step">
                  {num(active)} <span className="mx-1 text-faint">/ {num(STEPS.length)}</span>
                  <span className="mx-1 text-faint">·</span> {step.short}
                </p>
                <h3 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-7 text-muted sm:text-base">{step.text}</p>
                <Does items={step.does} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={still ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <Frame inner="p-3 sm:p-5">
                  <Visual />
                </Frame>
                <div className="mt-4 flex items-center gap-2.5 text-[13px] font-semibold text-muted">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground">
                    <ChipIcon size={16} strokeWidth={1.9} />
                  </span>
                  {step.chip.text}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineStep({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const still = useStill();
  const Visual = step.visual;

  return (
    <li ref={ref} className="relative pl-12">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 z-10 grid size-8 place-items-center rounded-full text-xs font-bold tabular-nums transition-colors duration-300 ${
          seen ? "bg-foreground text-background" : "border border-line bg-card text-faint"
        }`}
      >
        {num(index)}
      </span>
      <motion.div
        initial={still ? false : { opacity: 0, y: 14 }}
        animate={seen ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <p className="text-sm font-semibold text-muted">{step.short}</p>
        <h3 className="mt-2 text-balance font-display text-[clamp(1.75rem,7vw,2.25rem)] font-medium leading-tight tracking-[-0.04em]">
          {step.title}
        </h3>
        <p className="mt-2 text-pretty leading-7 text-muted">{step.text}</p>
        <Does items={step.does} play={seen} />
        <div className="mt-5">
          <Frame inner="p-3 sm:p-5">
            <Visual />
          </Frame>
        </div>
      </motion.div>
    </li>
  );
}

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <div className="relative mx-auto mt-12 max-w-2xl lg:hidden">
      <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-0.5 -translate-x-1/2 rounded-full bg-line" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: scrollYProgress, x: "-50%" }}
        className="absolute bottom-0 left-4 top-0 w-0.5 origin-top rounded-full bg-foreground"
      />
      <ol ref={ref} className="flex flex-col gap-16">
        {STEPS.map((step, index) => (
          <TimelineStep key={step.short} step={step} index={index} />
        ))}
      </ol>
    </div>
  );
}

export function Tonight() {
  return (
    <section id="tonight" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        eyebrow="A more useful study flow"
        title={
          <>
            From syllabus to <Marker>next step.</Marker>
          </>
        }
        lead="Move from finding what matters to planning, understanding, and practicing it."
      />
      <ScrollStory />
      <Timeline />
    </section>
  );
}
