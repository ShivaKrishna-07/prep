"use client";

// Jump to the minute, from the film's Minute scene: stuck on a question, one press and the lecture plays from
// 1:42:10, the minute that explains it. The 3:04:12 timeline zooms into those three minutes, then pulls back out so
// the three hours it skipped are plain to see.
import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Pause, Play, Volume2 } from "lucide-react";
import { EASE, GLIDE, HeatBadge, Marker, POP, RED, useBeats } from "../kit";
import { hand } from "../fonts";

const LENGTH = 3 * 3600 + 4 * 60 + 12;
const FROM = 3600 + 42 * 60 + 10;
const TO = FROM + 180;
const time = (s: number) => {
  s = Math.max(0, Math.round(s));
  return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
/** The three minutes on the whole lecture's bar, and on the bar zoomed in to them (18 s either side) */
const OUT = { left: `${(FROM / LENGTH) * 100}%`, width: `${(180 / LENGTH) * 100}%` };
const IN = { left: `${(18 / 216) * 100}%`, width: `${(180 / 216) * 100}%` };
const ROWS = [
  ["P0", "0 1 0", "7 5 3", "7 4 3"],
  ["P1", "2 0 0", "3 2 2", "1 2 2"],
  ["P2", "3 0 2", "9 0 2", "6 0 0"],
];

// The question, marked, the press and play, zoom in, zoom out (it rests here), fade
const BEATS = [800, 1000, 1500, 2300, 3000, 450] as const;

export function MinuteVisual() {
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
  const marked = beat >= 1;
  const press = beat === 2;
  const playing = beat >= 2;
  const zoomed = beat === 3;
  const back = beat >= 4;
  const t = useMotionValue(FROM);
  const clock = useTransform(t, time);
  const head = useTransform(t, [FROM, TO], ["0%", "100%"]);
  const fill = useTransform(t, [0, LENGTH], ["0%", "100%"]);
  useEffect(() => {
    if (!playing) return;
    const run = animate(t, TO, { duration: 6.5, ease: "linear" });
    return () => run.stop();
  }, [playing, t]);

  return (
    <div className="flex flex-col gap-3">
      {/* The question */}
      <div className="rounded-[18px] border border-line bg-card p-4 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-extrabold text-muted">Q6 (a)</span>
          <span className="badge-ink text-[11px]">10 marks</span>
          <HeatBadge n={7} />
        </div>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[18px] font-bold leading-snug tracking-[-0.025em] sm:text-[20px]">
            Explain <Marker on={marked}>Banker&apos;s algorithm</Marker> with an example.
          </p>
          <motion.span
            className="inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-full bg-primary px-4 text-[12.5px] font-bold text-primary-foreground sm:self-auto"
            animate={{ scale: press ? [1, 0.9, 1] : 1 }}
            transition={{ duration: 0.35 }}
          >
            <Play size={13} fill="currentColor" /> Explain it from a lecture
          </motion.span>
        </div>
      </div>

      {/* The lecture, from the right minute */}
      <motion.div
        className="overflow-hidden rounded-[18px] border border-line bg-card shadow-lift"
        initial={{ opacity: 0, y: 40 }}
        animate={playing ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
      >
        <div className="relative h-[180px] bg-gradient-to-br from-[#FBFAF6] to-[#EFEBE1] px-5 py-3 text-[#1d2b5a] sm:h-[196px]">
          {/* The board, as the lecturer wrote it; the Need column comes in red while it plays */}
          <div className={hand.className}>
            <div className="text-[26px] font-bold leading-none sm:text-[30px]">Banker&apos;s Algorithm</div>
            <div className="mt-1 text-[18px] sm:text-[20px]">Need = Max − Allocation</div>
            <div className="mt-1.5 grid w-[280px] grid-cols-[40px_repeat(3,1fr)] gap-x-2 text-[16px] leading-[1.35] sm:w-[320px] sm:text-[18px]">
              {["", "Alloc", "Max", "Need"].map((h) => (
                <span key={h} className="border-b-2 border-[#1d2b5a] font-bold">
                  {h}
                </span>
              ))}
              {ROWS.map((r, i) =>
                r.map((c, j) =>
                  j === 3 ? (
                    <motion.span key={`${i}${j}`} style={{ color: RED }} initial={{ opacity: 0 }} animate={{ opacity: playing ? 1 : 0 }} transition={{ delay: playing ? 0.6 + i * 0.5 : 0, duration: 0.3 }}>
                      {c}
                    </motion.span>
                  ) : (
                    <span key={`${i}${j}`}>{c}</span>
                  ),
                ),
              )}
            </div>
          </div>
          <span className="badge-ink absolute right-3 top-3 hidden text-[11px] sm:inline-flex">Lecture · from {time(FROM)}</span>
        </div>
        <div className="flex items-center gap-3 border-t border-line px-4 py-2.5">
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          <Volume2 size={15} />
          <span className="text-[11.5px] font-semibold tabular-nums text-muted">
            <motion.span>{clock}</motion.span> / {time(LENGTH)}
          </span>
          <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
            <motion.span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: fill }} />
          </span>
        </div>
      </motion.div>

      {/* The whole lecture's timeline, zooming into the three minutes and back out */}
      <motion.div className="px-1 pt-7" initial={{ opacity: 0 }} animate={{ opacity: playing ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <div className="relative h-3 rounded-full bg-[#E4E0D6] dark:bg-white/10">
          {/* Half-hour ticks on the whole lecture, twenty-second ticks zoomed in */}
          {[1, 2, 3, 4, 5, 6].map((k) => (
            <motion.span key={`h${k}`} className="absolute -top-1 h-5 w-px bg-foreground/20" style={{ left: `${((k * 1800) / LENGTH) * 100}%` }} animate={{ opacity: zoomed ? 0 : 1 }} />
          ))}
          {Array.from({ length: 10 }, (_, k) => (
            <motion.span key={`m${k}`} className="absolute -top-1 h-5 w-px bg-foreground/20" style={{ left: `${((18 + k * 20) / 216) * 100}%` }} initial={{ opacity: 0 }} animate={{ opacity: zoomed ? 1 : 0 }} />
          ))}
          <motion.span
            className="absolute -top-1 h-5 min-w-[6px] rounded-[6px] bg-marker ring-2 ring-foreground"
            initial={OUT}
            animate={zoomed ? IN : OUT}
            transition={{ duration: 0.9, ease: GLIDE }}
          >
            <motion.span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-card bg-foreground shadow-card" style={{ left: head }} />
            <motion.span className="badge-ink absolute -top-8 left-1/2 text-[11px]" style={{ x: "-50%" }} initial={{ scale: 0 }} animate={{ scale: zoomed || back ? 1 : 0 }} transition={POP}>
              3 min
            </motion.span>
          </motion.span>
        </div>
        <div className="mt-2.5 flex justify-between text-[12px] font-bold tabular-nums">
          <motion.span key={zoomed ? "a" : "b"} className="text-muted" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}>
            {zoomed ? time(FROM - 18) : "0:00:00"}
          </motion.span>
          <span className="relative">
            <motion.span key={zoomed ? "c" : "d"} className="inline-block" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}>
              {zoomed ? time(TO + 18) : time(LENGTH)}
            </motion.span>
            <motion.span
              aria-hidden
              className="absolute -inset-x-1 top-1/2 h-[3px] origin-left rounded-full"
              style={{ background: RED }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: back ? 1 : 0 }}
              transition={{ duration: 0.4, delay: back ? 0.5 : 0, ease: GLIDE }}
            />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
