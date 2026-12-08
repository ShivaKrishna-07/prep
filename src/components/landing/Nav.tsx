"use client";

// The bar that stays with you: the sections, the film, the theme, Sign in and Get started. Clear on the paper at
// the top, frosted once you scroll. On /demo it's the same bar, with the sections linking back home.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { Logo } from "./kit";
import { NAV } from "./content";

export function Nav({ base = "" }: { base?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // A link to a section of the landing ("#faq") goes home first from other pages
  const href = (h: string) => (h.startsWith("#") ? `${base}${h}` : h);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${scrolled || open ? "border-line bg-card/75 backdrop-blur-xl backdrop-saturate-150" : "border-transparent"}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 sm:px-8">
        <Link href="/" aria-label="Prep home" className="group rounded-box focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background">
          <Logo size={30} />
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={href(n.href)} className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-muted transition-colors duration-200 hover:bg-accent hover:text-foreground">
              {n.label}
            </Link>
          ))}
        </div>
        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <span className="grid size-9 place-items-center">
            <ThemeToggle />
          </span>
          <Link href="/sign-in" className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-foreground/80 transition-colors hover:text-foreground">
            Sign in
          </Link>
          <Link href="/sign-up" className="btn-ink group h-10 px-5">
            Get started <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <span className="grid size-9 place-items-center">
            <ThemeToggle />
          </span>
          <button type="button" className="btn-icon size-10" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 border-t border-line bg-card/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={href(n.href)} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-base font-semibold text-foreground/80 hover:bg-accent">
              {n.label}
            </Link>
          ))}
          <Link href="/sign-in" className="rounded-xl px-3 py-3 text-base font-semibold text-foreground/80 hover:bg-accent">
            Sign in
          </Link>
          <Link href="/sign-up" className="btn-ink mt-2 h-12 text-[15px]">
            Get started
          </Link>
        </div>
      )}
    </header>
  );
}
