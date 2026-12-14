import { Link } from "react-router";
import { ArrowLeft, CalendarClock, MailCheck, MessagesSquare } from "lucide-react";
import DemoCallForm from "../components/DemoCallForm";
import Picture from "../components/Picture";
import { Eyebrow, Reveal, Waveform } from "../components/Brand";
import { usePageMeta } from "../lib/usePageMeta";

type Line =
  | { kind: "agent" | "you"; text: string }
  | { kind: "tag"; icon: typeof MessagesSquare; label: string; note: string };

// Lines from the real Raghav demo call (fictional project and prospect). Tags mark what the agent is doing.
const transcript: Line[] = [
  { kind: "agent", text: "Hi, this is Florence, an AI assistant calling on behalf of Elvaris Group. This call is recorded for quality." },
  { kind: "agent", text: "You'd inquired about the Larkspur Towers in Downtown Dubai. Looking at a 3-bedroom for investment. Is that right?" },
  { kind: "you", text: "Yes, that's right. I'm looking at a 3-bedroom, mainly as an investment." },
  { kind: "tag", icon: MessagesSquare, label: "Knows the lead before asking", note: "Confirms the form details instead of asking again" },
  { kind: "you", text: "Weekdays are busy for me. Maybe this coming Sunday?" },
  { kind: "agent", text: "Sure. Would 10:00 AM or 12:00 PM be better on Sunday?" },
  { kind: "you", text: "Let's keep it at 10 AM." },
  { kind: "tag", icon: CalendarClock, label: "Books at your time", note: "Turns “maybe Sunday” into an exact, confirmed slot" },
  { kind: "agent", text: "I'll send the Google Meet link to your email. Is it R-A-G-H-A-V at gmail dot com?" },
  { kind: "tag", icon: MailCheck, label: "Gets the details right", note: "Spells the email back before the invite goes out" },
];

export default function VoiceDemo() {
  usePageMeta("/demos/ai-voice-sales-agent");
  return (
    <>
      <section className="container-page pb-14 pt-10 lg:pt-14">
        <nav aria-label="Breadcrumb" className="text-[14px] text-muted">
          <Link to="/" className="hover:text-ink">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">Book a demo call</span>
        </nav>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium">
              <span className="pulse-dot h-2 w-2 rounded-full bg-arc-teal" aria-hidden="true" />
              DEMO CALL · RIMARC Voice
            </span>
            <h1 className="display mt-6 text-[44px] sm:text-[64px]">Hear RIMARC Voice call you.</h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-lg text-lg text-muted lg:justify-self-end">
              Tell us about your business and we'll set up a demo call at a time that suits you. Florence, our AI assistant,
              calls you as one of your leads would be called, and books a meeting, live.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page grid gap-6 pb-24 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <DemoCallForm />
        </Reveal>

        <Reveal delay={120}>
          <div className="relative h-full overflow-hidden rounded-[var(--radius-card)] bg-navy">
            <Picture slug="demo-show-apartment" alt="A bright, modern apartment living room" sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0 h-full w-full opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/70 to-[#3b1d6e]/70" />
            <div className="relative p-7 sm:p-9">
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/60">From a real demo call</p>
              <Waveform bars={30} className="mt-4" />
              <ul className="mt-6 space-y-3">
                {transcript.map((m, i) =>
                  m.kind === "tag" ? (
                    <li key={i} className="flex justify-center py-1">
                      <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-left backdrop-blur">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-arc-orange via-arc-pink to-arc-violet">
                          <m.icon size={14} className="text-white" aria-hidden="true" />
                        </span>
                        <span className="text-[12.5px] leading-tight">
                          <span className="block font-semibold text-white">{m.label}</span>
                          <span className="block text-white/60">{m.note}</span>
                        </span>
                      </span>
                    </li>
                  ) : (
                    <li key={i} className={`flex ${m.kind === "you" ? "justify-end" : "justify-start"}`}>
                      <span
                        className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14px] ${
                          m.kind === "you" ? "rounded-br-sm bg-white/15 text-white" : "rounded-bl-sm bg-white text-ink"
                        }`}
                      >
                        {m.text}
                      </span>
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-6 inline-flex rounded-full bg-arc-teal px-4 py-2 text-[13px] font-semibold text-navy">
                Meeting booked ✓
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="how-it-works" className="container-page scroll-mt-28 pb-24">
        <Reveal className="card p-8 sm:p-12">
          <Eyebrow>How it works</Eyebrow>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              ["You request a demo", "Fill in the form. It takes 30 seconds."],
              ["We set up a time", "We get back to you within one working day to agree a time."],
              ["Florence calls you", "Our AI assistant calls you, answers questions and books a meeting, live."],
              ["See the results", "We show you the call summary and recording your team would receive."],
            ].map(([t, d], i) => (
              <li key={t} className="relative">
                <span className="arc-text text-[34px] font-light">0{i + 1}</span>
                <p className="mt-2 font-semibold">{t}</p>
                <p className="mt-1 text-[14px] text-muted">{d}</p>
              </li>
            ))}
          </ol>
          <Link to="/" className="btn-secondary mt-10">
            <ArrowLeft size={16} /> Back to home
          </Link>
        </Reveal>
      </section>
    </>
  );
}
