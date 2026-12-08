"use client";

// Tonight's plan, from the film's Plan scene: "I have 5 hours" typed into Prep, five hours dropping in biggest
// marks first, then a card showing how much of the paper that covers on the JNTUH pattern (Part A's ten 1-mark
// parts, Part B's five either/or pairs), filling as each hour is ticked off.
import { motion } from "framer-motion";
import { ArrowUp, Check, Sparkles } from "lucide-react";
import { Count, EASE, Marker, POP, useBeats, useTyped } from "../kit";

const ASK = "I have 5 hours";
const HOURS = [
  { time: "10 PM", topic: "Banker's algorithm", unit: "Unit 3", marks: 12 },
  { time: "11 PM", topic: "CPU scheduling", unit: "Unit 2", marks: 12 },
  { time: "12 AM", topic: "Paging & replacement", unit: "Units 3–4", marks: 10 },
  { time: "1 AM", topic: "Semaphores", unit: "Unit 2", marks: 10 },
  { time: "2 AM", topic: "Part A answers", unit: "All units", marks: 6 },
];
const TOTAL = 60;
/** What each ticked hour fills on the paper: Part A parts (a–j) and Part B pairs */
const FILLS = [
  { a: [0, 1], b: [2] },
  { a: [2, 3], b: [1] },
  { a: [], b: [3] },
  { a: [], b: [0] },
];
const PAIRS = ["Q2/3", "Q4/5", "Q6/7", "Q8/9", "Q10/11"];
const pct = (v: number) => `${Math.round(v)}%`;

// Type, send, the hours, the card, four ticks (it rests on the last), fade
const BEATS = [1300, 500, 1100, 700, 650, 650, 650, 3200, 450] as const;

