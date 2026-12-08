"use client";

// The study chatbot: a question, the dots while it thinks, then the answer typed out, in the app's chat look.
import { motion } from "framer-motion";
import { ArrowUp, Bot } from "lucide-react";
import { EASE, useBeats, useTyped } from "../kit";

const ASK = "Explain Belady's anomaly in two lines.";
const ANSWER = "With FIFO page replacement, giving a process more frames can cause more page faults, not fewer. LRU and Optimal never do this.";

// The question, thinking, the answer typing, a rest, fade
const BEATS = [900, 1000, 2600, 2600, 450] as const;

export function ChatVisual() {
  const { ref, beat, loop, still } = useBeats(BEATS, 3);
  return (
    <div ref={ref} className="w-full">
      <motion.div key={loop} initial={{ opacity: 0 }} animate={{ opacity: beat === 4 ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <Scene beat={beat} still={still} />
      </motion.div>
    </div>
  );
}

function Scene({ beat, still }: { beat: number; still: boolean }) {
  const n = useTyped(ANSWER, beat === 2, beat > 2 || still, 18);
  return (
    <div className="flex h-[236px] flex-col justify-end gap-2.5 lg:h-[372px]">
      {/* An earlier question, where the tall card beside the analyzer has room for it */}
      <div className="hidden flex-col gap-2.5 opacity-50 lg:flex">
        <div className="max-w-[86%] self-end rounded-[16px] rounded-br-[5px] bg-primary px-3.5 py-2 text-[13px] font-semibold leading-snug text-primary-foreground">What is a page fault?</div>
        <div className="flex items-start gap-2">
          <span className="icon-box size-7 rounded-full">
            <Bot size={14} strokeWidth={1.9} />
          </span>
          <div className="max-w-[86%] rounded-[16px] rounded-tl-[5px] border border-line bg-card px-3.5 py-2 text-[13px] leading-snug shadow-card">The page a process needs isn&apos;t in memory, so the OS loads it from disk.</div>
        </div>
      </div>
      <motion.div className="max-w-[86%] self-end rounded-[16px] rounded-br-[5px] bg-primary px-3.5 py-2 text-[13px] font-semibold leading-snug text-primary-foreground" initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE }}>
        {ASK}
      </motion.div>
      <motion.div className="flex items-start gap-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: beat >= 1 ? 1 : 0, y: beat >= 1 ? 0 : 10 }} transition={{ duration: 0.35, ease: EASE }}>
        <span className="icon-box size-7 rounded-full">
          <Bot size={14} strokeWidth={1.9} />
        </span>
        <div className="min-h-[36px] max-w-[86%] rounded-[16px] rounded-tl-[5px] border border-line bg-card px-3.5 py-2 text-[13px] leading-snug shadow-card">
          {beat === 1 ? (
            <span className="flex h-5 items-center gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className="size-1.5 rounded-full bg-muted" animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
              ))}
            </span>
          ) : (
            <span>
              {ANSWER.slice(0, n)}
              {n > 0 && n < ANSWER.length && <span className="ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 animate-pulse bg-foreground" />}
            </span>
          )}
        </div>
      </motion.div>
      <div className="mt-1 flex h-11 items-center gap-2 rounded-full border border-line bg-card pl-4 pr-1.5 shadow-xs">
        <span className="flex-1 text-[13px] text-faint">Ask anything…</span>
        <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
          <ArrowUp size={15} strokeWidth={2.4} />
        </span>
      </div>
    </div>
  );
}
