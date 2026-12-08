"use client";

// Answer marking, from the film's Mark scene: an answer written by hand on ruled paper, snapped as a photo, then
// marked the way an examiner would. Red ticks land beside the points that earn marks, 6/10 is stamped, and the
// red pen asks for the diagram while Prep's card marks the two points that would have earned the rest.
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { BLUE, EASE, GLIDE, Mark, Marker, POP, RED, useBeats, useTyped } from "../kit";
import { hand } from "../fonts";

const LINES = [
  "Q6 (a)  Banker's Algorithm",
  "Deadlock avoidance algorithm.",
  "Checks the system stays",
  "in a safe state.",
  "Need = Max − Allocation",
  "If Need ≤ Available, run it,",
  "then free its resources.",
];
const ALL = LINES.join("");
/** The lines that earn a tick */
const TICKED = [1, 3, 4];
const ROWS: [string, boolean][] = [
  ["Definition", true],
  ["Safe state", true],
  ["Need = Max − Allocation", true],
  ["Diagram", false],
  ["Worked example", false],
];
const BAND = 25;
const TOP = 16;

// Write, snap, ticks, the stamp, what's missing (it rests here), fade
const BEATS = [2300, 700, 1500, 900, 3400, 450] as const;

export function MarkVisual() {
  const { ref, beat, loop, still } = useBeats(BEATS, 4);
  return (
    <div ref={ref}>
      <motion.div key={loop} initial={{ opacity: 0 }} animate={{ opacity: beat === 5 ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <Scene beat={beat} still={still} />
      </motion.div>
    </div>
  );
}

/** A tick drawn by the red pen */
function Tick({ on, delay }: { on: boolean; delay: number }) {
  return (
    <svg width="26" height="26" viewBox="0 0 64 64" className="overflow-visible">
      <motion.path d="M8 34 L25 50 L58 10" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 0.35, delay: on ? delay : 0, ease: GLIDE }} />
    </svg>
  );
}

