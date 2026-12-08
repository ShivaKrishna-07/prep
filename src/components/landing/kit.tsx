"use client";

// The landing's shared pieces, rebuilt from the pitch film's ui.tsx so they live in the page: the P mark and
// wordmark, the highlighter, numbers that count, the app's window and navbar, a phone, a frame with a light
// running round its edge, the heat scale, a cursor, and the beat clock every live picture runs on. The clock plays
// only while its picture is on screen, loops, and for anyone who prefers less motion it rests on the picture's
// fullest moment.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MotionConfig, motion, useInView, useReducedMotion, useSpring, useTransform } from "framer-motion";

/**
 * The visitor's reduced-motion setting, read only after the first render: the server can't know it, so the first
 * render has to match the server's HTML or React throws the page away and starts again.
 */
export function useStill() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}

/** Around a page of these pieces: for anyone who prefers less motion, nothing moves or scales, things only fade */
export function Calm({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const GLIDE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const POP = { type: "spring", stiffness: 420, damping: 24 } as const;

/** How often a topic is asked, cold to hot (the film's scale); text on it is always ink */
export const HEAT = ["#FFF1BF", "#FFE07A", "#FFC93D", "#FFA235", "#F7712E", "#E8452C"];
export const heatOf = (n: number) => HEAT[Math.max(0, Math.min(HEAT.length - 1, n - 2))];
/** A cell nobody asked about */
export const COLD = "bg-[#F0EEE8] dark:bg-white/[0.07]";
/** The examiner's red pen and the student's blue one, on paper that stays paper in both themes */
export const RED = "#D7262B";
export const BLUE = "#1F3A93";

/**
 * The beat clock: `beats` are each beat's length in ms. Returns the ref to put on the picture, the current beat,
 * and the loop count (key the picture's inside on it, so every loop starts fresh).
 */
export function useBeats(beats: readonly number[], rest = beats.length - 1) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const inView = useInView(ref, { amount: 0.3 });
  const [beat, setBeat] = useState(0);
  const [loop, setLoop] = useState(0);
  useEffect(() => {
    if (still || !inView) return;
    const id = setTimeout(() => {
      if (beat + 1 < beats.length) setBeat(beat + 1);
      else {
        setBeat(0);
        setLoop((l) => l + 1);
      }
    }, beats[beat]);
    return () => clearTimeout(id);
  }, [beat, beats, inView, still]);
  return { ref, beat: still ? rest : beat, loop, still };
}

/** Letters typed one by one while `active`; the whole text when `done` */
export function useTyped(text: string, active: boolean, done: boolean, ms = 55) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setN((v) => (v < text.length ? v + 1 : v)), ms);
    return () => clearInterval(id);
  }, [active, text, ms]);
  return done ? text.length : n;
}

/** A clock counting down from `from` seconds, one second at a time */
export function useCountdown(from: number) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : from)), 1000);
    return () => clearInterval(id);
  }, [from]);
  return left;
}
export const hms = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/**
 * The highlighter, swept left to right behind the words that matter. With `on` it follows the picture's beats;
 * without, it sweeps once when it scrolls into view.
 */
export function Marker({ children, on, delay = 0, className = "" }: { children: ReactNode; on?: boolean; delay?: number; className?: string }) {
  const still = useStill();
  const bar: CSSProperties = {
    left: "-0.08em",
    right: "-0.08em",
    top: "0.42em",
    bottom: "0.02em",
    background: "rgb(var(--marker) / var(--marker-alpha))",
    borderRadius: "0.1em 0.18em 0.12em 0.2em",
    transformOrigin: "left center",
  };
  const shown = on ?? true;
  return (
    <span className={`relative isolate inline-block ${className}`}>
      {still ? (
        <span aria-hidden className="absolute -z-10" style={{ ...bar, transform: `rotate(-0.8deg) scaleX(${shown ? 1 : 0})` }} />
      ) : on === undefined ? (
        <motion.span
          aria-hidden
          className="absolute -z-10"
          style={{ ...bar, rotate: -0.8 }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay, ease: GLIDE }}
        />
      ) : (
        <motion.span aria-hidden className="absolute -z-10" style={{ ...bar, rotate: -0.8 }} initial={{ scaleX: 0 }} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.5, delay, ease: GLIDE }} />
      )}
      {children}
    </span>
  );
}

const whole = (v: number) => String(Math.round(v));

/** A number that counts to `to` on a spring; `format` should be a stable function */
export function Count({ to, format = whole }: { to: number; format?: (v: number) => string }) {
  const still = useStill();
  const spring = useSpring(to, { stiffness: 80, damping: 20 });
  useEffect(() => {
    if (still) spring.jump(to);
    else spring.set(to);
  }, [spring, to, still]);
  const text = useTransform(spring, format);
  return <motion.span>{text}</motion.span>;
}

