"use client";

// The PYQ Analyzer as the app runs it: past papers go in, Prep reads them (scanned pages too), and the AI lists
// the 1-mark questions and 10-mark topics that repeat most, each with how many papers asked it.
import { motion } from "framer-motion";
import { FileText, ScanText, Sparkles } from "lucide-react";
import { Count, EASE, HeatBadge, POP, useBeats } from "../kit";

const PAPERS = ["Jul 2023", "Jan 2023", "Sep 2022", "Mar 2022", "Dec 2021"];
const ONE_MARK: [string, number][] = [
  ["Define a process.", 5],
  ["What is a semaphore?", 4],
  ["What is thrashing?", 4],
  ["Define a deadlock.", 3],
];
const TEN_MARK: [string, number][] = [
  ["Banker's algorithm", 5],
  ["CPU scheduling algorithms", 4],
  ["Page replacement", 4],
  ["Disk scheduling", 3],
];
const pct = (v: number) => `${Math.round(v)}%`;

// Papers in, reading, finding patterns, the lists (it rests here), fade
const BEATS = [1300, 1300, 1000, 3800, 450] as const;

export function AnalyzerVisual() {
  const { ref, beat, loop } = useBeats(BEATS, 3);
  return (
    <div ref={ref} className="w-full">
      <motion.div key={loop} initial={{ opacity: 0 }} animate={{ opacity: beat === 4 ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <Scene beat={beat} />
      </motion.div>
    </div>
  );
}

function List({ title, rows, show, delay }: { title: string; rows: [string, number][]; show: boolean; delay: number }) {
  return (
    <div>
      <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{title}</span>
      <div className="mt-1.5 flex flex-col gap-1.5">
        {rows.map(([q, n], i) => (
          <motion.div
            key={q}
            className="flex h-9 items-center gap-2.5 rounded-[10px] border border-line bg-card px-3 shadow-card"
            initial={{ opacity: 0, x: 18 }}
            animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
            transition={{ ...POP, delay: show ? delay + i * 0.09 : 0 }}
          >
            <span className="w-4 text-[11px] font-bold tabular-nums text-faint">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold tracking-[-0.01em]">{q}</span>
            <HeatBadge n={n} heat={n + 2} className="min-w-[30px] justify-center" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Scene({ beat }: { beat: number }) {
  const reading = beat >= 1;
  const finding = beat >= 2;
  const done = beat >= 3;
  const progress = done ? 100 : finding ? 80 : reading ? 50 : 0;

  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      {/* The papers going in, and Prep reading them */}
      <div className="flex flex-col gap-1.5">
        {PAPERS.map((p, i) => (
          <motion.div
            key={p}
            className="flex h-9 items-center gap-2.5 rounded-[10px] border border-line bg-card px-2.5 shadow-card"
            initial={{ opacity: 0, y: -24, rotate: i % 2 ? 3 : -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 22, delay: i * 0.16 }}
          >
            <span className="icon-box size-6 rounded-[7px]">
              <FileText size={12} strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[12px] font-semibold">OS · {p}.pdf</span>
            {i === 3 && (
              <span className="flex items-center gap-1 text-[10px] font-bold text-muted">
                <ScanText size={11} /> Scan
              </span>
            )}
          </motion.div>
        ))}
        <div className="mt-2 rounded-[12px] border border-line bg-sunken p-3">
          <div className="flex items-center justify-between text-[12px] font-bold">
            <span className="flex items-center gap-1.5">
              <Sparkles size={13} />
              {done ? "5 papers analysed" : finding ? "Finding repeated questions…" : reading ? "Reading the papers…" : "Ready to analyse"}
            </span>
            <span className="tabular-nums">
              <Count to={progress} format={pct} />
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <motion.div className="h-full origin-left rounded-full bg-primary" initial={{ scaleX: 0 }} animate={{ scaleX: progress / 100 }} transition={{ duration: 0.9, ease: EASE }} />
          </div>
        </div>
      </div>

      {/* What keeps coming back */}
      <div className="flex flex-col gap-4">
        <List title="Most repeated 1-mark questions" rows={ONE_MARK} show={done} delay={0} />
        <List title="Most repeated 10-mark topics" rows={TEN_MARK} show={done} delay={0.3} />
      </div>
    </div>
  );
}
