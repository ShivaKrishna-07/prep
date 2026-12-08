"use client";

// The library, from the film's Library scene: the app's real path to a subject. A cursor picks JNTUH, CSE (one of
// the nine branches), 2nd Year and Operating Systems, each pick joining the trail; then the subject page opens
// with its tabs and the units' notes beside the lecture videos.
import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronRight, GraduationCap, Layers, NotebookPen, type LucideIcon } from "lucide-react";
import { Cursor, EASE, POP, Window, useBeats } from "../kit";
import { NotesBody, SubjectHeader } from "./Subject";

type Level = { title: string; icon: LucideIcon; cols: string; items: [string, string][]; pick: number };
const LEVELS: Level[] = [
  { title: "Choose your university", icon: GraduationCap, cols: "grid-cols-2", items: [["JNTUH", "PYQs based on the JNTUH syllabus"], ["VBIT", "PYQs based on the VBIT syllabus"]], pick: 0 },
  {
    title: "Choose your branch",
    icon: Layers,
    cols: "grid-cols-3",
    items: [
      ["CSE", "Computer Science & Engineering"],
      ["IT", "Information Technology"],
      ["CSD", "Computer Science & Design"],
      ["CSC", "CS & Cloud Computing"],
      ["CSM", "CS & Machine Learning"],
      ["Mech", "Mechanical"],
      ["Civil", "Civil"],
      ["ECE", "Electronics & Communication"],
      ["EEE", "Electrical & Electronics"],
    ],
    pick: 0,
  },
  { title: "Choose your year", icon: CalendarDays, cols: "grid-cols-2", items: [["1st Year", ""], ["2nd Year", ""], ["3rd Year", ""], ["4th Year", ""]], pick: 1 },
  { title: "Choose your subject", icon: NotebookPen, cols: "grid-cols-2", items: [["Operating Systems", "5 units"], ["DBMS", "5 units"], ["Software Engineering", "5 units"], ["Discrete Mathematics", "5 units"]], pick: 0 },
];
const TRAIL = ["JNTUH", "CSE", "2nd Year", "Operating Systems"];

// Each level shows, then gets its pick; then the subject page (it rests there), then fade
const BEATS = [900, 600, 900, 600, 800, 550, 800, 600, 3800, 450] as const;

export function LibraryVisual() {
  const { ref, beat, loop } = useBeats(BEATS, 8);
  return (
    <div ref={ref}>
      <Window url="prep · Notes" active="Home" className="h-[440px] sm:h-[460px]">
        <motion.div key={loop} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: beat === 9 ? 0 : 1 }} transition={{ duration: 0.4 }}>
          <Scene beat={beat} />
        </motion.div>
      </Window>
    </div>
  );
}

function Scene({ beat }: { beat: number }) {
  const id = useId();
  const page = beat >= 8;
  const level = Math.min(3, Math.floor(beat / 2));
  const picked = beat % 2 === 1;
  const trail = page ? 4 : Math.floor((beat + 1) / 2);
  const l = LEVELS[level];
  const Icon = l.icon;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {page ? (
        <motion.div key="page" className="absolute inset-0" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
          <SubjectHeader tab={0} marks />
          <NotesBody show units={4} />
        </motion.div>
      ) : (
        <motion.div key="picker" className="absolute inset-0 px-4 pt-4 sm:px-7 sm:pt-6" exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={l.title} className="text-[22px] font-extrabold tracking-[-0.04em] sm:text-[26px]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {l.title}
            </motion.div>
          </AnimatePresence>

          {/* The trail so far */}
          <div className="mt-2 flex h-7 items-center gap-1.5">
            {TRAIL.slice(0, trail).map((x, i) => (
              <motion.span key={x} className="flex items-center gap-1.5" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={POP} style={{ originX: 0 }}>
                {i > 0 && <ChevronRight size={14} className="text-faint" />}
                <span className="badge-ink text-[11px]">{x}</span>
              </motion.span>
            ))}
          </div>

          {/* The level's choices */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={l.title} className={`mt-4 grid gap-2.5 ${l.cols}`} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
              {l.items.map(([name, line], i) => {
                const chosen = i === l.pick;
                const on = chosen && picked;
                return (
                  <motion.div
                    key={name}
                    className={`relative flex h-[58px] items-center gap-2.5 rounded-[12px] border px-3 shadow-card transition-colors duration-200 sm:h-[64px] ${on ? "border-primary bg-primary text-primary-foreground" : "border-line bg-card"}`}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0, scale: on ? [1, 0.96, 1] : 1 }}
                    transition={{ duration: 0.35, delay: i * 0.04, ease: EASE }}
                  >
                    <span className={`icon-box hidden size-8 sm:flex ${on ? "border-white/15 bg-white/10 text-primary-foreground dark:border-black/10 dark:bg-black/10" : ""}`}>
                      <Icon size={15} strokeWidth={1.9} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-extrabold tracking-[-0.02em] sm:text-[15px]">{name}</span>
                      {line && <span className={`hidden truncate text-[10.5px] sm:block ${on ? "opacity-70" : "text-muted"}`}>{line}</span>}
                    </span>
                    <ChevronRight size={15} className={`hidden shrink-0 sm:block ${on ? "" : "text-faint"}`} />
                    {/* The pointer travels from pick to pick */}
                    {chosen && (
                      <motion.span layoutId={`${id}-cursor`} className="absolute bottom-1 right-6 z-10" transition={{ type: "spring", stiffness: 140, damping: 20 }}>
                        <Cursor press={picked} />
                      </motion.span>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
