"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────
type FormData = {
  // Step 1
  service: string;
  // Step 2
  eventType: string;
  date: string;
  noDate: boolean;
  location: string;
  duration: string;
  message: string;
  // Step 3
  name: string;
  email: string;
  phone: string;
  organization: string;
  budget: string;
  referral: string;
};

const INITIAL: FormData = {
  service: "",
  eventType: "",
  date: "",
  noDate: false,
  location: "",
  duration: "",
  message: "",
  name: "",
  email: "",
  phone: "",
  organization: "",
  budget: "",
  referral: "",
};

// ── Options ────────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: "Photography",
    label: "Photography",
    desc: "Events, portraits, brand shoots",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
      </svg>
    ),
  },
  {
    id: "Video Production",
    label: "Video Production",
    desc: "Event coverage, promos, reels",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
  },
  {
    id: "Drone & Aerial",
    label: "Drone & Aerial",
    desc: "Aerial photo and video",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
      </svg>
    ),
  },
  {
    id: "Web & Brand",
    label: "Web & Brand",
    desc: "Website, identity, design",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
      </svg>
    ),
  },
  {
    id: "Multiple Services",
    label: "Multiple Services",
    desc: "Need more than one",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
];

const EVENT_TYPES = [
  "Family Celebration",
  "Wedding",
  "Church / Faith Event",
  "Community Program",
  "Nonprofit Event",
  "Business / Corporate",
  "Job Corps / Workforce",
  "Festival / Outdoor",
  "School / Education",
  "Other",
];

const BUDGETS = [
  "Under $300",
  "$300 – $750",
  "$750 – $1,500",
  "$1,500 – $3,000",
  "$3,000+",
  "Not sure yet",
];

const REFERRALS = [
  "Instagram",
  "Facebook",
  "Google",
  "Word of mouth",
  "Saw your work",
  "Other",
];

