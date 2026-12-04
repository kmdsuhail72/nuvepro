import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Layers, Newspaper, ShieldCheck, Sparkles } from "lucide-react";
import type { SectorPageConfig } from "../data/sectorPagesData";
import { CLIENT_STORIES, COMPLIANCE_ITEMS, INTEGRATIONS } from "../data/nuveproData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection, WaveDivider } from "./CrystalPrimitives";
import luminousGlassIrisImg from "../assets/luminous-glass-iris.jpg";

const FinalOrbPortal = lazy(() => import("./FinalOrbPortal"));

/**
 * Shared Luminous Glass & Titanium landing page layout for "We Cater To" sector routes.
 */
export function SectorLandingPage({ config }: { config: SectorPageConfig }) {
  const [solutionTab, setSolutionTab] = useState<"upskilling" | "validation">("upskilling");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSolutionTab("upskilling");
  }, [config.slug]);

  const featuredOutcome = config.outcomes[0]!;
  const otherOutcomes = config.outcomes.slice(1);
  const activeSolutions =
    solutionTab === "upskilling" ? config.upskillingSolutions : config.validationSolutions;

  return (
    <main id="main-content">
      {/* 1. Hero Section — Midnight Slate (#0B0F19) */}
      <section className="crystal-grid-bg relative overflow-hidden pt-24 lg:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-6 hidden h-[580px] w-[580px] overflow-hidden rounded-full opacity-40 lg:block xl:right-[-2%] xl:h-[660px] xl:w-[660px]"
          style={{
            maskImage: "radial-gradient(circle at center, black 44%, rgba(0, 0, 0, 0.4) 64%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 44%, rgba(0, 0, 0, 0.4) 64%, transparent 78%)",
          }}
        >
          <img src={luminousGlassIrisImg} alt="" className="animate-iris-spin h-full w-full scale-105 object-cover" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-10">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-[#94A3B8]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono transition hover:border-[#88DDFF]/45 hover:text-[#F8FAFC]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#88DDFF]" />
              Back to Home
            </a>
            <span aria-hidden="true" className="text-[#94A3B8]/40">
              /
            </span>
            <span className="font-mono text-[#94A3B8]">We Cater To</span>
            <span aria-hidden="true" className="text-[#94A3B8]/40">
              /
            </span>
            <span className="font-mono text-[#88DDFF]">{config.breadcrumbLabel}</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[12px] font-normal tracking-[0.06em] text-[#94A3B8] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#88DDFF]" />
                {config.eyebrow}
              </span>

              <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#F8FAFC] sm:text-5xl lg:text-[62px]">
                {config.titlePrefix}
                <span className="holo-sweep-text font-semibold">{config.titleHighlight}</span>
                {config.titleSuffix ?? ""}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.6] text-[#94A3B8] sm:text-[17px]">{config.subtitle}</p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#sector-challenges"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`${config.slug}#sector-challenges`);
                  }}
                  className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  See How It Works <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://s5.nuvepro.com/demo/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
                >
                  Book a Demo <ArrowRight className="h-4 w-4 text-[#88DDFF]" />
                </a>
              </div>
            </div>

            <div className="relative">
              <div
                className="mx-auto mb-6 h-60 w-60 overflow-hidden rounded-full lg:hidden"
                style={{
                  maskImage: "radial-gradient(circle at center, black 48%, rgba(0, 0, 0, 0.45) 66%, transparent 78%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at center, black 48%, rgba(0, 0, 0, 0.45) 66%, transparent 78%)",
                }}
              >
                <img
                  src={luminousGlassIrisImg}
                  alt="Luminous frosted glass mechanical iris"
                  className="animate-iris-spin h-full w-full scale-105 object-cover"
                />
              </div>

              <HoloTiltCard className="rounded-3xl p-7">
                <div className="relative space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#88DDFF]">
                      {config.telemetryTitle}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#88DDFF]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {config.heroMetrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                        <p className="hud-glow-num font-mono text-2xl font-semibold text-[#F8FAFC]">{metric.value}</p>
                        <p className="mt-1 text-xs leading-snug text-[#94A3B8]">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-4 py-3 text-xs text-[#94A3B8]">
                    <Layers className="h-4 w-4 shrink-0 text-[#A59CFF]" />
                    <span>{config.telemetryNote}</span>
                  </div>
                </div>
              </HoloTiltCard>
            </div>
          </div>
        </div>

        {/* Trusted Strip */}
        <div className="border-t border-white/[0.06] bg-[#0B0F19]/90 py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
              {config.trustedHeading}
            </p>
            <div
              className="overflow-hidden"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              }}
            >
              <div className="animate-marquee items-center gap-12">
                {[...config.trustedOrgs, ...config.trustedOrgs].map((org, idx) => (
                  <span
                    key={`${org}-${idx}`}
                    className="whitespace-nowrap font-display text-lg font-medium tracking-tight text-[#F8FAFC]/55 transition hover:text-[#F8FAFC]"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="dark" to="light" />

      {/* 2. Key Challenge vs. Nuvepro Solution & Outcomes — Pearl Titanium (#F4F6F9) */}
      <section id="sector-challenges" className="bg-[#F4F6F9] py-20 text-[#1E293B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#0EA5E9]">{config.whyLabel}</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1E293B] sm:text-5xl">
              {config.whyHeadingPrefix}
              <span className="holo-gradient-text-light font-semibold">{config.whyHeadingHighlight}</span>
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#475569] sm:text-[17px]">{config.whySubtitle}</p>
          </RevealSection>

          <div className="mt-10 hidden grid-cols-2 gap-5 px-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#475569] md:grid">
            <span>Key Challenge</span>
            <span className="text-[#0EA5E9]">Nuvepro&rsquo;s Solution</span>
          </div>

          <RevealSection className="mt-4 grid gap-4">
            {config.challenges.map((pair, idx) => (
              <HoloTiltCard key={pair.challenge} variant="light" className="rounded-2xl p-5 sm:p-6">
                <div className="relative grid items-center gap-4 md:grid-cols-2 md:gap-8">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8ECF2] font-mono text-[11px] font-semibold text-[#475569]">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="mb-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#475569] md:hidden">
                        Key Challenge
                      </p>
                      <p className="text-sm font-medium text-[#1E293B] sm:text-base">{pair.challenge}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#1E293B]/10 pt-3 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0EA5E9]" />
                    <div>
                      <p className="mb-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#0EA5E9] md:hidden">
                        Nuvepro&rsquo;s Solution
                      </p>
                      <p className="text-sm leading-relaxed text-[#475569] sm:text-base">{pair.solution}</p>
                    </div>
                  </div>
                </div>
              </HoloTiltCard>
            ))}
          </RevealSection>

          <RevealSection className="mt-24">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#0EA5E9]">
                  Outcomes We Drive
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-[#1E293B] sm:text-5xl">
                  {config.outcomesHeadingPrefix}
                  <span className="holo-gradient-text-light font-semibold">{config.outcomesHeadingHighlight}</span>
                </h2>
                <p className="mt-4 text-base leading-[1.6] text-[#475569]">{config.outcomesSubtitle}</p>
              </div>
              <a
                href="#sector-solutions"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(`${config.slug}#sector-solutions`);
                }}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#1E293B] px-6 py-3.5 text-xs font-medium text-[#F8FAFC] shadow-[0_12px_28px_-10px_rgba(30,41,59,0.4)] transition hover:-translate-y-0.5 hover:bg-[#0B0F19]"
              >
                See How We Enable Project-Readiness <ArrowRight className="h-4 w-4 text-[#88DDFF]" />
              </a>
            </div>

            <HoloTiltCard variant="light" className="mt-10 rounded-3xl p-7 sm:p-8">
              <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E8ECF2] px-3 py-1 font-mono text-[11px] font-medium text-[#1E293B]">
                    <span className="h-2 w-2 rounded-full bg-[#FFB8A9]" />
                    {config.featuredStatBadge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#1E293B] sm:text-3xl">
                    {featuredOutcome.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] sm:text-base">{featuredOutcome.description}</p>
                </div>
                <span className="font-mono text-4xl font-semibold text-[#0EA5E9] sm:text-5xl">
                  {config.featuredStatValue}
                </span>
              </div>
            </HoloTiltCard>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherOutcomes.map((item) => (
                <HoloTiltCard key={item.title} variant="light" className="rounded-2xl p-6">
                  <div className="relative flex h-full flex-col">
                    <CheckCircle2 className="h-5 w-5 text-[#0EA5E9]" />
                    <h3 className="mt-3 font-display text-lg font-medium text-[#1E293B]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
                  </div>
                </HoloTiltCard>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      <WaveDivider from="light" to="dark" />

      {/* 3. Our Solutions (Upskilling / Skill Validation), Ecosystem & Testimonials — Midnight Slate (#0B0F19) */}
      <section id="sector-solutions" className="bg-gradient-to-b from-[#0B0F19] to-[#131A2A] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#88DDFF]">Our Solutions</p>
              <h2 className="mt-3 font-display text-4xl font-medium text-[#F8FAFC] sm:text-5xl">
                {config.solutionsHeadingPrefix}
                <span className="holo-gradient-text font-semibold">{config.solutionsHeadingHighlight}</span>
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-[#94A3B8]">{config.solutionsSubtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Solution Categories"
                className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={solutionTab === "upskilling"}
                  onClick={() => setSolutionTab("upskilling")}
                  className={`rounded-full px-5 py-2 text-xs font-medium transition ${
                    solutionTab === "upskilling"
                      ? "bg-[#F8FAFC] text-[#0B0F19]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  Upskilling
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={solutionTab === "validation"}
                  onClick={() => setSolutionTab("validation")}
                  className={`rounded-full px-5 py-2 text-xs font-medium transition ${
                    solutionTab === "validation"
                      ? "bg-[#F8FAFC] text-[#0B0F19]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  Skill Validation
                </button>
              </div>

              <a
                href="https://s5.nuvepro.com/press-releases/"
                target="_blank"
                rel="noreferrer"
                className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-medium"
              >
                <Newspaper className="h-4 w-4 text-[#88DDFF]" />
                Nuvepro in the News
              </a>
            </div>
          </RevealSection>

          <RevealSection className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeSolutions.map((sol) => (
              <HoloTiltCard key={sol.title} className="flex flex-col rounded-2xl p-6">
                <div className="relative flex h-full flex-col">
                  <h3 className="font-display text-xl font-medium text-[#F8FAFC]">{sol.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{sol.description}</p>
                  <a
                    href={sol.href ?? "https://s5.nuvepro.com/demo/"}
                    {...(!sol.href || sol.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {
                          onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                            e.preventDefault();
                            navigateTo(sol.href!);
                          },
                        })}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs font-medium uppercase tracking-wider text-[#88DDFF] hover:text-[#F8FAFC]"
                  >
                    {sol.href ? "Explore Solution" : "Schedule Demo"} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </HoloTiltCard>
            ))}
          </RevealSection>

          <RevealSection className="mt-20 grid gap-6 lg:grid-cols-2">
            <HoloTiltCard className="rounded-3xl p-7">
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#88DDFF]">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#F8FAFC]">Enterprise-Grade Compliance</h3>
                    <p className="text-sm text-[#94A3B8]">{config.complianceSubtitle}</p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {COMPLIANCE_ITEMS.map((c) => (
                    <li
                      key={c}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs font-medium text-[#F8FAFC]"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </HoloTiltCard>

            <HoloTiltCard className="rounded-3xl p-7">
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#A59CFF]">
                    <Cpu className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#F8FAFC]">Ecosystem Integrations</h3>
                    <p className="text-sm text-[#94A3B8]">{config.integrationsSubtitle}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {INTEGRATIONS.map((name) => (
                    <span
                      key={name}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </HoloTiltCard>
          </RevealSection>

          <RevealSection className="mt-20">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#88DDFF]">
              Client Testimonials
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#F8FAFC] sm:text-4xl">
              Trusted by Global Enterprises &amp; Learning Leaders
            </h2>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {CLIENT_STORIES.map((story) => (
                <HoloTiltCard key={story.company} className="flex flex-col rounded-2xl p-6">
                  <div className="relative flex h-full flex-col">
                    <span className="holo-gradient-text font-display text-4xl font-medium leading-none">&ldquo;</span>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{story.quote}</p>
                    <div className="mt-auto border-t border-white/[0.08] pt-4">
                      <p className="font-display text-sm font-medium text-[#F8FAFC]">{story.name}</p>
                      <p className="text-xs text-[#88DDFF]">{story.role}</p>
                    </div>
                  </div>
                </HoloTiltCard>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="relative isolate overflow-hidden border-t border-white/[0.07] bg-[#0B0F19] py-28 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_50%,rgba(45,58,108,0.34),rgba(136,221,255,0.06)_40%,transparent_72%)]"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 hidden opacity-85 lg:block" aria-hidden="true">
          {mounted && (
            <Suspense fallback={null}>
              <FinalOrbPortal />
            </Suspense>
          )}
        </div>

        <RevealSection className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-[#88DDFF]">
            {config.ctaEyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium text-[#F8FAFC] sm:text-5xl">
            {config.ctaHeadingPrefix}
            <span className="holo-gradient-text font-semibold">{config.ctaHeadingHighlight}</span>
            {config.ctaHeadingSuffix}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.6] text-[#94A3B8] sm:text-[17px]">
            {config.ctaSubtitle}
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {config.ctaPoints.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#F8FAFC]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#88DDFF]" />
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-[#94A3B8]">{config.ctaFooter}</p>

          <a
            href="https://s5.nuvepro.com/demo/"
            target="_blank"
            rel="noreferrer"
            className="btn-holo-primary mt-6 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Book a Demo <ArrowRight className="h-4 w-4" />
          </a>
        </RevealSection>
      </section>
    </main>
  );
}