export function PlanVisual() {
  const { ref, beat, loop, still } = useBeats(BEATS, 7);
  return (
    <div ref={ref}>
      <motion.div key={loop} initial={{ opacity: 0 }} animate={{ opacity: beat === 8 ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <Scene beat={beat} still={still} />
      </motion.div>
    </div>
  );
}

function Scene({ beat, still }: { beat: number; still: boolean }) {
  const n = useTyped(ASK, beat === 0, beat > 0 || still, 70);
  const sent = beat >= 1;
  const listed = beat >= 2;
  const card = beat >= 3;
  const ticked = Math.max(0, Math.min(4, beat - 3));
  const done = (i: number) => i < ticked;
  const marks = HOURS.slice(0, ticked).reduce((s, h) => s + h.marks, 0);
  const filledA = new Set(FILLS.slice(0, ticked).flatMap((f) => f.a));
  const filledB = new Set(FILLS.slice(0, ticked).flatMap((f) => f.b));

  return (
    <div className="flex flex-col gap-4">
      {/* The ask */}
      <div className="flex h-14 items-center gap-3 rounded-[16px] border border-line bg-card pl-4 pr-2 shadow-card">
        <Sparkles size={18} strokeWidth={1.9} className="shrink-0" />
        <span className={`min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.015em] sm:text-base ${n ? "text-foreground" : "text-faint"}`}>
          {n === 0 ? (
            "Ask Prep anything…"
          ) : n < 7 ? (
            ASK.slice(0, n)
          ) : (
            <>
              {"I have "}
              <Marker on={n >= ASK.length} delay={0.05}>
                {ASK.slice(7, n)}
              </Marker>
            </>
          )}
          {n > 0 && n < ASK.length && <span className="ml-0.5 inline-block h-[18px] w-0.5 translate-y-[3px] animate-pulse bg-foreground" />}
        </span>
        <motion.span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground" animate={{ scale: beat === 1 ? [1, 0.82, 1] : 1 }} transition={{ duration: 0.35 }}>
          <ArrowUp size={18} strokeWidth={2.4} />
        </motion.span>
      </div>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        {/* The five hours */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 px-1">
            <motion.span className="text-[13px] font-bold text-muted" animate={{ opacity: sent ? 1 : 0 }}>
              Your 5 hours
            </motion.span>
            <motion.span className="text-[13px] font-extrabold" animate={{ opacity: listed ? 1 : 0 }}>
              <Marker on={listed} delay={0.5}>
                Biggest marks first
              </Marker>
            </motion.span>
          </div>
          <div className="flex flex-col gap-1.5">
            {HOURS.map((h, i) => (
              <motion.div
                key={h.time}
                className="flex h-11 items-center gap-2.5 rounded-[12px] border border-line bg-card px-2.5 shadow-card"
                initial={{ opacity: 0, y: -16, scale: 0.97 }}
                animate={listed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -16, scale: 0.97 }}
                transition={{ ...POP, delay: listed && beat === 2 ? i * 0.1 : 0 }}
              >
                <motion.span
                  className={`grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200 ${done(i) ? "border-primary bg-primary text-primary-foreground" : "border-line bg-card"}`}
                  animate={{ scale: done(i) && i === ticked - 1 ? [1, 1.25, 1] : 1 }}
                  transition={{ duration: 0.35 }}
                >
                  {done(i) && <Check size={11} strokeWidth={3.4} />}
                </motion.span>
                <span className="w-10 shrink-0 text-[11.5px] font-bold tabular-nums text-muted">{h.time}</span>
                <span className={`min-w-0 flex-1 truncate text-[13px] font-bold tracking-[-0.015em] transition-colors ${done(i) ? "text-muted line-through decoration-2" : ""}`} title={h.unit}>
                  {h.topic}
                </span>
                <span className="badge-ink shrink-0 px-2 text-[10.5px]">{h.marks} marks</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How much of the paper that covers */}
        <motion.div
          className="flex flex-col rounded-[18px] border border-line bg-card p-4 shadow-lift"
          initial={{ opacity: 0, x: 30 }}
          animate={card ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <span className="text-[13px] font-bold text-muted">Paper covered</span>
          <span className="mt-1 text-[52px] font-extrabold leading-none tracking-[-0.055em] tabular-nums">
            <Marker on={ticked === 4} delay={0.2}>
              <Count to={(marks / TOTAL) * 100} format={pct} />
            </Marker>
          </span>
          <span className="mt-3 h-2 overflow-hidden rounded-full bg-line">
            <motion.span className="block h-full origin-left rounded-full bg-primary" animate={{ scaleX: marks / TOTAL }} initial={{ scaleX: 0 }} transition={{ duration: 0.5, ease: EASE }} />
          </span>
          <span className="mt-4 text-[11px] font-bold text-muted">Part A · ten 1-mark parts</span>
          <span className="mt-1.5 grid grid-cols-10 gap-1">
            {"abcdefghij".split("").map((c, j) => (
              <span
                key={c}
                className={`grid aspect-square place-items-center rounded-[5px] border text-[9.5px] font-bold transition-colors duration-300 ${filledA.has(j) ? "border-primary bg-primary text-primary-foreground" : "border-line bg-sunken text-faint"}`}
              >
                {c}
              </span>
            ))}
          </span>
          <span className="mt-3 text-[11px] font-bold text-muted">Part B · five 10-mark questions</span>
          <span className="mt-1.5 grid grid-cols-5 gap-1">
            {PAIRS.map((q, j) => (
              <motion.span
                key={q}
                className={`grid h-7 place-items-center rounded-[7px] border text-[9.5px] font-bold transition-colors duration-300 ${filledB.has(j) ? "border-primary bg-primary text-primary-foreground" : "border-line bg-sunken text-muted"}`}
                animate={{ scale: filledB.has(j) && FILLS[ticked - 1]?.b.includes(j) ? [1, 1.12, 1] : 1 }}
                transition={{ duration: 0.35 }}
              >
                {q}
              </motion.span>
            ))}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
