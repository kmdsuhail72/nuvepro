import { ArrowRight, Award, CheckCircle2, Cpu, ShieldCheck, Star } from "lucide-react";
import { COMPLIANCE_ITEMS, ENTERPRISE_OUTCOMES, INTEGRATIONS, TECHNOLOGIES } from "../data/nuveproData";
import { HoloTiltCard, RevealSection, WaveDivider } from "./CrystalPrimitives";

export function OutcomesAndEcosystem() {
  return (
    <>
      <WaveDivider from="dark" to="light" />

      {/* Pearl Titanium Surface (#F4F6F9) with Charcoal (#1E293B) Text */}
      <section className="bg-[#F4F6F9] py-20 text-[#1E293B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* G2 Social Proof Card */}
          <RevealSection>
            <HoloTiltCard variant="light" className="mb-16 rounded-3xl p-6 sm:p-8">
              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#475569]">
                    Trusted by Employees from Global Organizations to be Project Ready
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[#1E293B] sm:text-3xl">
                    Nuvepro is listed as a &ldquo;High - Performer&rdquo; in Virtual IT Labs Software on G2!
                  </h2>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#A59CFF]/30 bg-gradient-to-r from-[#88DDFF]/15 to-[#A59CFF]/15 px-4 py-1.5 text-sm font-medium text-[#1E293B]">
                      <Award className="h-4 w-4 text-[#5B53D6]" /> G2 High Performer
                    </span>
                    <a
                      href="https://www.g2.com/products/nuvepro/reviews"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0EA5E9] underline decoration-[#0EA5E9]/40 underline-offset-4 transition hover:text-[#1E293B]"
                    >
                      Read Reviews <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-[#1E293B]/10 bg-[#E8ECF2]/60 px-6 py-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#475569]">
                      Our Reviews
                    </p>
                    <p className="mt-1 font-display text-4xl font-semibold text-[#1E293B]">4.8</p>
                  </div>
                  <div className="flex gap-1 text-[#FFB8A9]" aria-label="4.8 out of 5 stars">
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
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#5B53D6]">Why Choose Us</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-[#1E293B] sm:text-5xl">
                What We Deliver:{" "}
                <span className="holo-gradient-text-light font-semibold">Enterprise-Scale Outcomes</span>
              </h2>
              <p className="mt-4 text-base leading-[1.6] text-[#475569] sm:text-[17px]">
                We help organizations build future-ready capabilities by leveraging AI in advancing skill development,
                maximizing ROI from training, ensuring readiness, and delivering projects at scale.
              </p>
              <a
                href="https://s5.nuvepro.com/contact-us/"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1E293B] px-7 py-3.5 text-sm font-medium text-[#F8FAFC] shadow-[0_12px_28px_-10px_rgba(30,41,59,0.45)] transition hover:-translate-y-0.5 hover:bg-[#0B0F19]"
              >
                Check How Our Solutions Can Help You <ArrowRight className="h-4 w-4 text-[#88DDFF]" />
              </a>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {ENTERPRISE_OUTCOMES.map((item) => (
                <li key={item}>
                  <HoloTiltCard variant="light" className="h-full rounded-2xl p-5">
                    <div className="relative flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5B53D6]" />
                      <span className="text-sm leading-relaxed text-[#1E293B]/85">{item}</span>
                    </div>
                  </HoloTiltCard>
                </li>
              ))}
            </ul>
          </RevealSection>

          {/* Ecosystem Integrations, Compliance & Tech Stacks */}
          <RevealSection className="mt-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#5B53D6]">
                Ecosystem Integrations
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-[#1E293B] sm:text-4xl">
                Nuvepro&rsquo;s Strategic Integrations, Trusted Partnerships &amp; Compliance
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-[#475569]">
                Nuvepro connects with your existing learning and talent infrastructure to deliver hands-on labs and
                real-time skill validation.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <HoloTiltCard variant="light" className="rounded-3xl p-7">
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#88DDFF]/25 to-[#A59CFF]/25 text-[#1E293B]">
                      <ShieldCheck className="h-6 w-6 text-[#5B53D6]" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#1E293B]">Enterprise-Grade Compliance</h3>
                      <p className="text-sm text-[#475569]">Built for trust and scale across global enterprises.</p>
                    </div>
                  </div>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {COMPLIANCE_ITEMS.map((c) => (
                      <li
                        key={c}
                        className="rounded-xl border border-[#1E293B]/10 bg-white/85 px-4 py-3 text-xs font-medium text-[#1E293B]"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </HoloTiltCard>

              <HoloTiltCard variant="light" className="rounded-3xl p-7">
                <div className="relative">
                  <h3 className="font-display text-xl font-medium text-[#1E293B]">
                    Connect Nuvepro to Your Talent Stack
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    Effortlessly integrate with your LMS, LXP, Skill Intelligence, HRIS, or Talent Platforms and enable
                    End-to-end enterprise skilling and project readiness.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {INTEGRATIONS.map((name) => (
                      <span
                        key={name}
                        className="rounded-full border border-[#A59CFF]/30 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#1E293B]"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://s5.nuvepro.com/contact-us/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0EA5E9] hover:text-[#1E293B]"
                  >
                    Contact Us <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </HoloTiltCard>
            </div>

            <HoloTiltCard variant="light" className="mt-6 rounded-3xl p-7">
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#88DDFF]/25 to-[#A59CFF]/25 text-[#5B53D6]">
                    <Cpu className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-[#1E293B]">Technologies We Specialize</h3>
                    <p className="text-sm text-[#475569]">Building a Skilled Workforce across 1,000+ tech stacks.</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {TECHNOLOGIES.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#1E293B]/10 bg-white/90 px-3.5 py-2 text-xs font-medium text-[#1E293B]"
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
