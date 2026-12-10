import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { SOCIAL_LINKS } from "../data/nuveproData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection } from "./CrystalPrimitives";

const CORPORATE_ADDRESS =
  "#2, Sona Tower, 8/1, 32nd E Cross Road, 4th T Block East, Jayanagar, Bangalore, Karnataka, India - 560041";

const GENERAL_EMAIL = "info@nuvepro.com";
const GENERAL_PHONE = "+91-9742004201";

const SEGMENT_ENQUIRIES = [
  {
    segment: "EdTech Sales",
    phone: "+91-7230061477",
    telHref: "tel:+917230061477",
    description: "For EdTech platforms, universities, and training providers embedding live labs.",
  },
  {
    segment: "ITES Enterprises",
    phone: "+91-7022123394",
    telHref: "tel:+917022123394",
    description: "For IT services organizations accelerating freshers onboarding and bench readiness.",
  },
  {
    segment: "GCC Enterprise",
    phone: "+91-9972022302",
    telHref: "tel:+919972022302",
    description: "For Global Capability Centers building specialized cloud & AI engineering teams.",
  },
] as const;

const EXPLORATION_AREAS = [
  "14-Day AI Bootcamp",
  "Hands-On Cloud Sandboxes",
  "Skill Validation Assessments",
  "Freshers / Bench Readiness",
  "EdTech & Skilling Partnership",
  "GenAI Enterprise Skilling",
  "General Inquiry",
] as const;

