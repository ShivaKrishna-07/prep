// The landing's links: its sections (from /demo they go back home, `base="/"`), the library's real pages, the
// account, and the code on GitHub.
import Link from "next/link";
import { Logo } from "./kit";

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean; section?: boolean }[] }[] = [
  {
    title: "Prep",
    links: [
      { label: "New features", href: "#tonight", section: true },
      { label: "Already in Prep", href: "#features", section: true },
      { label: "The film", href: "/demo" },
      { label: "FAQ", href: "#faq", section: true },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Notes", href: "/notes" },
      { label: "Syllabus", href: "/syllabus" },
      { label: "Past papers", href: "/pyqs" },
      { label: "PYQ Analyzer", href: "/analyze" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Get started", href: "/sign-up" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Chatbot", href: "/chatbot" },
      { label: "GitHub", href: "https://github.com/ShivaKrishna-07/prep", external: true },
    ],
  },
];

export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="border-t border-line bg-card/50 px-5 py-14 backdrop-blur-sm sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:flex md:items-start md:justify-between">
        <div className="col-span-2 flex flex-col gap-3">
          <Link href="/" aria-label="Prep home" className="group self-start">
            <Logo size={30} />
          </Link>
          <span className="max-w-xs text-[15px] text-muted">Notes, syllabus and past papers for your exam, and AI that knows what it will ask.</span>
          <span className="mt-2 text-sm text-faint">© {new Date().getFullYear()} Prep</span>
        </div>
        {COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3 text-[14px] font-semibold text-muted">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-faint">{c.title}</span>
            {c.links.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="w-fit transition-colors hover:text-foreground">
                  {l.label}
                </a>
              ) : (
                <Link key={l.label} href={l.section ? `${base}${l.href}` : l.href} className="w-fit transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              ),
            )}
          </nav>
        ))}
      </div>
    </footer>
  );
}
