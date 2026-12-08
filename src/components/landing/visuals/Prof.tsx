"use client";

// Prof Mode, from the film's Prof scene: the bus to college, earbuds in. Prof Mode switches on, the professor's
// voice moves the waveform, the likely questions arrive as speech with how often each was asked, and "You're
// ready" lands as a tick.
import { motion } from "framer-motion";
import { Bus, Check, GraduationCap, Headphones, Mic, Volume2 } from "lucide-react";
import { EASE, HeatBadge, Mark, Marker, POP, Phone, useBeats } from "../kit";

const QUESTIONS = [
  { q: "What is a deadlock? Name its four conditions.", n: 7 },
  { q: "Explain paging with a neat diagram.", n: 6 },
];
/** The waveform's bars: how tall each one gets, and how fast it moves (fixed, so the server and the browser agree) */
const BARS = [0.35, 0.55, 0.8, 0.6, 1, 0.75, 0.9, 0.5, 0.95, 0.7, 0.85, 0.45, 0.65, 0.4];

// The ride, the switch, Prof asks, the second question, your turn (it rests here), fade
const BEATS = [900, 900, 1900, 1800, 3200, 450] as const;

export function ProfVisual() {
  const { ref, beat, loop } = useBeats(BEATS, 4);
  return (
    <div ref={ref}>
      <motion.div key={loop} initial={{ opacity: 0 }} animate={{ opacity: beat === 5 ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <Scene beat={beat} />
      </motion.div>
    </div>
  );
}

function Scene({ beat }: { beat: number }) {
  const on = beat >= 1;
  const mode = beat >= 2;
  const talking = beat === 2 || beat === 3;
  const turn = beat >= 4;

  return (
    <div className="grid items-center gap-5 sm:grid-cols-[auto_minmax(0,1fr)]">
      {/* The phone */}
      <Phone className="mx-auto w-[168px] sm:w-[178px]">
        {/* Prep's subject screen, with the switch */}
        <motion.div className="absolute inset-0 px-3.5 pt-10" animate={{ opacity: mode ? 0 : 1 }} transition={{ duration: 0.35 }}>
          <div className="flex items-center gap-1.5">
            <Mark size={18} />
            <span className="text-[14px] font-extrabold tracking-[-0.045em]">Prep</span>
          </div>
          <div className="mt-4 text-[17px] font-extrabold leading-tight tracking-[-0.04em]">Operating Systems</div>
          <div className="text-[10px] text-muted">Exam tomorrow · 10:00 AM</div>
          <div className="mt-3 flex items-center gap-2 rounded-[12px] border border-line bg-card p-2 shadow-card">
            <span className="icon-box size-7">
              <GraduationCap size={14} strokeWidth={1.9} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-bold">Prof Mode</span>
              <span className="block text-[9px] text-muted">Asks you out loud</span>
            </span>
            <span className={`relative h-[18px] w-8 shrink-0 rounded-full transition-colors duration-300 ${on ? "bg-primary" : "bg-line"}`}>
              <motion.span className="absolute top-[2px] size-[14px] rounded-full bg-card shadow" animate={{ left: on ? 16 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
            </span>
          </div>
          {["Notes", "Syllabus", "PYQs"].map((x) => (
            <div key={x} className="mt-1.5 flex h-8 items-center rounded-[9px] border border-line bg-sunken px-2.5 text-[10.5px] font-semibold">
              {x}
            </div>
          ))}
        </motion.div>

        {/* Prof Mode */}
        <motion.div className="absolute inset-0 flex flex-col items-center pt-9" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: mode ? 1 : 0, scale: mode ? 1 : 1.06 }} transition={{ duration: 0.4, ease: EASE }}>
          <span className="flex items-center gap-1 text-[9.5px] font-semibold text-muted">
            <Headphones size={11} /> Earbuds
          </span>
          <span className="mt-0.5 text-[15px] font-extrabold tracking-[-0.03em]">Prof Mode</span>
          <span className="relative mt-5 grid size-[68px] place-items-center">
            {[0, 1, 2].map((r) => (
              <motion.span
                key={r}
                className="absolute inset-0 rounded-full border-2 border-foreground"
                animate={talking ? { scale: [1, 1.9], opacity: [0.3, 0] } : { scale: 1, opacity: 0 }}
                transition={talking ? { duration: 1.8, repeat: Infinity, delay: r * 0.6, ease: "easeOut" } : { duration: 0.3 }}
              />
            ))}
            <span className="relative grid size-full place-items-center rounded-full bg-primary text-primary-foreground">
              <GraduationCap size={30} strokeWidth={1.8} />
            </span>
          </span>
          <span className="mt-5 flex h-12 items-center gap-[3px]">
            {BARS.map((h, i) => (
              <motion.span
                key={i}
                className="w-[4px] rounded-full bg-foreground"
                style={{ height: 40, originY: 0.5 }}
                animate={talking ? { scaleY: [0.15, h, 0.3, h * 0.8, 0.15] } : { scaleY: 0.12 }}
                transition={talking ? { duration: 0.9 + (i % 4) * 0.15, repeat: Infinity, ease: "easeInOut", delay: i * 0.04 } : { duration: 0.3 }}
              />
            ))}
          </span>
          <span className="mt-4 flex items-center gap-1 text-[10.5px] font-semibold">
            {turn ? (
              <>
                <Mic size={12} /> Your turn
              </>
            ) : (
              <span className="flex items-center gap-1 text-muted">
                <Volume2 size={12} /> Prof is asking…
              </span>
            )}
          </span>
          <span className="absolute inset-x-4 bottom-6 h-1 overflow-hidden rounded-full bg-line">
            <motion.span className="block h-full origin-left rounded-full bg-primary" animate={{ scaleX: turn ? 0.66 : beat === 3 ? 0.5 : mode ? 0.25 : 0 }} transition={{ duration: 0.6, ease: EASE }} />
          </span>
        </motion.div>
      </Phone>

      {/* The ride and the questions */}
      <div className="flex min-w-0 flex-col gap-2.5">
        <div className="rounded-[16px] border border-line bg-card p-3.5 shadow-card">
          <div className="flex items-center gap-2.5">
            <span className="icon-box size-8">
              <Bus size={15} strokeWidth={1.9} />
            </span>
            <span className="flex-1 text-[13.5px] font-bold tracking-[-0.015em]">On the bus to college</span>
            <span className="text-[12px] font-bold text-muted">28 min</span>
          </div>
          <div className="relative mt-3 h-4">
            <span className="absolute inset-x-1 top-[7px] border-t-2 border-dashed border-line" />
            <motion.span className="absolute left-1 top-[7px] h-0.5 rounded-full bg-primary" initial={{ width: "18%" }} animate={{ width: "64%" }} transition={{ duration: 8, ease: "linear" }} />
            <motion.span className="absolute top-0.5 size-3 rounded-full border-2 border-card bg-primary shadow-card" initial={{ left: "18%" }} animate={{ left: "64%" }} transition={{ duration: 8, ease: "linear" }} />
          </div>
          <div className="mt-1 flex justify-between text-[10px] font-semibold text-muted">
            <span>Home</span>
            <span>College</span>
          </div>
        </div>

        <motion.span className="badge-soft self-start py-1 text-[11.5px]" initial={{ scale: 0 }} animate={{ scale: on ? 1 : 0 }} transition={POP} style={{ originX: 0 }}>
          <Headphones size={12} /> Earbuds connected
        </motion.span>

        {QUESTIONS.map((x, i) => {
          const shown = i === 0 ? mode : beat >= 3;
          return (
            <motion.div
              key={x.q}
              className="flex items-center gap-2.5 rounded-[18px] rounded-br-[6px] border border-line bg-card p-3 shadow-card"
              initial={{ opacity: 0, x: -20 }}
              animate={shown ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ ...POP, delay: shown && i === 0 ? 0.35 : 0 }}
            >
              <Volume2 size={15} className="shrink-0 text-muted" />
              <span className="min-w-0 flex-1 text-[13px] font-bold leading-snug tracking-[-0.015em]">{x.q}</span>
              <HeatBadge n={x.n} />
            </motion.div>
          );
        })}

        <motion.div className="mt-1 flex items-center gap-2.5" initial={{ opacity: 0, y: 12 }} animate={turn ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: 0.45, delay: turn ? 0.2 : 0, ease: EASE }}>
          <motion.span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground" animate={{ scale: turn ? [0.6, 1.15, 1] : 0.6 }} transition={{ duration: 0.45, delay: turn ? 0.2 : 0 }}>
            <Check size={16} strokeWidth={3.2} />
          </motion.span>
          <span className="text-[24px] font-extrabold tracking-[-0.045em]">
            You&apos;re <Marker on={turn} delay={0.45}>ready</Marker>
          </span>
        </motion.div>
      </div>
    </div>
  );
}
