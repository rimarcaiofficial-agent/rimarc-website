import { Link } from "react-router";
import { ArrowRight, AudioLines, CalendarCheck2, ClipboardList, PhoneCall, UserRoundCheck } from "lucide-react";
import CallPlayer, { UpcomingCall } from "../components/CallPlayer";
import { Eyebrow, Reveal } from "../components/Brand";
import { usePageMeta } from "../lib/usePageMeta";
import type { PagePath } from "../data/seo";
import { solutionByPath, type Solution } from "../data/solutions";
import WhatItSolves from "../sections/WhatItSolves";

const STEPS = [
  { icon: PhoneCall, title: "Calls within a minute", text: "Every new enquiry gets a call while interest is highest." },
  { icon: UserRoundCheck, title: "Starts with context", text: "Uses the details from your form or CRM, so it confirms instead of asking again." },
  { icon: ClipboardList, title: "Captures every answer", text: "Outcome, interest, budget, timeline, a summary and the recording, logged automatically." },
  { icon: CalendarCheck2, title: "Books and hands over", text: "Confirms the meeting, sends the invite and briefs your team." },
];

/** One page per industry for RIMARC Voice: recordings, the problems it solves and how it works. */
export default function VoiceSolution({ path }: { path: PagePath }) {
  usePageMeta(path);
  const s = solutionByPath(path) as Solution;
  return (
    <>
      <section className="container-page pb-16 pt-10 lg:pt-14">
        <nav aria-label="Breadcrumb" className="text-[14px] text-muted">
          <Link to="/" className="hover:text-ink">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/#solutions" className="hover:text-ink">Solutions</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{s.industry}</span>
        </nav>
        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium">
              <span className="pulse-dot h-2 w-2 rounded-full bg-arc-teal" aria-hidden="true" />
              {s.product} · {s.industry}
            </span>
            <h1 className="display mt-6 text-[42px] sm:text-[60px]">{s.heroTitle}</h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-lg text-lg text-muted">{s.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/demos/ai-voice-sales-agent" className="btn-primary" data-demo-cta="">
                Try a live demo <ArrowRight size={17} />
              </Link>
              <a href="#calls" className="btn-secondary">
                <AudioLines size={17} /> Hear a real call
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page pb-20">
        <Reveal>
          <Eyebrow>The problem</Eyebrow>
        </Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {s.pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="card h-full p-6">
                <p className="text-[13px] font-semibold text-subtle">0{i + 1}</p>
                <p className="mt-2 text-lg font-semibold">{p.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="calls" className="container-page scroll-mt-28 pb-24">
        <Reveal>
          <Eyebrow>Hear it in action</Eyebrow>
          <h2 className="heading mt-5 text-[34px] sm:text-[46px]">Real calls, start to finish.</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Press play, or jump straight to a moment. Names and projects in demo calls are fictional; the conversations
            are real calls with our agent.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6">
          {s.recordings.map((r) => (
            <Reveal key={r.id}>
              <CallPlayer rec={r} />
            </Reveal>
          ))}
          {s.recordings.length === 0 && (
            <Reveal>
              <div className="flex flex-col items-center rounded-[var(--radius-card)] bg-navy px-6 py-16 text-center text-white">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                  <span className="pulse-ring absolute inset-0 rounded-full" aria-hidden="true" />
                  <AudioLines size={34} className="eq-icon text-[#C4B1FF]" aria-hidden="true" />
                </span>
                <p className="mt-6 text-[22px] font-semibold">{s.industry} demo calls are on their way</p>
                <p className="mt-2 max-w-md text-white/70">
                  We're recording them now. Want to hear the agent first? Get a live call in under a minute.
                </p>
                <Link to="/demos/ai-voice-sales-agent" className="btn mt-7 bg-white text-ink hover:-translate-y-0.5" data-demo-cta="">
                  Try a live demo <ArrowRight size={17} />
                </Link>
              </div>
            </Reveal>
          )}
          {s.upcoming.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {s.upcoming.map((u, i) => (
                <Reveal key={u.id} delay={i * 80}>
                  <UpcomingCall item={u} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {s.slug === "real-estate" ? (
        <WhatItSolves />
      ) : (
        <section className="container-page pb-24">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="heading mt-5 text-[34px] sm:text-[46px]">From enquiry to booked, without the busywork.</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="card h-full p-6">
                  <Icon size={22} className="text-arc-violet" />
                  <p className="mt-4 font-semibold">{title}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="container-page pb-24">
        <Reveal>
          <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="heading text-[28px] sm:text-[36px]">Want to hear it call you?</h2>
              <p className="mt-2 text-muted">Enter your details and our agent will call you within a minute.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/demos/ai-voice-sales-agent" className="btn-primary" data-demo-cta="">
                Try a live demo <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn-secondary">Talk to us</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
