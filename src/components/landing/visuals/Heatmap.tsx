"use client";

// The syllabus heatmap, from the film's Heatmap scene: Operating Systems' topics against the last eight papers.
// The cells light up paper by paper, each topic's count lands as Prep's black badge, the topics re-sort hottest
// first, and the hottest one gets its callout: asked in 7 of the last 8 papers. With `page`, the subject page's
// header and tabs sit above it, as in the app.
import { motion } from "framer-motion";
import { COLD, EASE, Marker, POP, heatOf, useBeats } from "../kit";
import { SubjectHeader } from "./Subject";

const PAPERS = ["Dec 19", "Nov 20", "Mar 21", "Aug 21", "Feb 22", "Sep 22", "Jan 23", "Jul 23"];
const TOPICS = [
  { t: "Process concept & PCB", u: 2, asked: [1, 0, 0, 1, 0, 1, 0, 0] },
  { t: "CPU scheduling", u: 2, asked: [1, 1, 0, 1, 1, 0, 1, 1] },
  { t: "Semaphores & critical section", u: 2, asked: [0, 1, 1, 0, 1, 0, 1, 1] },
  { t: "Deadlocks · Banker's algorithm", u: 3, asked: [1, 1, 1, 0, 1, 1, 1, 1] },
  { t: "Paging & segmentation", u: 3, asked: [1, 0, 1, 1, 0, 1, 1, 1] },
  { t: "Page replacement (FIFO, LRU)", u: 4, asked: [0, 1, 0, 1, 1, 0, 1, 1] },
  { t: "File allocation methods", u: 4, asked: [0, 0, 1, 0, 0, 1, 0, 0] },
  { t: "Disk scheduling", u: 5, asked: [1, 0, 0, 1, 0, 1, 0, 1] },
].map((x) => ({ ...x, n: x.asked.reduce((a, b) => a + b, 0) }));
const SORTED = [...TOPICS].sort((a, b) => b.n - a.n);
const HOT = SORTED[0];

// Appear, light up, counts, re-sort, the callout (where it rests), fade
const BEATS = [700, 1700, 900, 1100, 3600, 450] as const;

export function HeatmapVisual({ page = false, rows = 8 }: { page?: boolean; rows?: number }) {
  const { ref, beat, loop } = useBeats(BEATS, 4);
  return (
    <div ref={ref} className="relative">
      <motion.div key={loop} initial={{ opacity: 0 }} animate={{ opacity: beat === 5 ? 0 : 1 }} transition={{ duration: 0.4 }}>
        {page && <SubjectHeader tab={1} />}
        <Table beat={beat} rows={rows} page={page} />
      </motion.div>
    </div>
  );
}

function Table({ beat, rows, page }: { beat: number; rows: number; page: boolean }) {
  const lit = beat >= 1;
  const counted = beat >= 2;
  const sorted = beat >= 3;
  const focus = beat >= 4;
  // The same topics either way (the hottest `rows`), so re-sorting only moves them
  const list = sorted ? SORTED.slice(0, rows) : TOPICS.filter((x) => SORTED.indexOf(x) < rows);

  return (
    <div className={`relative ${page ? "px-4 pb-5 pt-4 sm:px-7 sm:pb-7" : ""}`}>
      {/* The papers along the top */}
      <div className="mb-2 flex items-end gap-3 pl-2 pr-1 text-[10px] font-bold uppercase tracking-[0.08em] text-faint">
        <span className="min-w-0 flex-1">Topic</span>
        <span className="hidden gap-1 sm:flex sm:gap-1.5">
          {PAPERS.map((p) => (
            <span key={p} className="w-6 text-center text-[8.5px] normal-case tracking-normal lg:w-7">
              {p.split(" ")[1]}
            </span>
          ))}
        </span>
        <span className="sm:hidden">Last 8 papers</span>
        <span className="w-9 text-right">Asked</span>
      </div>

      <div className="relative flex flex-col gap-1">
        {list.map((x) => {
          const hot = x === HOT;
          return (
            <motion.div
              key={x.t}
              layout
              transition={{ layout: { type: "spring", stiffness: 170, damping: 22 } }}
              className={`relative flex h-9 items-center gap-3 rounded-[10px] pl-2 pr-1 transition-opacity duration-500 sm:h-10 ${focus && !hot ? "opacity-40" : "opacity-100"}`}
            >
              {/* The hottest row, marked */}
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-[10px] bg-marker-soft ring-2 ring-marker"
                initial={false}
                animate={{ opacity: focus && hot ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
              <span className="relative flex min-w-0 flex-1 items-center gap-2">
                <span className="hidden shrink-0 rounded-md border border-line bg-sunken px-1.5 py-0.5 text-[10px] font-bold text-muted sm:inline">U{x.u}</span>
                <span className="truncate text-[12.5px] font-semibold tracking-[-0.01em] sm:text-[13.5px]">{x.t}</span>
              </span>
              <span className="relative flex gap-[3px] sm:gap-1.5">
                {x.asked.map((a, j) => (
                  <span key={j} className={`relative h-5 w-[11px] overflow-hidden rounded-[4px] sm:h-6 sm:w-6 lg:w-7 ${COLD}`}>
                    {a ? (
                      <motion.span
                        className="absolute inset-0"
                        style={{ background: heatOf(x.n) }}
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={lit ? { opacity: 1, scale: [0.4, 1.15, 1] } : { opacity: 0, scale: 0.4 }}
                        transition={{ duration: 0.45, delay: lit && !counted ? j * 0.16 + TOPICS.indexOf(x) * 0.03 : 0, ease: EASE }}
                      />
                    ) : null}
                  </span>
                ))}
              </span>
              <span className="relative flex w-9 justify-end">
                <motion.span className="badge-ink px-2 text-[11px]" initial={{ scale: 0 }} animate={{ scale: counted ? 1 : 0 }} transition={{ ...POP, delay: counted && !sorted ? TOPICS.indexOf(x) * 0.05 : 0 }}>
                  {x.n}×
                </motion.span>
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* The hottest topic's callout */}
      <motion.div
        className="pointer-events-none absolute bottom-2 right-2 z-10 w-[min(320px,86%)] rounded-[18px] border border-line bg-card p-4 shadow-lift sm:bottom-4 sm:right-4 sm:p-5"
        initial={{ opacity: 0, y: 30, scale: 0.94 }}
        animate={focus ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.94 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <div className="text-[12px] font-semibold text-muted">Deadlocks · Banker&apos;s algorithm</div>
        <div className="mt-1 text-[19px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[22px]">
          Asked in{" "}
          <Marker on={focus} delay={0.35}>
            7 of the last 8
          </Marker>{" "}
          papers
        </div>
        <div className="mt-3 flex gap-1">
          {HOT.asked.map((a, j) => (
            <motion.span
              key={j}
              className={`h-2 flex-1 origin-left rounded-full ${a ? "" : COLD}`}
              style={a ? { background: heatOf(7) } : undefined}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: focus ? 1 : 0 }}
              transition={{ ...POP, delay: focus ? 0.2 + j * 0.05 : 0 }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
