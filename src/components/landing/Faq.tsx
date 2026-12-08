"use client";

// Plain answers, one open at a time. Every answer stays in the page (closed ones fold to no height), so search
// engines and readers find them all.
import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ } from "./content";
import { Reveal, SectionHead } from "./section";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead eyebrow="FAQ" title="Questions, answered." />
      <Reveal className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className={`rounded-[20px] border bg-card transition-[box-shadow,border-color] duration-300 ${isOpen ? "border-foreground/10 shadow-hover" : "border-line shadow-card hover:border-foreground/10"}`}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  id={`faq-q-${i}`}
                  className="flex w-full items-center justify-between gap-6 rounded-[20px] px-6 py-5 text-left text-[17px] font-bold tracking-[-0.015em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 sm:text-lg"
                >
                  {f.q}
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300 ease-glide ${isOpen ? "rotate-45 bg-primary text-primary-foreground" : "bg-sunken text-foreground"}`}>
                    <Plus size={17} strokeWidth={2.4} />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-glide ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
