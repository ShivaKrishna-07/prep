"use client";

// The night before, from the film's Hook and Pain scenes: the lock screen rolling to 10:00 with the exam's
// reminder, the countdown, and the three things wrong with tonight. Group chats full of "final" notes, a plea for
// the 2019 paper seen by everyone and answered by no one, and a lecture three hours long.
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarDays, Camera, CheckCheck, FileText, Flashlight, Play } from "lucide-react";
import { Count, EASE, Marker, Phone, hms, useCountdown, useStill } from "./kit";
import { Reveal } from "./section";
import { EYEBROW } from "./styles";

type Chat = { name: string; members: number; who: string; text?: string; file?: string; unread: number; x: number; y: number; r: number };
const CHATS: Chat[] = [
  { name: "CSE-B Official", members: 68, who: "Rahul", file: "notes_final_FINAL.pdf", unread: 12, x: -6, y: 0, r: -5 },
  { name: "OS Exam 2024", members: 141, who: "Sneha", text: "unit 3 notes anyone??", unread: 37, x: 16, y: 26, r: 4 },
  { name: "Seniors CSE", members: 203, who: "Kiran", file: "notes_v3_REAL.pdf", unread: 64, x: 4, y: 54, r: -2 },
];

function ChatCard({ c }: { c: Chat }) {
  const initials = c.name
    .split(/[\s-]/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="relative w-[250px] rounded-[16px] border border-line bg-card p-3 shadow-hover">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full border border-line bg-sunken text-[11px] font-bold">{initials}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-bold">{c.name}</span>
          <span className="block text-[10.5px] text-muted">{c.members} members</span>
        </span>
      </div>
      <div className="mt-2.5 rounded-[12px] border border-line bg-sunken px-3 py-2">
        <div className="text-[10.5px] font-semibold text-muted">{c.who}</div>
        {c.text && <div className="text-[13px] font-medium">{c.text}</div>}
        {c.file && (
          <div className="mt-1 flex items-center gap-2">
            <span className="icon-box size-7 bg-card">
              <FileText size={13} strokeWidth={1.9} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold">{c.file}</span>
              <span className="block text-[10px] text-muted">PDF · 2.4 MB</span>
            </span>
          </div>
        )}
      </div>
      <span className="badge-ink absolute -right-2 -top-2 h-6 min-w-6 justify-center text-[11px]">{c.unread}</span>
    </div>
  );
}

/** Notes, scattered: the chats spread out from a heap as they come into view */
function Chats() {
  const still = useStill();
  return (
    <div className="relative h-full w-[270px]">
      {CHATS.map((c, i) => (
        <motion.div
          key={c.name}
          className="absolute left-0 top-0"
          style={{ zIndex: i }}
          initial={still ? false : { x: 10, y: 30, rotate: 0, opacity: 0 }}
          whileInView={{ x: c.x, y: c.y, rotate: c.r, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 + i * 0.12 }}
        >
          <ChatCard c={c} />
        </motion.div>
      ))}
    </div>
  );
}

/** Past papers, nowhere: seen by everyone, answered by no one */
function Plea() {
  const still = useStill();
  return (
    <div className="flex w-full max-w-[290px] flex-col items-end">
      <motion.div
        className="rounded-[26px] rounded-br-[8px] bg-primary px-5 py-3.5 text-primary-foreground shadow-hover"
        initial={still ? false : { opacity: 0, scale: 0.7, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0, x: still ? 0 : [0, 0, -7, 6, -4, 2, 0] }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: EASE, scale: { type: "spring", stiffness: 220, damping: 16 }, x: { duration: 1.6, times: [0, 0.3, 0.72, 0.8, 0.87, 0.94, 1] } }}
      >
        <div className="text-[19px] font-bold tracking-[-0.025em]">anyone has the 2019 paper??</div>
        <div className="mt-1 flex items-center justify-end gap-1.5 text-[11px] font-medium opacity-60">
          10:02 PM <CheckCheck size={14} />
        </div>
      </motion.div>
      <div className="mt-3 flex items-center gap-4 text-[14px] font-semibold text-muted">
        <SeenBy />
        <span className="font-extrabold text-foreground">
          <Marker delay={1.1}>0 replies</Marker>
        </span>
      </div>
    </div>
  );
}

/** "Seen by", counting up once it's on screen */
function SeenBy() {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  return (
    <span ref={ref} className="tabular-nums">
      Seen by <Count to={seen ? 63 : 3} />
    </span>
  );
}

