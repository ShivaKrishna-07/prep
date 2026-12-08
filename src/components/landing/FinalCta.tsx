import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Mark, Marker } from "./kit";
import { Reveal } from "./section";
import { BTN } from "./styles";

export function FinalCta() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl border-y border-line py-10 sm:py-14">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12">
          <div className="flex items-start gap-4 sm:gap-5">
            <Mark size={44} className="mt-1 shadow-card" />
            <div className="min-w-0">
              <p className="eyebrow">Prep for your next study session</p>
              <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2.2rem,4.7vw,4rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                Make the next <Marker>hour count.</Marker>
              </h2>
              <p className="mt-4 max-w-[50ch] text-[15px] leading-7 text-muted sm:text-base">
                Start with the library, then open the study tools when you need them.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="/sign-up" className={BTN.ink}>
              Get started <ArrowRight size={17} />
            </Link>
            <Link href="/notes" className={BTN.outline}>
              <BookOpen size={16} /> Open the library
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
