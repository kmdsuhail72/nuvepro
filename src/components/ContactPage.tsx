import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SOCIAL_LINKS } from "../data/nuveproData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection } from "./CrystalPrimitives";

const INQUIRY_TOPICS = [
  "14-Day AI Pilot",
  "Book a Readiness Demo",
  "Enterprise Cloud Labs",
  "Hackathons & Assessments",
  "LMS / Stack Integration",
] as const;

const FOCUS_TRACKS = [
  "Generative AI & LLMs",
  "AWS / Multi-Cloud",
  "Kubernetes & DevOps",
  "Data Engineering",
  "Full-Stack & Java/.NET",
  "Cybersecurity & SecOps",
] as const;

const TEAM_SIZES = ["1–50 Learners", "50–250 Learners", "250–1,000 Learners", "1,000+ Enterprise"] as const;

const OFFICES = [
  {
    region: "India — Bengaluru HQ",
    detail: "Nuvepro Technologies Pvt Ltd · Bengaluru, Karnataka",
    note: "Product engineering, AI lab automation & enterprise customer success.",
  },
  {
    region: "Global Enterprise Delivery",
    detail: "Serving IT Services, GCCs, EdTechs & Universities worldwide",
    note: "Multi-region cloud sandboxes across AWS, Azure & Google Cloud.",
  },
];