/** The lecture: three hours long */
function Lecture() {
  return (
    <div className="w-full max-w-[300px] overflow-hidden rounded-[16px] border border-line bg-card shadow-hover">
      <div className="relative grid h-[124px] place-items-center bg-gradient-to-br from-[#EFEBE1] to-[#E4DED0] dark:from-white/[0.07] dark:to-white/[0.02]">
        <div className="flex flex-col items-center">
          <span className="text-[9.5px] font-bold tracking-[0.14em] text-[#666] dark:text-muted">FULL COURSE</span>
          <span className="text-[19px] font-extrabold tracking-[-0.04em] text-[#0A0A0A] dark:text-foreground">Operating Systems</span>
          <span className="mt-2 grid size-10 place-items-center rounded-full bg-[#0A0A0A]/90 text-white">
            <Play size={16} fill="currentColor" className="ml-0.5" />
          </span>
        </div>
        <span className="absolute inset-x-0 bottom-0 h-1 bg-black/10">
          <span className="block h-full w-[0.6%] bg-[#0A0A0A]" />
        </span>
        <motion.span className="badge-ink absolute bottom-2.5 right-2.5 text-[12px]" initial={{ scale: 1 }} whileInView={{ scale: [1, 1.35, 1] }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 0.6, ease: EASE }}>
          3:04:12
        </motion.span>
      </div>
      <div className="p-3">
        <div className="truncate text-[13px] font-bold">Operating Systems: Full Course, Units 1 to 5</div>
        <div className="mt-0.5 text-[11.5px] tabular-nums text-muted">Lecture · 0:00 / 3:04:12</div>
      </div>
    </div>
  );
}

const PAINS = [
  { title: "Notes are scattered across group chats.", visual: Chats },
  { title: "Past papers are nowhere.", visual: Plea },
  { title: "And the lecture video is three hours long.", visual: Lecture },
];

/** The lock screen: 9:59 rolls to 10:00 and the exam's reminder drops in */
function LockScreen() {
  const still = useStill();
  return (
    <Phone className="w-[230px] sm:w-[250px]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4EFE3] via-[#FBF9F4] to-[#ECE5D6] dark:from-[#22201b] dark:via-[#171614] dark:to-[#1d1b17]" />
      <div className="relative flex flex-col items-center pt-12">
        <span className="text-[12px] font-semibold text-muted">Monday, 14 April</span>
        <span className="relative mt-0.5 grid h-[58px] overflow-hidden text-[56px] font-bold leading-[58px] tracking-[-0.04em] tabular-nums">
          <motion.span className="col-start-1 row-start-1 text-center" initial={still ? { y: "-100%" } : { y: "0%" }} whileInView={{ y: "-100%" }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.45, ease: EASE }}>
            9:59
          </motion.span>
          <motion.span className="col-start-1 row-start-1 text-center" initial={still ? { y: "0%" } : { y: "100%" }} whileInView={{ y: "0%" }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.45, ease: EASE }}>
            10:00
          </motion.span>
        </span>
      </div>
      <motion.div
        className="relative mx-3 mt-5 rounded-[18px] bg-card/95 p-3 text-left shadow-hover"
        initial={still ? false : { opacity: 0, y: -40, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 190, damping: 15, delay: 0.4 }}
      >
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded-[6px] bg-primary text-primary-foreground">
            <CalendarDays size={11} strokeWidth={2.2} />
          </span>
          <span className="flex-1 text-[10.5px] font-semibold text-muted">Calendar</span>
          <span className="text-[10px] text-faint">now</span>
        </div>
        <div className="mt-1.5 text-[13px] font-bold tracking-[-0.01em]">Exam · Operating Systems</div>
        <div className="text-[11px] text-muted">Tomorrow, 10:00 AM · Hall 204</div>
      </motion.div>
      {[Flashlight, Camera].map((Icon, i) => (
        <span key={i} className={`absolute bottom-7 grid size-9 place-items-center rounded-full bg-foreground/[0.07] ${i ? "right-6" : "left-6"}`}>
          <Icon size={15} strokeWidth={1.8} />
        </span>
      ))}
      <span className="absolute bottom-2 left-1/2 h-1 w-20 -translate-x-1/2 rounded-full bg-foreground/80" />
    </Phone>
  );
}

export function Night() {
  const left = useCountdown(12 * 3600);
  return (
    <section id="night" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Reveal>
          <span className={`inline-flex items-center gap-2 ${EYEBROW}`}>
            <span aria-hidden className="h-[3px] w-5 rounded-full bg-marker" />
            10 PM, the night before
          </span>
          <h2 className="mt-4 text-balance text-[38px] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-5xl md:text-[60px]">Your exam is tomorrow morning.</h2>
          <p className="mt-3 text-[26px] font-semibold tracking-[-0.03em] text-muted sm:text-[32px]">It&apos;s ten at night.</p>
          <div className="mt-10">
            <span className="text-[18px] font-bold text-muted">Exam in</span>
            <div className="text-[64px] font-extrabold leading-none tracking-[-0.055em] tabular-nums sm:text-[96px]">{hms(left)}</div>
            <div className="mt-3 text-[20px] font-bold tracking-[-0.025em] sm:text-[24px]">
              Tomorrow, <Marker delay={0.3}>10:00 AM</Marker>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex justify-center lg:justify-end">
          <div className="-rotate-2">
            <LockScreen />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-5 md:grid-cols-3">
        {PAINS.map((p, i) => {
          const V = p.visual;
          return (
            <Reveal key={p.title} delay={i * 0.08} className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-card shadow-card">
              <div className="relative flex h-[250px] items-center justify-center overflow-hidden bg-gradient-to-b from-sunken to-card p-6">
                <V />
              </div>
              <div className="p-6 pt-5">
                <span className="text-[12px] font-bold tabular-nums text-faint">0{i + 1}</span>
                <h3 className="mt-1 text-[21px] font-extrabold leading-snug tracking-[-0.03em]">{p.title}</h3>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
