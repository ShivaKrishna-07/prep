// Meet Prep: the library. The app's real path to a subject plays on the left; the three shelves on the right open
// the real pages, no account needed.
import Link from "next/link";
import { ArrowRight, FileText, ListChecks, NotebookPen, type LucideIcon } from "lucide-react";
import { BRANCHES, SHELVES } from "./content";
import { Marker } from "./kit";
import { Reveal, SectionHead } from "./section";
import { LibraryVisual } from "./visuals/Library";

const ICONS: LucideIcon[] = [NotebookPen, ListChecks, FileText];

export function Library() {
  return (
    <section id="library" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        eyebrow="Meet Prep"
        title={
          <>
            Everything for your exam. <Marker>One place.</Marker>
          </>
        }
        lead="Notes, syllabus and past papers for your university, your branch and your subject. Sorted the way your college is."
      />

      <div className="mx-auto mt-14 grid max-w-6xl items-center gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-8">
        <Reveal>
          <LibraryVisual />
        </Reveal>

        <div className="flex flex-col gap-3">
          {SHELVES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={s.title} delay={0.05 + i * 0.07}>
                <Link href={s.href} className="surface-link group flex items-center gap-4 rounded-[18px] p-4">
                  <span className="icon-box size-12 rounded-[13px] group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={22} strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[19px] font-extrabold tracking-[-0.03em]">{s.title}</span>
                    <span className="block text-[14px] text-muted">{s.line}</span>
                  </span>
                  <ArrowRight size={18} className="shrink-0 text-faint transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={0.28} className="rounded-[18px] border border-line bg-card/60 p-4">
            <div className="text-[13px] font-bold text-muted">Nine branches</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {BRANCHES.map((b) => (
                <span key={b} className="badge-soft px-2.5 py-1 text-[12px] font-bold">
                  {b}
                </span>
              ))}
            </div>
            <div className="mt-4 text-[13px] font-bold text-muted">Past papers from</div>
            <div className="mt-2.5 flex gap-1.5">
              {["JNTUH", "VBIT"].map((u) => (
                <span key={u} className="badge-ink px-3 py-1 text-[12px]">
                  {u}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
