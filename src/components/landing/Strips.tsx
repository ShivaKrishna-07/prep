// Two strips running in opposite directions: what Prep does, and subjects in its library. A strip pauses while the
// pointer rests on it.
import { Bot, CalendarClock, FileText, Flame, GraduationCap, ListChecks, MonitorPlay, NotebookPen, PenLine, PlayCircle, Repeat, SunMoon, type LucideIcon } from "lucide-react";
import { Reveal } from "./section";

const DOES: { icon: LucideIcon; text: string }[] = [
  { icon: NotebookPen, text: "Notes for every unit" },
  { icon: ListChecks, text: "Syllabus by branch" },
  { icon: FileText, text: "Past papers by university" },
  { icon: Repeat, text: "Most repeated questions" },
  { icon: Flame, text: "Syllabus heatmap" },
  { icon: CalendarClock, text: "Tonight's plan" },
  { icon: PlayCircle, text: "Jump to the minute" },
  { icon: PenLine, text: "Answer marking" },
  { icon: GraduationCap, text: "Prof Mode" },
  { icon: MonitorPlay, text: "Lecture playlists" },
  { icon: Bot, text: "Study chatbot" },
  { icon: SunMoon, text: "Light and dark" },
];

const SUBJECTS = [
  "Operating Systems",
  "DBMS",
  "Data Structures",
  "Computer Networks",
  "Software Engineering",
  "Discrete Mathematics",
  "Java Programming",
  "Computer Organization",
  "Automata Theory",
  "Introduction to IoT",
  "Electrical Machines",
  "Electromagnetic Fields",
];

export function Strips() {
  return (
    <section aria-label="What Prep does" className="py-14 sm:py-20">
      <Reveal className="relative flex flex-col gap-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        {/* What it does, running left */}
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ ["--marquee-duration" as string]: "70s" }}>
          {[...DOES, ...DOES].map((d, i) => {
            const Icon = d.icon;
            return (
              <span key={i} aria-hidden={i >= DOES.length} className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-card py-1.5 pl-1.5 pr-4 shadow-card">
                <span className="icon-box size-8 rounded-full">
                  <Icon size={15} strokeWidth={1.9} />
                </span>
                <span className="text-[15px] font-bold tracking-[-0.015em]">{d.text}</span>
              </span>
            );
          })}
        </div>
        {/* Subjects in the library, running right */}
        <div className="flex w-max animate-marquee gap-3 [animation-direction:reverse] hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ ["--marquee-duration" as string]: "80s" }}>
          {[...SUBJECTS, ...SUBJECTS].map((s, i) => (
            <span key={i} aria-hidden={i >= SUBJECTS.length} className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[15px] font-bold tracking-[-0.015em] text-primary-foreground">
              <span className="size-2 rounded-full bg-marker" />
              {s}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
