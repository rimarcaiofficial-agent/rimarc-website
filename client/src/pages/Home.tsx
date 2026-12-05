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
} from "lucide-react";
import Picture from "../components/Picture";
import { Arc, Eyebrow, Reveal } from "../components/Brand";
import { usePageMeta } from "../lib/usePageMeta";
import HeroAnimation from "../components/HeroAnimation";
import { SOLUTIONS } from "../data/solutions";

export default function Home() {
  usePageMeta("/");
  return (
    <>
      <Hero />
      <ProductVideo />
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
            <a href="#video" className="btn-primary">
              <CirclePlay size={18} /> Watch the 2-minute video
            </a>
            <Link to="/demos/ai-voice-sales-agent" className="btn-secondary" data-demo-cta="">
              Try a live demo <ArrowRight size={17} />
            </Link>
          </div>
          <p className="mt-8 flex items-center gap-2.5 text-[14px] text-muted">
            <span className="pulse-dot h-2 w-2 rounded-full bg-arc-teal" aria-hidden="true" />
            Live now: RIMARC Voice for real estate, healthcare and e-commerce.
          </p>
        </Reveal>
      </div>

      <Reveal delay={150}>
        <HeroAnimation />
      </Reveal>
    </section>
  );
}

function ProductVideo() {
  return (
    <section id="video" className="container-page scroll-mt-28 pb-24 lg:pb-32">
      <Reveal className="grid items-end gap-6 lg:grid-cols-2">
        <div>
          <Eyebrow>See it work</Eyebrow>
          <h2 className="heading mt-5 text-[36px] sm:text-[50px]">One lead, from enquiry to booked meeting.</h2>
        </div>
        <p className="max-w-lg text-lg text-muted lg:justify-self-end">
          Watch RIMARC Voice call a new lead, handle a real conversation, book the meeting and log every detail for your
          team, with no one lifting a finger.
        </p>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-12 overflow-hidden rounded-[var(--radius-card)] bg-navy shadow-[var(--shadow-float)]">
          <video
            className="block aspect-video w-full"
            controls
            playsInline
            preload="none"
            poster="/media/rimarc-voice-product-video-poster.jpg"
            src="/media/rimarc-voice-product-video.mp4"
            aria-label="RIMARC Voice product video"
          />
        </div>
      </Reveal>
    </section>
  );
}

const ICONS = { "real-estate": Building2, healthcare: Stethoscope, "e-commerce": ShoppingBag, "sales-intelligence": ChartLine };

function Solutions() {
  return (
    <section id="solutions" className="container-page scroll-mt-28 pb-24 lg:pb-32">
      <Reveal className="grid items-end gap-6 lg:grid-cols-2">
        <div>
          <Eyebrow>Solutions</Eyebrow>
          <h2 className="heading mt-5 text-[36px] sm:text-[50px]">One agent, different flows.</h2>
        </div>
        <p className="max-w-lg text-lg text-muted lg:justify-self-end">
          The same agent, set up for the way your industry sells. Pick yours to hear real calls.
        </p>
      </Reveal>
      <div className="relative mt-14">
        <Arc className="pointer-events-none absolute -top-6 left-4 right-4 hidden h-16 w-[calc(100%-2rem)] opacity-70 md:block" strokeWidth={2} />
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => {
            const Icon = ICONS[s.slug as keyof typeof ICONS] ?? LineChart;
            const live = s.status === "live";
            return (
              <Reveal key={s.slug} delay={i * 80}>
                <Link
                  to={s.path}
                  className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow-float)]"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-arc-violet">
                      <Icon size={22} />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                        live ? "bg-arc-teal/10 text-[#0F766E]" : "bg-surface text-muted"
                      }`}
                    >
                      {live ? "Live" : "Coming soon"}
                    </span>
                  </span>
                  <span className="mt-6 text-[13px] font-medium text-subtle">{s.product}</span>
                  <span className="mt-1 text-xl font-semibold">{s.cardTitle}</span>
                  <span className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{s.cardText}</span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold">
                    {live ? "Hear real calls" : "Get early access"}
                    <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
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