/** Prep's mark: an ink square with the P, as the app's navbar draws it */
export function Mark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 select-none place-items-center bg-primary font-extrabold leading-none text-primary-foreground ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.25, fontSize: size * 0.62, letterSpacing: "-0.04em" }}
    >
      P
    </span>
  );
}

export function Logo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark size={size} className="transition-transform duration-300 ease-spring group-hover:scale-105 group-active:scale-95" />
      <span className="font-extrabold leading-none tracking-[-0.045em] text-foreground" style={{ fontSize: size * 0.82 }}>
        Prep
      </span>
    </span>
  );
}

/** The app's navbar, small, inside the pictures */
export function AppBar({ active = "Home" }: { active?: string }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-card px-4">
      <Mark size={22} />
      <span className="text-[15px] font-extrabold tracking-[-0.045em]">Prep</span>
      <span className="ml-auto hidden items-center gap-1 text-[12px] sm:flex">
        {["Home", "Chatbot", "Analyze"].map((l) => (
          <span key={l} className={`rounded-full px-2.5 py-1 ${l === active ? "bg-sunken font-bold text-foreground" : "font-medium text-muted"}`}>
            {l}
          </span>
        ))}
      </span>
      <span className="ml-auto size-6 rounded-full border border-line bg-sunken sm:ml-3" />
    </div>
  );
}

/** A browser window around the app: light chrome, three quiet dots, the address, then the app's navbar */
export function Window({ children, nav = true, url = "prep", active, className = "" }: { children: ReactNode; nav?: boolean; url?: string; active?: string; className?: string }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-[18px] bg-card shadow-lift ring-1 ring-line ${className}`}>
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-line bg-sunken px-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2.5 rounded-full bg-foreground/15" />
        ))}
        <span className="mx-auto flex h-5 max-w-[60%] items-center truncate rounded-md bg-card px-3 text-[10.5px] font-semibold text-faint ring-1 ring-line">{url}</span>
        <span className="w-[42px]" />
      </div>
      {nav && <AppBar active={active} />}
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/** A light running round an edge; put it inside a rounded, overflow-hidden box with a little padding */
export function EdgeLight({ speed = 7, size = "250%" }: { speed?: number; size?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 animate-spin motion-reduce:animate-none"
      style={{
        width: size,
        animationDuration: `${speed}s`,
        background: "conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgb(var(--marker)) 300deg, #FFA235 335deg, transparent 360deg)",
      }}
    />
  );
}

/** A card with the highlighter's light running round its edge */
export function Frame({ children, className = "", inner = "p-4 sm:p-6" }: { children: ReactNode; className?: string; inner?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-line p-[1.5px] shadow-lift ${className}`}>
      <EdgeLight />
      <div className={`relative rounded-[26.5px] bg-card ${inner}`}>{children}</div>
    </div>
  );
}

/** A phone: a near-black frame, the screen, the island */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[9/19] shrink-0 rounded-[2.1rem] bg-[#121212] p-[6px] shadow-[0_30px_60px_rgba(20,20,20,0.22),0_10px_24px_rgba(20,20,20,0.14)] ${className}`}>
      <div className="relative size-full overflow-hidden rounded-[1.75rem] bg-card text-foreground">
        {children}
        <span className="absolute left-1/2 top-2 h-[18px] w-[32%] -translate-x-1/2 rounded-full bg-[#121212]" />
      </div>
    </div>
  );
}

/** The pointer, pressing when `press` */
export function Cursor({ press = false, className = "" }: { press?: boolean; className?: string }) {
  return (
    <motion.svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className={`drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] ${className}`} animate={{ scale: press ? 0.8 : 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}>
      <path d="M5 2.5 19.5 10l-6.4 1.7L9.6 18.2Z" fill="#0A0A0A" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </motion.svg>
  );
}

/** A small pill in a heat colour, for "7×"; `heat` sets the colour when the count is out of fewer than 8 papers */
export function HeatBadge({ n, heat = n, className = "" }: { n: number; heat?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-extrabold leading-4 tabular-nums text-[#0A0A0A] ${className}`} style={{ background: heatOf(heat) }}>
      {n}×
    </span>
  );
}

/** A "New" tag for the features Prep is adding */
export function NewTag({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center rounded-full bg-marker px-2 py-0.5 text-[10.5px] font-extrabold uppercase leading-4 tracking-[0.08em] text-[#0A0A0A] ${className}`}>New</span>;
}
