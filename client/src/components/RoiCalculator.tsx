import { useState } from "react";
import { Building2, Stethoscope } from "lucide-react";

/**
 * ROI calculator for the two live use cases. The formula and the default figures come from the use-case
 * documents: extra revenue = leads × booking rate × show-up rate × conversion × average value, today vs with
 * RIMARC Voice. Money is held in US dollars and shown in the currency the visitor picks.
 */

type Currency = "USD" | "INR" | "AED";
// Approximate rates (Dec 2026). AED is pegged to the dollar.
const RATE: Record<Currency, number> = { USD: 1, INR: 95, AED: 3.6725 };
const LOCALE: Record<Currency, string> = { USD: "en-US", INR: "en-IN", AED: "en-AE" };

type Case = "real-estate" | "clinics";

type Inputs = {
  leads: number;
  bookToday: number;
  bookWith: number;
  showToday: number;
  showWith: number;
  convert: number;
  valueUsd: number;
};

const DEFAULTS: Record<Case, Inputs> = {
  // Real estate use case: illustrative developer with 1,200 leads a month. Deal value is an example only.
  "real-estate": { leads: 1200, bookToday: 8, bookWith: 15, showToday: 60, showWith: 70, convert: 5, valueUsd: 10000 },
  // Clinics use case: illustrative IVF clinic, 300 leads a month, average treatment ₹1,50,000.
  clinics: { leads: 300, bookToday: 10, bookWith: 18, showToday: 70, showWith: 80, convert: 25, valueUsd: 150000 / RATE.INR },
};

const LABELS: Record<Case, { booked: string; held: string; convert: string; value: string; win: string }> = {
  "real-estate": {
    booked: "Leads booked for a meeting",
    held: "Meetings that happen",
    convert: "Meetings that become a deal",
    value: "Average commission or margin per deal",
    win: "extra deals",
  },
  clinics: {
    booked: "Leads booked for a consultation",
    held: "Consultations that happen",
    convert: "Consultations that start treatment",
    value: "Average treatment value",
    win: "extra patients",
  },
};

function money(usd: number, c: Currency) {
  return new Intl.NumberFormat(LOCALE[c], { style: "currency", currency: c, maximumFractionDigits: 0 }).format(usd * RATE[c]);
}

