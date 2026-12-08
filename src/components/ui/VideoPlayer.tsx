"use client";

// Our own video controls, ported from Prodo's player: a big play button over the poster, then a seek bar, time,
// sound, speed and full screen that fade while the video plays and the pointer rests. Added for Prep: a seek bar
// drawn in the highlighter yellow with what's buffered behind it, keys (space or K, arrows, M, F), double-click
// for full screen, iPhone full screen, a spinner while it buffers and a replay at the end. The frame stays dark in
// both themes, like any video.
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, Gauge, Loader2, Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const ICON = "grid size-9 shrink-0 place-items-center rounded-lg text-white transition hover:bg-white/15 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

type IOSVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function VideoPlayer({
  src,
  poster,
  className = "",
  autoPlay = false,
  big = false,
  preload = "none",
  label,
  title = "Video",
}: {
  src: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  big?: boolean;
  preload?: "none" | "metadata" | "auto";
  /** A short line under the big play button, before the first play ("Watch the film · 1:03") */
  label?: string;
  title?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const hide = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [full, setFull] = useState(false);
  const [menu, setMenu] = useState(false);
  const [awake, setAwake] = useState(true);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  useEffect(() => () => void (hide.current && clearTimeout(hide.current)), []);
  useEffect(() => {
    if (autoPlay) void video.current?.play().catch(() => undefined);
  }, [autoPlay]);

  function wake() {
    setAwake(true);
    if (hide.current) clearTimeout(hide.current);
    hide.current = setTimeout(() => setAwake(false), 2500);
  }
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => undefined);
    else v.pause();
  };
  const seek = (t: number) => {
    const v = video.current;
    if (!v) return;
    const to = Math.max(0, Math.min(duration || v.duration || 0, t));
    v.currentTime = to;
    setTime(to);
  };
  const fullscreen = () => {
    const v = video.current as IOSVideo | null;
    if (document.fullscreenElement) return void document.exitFullscreen();
    if (box.current?.requestFullscreen) return void box.current.requestFullscreen().catch(() => undefined);
    // iPhone Safari can only put the video itself in full screen
    v?.webkitEnterFullscreen?.();
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    // Leave the seek bar's own arrow keys alone
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    const v = video.current;
    if (!v) return;
    const key = e.key.toLowerCase();
    if (key === " " || key === "k") toggle();
    else if (key === "arrowright") seek(v.currentTime + 5);
    else if (key === "arrowleft") seek(v.currentTime - 5);
    else if (key === "m") v.muted = !v.muted;
    else if (key === "f") fullscreen();
    else return;
    e.preventDefault();
    wake();
  };

  const show = !playing || awake || menu;
  const played = duration ? (time / duration) * 100 : 0;
  const loaded = duration ? (buffered / duration) * 100 : 0;

  return (
    <div
      ref={box}
      role="region"
      aria-label={title}
      onKeyDown={onKey}
      className={`group relative overflow-hidden bg-black ${full ? "grid place-items-center" : ""} ${show ? "" : "cursor-none"} ${className}`}
      onPointerMove={wake}
      onPointerLeave={() => setAwake(false)}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        playsInline
        preload={autoPlay ? "auto" : preload}
        aria-label={title}
        className={`block size-full ${full ? "object-contain" : "object-cover"}`}
        onClick={toggle}
        onDoubleClick={fullscreen}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
          setEnded(false);
          wake();
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setEnded(true);
          setAwake(true);
        }}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onCanPlay={() => setWaiting(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onProgress={(e) => {
          const b = e.currentTarget.buffered;
          if (b.length) setBuffered(b.end(b.length - 1));
        }}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />

      {/* The big button: play before the first press and after a pause, replay at the end */}
      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={ended ? "Play again" : "Play"}
          className="absolute inset-0 grid place-items-center bg-black/[0.04] transition-colors hover:bg-black/10 focus-visible:outline-none"
        >
          <span className="flex flex-col items-center gap-4">
            <span
              className={`relative grid place-items-center rounded-full bg-white text-[#0A0A0A] shadow-[0_20px_50px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-spring group-hover:scale-110 group-active:scale-95 ${big ? "size-16 sm:size-24" : "size-14 sm:size-16"}`}
            >
              {!started && <span className="absolute inset-0 animate-ping rounded-full bg-white/60 [animation-duration:2.2s]" />}
              {ended ? <RotateCcw size={big ? 30 : 22} className="relative" /> : <Play size={big ? 30 : 22} fill="currentColor" className="relative ml-1" />}
            </span>
            {label && !started && (
              <span className="hidden rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-bold text-[#0A0A0A] shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur sm:inline-flex">{label}</span>
            )}
          </span>
        </button>
      )}

      {waiting && playing && (
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <Loader2 size={40} className="animate-spin text-white/90" />
        </span>
      )}

      {started && (
        <div
          className={`absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-2 pt-12 transition-opacity duration-200 ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {/* The seek bar: buffered, played, a knob on hover, and a real range input on top for keys and readers */}
          <div className="group/seek relative flex h-4 items-center">
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/25 transition-[height] duration-150 group-hover/seek:h-1.5">
              <div className="absolute inset-y-0 left-0 rounded-full bg-white/35" style={{ width: `${loaded}%` }} />
              <div className="absolute inset-y-0 left-0 rounded-full bg-marker" style={{ width: `${played}%` }} />
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-marker shadow-[0_0_0_3px_rgba(0,0,0,0.35)] transition-transform duration-150 group-hover/seek:scale-100"
              style={{ left: `${played}%` }}
            />
            <input
              type="range"
              aria-label="Seek"
              min={0}
              max={duration || 0}
              step={0.05}
              value={time}
              onChange={(e) => seek(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
          <div className="relative flex items-center gap-0.5">
            <button type="button" className={ICON} onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            <button type="button" className={ICON} onClick={() => video.current && (video.current.muted = !video.current.muted)} aria-label={muted ? "Sound on" : "Sound off"}>
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <span className="px-1.5 text-xs font-semibold tabular-nums text-white">
              {clock(time)} / {clock(duration)}
            </span>
            <button type="button" className={`${ICON} ml-auto w-auto gap-1.5 px-2.5 text-xs font-bold`} onClick={() => setMenu(!menu)} aria-label="Playback speed" aria-expanded={menu}>
              <Gauge size={16} /> {speed === 1 ? "1×" : `${speed}×`}
            </button>
            <button type="button" className={ICON} onClick={fullscreen} aria-label={full ? "Exit full screen" : "Full screen"}>
              {full ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
            {menu && (
              <div className="absolute bottom-11 right-10 z-10 min-w-36 rounded-xl border border-white/10 bg-black/90 p-1 text-sm text-white shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md">
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left hover:bg-white/10"
                    onClick={() => {
                      if (video.current) video.current.playbackRate = s;
                      setSpeed(s);
                      setMenu(false);
                    }}
                  >
                    <span className="w-4">{s === speed && <Check size={15} />}</span>
                    {s === 1 ? "Normal" : `${s}×`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
