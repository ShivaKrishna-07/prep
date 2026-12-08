"use client";

// The subject page both the library and the heatmap show, as the film draws it from the app: where you are,
// Operating Systems, its tabs, and the Notes tab's unit PDFs beside the subject's lecture videos.
import { useId } from "react";
import { motion } from "framer-motion";
import { Download, Eye, FileText, Play } from "lucide-react";
import { EASE, Marker } from "../kit";

export const TABS = ["Notes", "Syllabus", "PYQs", "Videos"];
export const UNITS = ["Unit 1 · Introduction to OS", "Unit 2 · Process Management", "Unit 3 · Deadlocks & Memory", "Unit 4 · Virtual Memory & Files", "Unit 5 · Disk & I/O"];

/** The page's header; `marks` sweeps the highlighter over the first tabs, one after another */
export function SubjectHeader({ tab, marks = false }: { tab: number; marks?: boolean }) {
  const id = useId();
  return (
    <div className="px-4 pt-4 sm:px-7 sm:pt-6">
      <div className="text-[11px] font-semibold text-muted sm:text-[12px]">JNTUH › CSE › 2nd Year</div>
      <div className="mt-1 text-[24px] font-extrabold leading-none tracking-[-0.045em] sm:text-[32px]">Operating Systems</div>
      <div className="relative mt-4 flex gap-5 border-b border-line text-[13px] sm:gap-7 sm:text-[14px]">
        {TABS.map((l, i) => (
          <span key={l} className={`relative pb-2.5 ${i === tab ? "font-bold text-foreground" : "font-semibold text-muted"}`}>
            {i < 3 ? (
              <Marker on={marks} delay={i * 0.18}>
                {l}
              </Marker>
            ) : (
              l
            )}
            {i === tab && <motion.span layoutId={`${id}-tab`} className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-foreground" />}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A PDF as the app's PdfCard draws it */
export function PdfRow({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div className={`flex h-12 items-center gap-3 rounded-[12px] border border-line bg-card px-3 shadow-card ${className}`}>
      <span className="icon-box size-8">
        <FileText size={15} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold tracking-[-0.01em] sm:text-[13.5px]">{name}</span>
      <span className="icon-box hidden size-7 text-muted sm:flex">
        <Eye size={13} strokeWidth={1.9} />
      </span>
      <span className="icon-box size-7 text-muted">
        <Download size={13} strokeWidth={1.9} />
      </span>
    </div>
  );
}

/** The subject's videos card */
export function VideosCard({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-line bg-card shadow-card ${className}`}>
      <div className="relative grid h-28 place-items-center bg-gradient-to-br from-[#EFEBE1] to-[#E2DCCD] dark:from-white/[0.06] dark:to-white/[0.02]">
        <span className="absolute left-3 top-2.5 text-[9.5px] font-bold tracking-[0.12em] text-[#666] dark:text-muted">VIDEOS</span>
        <span className="grid size-11 place-items-center rounded-full bg-[#0A0A0A]/90 text-white">
          <Play size={18} fill="currentColor" className="ml-0.5" />
        </span>
      </div>
      <div className="p-3">
        <div className="text-[13px] font-bold tracking-[-0.015em]">Operating Systems lectures</div>
        <div className="mt-0.5 text-[11.5px] text-muted">A playlist picked for the syllabus</div>
      </div>
    </div>
  );
}

/** The Notes tab: the units arrive one after another while `show` */
export function NotesBody({ show, units = 5 }: { show: boolean; units?: number }) {
  return (
    <div className="grid gap-4 px-4 pb-5 pt-4 sm:grid-cols-[1fr_200px] sm:px-7 sm:pb-7">
      <div className="flex flex-col gap-2">
        {UNITS.slice(0, units).map((u, i) => (
          <motion.div key={u} initial={{ opacity: 0, y: 16 }} animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.45, delay: show ? 0.1 + i * 0.07 : 0, ease: EASE }}>
            <PdfRow name={u} />
          </motion.div>
        ))}
      </div>
      <motion.div className="hidden sm:block" initial={{ opacity: 0, y: 16 }} animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.5, delay: show ? 0.45 : 0, ease: EASE }}>
        <VideosCard />
      </motion.div>
    </div>
  );
}