export function ContactPage() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState<string>(TEAM_SIZES[1]);
  const [selectedTracks, setSelectedTracks] = useState<string[]>(["Generative AI & LLMs", "AWS / Multi-Cloud"]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function toggleTrack(track: string) {
    setSelectedTracks((prev) => (prev.includes(track) ? prev.filter((item) => item !== track) : [...prev, track]));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();

    if (!trimmedName || !trimmedEmail || !trimmedCompany) {
      setError("Please enter your name, work email, and organization.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid work email address.");
      return;
    }

    setError(null);
    const refId = `NVP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setSubmittedRef(refId);
  }

  function resetForm() {
    setSubmittedRef(null);
    setError(null);
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
  }

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="crystal-grid-bg relative overflow-hidden pt-24 lg:pt-28">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-10">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 py-1.5 font-mono transition hover:border-brand/45 hover:text-heading"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-brand-deep" />
              Home
            </a>
            <span aria-hidden="true" className="text-muted-foreground/40">
              /
            </span>
            <span className="font-mono text-brand-deep">Contact Us</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 font-mono text-[12px] tracking-[0.04em] text-muted-foreground backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-brand" />
                Talk to a Cloud &amp; AI Readiness Specialist
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-[56px]">
                Let&rsquo;s Build Your{" "}
                <span className="holo-sweep-text font-extrabold">Project-Ready</span> Workforce
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                Tell us about your skilling goals, cloud lab infrastructure needs, or upcoming cohort readiness program.
                Our specialists reply within one business day.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card/85 p-5 shadow-card backdrop-blur-md">
              {[
                { val: "14 Days", label: "First AI-enabled task pilot" },
                { val: "5,000+", label: "Pre-built hands-on labs" },
                { val: "< 1 Day", label: "Enterprise inquiry response" },
                { val: "SOC 2 II", label: "Isolated multi-cloud tenants" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl bg-brand-light p-3.5">
                  <p className="font-display text-xl font-extrabold text-brand-deep">{stat.val}</p>
                  <p className="mt-0.5 text-xs font-medium text-heading">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Form + Direct Channels */}
      <section className="border-t border-border bg-secondary py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.35fr_0.9fr] lg:px-8">
          {/* Left: Interactive Request Form */}
          <div className="rounded-3xl border border-border bg-card p-7 shadow-float sm:p-10">
            {submittedRef ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand-deep">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  Inquiry Logged · {submittedRef}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-heading">
                  Thanks, {name.trim()}! We&rsquo;ve got your request.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Our solutions team will follow up at <span className="font-semibold text-heading">{email}</span> regarding{" "}
                  <span className="font-semibold text-brand-deep">{topic}</span> ({teamSize}).
                </p>
                {selectedTracks.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {selectedTracks.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-heading"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:info@nuvepro.com?subject=${encodeURIComponent(`[${submittedRef}] ${topic} — ${company}`)}&body=${encodeURIComponent(`Name: ${name}\nCompany: ${company}\nTeam Size: ${teamSize}\nFocus: ${selectedTracks.join(", ")}\n\n${message}`)}`}
                    className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                  >
                    Open in Email App <Mail className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="heading-underline font-display text-2xl font-extrabold text-heading">
                    Tell us how we can help
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Choose an inquiry type and share your target skilling or lab setup.
                  </p>
                </div>

                {/* Inquiry Type Pills */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    What are you exploring?
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                            active
                              ? "border-brand bg-brand text-primary-foreground shadow-glow"
                              : "border-border bg-secondary text-heading hover:border-brand/50"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Sharma"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@company.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Company / Organization *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Enterprise IT / EdTech"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-size" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Expected Cohort Size
                    </label>
                    <select
                      id="contact-size"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading focus:border-brand focus:outline-none"
                    >
                      {TEAM_SIZES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Focus Stacks */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Key Technologies / Tracks (optional)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {FOCUS_TRACKS.map((track) => {
                      const active = selectedTracks.includes(track);
                      return (
                        <button
                          key={track}
                          type="button"
                          onClick={() => toggleTrack(track)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                            active
                              ? "border-nebula bg-nebula/15 text-heading"
                              : "border-border bg-background text-muted-foreground hover:border-nebula/50 hover:text-heading"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {track}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Project Goals or Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your upcoming batch timeline, LMS integration needs (Workday, Cornerstone, Udemy), or custom sandbox requirements..."
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl border border-brand/40 bg-brand-light px-4 py-3 text-sm font-medium text-brand-deep">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                  >
                    Submit Request <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="https://s5.nuvepro.com/demo/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-brand-deep transition hover:underline"
                  >
                    Or book directly on Nuvepro Portal →
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Contact Cards & What Happens Next */}
          <aside className="space-y-6">
            <RevealSection className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <HoloTiltCard className="rounded-2xl p-6">
                <a href="mailto:info@nuvepro.com" className="block">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                    <Mail className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-heading">Email Our Team</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-deep">info@nuvepro.com</p>
                  <p className="mt-1 text-xs text-muted-foreground">For enterprise pilots, LMS partnerships &amp; support.</p>
                </a>
              </HoloTiltCard>

              <HoloTiltCard className="rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-heading">Fast Turnaround</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Dedicated solutions architects reply within 1 business day with a tailored lab walkthrough.
                    </p>
                  </div>
                </div>
              </HoloTiltCard>
            </RevealSection>

            {/* Delivery Hubs */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-heading">
                <Building2 className="h-5 w-5 text-brand" /> Where We Operate
              </h3>
              <ul className="mt-4 space-y-4">
                {OFFICES.map((office) => (
                  <li key={office.region} className="rounded-xl border border-border bg-secondary/70 p-4">
                    <p className="flex items-center gap-2 font-display text-sm font-bold text-heading">
                      <MapPin className="h-4 w-4 shrink-0 text-brand" />
                      {office.region}
                    </p>
                    <p className="mt-1 text-xs font-medium text-brand-deep">{office.detail}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{office.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Steps + Trust */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-heading">
                <ShieldCheck className="h-5 w-5 text-brand" /> What Happens Next
              </h3>
              <ol className="mt-4 space-y-3 text-sm">
                {[
                  "Align on target roles, cloud stacks, and readiness metrics.",
                  "Preview a live sandbox lab tailored to your curriculum or workflow.",
                  "Launch your 14-day pilot with automated skill validation telemetry.",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 border-t border-border pt-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Globe className="h-3.5 w-3.5 text-brand-deep" /> Connect with Nuvepro
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-border bg-secondary px-3 py-1.5 font-mono text-xs font-medium text-heading transition hover:border-brand/50 hover:text-brand-deep"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
