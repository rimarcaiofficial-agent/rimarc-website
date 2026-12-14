import { Link } from "react-router";
import {
  ArrowRight,
  Building2,
  ChartLine,
  CirclePlay,
  KeyRound,
  Lock,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  UserCheck,
  Wrench,
  LineChart,
  Play,
  CheckCircle2,
  FileText,
  AudioLines,
} from "lucide-react";
import Picture from "../components/Picture";
import { Arc, Eyebrow, Reveal } from "../components/Brand";
import { usePageMeta } from "../lib/usePageMeta";
import HeroAnimation from "../components/HeroAnimation";
import { FEATURED_SOLUTIONS, SOLUTIONS, type Solution } from "../data/solutions";

export default function Home() {
  usePageMeta("/");
  return (
    <>
      <Hero />
      <Solutions />
      <HowWeWork />
      <Trust />
      <ClosingCta />
    </>
  );
}

function Hero() {
  return (
    <section className="container-page grid items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28 lg:pt-20">
      <div>
        <Reveal>
          <Eyebrow>AI agents · Business automation</Eyebrow>
          <h1 className="display mt-6 text-[52px] sm:text-[72px] lg:text-[88px]">
            Automate <span className="arc-text font-normal">Beyond</span> Limits.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            AI agents that take repetitive work off your team: calling and qualifying leads, booking meetings,
            updating your CRM and following up. Starting with RIMARC Voice.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#solutions" className="btn-primary">
              <CirclePlay size={18} /> Watch the solution videos
            </a>
            <Link to="/demos/ai-voice-sales-agent" className="btn-secondary" data-demo-cta="">
              Try a live demo <ArrowRight size={17} />
            </Link>
          </div>
          <p className="mt-8 flex items-center gap-2.5 text-[14px] text-muted">
            <span className="pulse-dot h-2 w-2 rounded-full bg-arc-teal" aria-hidden="true" />
            Live now: RIMARC Voice for real estate and clinics.
          </p>
        </Reveal>
      </div>

      <Reveal delay={150}>
        <HeroAnimation />
      </Reveal>
    </section>
  );
}

const ICONS = { "real-estate": Building2, healthcare: Stethoscope, "e-commerce": ShoppingBag, "sales-intelligence": ChartLine };

const ACCENT = {
  orange: { tint: "from-arc-orange/12 via-arc-pink/8 to-transparent", text: "text-arc-orange", ring: "ring-arc-orange/30" },
  violet: { tint: "from-arc-violet/14 via-arc-teal/8 to-transparent", text: "text-arc-violet", ring: "ring-arc-violet/30" },
};