export default function RoiCalculator({ initial = "real-estate" as Case }: { initial?: Case }) {
  const [tab, setTab] = useState<Case>(initial);
  const [cur, setCur] = useState<Currency>("USD");
  const [vals, setVals] = useState<Record<Case, Inputs>>(DEFAULTS);
  const v = vals[tab];
  const L = LABELS[tab];
  const set = (k: keyof Inputs, n: number) => setVals((all) => ({ ...all, [tab]: { ...all[tab], [k]: Number.isFinite(n) ? n : 0 } }));

  const winsToday = v.leads * (v.bookToday / 100) * (v.showToday / 100) * (v.convert / 100);
  const winsWith = v.leads * (v.bookWith / 100) * (v.showWith / 100) * (v.convert / 100);
  const extraWins = Math.max(0, winsWith - winsToday);
  const extraMonth = extraWins * v.valueUsd;
  const extraBooked = Math.max(0, v.leads * ((v.bookWith - v.bookToday) / 100));
  const hoursFreed = Math.round((v.leads * 3 * 3) / 60); // 3 attempts of about 3 minutes per lead
  const others = (["USD", "INR", "AED"] as Currency[]).filter((c) => c !== cur);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-[var(--shadow-float)]">
      <div className="flex flex-col gap-4 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex gap-2" role="tablist" aria-label="Use case">
          {(
            [
              ["real-estate", "Real estate", Building2],
              ["clinics", "Clinics", Stethoscope],
            ] as const
          ).map(([k, label, Icon]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold transition ${
                tab === k ? "bg-navy text-white" : "bg-surface text-muted hover:text-ink"
              }`}
            >
              <Icon size={17} /> {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 self-start rounded-full bg-surface p-1 sm:self-auto" role="group" aria-label="Currency">
          {(["USD", "INR", "AED"] as Currency[]).map((c) => (
            <button
              key={c}
              onClick={() => setCur(c)}
              aria-pressed={cur === c}
              className={`rounded-full px-4 py-1.5 text-[14px] font-semibold transition ${cur === c ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"}`}
            >
              {c === "USD" ? "US$" : c === "INR" ? "₹ INR" : "AED"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="grid gap-6 p-6 sm:p-8">
          <Slider label="Paid leads per month" value={v.leads} min={50} max={5000} step={50} onChange={(n) => set("leads", n)} />
          <PairRow label={L.booked} today={v.bookToday} withV={v.bookWith} max={60} onToday={(n) => set("bookToday", n)} onWith={(n) => set("bookWith", n)} />
          <PairRow label={L.held} today={v.showToday} withV={v.showWith} max={100} onToday={(n) => set("showToday", n)} onWith={(n) => set("showWith", n)} />
          <Slider label={L.convert} value={v.convert} min={1} max={60} step={1} suffix="%" onChange={(n) => set("convert", n)} />
          <label className="block">
            <span className="field-label">
              {L.value} ({cur})
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              className="field"
              value={Math.round(v.valueUsd * RATE[cur])}
              onChange={(e) => set("valueUsd", Number(e.target.value) / RATE[cur])}
            />
            <span className="mt-1.5 block text-[13px] text-muted">
              {tab === "clinics"
                ? "Example: an IVF cycle, ₹1,50,000. Typical values: hair transplant ₹30,000–1.5 lakh, single dental implant US$3,000–6,000."
                : "Example value. Enter your average commission or margin per closed deal."}
            </span>
          </label>
        </div>

        <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-navy p-6 text-white sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-arc-violet/30 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-white/60">Extra revenue per month</p>
            <p className="arc-text mt-3 text-[46px] font-semibold leading-none tracking-tight sm:text-[56px]">{money(extraMonth, cur)}</p>
            <p className="mt-3 text-[15px] text-white/70">
              {others.map((c) => money(extraMonth, c)).join(" · ")}
            </p>
          </div>
          <div className="relative grid grid-cols-2 gap-3">
            <Stat value={money(extraMonth * 12, cur)} label="Extra revenue per year" />
            <Stat value={`+${extraWins.toFixed(1)}`} label={`${L.win} per month`} />
            <Stat value={`+${Math.round(extraBooked)}`} label={tab === "clinics" ? "extra consultations booked" : "extra meetings booked"} />
            <Stat value={tab === "real-estate" ? `${hoursFreed} h` : `${winsToday.toFixed(1)} → ${winsWith.toFixed(1)}`} label={tab === "real-estate" ? "advisor calling time freed" : "patients a month, today → with"} />
          </div>
          <p className="relative text-[12px] leading-relaxed text-white/50">
            Extra revenue = leads × booking rate × show-up rate × conversion × average value, with RIMARC Voice minus today.
            Estimates only; actual results depend on your business. Currency at approximate rates: US$1 = ₹95 = AED 3.67.
          </p>
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] p-4">
      <p className="text-[22px] font-semibold leading-tight">{value}</p>
      <p className="mt-1 text-[13px] text-white/60">{label}</p>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="field-label">{label}</span>
        <span className="text-[17px] font-semibold">
          {value.toLocaleString("en-US")}
          {suffix}
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[#8B5CF6]" />
    </label>
  );
}

function PairRow({
  label,
  today,
  withV,
  max,
  onToday,
  onWith,
}: {
  label: string;
  today: number;
  withV: number;
  max: number;
  onToday: (n: number) => void;
  onWith: (n: number) => void;
}) {
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="grid grid-cols-2 gap-4">
        <label className="rounded-xl bg-surface p-3">
          <span className="flex items-baseline justify-between text-[13px] text-muted">
            Today <b className="text-[16px] text-ink">{today}%</b>
          </span>
          <input type="range" min={0} max={max} value={today} onChange={(e) => onToday(Number(e.target.value))} className="w-full accent-[#94A3B8]" />
        </label>
        <label className="rounded-xl bg-arc-violet/[0.08] p-3">
          <span className="flex items-baseline justify-between text-[13px] text-arc-violet">
            With RIMARC Voice <b className="text-[16px] text-ink">{withV}%</b>
          </span>
          <input type="range" min={0} max={max} value={withV} onChange={(e) => onWith(Number(e.target.value))} className="w-full accent-[#8B5CF6]" />
        </label>
      </div>
    </div>
  );
}
