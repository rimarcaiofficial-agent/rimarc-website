import { Link } from "react-router";
import { ArrowRight, CheckCircle2, CirclePlay, Download, FileText } from "lucide-react";
import { Eyebrow, Reveal } from "../components/Brand";
import { usePageMeta } from "../lib/usePageMeta";
import type { PagePath } from "../data/seo";
import { solutionByPath, type Solution } from "../data/solutions";


/** One page per industry for RIMARC Voice: video, the problems it solves and the use case. */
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
              {s.video ? (
                <a href="#video" className="btn-primary">
                  <CirclePlay size={17} /> Watch the video
                </a>
              ) : (
                <Link to="/demos/ai-voice-sales-agent" className="btn-primary" data-demo-cta="">
                  Book a demo call <ArrowRight size={17} />
                </Link>
              )}
              {s.useCase && (
                <a href="#use-case" className="btn-secondary">
                  <FileText size={17} /> Use case
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {s.video && (
        <section id="video" className="container-page scroll-mt-28 pb-24">
          <Reveal>
            <Eyebrow>Product video · {s.video.length}</Eyebrow>
            <h2 className="heading mt-5 text-[34px] sm:text-[46px]">See the whole flow, from enquiry to booked.</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 overflow-hidden rounded-[var(--radius-card)] bg-navy shadow-[var(--shadow-float)]">
              <video
                className="block aspect-video w-full"
                controls
                playsInline
                preload="none"
                poster={s.video.poster}
                src={s.video.src}
                aria-label={`RIMARC Voice for ${s.industry.toLowerCase()} product video`}
              />
            </div>
          </Reveal>
        </section>
      )}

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



      {s.useCase && (
        <section id="use-case" className="container-page scroll-mt-28 pb-24">
          <Reveal>
            <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-navy p-8 text-white sm:p-12 lg:grid-cols-[0.8fr_1.2fr]">
              <a href={s.useCase.pdf} target="_blank" rel="noopener" className="group relative mx-auto block w-full max-w-[300px]">
                <div className="absolute inset-x-6 -bottom-3 top-3 rounded-2xl bg-white/10" aria-hidden="true" />
                <div className="relative aspect-[1/1.414] rounded-2xl bg-white p-6 text-ink shadow-[var(--shadow-float)] transition group-hover:-translate-y-1">
                  <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-arc-orange via-arc-pink to-arc-teal" />
                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">Use case</p>
                  <p className="mt-2 text-[22px] font-semibold leading-tight">{s.useCase.title}</p>
                  <div className="mt-6 grid gap-2" aria-hidden="true">
                    {[90, 75, 82, 60, 70].map((w) => (
                      <span key={w} className="h-2 rounded-full bg-line" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                  <p className="absolute bottom-6 left-6 text-[12px] font-semibold text-muted">RIMARC AI · {s.useCase.pages} pages</p>
                </div>
              </a>
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-white/60">Download the use case</p>
                <h2 className="heading mt-4 text-[32px] sm:text-[44px]">Everything your team needs to decide.</h2>
                <ul className="mt-6 grid gap-3">
                  {s.useCase.inside.map((x) => (
                    <li key={x} className="flex items-start gap-3 text-[16px] text-white/85">
                      <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-arc-teal" /> {x}
                    </li>
                  ))}
                </ul>
                <a href={s.useCase.pdf} target="_blank" rel="noopener" className="btn mt-8 bg-white text-ink hover:-translate-y-0.5">
                  <Download size={17} /> Download PDF · {s.useCase.pages} pages
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <section className="container-page pb-24">
        <Reveal>
          <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="heading text-[28px] sm:text-[36px]">See what it could add for you.</h2>
              <p className="mt-2 text-muted">Put your own numbers into the ROI calculator, or tell us about your business.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/#roi" className="btn-primary">
                Calculate your ROI <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn-secondary">Talk to us</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