export function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [topic, setTopic] = useState<string>(EXPLORATION_AREAS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fName = firstName.trim();
    const lName = lastName.trim();
    const workEmail = email.trim();
    const org = company.trim();

    if (!fName || !lName || !workEmail || !org) {
      setError("Please fill in First Name, Last Name, Work Email, and Company Name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      setError("Please enter a valid work email address.");
      return;
    }

    setError(null);
    setSubmittedRef(`NVP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
  }

  function resetForm() {
    setSubmittedRef(null);
    setError(null);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setJobTitle("");
    setMessage("");
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CORPORATE_ADDRESS)}`;

  return (
    <main id="main-content">
      {/* 1. Hero Section — Matches s5.nuvepro.com/contact-us/ in EcoCloud Theme */}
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

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 font-mono text-[12px] tracking-[0.04em] text-muted-foreground backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              Contact Us
            </span>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-[56px]">
              Ready to Dive into <span className="holo-sweep-text font-extrabold">Hands-On Skilling?</span>
            </h1>

            <p className="mt-4 font-display text-xl font-semibold text-brand-deep sm:text-2xl">
              Let&rsquo;s Start a Conversation!
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              Connect with Nuvepro&rsquo;s enterprise skilling, EdTech, ITES, or GCC specialists to explore preconfigured
              cloud labs, role-readiness assessments, and AI bootcamps.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
              >
                Tell us About Yourself <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:${GENERAL_PHONE.replace(/[^+\d]/g, "")}`}
                className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-brand-deep" />
                {GENERAL_PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Primary Contact Channels: Location, Mail, Phone */}
      <section className="border-t border-border bg-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid gap-6 md:grid-cols-3">
            {/* Location */}
            <HoloTiltCard className="flex flex-col rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-extrabold text-heading">Location</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{CORPORATE_ADDRESS}</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-brand-deep transition hover:text-brand"
              >
                Open in Google Maps <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </HoloTiltCard>

            {/* Mail */}
            <HoloTiltCard className="flex flex-col rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                <Mail className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-extrabold text-heading">Mail</h2>
              <p className="mt-2 text-sm text-muted-foreground">Send us your requirements or support inquiries anytime.</p>
              <a
                href={`mailto:${GENERAL_EMAIL}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-brand-deep transition hover:text-brand"
              >
                {GENERAL_EMAIL} <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </HoloTiltCard>

            {/* Phone */}
            <HoloTiltCard className="flex flex-col rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-extrabold text-heading">Phone</h2>
              <p className="mt-2 text-sm text-muted-foreground">Speak directly with our headquarters desk in Bangalore.</p>
              <a
                href={`tel:${GENERAL_PHONE.replace(/[^+\d]/g, "")}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-brand-deep transition hover:text-brand"
              >
                {GENERAL_PHONE} <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </HoloTiltCard>
          </RevealSection>
        </div>
      </section>

      {/* 3. Tell us About Yourself (Form) + Specific Enquiries, Reach Out! */}
      <section id="contact-form" className="border-t border-border bg-secondary py-16 scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.35fr_0.95fr] lg:px-8">
          {/* Left: Interactive Contact Form */}
          <div className="rounded-3xl border border-border bg-card p-7 shadow-float sm:p-10">
            {submittedRef ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand-deep">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  Message Recorded · {submittedRef}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-heading">
                  Thank you, {firstName.trim()} {lastName.trim()}!
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  We&rsquo;ve prepared your message regarding <span className="font-semibold text-brand-deep">{topic}</span>{" "}
                  for <span className="font-semibold text-heading">{company}</span>. You can send it directly via your mail
                  client below or reach our segment leads on the right.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${GENERAL_EMAIL}?subject=${encodeURIComponent(`[${submittedRef}] ${topic} — ${company}`)}&body=${encodeURIComponent(`Name: ${firstName} ${lastName}\nWork Email: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company}\nJob Title: ${jobTitle || "N/A"}\nTopic: ${topic}\n\nMessage:\n${message}`)}`}
                    className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                  >
                    Send via Email ({GENERAL_EMAIL}) <Mail className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    Edit / New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="heading-underline font-display text-2xl font-extrabold text-heading sm:text-3xl">
                    Tell us About Yourself
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Use the form below to quickly send us a message
                  </p>
                </div>

                {/* First Name & Last Name */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-first-name" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      First Name *
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-last-name" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Last Name *
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                {/* Work Email & Phone */}
                <div className="grid gap-4 sm:grid-cols-2">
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
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91-XXXXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                {/* Company Name & Job Title */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Company Name *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-title" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Job Title
                    </label>
                    <input
                      id="contact-title"
                      type="text"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      placeholder="L&D Leader / Delivery Head"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                {/* Area of Exploration */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Area of Exploration
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {EXPLORATION_AREAS.map((area) => {
                      const active = topic === area;
                      return (
                        <button
                          key={area}
                          type="button"
                          onClick={() => setTopic(area)}
                          className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                            active
                              ? "border-brand bg-brand text-primary-foreground shadow-glow"
                              : "border-border bg-secondary text-heading hover:border-brand/50"
                          }`}
                        >
                          {area}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your team size, skilling goals, or target timeline..."
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading placeholder:text-muted-foreground/60 focus:border-brand focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-brand/40 bg-brand-light px-4 py-3 text-sm font-medium text-brand-deep"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                  >
                    Send Message <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="https://s5.nuvepro.com/contact-us/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-muted-foreground transition hover:text-brand-deep hover:underline"
                  >
                    Open official Nuvepro portal →
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Specific Enquiries, Reach Out! + Corporate Info */}
          <aside className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                  <Headphones className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-heading">Specific Enquiries, Reach Out!</h2>
                  <p className="text-xs text-muted-foreground">Direct phone lines by enterprise segment</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {SEGMENT_ENQUIRIES.map((item) => (
                  <a
                    key={item.segment}
                    href={item.telHref}
                    className="group block rounded-2xl border border-border bg-secondary/75 p-4 transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-card"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-sm font-bold text-heading">{item.segment}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-brand-deep group-hover:text-brand">
                        <Phone className="h-3.5 w-3.5" />
                        {item.phone}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-7 shadow-card">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-heading">
                <Building2 className="h-5 w-5 text-brand" /> Nuvepro Technologies Pvt Ltd
              </h3>
              <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{CORPORATE_ADDRESS}</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-4 text-xs font-semibold">
                <a href={`mailto:${GENERAL_EMAIL}`} className="inline-flex items-center gap-1.5 text-brand-deep hover:underline">
                  <Mail className="h-3.5 w-3.5" /> {GENERAL_EMAIL}
                </a>
                <a
                  href={`tel:${GENERAL_PHONE.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-1.5 text-brand-deep hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" /> {GENERAL_PHONE}
                </a>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Globe className="h-3.5 w-3.5 text-brand-deep" /> Social Channels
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