// ── Step indicator ────────────────────────────────────────────────────
function StepBar({ step }: { step: number }) {
  const steps = ["Service", "Details", "About You", "Review"];
  return (
    <div className="mb-8 flex items-center gap-0">
      {steps.map((label, i) => {
        const num = i + 1;
        const done = num < step;
        const active = num === step;
        return (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                  done
                    ? "bg-gold text-black"
                    : active
                    ? "border-2 border-gold text-gold"
                    : "border border-white/15 text-white/25"
                }`}
              >
                {done ? (
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  num
                )}
              </div>
              <span className={`mt-1.5 text-[10px] font-medium uppercase tracking-wider ${active ? "text-gold" : done ? "text-white/40" : "text-white/20"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`mx-2 mb-5 h-px flex-1 transition-all ${done ? "bg-gold/40" : "bg-white/8"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Input styles ──────────────────────────────────────────────────────
const inputCls =
  "w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-white/25 outline-none transition-colors focus:border-gold/50 focus:ring-1 focus:ring-gold/20";
const labelCls = "mb-2 block text-sm font-medium text-white/55";

// ── Main component ────────────────────────────────────────────────────
export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function set(field: keyof FormData, value: string | boolean) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function next() {
    setStep((s) => s + 1);
    setError("");
  }
  function back() {
    setStep((s) => s - 1);
    setError("");
  }

  async function submit() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Success ────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/20 bg-surface-light p-12 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="mb-2 font-serif text-2xl font-bold text-white">Request Sent</h3>
        <p className="mb-1 text-white/50">Roy got it. Check your email for a confirmation.</p>
        <p className="text-sm text-white/30">He reviews every request personally — expect to hear back within 24 hours.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-light p-8">
      <StepBar step={step} />

      {/* ── Step 1: Service ──────────────────────────────────────────── */}
      {step === 1 && (
        <div>
          <h2 className="mb-1 font-serif text-xl font-semibold text-white">What do you need?</h2>
          <p className="mb-6 text-sm text-white/40">Pick the service that fits best — you can always mention others in the details.</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => set("service", s.id)}
                className={`group flex flex-col items-start rounded-xl border p-5 text-left transition-all ${
                  data.service === s.id
                    ? "border-gold/50 bg-gold/8"
                    : "border-white/8 hover:border-white/20 hover:bg-surface-lighter"
                }`}
              >
                <div className={`mb-3 transition-colors ${data.service === s.id ? "text-gold" : "text-white/40 group-hover:text-white/60"}`}>
                  {s.icon}
                </div>
                <div className={`text-sm font-semibold ${data.service === s.id ? "text-white" : "text-white/70"}`}>{s.label}</div>
                <div className="mt-0.5 text-xs text-white/30">{s.desc}</div>
              </button>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              disabled={!data.service}
              onClick={next}
              className="rounded-full bg-gold px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-30"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 2: Details ──────────────────────────────────────────── */}
      {step === 2 && (
        <div>
          <h2 className="mb-1 font-serif text-xl font-semibold text-white">Tell us about it</h2>
          <p className="mb-6 text-sm text-white/40">The more detail, the faster Roy can quote you.</p>

          <div className="space-y-5">
            <div>
              <label className={labelCls}>What type of event or project?</label>
              <select
                value={data.eventType}
                onChange={(e) => set("eventType", e.target.value)}
                className={inputCls}
              >
                <option value="">Select one</option>
                {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className={labelCls}>Date needed</label>
              <div className="flex flex-col gap-2">
                <input
                  type="date"
                  value={data.date}
                  disabled={data.noDate}
                  onChange={(e) => set("date", e.target.value)}
                  className={`${inputCls} ${data.noDate ? "opacity-30" : ""}`}
                />
                <label className="flex cursor-pointer items-center gap-2 text-sm text-white/40">
                  <input
                    type="checkbox"
                    checked={data.noDate}
                    onChange={(e) => { set("noDate", e.target.checked); if (e.target.checked) set("date", ""); }}
                    className="h-4 w-4 rounded border-white/20 accent-gold"
                  />
                  No specific date yet
                </label>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Location / City</label>
                <input
                  type="text"
                  value={data.location}
                  onChange={(e) => set("location", e.target.value)}
                  placeholder="e.g. Henderson, NC"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Approx. duration <span className="text-white/25">(optional)</span></label>
                <input
                  type="text"
                  value={data.duration}
                  onChange={(e) => set("duration", e.target.value)}
                  placeholder="e.g. 3 hours, all day"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Anything else Roy should know?</label>
              <textarea
                value={data.message}
                onChange={(e) => set("message", e.target.value)}
                rows={4}
                placeholder="Describe your vision, any special requirements, number of people, etc."
                className={`${inputCls} resize-none`}
              />
            </div>
          </div>

          <div className="mt-8 flex justify-between">
            <button type="button" onClick={back} className="text-sm text-white/40 transition-colors hover:text-white/70">
              ← Back
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full bg-gold px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-gold-light"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: About you ─────────────────────────────────────────── */}
      {step === 3 && (
        <div>
          <h2 className="mb-1 font-serif text-xl font-semibold text-white">About you</h2>
          <p className="mb-6 text-sm text-white/40">So Roy knows who he&apos;s replying to.</p>

          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Full name <span className="text-gold">*</span></label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Your name"
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Phone number <span className="text-gold">*</span></label>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  required
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Email address <span className="text-gold">*</span></label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="you@example.com"
                required
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Organization <span className="text-white/25">(optional)</span></label>
              <input
                type="text"
                value={data.organization}
                onChange={(e) => set("organization", e.target.value)}
                placeholder="Church, business, nonprofit, etc."
                className={inputCls}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Budget range <span className="text-white/25">(optional)</span></label>
                <select
                  value={data.budget}
                  onChange={(e) => set("budget", e.target.value)}
                  className={inputCls}
                >
                  <option value="">Not sure</option>
                  {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>How did you find us? <span className="text-white/25">(optional)</span></label>
                <select
                  value={data.referral}
                  onChange={(e) => set("referral", e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select one</option>
                  {REFERRALS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-400">{error}</p>
          )}

          <div className="mt-8 flex justify-between">
            <button type="button" onClick={back} className="text-sm text-white/40 transition-colors hover:text-white/70">
              ← Back
            </button>
            <button
              type="button"
              disabled={!data.name || !data.email || !data.phone}
              onClick={next}
              className="rounded-full bg-gold px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-30"
            >
              Review →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 4: Review ───────────────────────────────────────────── */}
      {step === 4 && (
        <div>
          <h2 className="mb-1 font-serif text-xl font-semibold text-white">Review & Send</h2>
          <p className="mb-6 text-sm text-white/40">Everything look right? Roy will get this directly.</p>

          <div className="space-y-3">
            {[
              { label: "Service", value: data.service },
              { label: "Event type", value: data.eventType || "—" },
              { label: "Date", value: data.noDate ? "No specific date yet" : data.date || "—" },
              { label: "Location", value: data.location || "—" },
              { label: "Duration", value: data.duration || "—" },
              { label: "Budget", value: data.budget || "Not specified" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between rounded-xl border border-white/5 bg-background px-5 py-3">
                <span className="text-sm text-white/40">{label}</span>
                <span className="text-sm font-medium text-white/80">{value}</span>
              </div>
            ))}

            {data.message && (
              <div className="rounded-xl border border-white/5 bg-background px-5 py-3">
                <div className="mb-1 text-sm text-white/40">Notes</div>
                <div className="text-sm text-white/70">{data.message}</div>
              </div>
            )}

            <div className="rounded-xl border border-white/5 bg-background px-5 py-3">
              <div className="mb-0.5 text-sm font-medium text-white">{data.name}</div>
              <div className="text-sm text-white/40">{data.email} · {data.phone}</div>
              {data.organization && <div className="text-sm text-white/30">{data.organization}</div>}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-gold/10 bg-gold/5 px-5 py-3">
            <p className="text-xs text-gold/70">
              You&apos;ll receive a confirmation email at <strong className="text-gold">{data.email}</strong>. Roy replies personally — typically within 24 hours.
            </p>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-400">{error}</p>
          )}

          <div className="mt-8 flex items-center justify-between gap-4">
            <button type="button" onClick={back} className="text-sm text-white/40 transition-colors hover:text-white/70">
              ← Edit
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={submit}
              className="flex items-center gap-2 rounded-full bg-gold px-10 py-3.5 text-sm font-semibold text-black transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending…
                </>
              ) : (
                "Send Request"
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
