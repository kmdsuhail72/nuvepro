import { ArrowRight, Award, CheckCircle2, Cpu, ShieldCheck, Star } from "lucide-react";
import { COMPLIANCE_ITEMS, ENTERPRISE_OUTCOMES, INTEGRATIONS, TECHNOLOGIES } from "../data/nuveproData";
import { CONTACT_PATH, navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection, WaveDivider } from "./CrystalPrimitives";

export function OutcomesAndEcosystem() {
  return (
    <>
      <WaveDivider from="dark" to="light" />

      {/* Pearl Titanium Surface (#F4F6F9) with Charcoal (#1E293B) Text */}
      <section className="bg-secondary py-20 text-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* G2 Social Proof Card */}
          <RevealSection>
            <HoloTiltCard variant="light" className="mb-16 rounded-3xl p-6 sm:p-8">
              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    Trusted by Employees from Global Organizations to be Project Ready
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-medium text-heading sm:text-3xl">
                    Nuvepro is listed as a &ldquo;High - Performer&rdquo; in Virtual IT Labs Software on G2!
                  </h2>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-nebula-light/30 bg-gradient-to-r from-brand/15 to-nebula-light/15 px-4 py-1.5 text-sm font-medium text-heading">
                      <Award className="h-4 w-4 text-nebula" /> G2 High Performer
                    </span>
                    <a
                      href="https://www.g2.com/products/nuvepro/reviews"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep underline decoration-brand/40 underline-offset-4 transition hover:text-heading"
                    >
                      Read Reviews <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-heading/10 bg-border/60 px-6 py-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                      Our Reviews
                    </p>
                    <p className="mt-1 font-display text-4xl font-semibold text-heading">4.8</p>
                  </div>
                  <div className="flex gap-1 text-gold" aria-label="4.8 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current drop-shadow-[0_1px_1px_rgba(30,41,59,0.2)]" />
                    ))}
                  </div>
                </div>
              </div>
            </HoloTiltCard>
          </RevealSection>

          {/* Why Choose Us / Enterprise-Scale Outcomes */}
          <RevealSection className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-nebula">Why Choose Us</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-heading sm:text-5xl">
                What We Deliver:{" "}
                <span className="holo-gradient-text-light font-semibold">Enterprise-Scale Outcomes</span>
              </h2>
              <p className="mt-4 text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
                We help organizations build future-ready capabilities by leveraging AI in advancing skill development,
                maximizing ROI from training, ensuring readiness, and delivering projects at scale.
              </p>
              <a
                href={CONTACT_PATH}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(CONTACT_PATH);
                }}
                className="btn-holo-primary mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
              >
                Check How Our Solutions Can Help You <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {ENTERPRISE_OUTCOMES.map((item) => (
                <li key={item}>
                  <HoloTiltCard variant="light" className="h-full rounded-2xl p-5">
                    <div className="relative flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-nebula" />
                      <span className="text-sm leading-relaxed text-heading/85">{item}</span>
                    </div>
                  </HoloTiltCard>
                </li>
              ))}
            </ul>
          </RevealSection>

          {/* Ecosystem Integrations, Compliance & Tech Stacks */}
          <RevealSection className="mt-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-nebula">
                Ecosystem Integrations
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-heading sm:text-4xl">
                Nuvepro&rsquo;s Strategic Integrations, Trusted Partnerships &amp; Compliance
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-muted-foreground">
                Nuvepro connects with your existing learning and talent infrastructure to deliver hands-on labs and
                real-time skill validation.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <HoloTiltCard variant="light" className="rounded-3xl p-7">
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/25 to-nebula-light/25 text-heading">
                      <ShieldCheck className="h-6 w-6 text-nebula" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-heading">Enterprise-Grade Compliance</h3>
                      <p className="text-sm text-muted-foreground">Built for trust and scale across global enterprises.</p>
                    </div>
                  </div>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {COMPLIANCE_ITEMS.map((c) => (
                      <li
                        key={c}
                        className="rounded-xl border border-border bg-secondary/85 px-4 py-3 text-xs font-medium text-heading"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </HoloTiltCard>

              <HoloTiltCard variant="light" className="rounded-3xl p-7">
                <div className="relative">
                  <h3 className="font-display text-xl font-medium text-heading">
                    Connect Nuvepro to Your Talent Stack
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Effortlessly integrate with your LMS, LXP, Skill Intelligence, HRIS, or Talent Platforms and enable
                    End-to-end enterprise skilling and project readiness.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {INTEGRATIONS.map((name) => (
                      <span
                        key={name}
                        className="rounded-full border border-border bg-secondary/85 px-3.5 py-1.5 text-xs font-medium text-heading"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                  <a
                    href={CONTACT_PATH}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(CONTACT_PATH);
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-deep transition hover:text-brand"
                  >
                    Contact Us <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </HoloTiltCard>
            </div>

            <HoloTiltCard variant="light" className="mt-6 rounded-3xl p-7">
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand/25 to-nebula-light/25 text-nebula">
                    <Cpu className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-heading">Technologies We Specialize</h3>
                    <p className="text-sm text-muted-foreground">Building a Skilled Workforce across 1,000+ tech stacks.</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {TECHNOLOGIES.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-border bg-secondary/85 px-3.5 py-2 text-xs font-medium text-heading"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </HoloTiltCard>
          </RevealSection>
        </div>
      </section>

      <WaveDivider from="light" to="dark" />
    </>
  );
}
