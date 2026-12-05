import { useEffect, useRef, useState } from "react";
import { AudioLines, Pause, Play } from "lucide-react";
import type { Recording, UpcomingRecording } from "../data/solutions";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * A call recording with a progress bar, highlight markers, a transcript that follows the audio and the
 * call outcome. The audio only loads when someone presses play.
 */
export default function CallPlayer({ rec }: { rec: Recording }) {
  const audio = useRef<HTMLAudioElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const onTime = () => setTime(a.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onPause);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onPause);
    };
  }, []);

  const active = rec.transcript.reduce((acc, l, i) => (time >= l.start ? i : acc), -1);
  const activeMoment = rec.highlights.reduce((acc, h, i) => (time >= h.at && time < h.at + 20 ? i : acc), -1);

  // Keep the line being spoken in view inside the transcript box only (never scroll the page).
  useEffect(() => {
    const box = list.current;
    if (!box || active < 0 || !playing) return;
    const el = box.children[active] as HTMLElement | undefined;
    if (el) box.scrollTo({ top: el.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [active, playing]);

  const seek = (t: number) => {
    const a = audio.current;
    if (!a) return;
    setTime(t);
    // Before the audio has loaded, the position can only be set once its length is known.
    if (a.readyState >= 1) a.currentTime = t;
    else a.addEventListener("loadedmetadata", () => (a.currentTime = t), { once: true });
    void a.play();
  };
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) void a.play();
    else a.pause();
  };
  const pct = Math.min(100, (time / rec.duration) * 100);

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-navy text-white shadow-[var(--shadow-float)]">
      <audio ref={audio} src={rec.audio} preload="none" />
      <div className="flex flex-wrap items-start justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
        <div>
          <p className="text-[13px] text-white/60">{rec.label}</p>
          <h3 className="mt-1 text-[22px] font-semibold sm:text-[26px]">{rec.title}</h3>
        </div>
        <div className="flex flex-wrap gap-2 text-[13px] font-medium">
          <span className="rounded-full bg-arc-teal/15 px-3 py-1 text-[#5EE0C3]">{rec.outcome}</span>
          <span className="rounded-full bg-arc-violet/20 px-3 py-1 text-[#C4B1FF]">{rec.language}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-white/80">{fmt(rec.duration)}</span>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4 px-6 sm:px-8">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause recording" : "Play recording"}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-navy transition hover:scale-105"
        >
          {playing ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
        </button>
        <div className="relative flex-1 pt-5">
          {rec.highlights.map((h, i) => (
            <button
              key={h.at}
              type="button"
              onClick={() => seek(h.at)}
              aria-label={`Jump to moment ${i + 1}: ${h.title}`}
              className={`absolute top-0 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border text-[11px] font-semibold ${
                activeMoment === i ? "border-arc-orange bg-arc-orange text-white" : "border-arc-orange/60 bg-navy text-[#FFB27A]"
              }`}
              style={{ left: `${(h.at / rec.duration) * 100}%` }}
            >
              {i + 1}
            </button>
          ))}
          <div
            className="relative h-2 cursor-pointer rounded-full bg-white/15"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              seek(((e.clientX - r.left) / r.width) * rec.duration);
            }}
          >
            <div className="arc-bar absolute inset-y-0 left-0 rounded-full" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <span className="w-24 shrink-0 text-right font-mono text-[13px] text-white/70">
          {fmt(time)} / {fmt(rec.duration)}
        </span>
      </div>

      <div className="mt-8 grid gap-0 border-t border-white/10 lg:grid-cols-[1fr_1.25fr]">
        <div className="border-white/10 px-6 py-6 sm:px-8 lg:border-r">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFB27A]">Moments to listen for</p>
          <ol className="mt-4 grid gap-3">
            {rec.highlights.map((h, i) => (
              <li key={h.at}>
                <button
                  type="button"
                  onClick={() => seek(h.at)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    activeMoment === i ? "border-arc-orange bg-white/10" : "border-white/10 hover:border-white/25"
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-semibold">
                      <span className="mr-2 text-[#FFB27A]">{i + 1}</span>
                      {h.title}
                    </span>
                    <span className="font-mono text-[12px] text-white/50">{fmt(h.at)}</span>
                  </span>
                  <span className="mt-1 block text-[14px] text-white/70">{h.text}</span>
                  <span className="mt-1.5 block text-[13px] italic text-white/50">{h.quote}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="px-6 py-6 sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">Transcript</p>
          <ol ref={list} className="relative mt-4 max-h-[420px] space-y-1 overflow-y-auto pr-2">
            {rec.transcript.map((l, i) => {
              const agent = l.speaker === "agent";
              return (
                <li key={l.start}>
                  <button
                    type="button"
                    onClick={() => seek(l.start)}
                    className={`grid w-full grid-cols-[44px_84px_1fr] gap-2 rounded-xl px-2 py-2 text-left text-[14px] leading-relaxed transition ${
                      active === i ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <span className="font-mono text-[12px] text-white/40">{fmt(l.start)}</span>
                    <span className={`font-semibold ${agent ? "text-[#C4B1FF]" : "text-[#FFB27A]"}`}>
                      {agent ? rec.agentName : rec.prospectName}
                    </span>
                    <span className={active === i ? "text-white" : "text-white/75"}>{l.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-[14px] text-white/75 sm:px-8">
        <span className="font-semibold text-white">Call summary: </span>
        {rec.summary}
      </div>
    </div>
  );
}

/** A planned recording slot: an animated audio icon and a short note. */
export function UpcomingCall({ item }: { item: UpcomingRecording }) {
  return (
    <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line bg-white px-5 py-5">
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface">
        <span className="pulse-ring absolute inset-0 rounded-full" aria-hidden="true" />
        <AudioLines size={22} className="eq-icon text-arc-violet" aria-hidden="true" />
      </span>
      <span>
        <span className="block font-semibold">{item.title}</span>
        <span className="mt-0.5 block text-[14px] text-muted">{item.note}</span>
      </span>
    </div>
  );
}