function Solutions() {
  const soon = SOLUTIONS.filter((s) => s.status === "soon");
  return (
    <section id="solutions" className="container-page scroll-mt-28 pb-24 lg:pb-32">
      <Reveal className="grid items-end gap-6 lg:grid-cols-2">
        <div>
          <Eyebrow>Solutions</Eyebrow>
          <h2 className="heading mt-5 text-[36px] sm:text-[50px]">Pick your industry. Watch it work.</h2>
        </div>
        <p className="max-w-lg text-lg text-muted lg:justify-self-end">
          Each solution has its own product video, a real demo call you can play and a use case you can download.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8">
        {FEATURED_SOLUTIONS.map((s, i) => (
          <Reveal key={s.slug} delay={i * 80}>
            <FeatureTile s={s} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      {soon.length > 0 && (
        <>
          <Reveal className="mt-16 flex items-center gap-4">
            <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-subtle">Coming soon</span>
            <span className="h-px flex-1 bg-line" />
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {soon.map((s, i) => {
              const Icon = ICONS[s.slug as keyof typeof ICONS] ?? LineChart;
              return (
                <Reveal key={s.slug} delay={i * 80}>
                  <Link to="/contact" className="card group flex h-full items-start gap-5 p-6 transition hover:-translate-y-1">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-subtle">
                      <Icon size={22} />
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center gap-3">
                        <span className="text-lg font-semibold">{s.cardTitle}</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-muted">Coming soon</span>
                      </span>
                      <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{s.cardText}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold">
                        Get early access <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

function FeatureTile({ s, flip }: { s: Solution; flip: boolean }) {
  const f = s.feature!;
  const a = ACCENT[f.accent];
  const Icon = ICONS[s.slug as keyof typeof ICONS] ?? LineChart;
  const call = s.recordings[0];
  const mins = call ? `${Math.floor(call.duration / 60)}:${String(Math.round(call.duration % 60)).padStart(2, "0")}` : "";
  return (
    <article className={`relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br ${a.tint} bg-white`}>
      <div className={`grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Link to={`${s.path}#video`} className="group relative block" aria-label={`Watch the ${s.industry.toLowerCase()} product video`}>
          <div className="relative">
          <div className={`overflow-hidden rounded-[1.5rem] bg-navy shadow-[var(--shadow-float)] ring-1 ${a.ring}`}>
            <img src={s.video?.poster} alt="" loading="lazy" className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          </div>
          <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 text-[13px] sm:bottom-4 sm:left-4 sm:gap-3 sm:py-2 sm:pl-2 sm:pr-5 sm:text-[15px] font-semibold text-navy shadow-[var(--shadow-float)] transition group-hover:scale-105">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white sm:h-11 sm:w-11">
              <Play size={18} className="ml-0.5" fill="currentColor" />
            </span>
            Play video · {s.video?.length}
          </span>
          </div>
          <span className="mt-5 hidden flex-wrap items-center gap-2 sm:flex">
            {f.flow.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink">
                  {i === f.flow.length - 1 && <CheckCircle2 size={14} className="mr-1.5 inline text-arc-teal" />}
                  {step}
                </span>
                {i < f.flow.length - 1 && <ArrowRight size={14} className="text-arc-pink" />}
              </span>
            ))}
          </span>
        </Link>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium">
            <span className="pulse-dot h-2 w-2 rounded-full bg-arc-teal" aria-hidden="true" />
            Live · {s.product}
          </span>
          <h3 className="heading mt-5 flex items-center gap-3 text-[34px] sm:text-[46px]">
            <Icon size={34} className={a.text} aria-hidden="true" />
            {s.industry}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted sm:text-xl">{f.tagline}</p>
          <ul className="mt-6 grid gap-2.5">
            {f.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[16px] font-medium">
                <CheckCircle2 size={19} className="shrink-0 text-arc-teal" /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={s.path} className="btn-primary">
              Watch and listen <ArrowRight size={17} />
            </Link>
            {s.useCase && (
              <a href={s.useCase.pdf} target="_blank" rel="noopener" className="btn-secondary">
                <FileText size={17} /> Use case · PDF
              </a>
            )}
          </div>
          {call && (
            <p className="mt-5 flex items-center gap-2 text-[14px] text-muted">
              <AudioLines size={16} className={a.text} /> Real demo call inside · {mins} · {call.outcome.toLowerCase()}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function HowWeWork() {
  const steps = [
    { icon: Search, title: "Understand your process", text: "We map how leads, calls and follow-ups work in your team today." },
    { icon: Wrench, title: "Build and test", text: "We set up the agent and automations, and test them on real calls before launch." },
    { icon: Rocket, title: "Go live", text: "Your leads start getting called, booked and logged, connected to your tools." },
    { icon: LineChart, title: "Monitor and improve", text: "Every call is recorded and reviewed, and the rules stay in your control." },
  ];
  return (
    <section className="container-page pb-24 lg:pb-32">
      <Reveal>
        <Eyebrow>How we work</Eyebrow>
        <h2 className="heading mt-5 text-[36px] sm:text-[50px]">From first call to fully automated.</h2>
      </Reveal>
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 80}>
            <li className="card h-full p-6">
              <span className="flex items-center justify-between">
                <Icon size={22} className="text-arc-violet" />
                <span className="text-[13px] font-semibold text-subtle">0{i + 1}</span>
              </span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Trust() {
  const points = [
    { icon: Lock, title: "Encrypted in transit", text: "Every page and form runs over HTTPS with strict security headers." },
    { icon: UserCheck, title: "Consent first", text: "We only call people who ask for a call, once, and never for marketing." },
    { icon: KeyRound, title: "Secrets stay on the server", text: "API keys and credentials never reach the browser." },
    { icon: ShieldCheck, title: "Minimal data", text: "We collect only what the demo needs and don't sell or share it." },
  ];
  return (
    <section className="container-page py-28 lg:py-36">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Picture
            slug="trust-security"
            alt="Engineers working in a secure server room"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/3] rounded-[var(--radius-card)] lg:aspect-[5/6]"
          />
        </Reveal>
        <Reveal delay={120}>
          <Eyebrow>Trust & Transparency</Eyebrow>
          <h2 className="heading mt-5 text-[38px] sm:text-[50px]">Responsible AI, secure by design</h2>
          <p className="mt-5 max-w-lg text-lg text-muted">
            We build automation that protects your customers' data as carefully as you do.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
                <Icon size={22} className="text-arc-violet" />
                <p className="mt-4 font-semibold">{title}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="container-page pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy">
          <Picture
            slug="cta-laptop"
            alt=""
            sizes="100vw"
            className="absolute inset-0 h-full w-full !bg-navy opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/30" />
          <Arc className="pointer-events-none absolute left-10 right-10 top-8 h-20 w-[calc(100%-5rem)] opacity-90" />
          <div className="relative px-8 py-24 text-center sm:px-14 lg:py-32">
            <h2 className="heading mx-auto max-w-3xl text-[36px] text-white sm:text-[54px]">
              Ready to make your business smarter with AI?
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link to="/demos/ai-voice-sales-agent" className="btn bg-white text-ink hover:-translate-y-0.5" data-demo-cta="">
                Try a Live Demo <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn border border-white/30 text-white hover:border-white/60">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
