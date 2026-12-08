"use client";

// How the landing's sections arrive and introduce themselves: content that rises into place as it scrolls in, a
// section's eyebrow, headline and one plain line.
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE, useStill } from "./kit";
import { EYEBROW } from "./styles";

export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" }) {
  const still = useStill();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={still ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ eyebrow, title, lead, center = true, className = "" }: { eyebrow: string; title: ReactNode; lead?: ReactNode; center?: boolean; className?: string }) {
  return (
    <Reveal className={`flex flex-col gap-4 ${center ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl"} ${className}`}>
      <span className={`inline-flex items-center gap-2 ${EYEBROW}`}>
        <span aria-hidden className="h-[3px] w-5 rounded-full bg-marker" />
        {eyebrow}
      </span>
      <h2 className="text-balance text-[38px] font-extrabold leading-[1.02] tracking-[-0.045em] text-foreground sm:text-5xl md:text-[60px]">{title}</h2>
      {lead && <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted">{lead}</p>}
    </Reveal>
  );
}
