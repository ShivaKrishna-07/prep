"use client";

import { useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarClock, Check, Flame, GraduationCap, PenLine, PlayCircle, type LucideIcon } from "lucide-react";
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

function Does({ items }: { items: string[] }) {
  const still = useStill();
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {items.map((item, index) => (
        <motion.li
          key={item}
          initial={still ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: still ? 0 : 0.1 + index * 0.07, duration: 0.35, ease: EASE }}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-2 text-[13px] font-semibold shadow-card"
        >
          <Check size={14} strokeWidth={2.5} /> {item}
        </motion.li>
      ))}
    </ul>
  );
}

export function Tonight() {
  const [active, setActive] = useState(0);
  const still = useStill();
  const step = STEPS[active];
  const Visual = step.visual;
  const ChipIcon = step.chip.icon;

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

      <div className="mx-auto mt-12 grid max-w-6xl gap-9 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {STEPS.map((item, index) => (
              <button
                key={item.short}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`group flex min-h-12 min-w-0 items-center gap-3 rounded-[14px] border px-3 py-3 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 sm:px-4 ${
                  active === index
                    ? "border-foreground/20 bg-card text-foreground shadow-card"
                    : "border-transparent text-muted hover:border-line hover:bg-card/70"
                }`}
              >
                <span className={`shrink-0 text-[11px] font-bold tabular-nums ${active === index ? "text-foreground" : "text-faint"}`}>
                  {num(index)}
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] font-semibold sm:text-[14px]">{item.short}</span>
                <ArrowRight size={15} className={`hidden shrink-0 transition-transform sm:block ${active === index ? "translate-x-0.5" : "text-faint group-hover:translate-x-0.5"}`} />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.title}
              initial={still ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-7"
            >
              <h3 className="font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">{step.title}</h3>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-7 text-muted sm:text-base">{step.text}</p>
              <Does key={step.title} items={step.does} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.short}
              initial={still ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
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
    </section>
  );
}