function Scene({ beat, still }: { beat: number; still: boolean }) {
  const shown = useTyped(ALL, beat === 0, beat > 0 || still, 10);
  const snap = beat === 1;
  const photo = beat >= 1;
  const ticks = beat >= 2;
  const stamp = beat >= 3;
  const missing = beat >= 4;
  let left = shown;

  return (
    <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      {/* The page, then the photo of it */}
      <div className="relative px-1 pt-3">
        <motion.div
          className="relative h-[300px] overflow-hidden rounded-[6px] bg-[#FFFEFA] text-left"
          animate={photo ? { rotate: -2, scale: 0.97, boxShadow: "0 0 0 8px #ffffff, 0 24px 50px rgba(0,0,0,0.2)" } : { rotate: -0.6, scale: 1, boxShadow: "0 0 0 0px #ffffff, 0 10px 26px rgba(0,0,0,0.12)" }}
          transition={{ type: "spring", stiffness: 160, damping: 20 }}
        >
          {Array.from({ length: 11 }, (_, k) => (
            <span key={k} className="absolute inset-x-0 h-px bg-[#C9D6EE]" style={{ top: TOP + (k + 1) * BAND }} />
          ))}
          <span className="absolute inset-y-0 left-8 w-px bg-[#EDB1B1]" />
          <div className={hand.className}>
            {LINES.map((l, i) => {
              const n = Math.max(0, Math.min(l.length, left));
              left -= l.length;
              return (
                <div
                  key={i}
                  className={`absolute left-10 whitespace-nowrap ${i === 0 ? "text-[19px] font-bold" : "text-[16.5px] font-medium"}`}
                  style={{ top: TOP + i * BAND + 4, lineHeight: `${BAND}px`, color: BLUE, textDecoration: i === 0 && n === l.length ? "underline" : undefined }}
                >
                  {l.slice(0, n)}
                </div>
              );
            })}
            {TICKED.map((line, i) => (
              <span key={line} className="absolute right-1.5" style={{ top: TOP + line * BAND + 2 }}>
                <Tick on={ticks} delay={i * 0.3} />
              </span>
            ))}
            {/* What's missing */}
            <motion.span
              className="absolute left-10 h-[64px] w-[42%] rounded-xl border-[3px] border-dashed"
              style={{ top: TOP + 7 * BAND + 14, borderColor: RED }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: missing ? 1 : 0, scale: missing ? 1 : 0.9 }}
              transition={{ duration: 0.4, ease: EASE }}
            />
            <motion.span
              className="absolute right-3 text-[22px] font-bold leading-[1.05]"
              style={{ top: TOP + 7 * BAND + 18, color: RED, rotate: -4 }}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: missing ? 1 : 0, x: missing ? 0 : 16 }}
              transition={{ duration: 0.4, delay: missing ? 0.25 : 0, ease: EASE }}
            >
              ← Add the
              <br />
              diagram
            </motion.span>
          </div>
        </motion.div>

        {/* The examiner's score */}
        <motion.div
          className={`absolute -top-1 right-0 grid h-[66px] w-[86px] place-items-center ${hand.className}`}
          style={{ rotate: -8 }}
          initial={{ opacity: 0, scale: 1.6 }}
          animate={{ opacity: stamp ? 1 : 0, scale: stamp ? 1 : 1.6 }}
          transition={{ type: "spring", stiffness: 300, damping: 14 }}
        >
          <svg className="absolute inset-0" viewBox="0 0 86 66" aria-hidden>
            <ellipse cx="43" cy="33" rx="39" ry="28" fill="none" stroke={RED} strokeWidth="3.5" />
          </svg>
          <span className="text-[34px] font-bold leading-none" style={{ color: RED }}>
            6/10
          </span>
        </motion.div>

        {/* The camera's frame and its flash */}
        <motion.div className="pointer-events-none absolute -inset-1 top-2" initial={{ opacity: 0 }} animate={{ opacity: snap ? 1 : 0, scale: snap ? 1 : 1.05 }} transition={{ duration: 0.25 }}>
          {["left-0 top-0 border-l-4 border-t-4", "right-0 top-0 border-r-4 border-t-4", "bottom-0 left-0 border-b-4 border-l-4", "bottom-0 right-0 border-b-4 border-r-4"].map((c) => (
            <span key={c} className={`absolute size-9 rounded-[10px] border-foreground ${c}`} />
          ))}
        </motion.div>
        <motion.span className="pointer-events-none absolute inset-0 rounded-[6px] bg-white" initial={{ opacity: 0 }} animate={{ opacity: snap ? [0, 0.9, 0] : 0 }} transition={{ duration: 0.5, times: [0, 0.15, 1] }} />
      </div>

      {/* Prep's marking */}
      <motion.div
        className="rounded-[18px] border border-line bg-card p-4 shadow-lift"
        initial={{ opacity: 0, x: 24 }}
        animate={ticks ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="flex items-center gap-2.5">
          <Mark size={26} />
          <span className="text-[13.5px] font-bold">Marked like your examiner</span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <motion.span className="text-[44px] font-extrabold leading-none tracking-[-0.05em]" animate={{ opacity: stamp ? 1 : 0.15 }}>
            6/10
          </motion.span>
          <motion.span className="text-[12.5px] font-semibold text-muted" animate={{ opacity: stamp ? 1 : 0 }}>
            4 marks to find
          </motion.span>
        </div>
        <div className="my-3 h-px bg-line" />
        <div className="flex flex-col">
          {ROWS.map(([label, ok], i) => {
            const on = ok ? ticks : missing;
            return (
              <motion.div
                key={label}
                className="flex h-8 items-center gap-2.5"
                initial={{ opacity: 0, x: 14 }}
                animate={on ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
                transition={{ ...POP, delay: on ? (ok ? 0.1 + i * 0.3 : 0.15 + (i - 3) * 0.25) : 0 }}
              >
                <span className={`grid size-5 shrink-0 place-items-center rounded-full ${ok ? "bg-primary text-primary-foreground" : "border-2 bg-card"}`} style={ok ? undefined : { borderColor: RED, color: RED }}>
                  {ok ? <Check size={11} strokeWidth={3.4} /> : <X size={10} strokeWidth={3.6} />}
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
                  {ok ? (
                    label
                  ) : (
                    <Marker on={missing} delay={0.4 + (i - 3) * 0.25}>
                      {label}
                    </Marker>
                  )}
                </span>
                <span className="text-[12.5px] font-bold tabular-nums" style={ok ? undefined : { color: RED }}>
                  <span className={ok ? "text-muted" : ""}>{ok ? "2/2" : "0/2"}</span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
