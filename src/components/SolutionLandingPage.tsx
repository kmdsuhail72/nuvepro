import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { SOLUTION_PAGES, type SolutionPageConfig } from "../data/solutionPagesData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection, WaveDivider } from "./CrystalPrimitives";
import luminousGlassIrisImg from "../assets/luminous-glass-iris.jpg";

const FinalOrbPortal = lazy(() => import("./FinalOrbPortal"));

const ALL_SOLUTION_TABS = Object.values(SOLUTION_PAGES);

/**
 * Shared Luminous Glass & Titanium template rendering all 6 Enterprise Solution pages.
 */
export function SolutionLandingPage({ config }: { config: SolutionPageConfig }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main id="main-content">
      {/* 1. Hero Section — Midnight Slate (#0B0F19) */}
      <section className="crystal-grid-bg relative overflow-hidden pt-24 lg:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-6 hidden h-[560px] w-[560px] overflow-hidden rounded-full opacity-35 lg:block xl:right-[-2%] xl:h-[640px] xl:w-[640px]"
          style={{
            maskImage: "radial-gradient(circle at center, black 44%, rgba(0, 0, 0, 0.4) 64%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 44%, rgba(0, 0, 0, 0.4) 64%, transparent 78%)",
          }}
        >
          <img src={luminousGlassIrisImg} alt="" className="animate-iris-spin h-full w-full scale-105 object-cover" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-10">
          {/* Breadcrumb */}
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <a
              href="/solutions/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/solutions/");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 py-1.5 font-mono transition hover:border-brand/45 hover:text-heading"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-brand-deep" />
              All Solutions
            </a>
            <span aria-hidden="true" className="text-muted-foreground/40">
              /
            </span>
            <a
              href="/solutions/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/solutions/");
              }}
              className="font-mono text-muted-foreground transition hover:text-heading"
            >
              Solutions
            </a>
            <span aria-hidden="true" className="text-muted-foreground/40">
              /
            </span>
            <span className="font-mono text-brand-deep">{config.breadcrumb}</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 font-mono text-[12px] font-normal tracking-[0.06em] text-muted-foreground backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-brand-deep" />
                {config.eyebrow}
              </span>

              {config.heroKicker && (
                <p className="mt-5 font-display text-xl font-bold tracking-tight text-brand sm:text-2xl">
                  {config.heroKicker}
                </p>
              )}

              <h1 className={`${config.heroKicker ? "mt-2.5" : "mt-6"} font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-heading sm:text-5xl lg:text-[58px]`}>
                {config.heroPrefix}
                <span className="holo-sweep-text font-semibold">{config.heroHighlight}</span>
                {config.heroSuffix ?? ""}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
                {config.heroSubtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://s5.nuvepro.com/demo/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  {config.ctaPrimaryLabel} <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#solution-capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`${config.slug}#solution-capabilities`);
                  }}
                  className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
                >
                  Get To Know More <ArrowRight className="h-4 w-4 text-brand-deep" />
                </a>
              </div>
            </div>

            <HoloTiltCard className="rounded-3xl p-7">
              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand-deep">
                    {config.telemetryTitle}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-brand text-primary-foreground" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {config.heroMetrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-border bg-secondary/70 p-4">
                      <p className="hud-glow-num font-mono text-2xl font-semibold text-heading">{m.value}</p>
                      <p className="mt-1 text-xs leading-snug text-muted-foreground">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-white/[0.025] px-4 py-3 text-xs text-muted-foreground">
                  <Layers className="h-4 w-4 shrink-0 text-nebula-light" />
                  <span>{config.telemetryNote}</span>
                </div>
              </div>
            </HoloTiltCard>
          </div>
        </div>

        {/* Solution Switcher Strip */}
        <div className="border-t border-border bg-background/90 py-4">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 sm:px-6 lg:px-8">
            <span className="mr-2 shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/70">
              Solutions:
            </span>
            {ALL_SOLUTION_TABS.map((item) => {
              const active = item.key === config.key;
              return (
                <a
                  key={item.key}
                  href={item.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.slug);
                  }}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                    active
                      ? "bg-heading font-medium text-background"
                      : "border border-border bg-secondary/70 text-muted-foreground hover:border-brand/45 hover:text-heading"
                  }`}
                >
                  {item.breadcrumb}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider from="dark" to="light" />

      {/* 2. Challenges Addressed — Pearl Titanium (#F4F6F9) */}
      <section className="bg-secondary py-20 text-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
              {config.challengesEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-heading sm:text-5xl">
              {config.challengesHeading}
            </h2>
            {config.challengesSubtitle && (
              <p className="mt-4 text-base leading-[1.6] text-muted-foreground">{config.challengesSubtitle}</p>
            )}
          </RevealSection>

          <RevealSection className="mt-10 grid gap-5 sm:grid-cols-2">
            {config.challenges.map((ch, idx) => (
              <HoloTiltCard key={ch.title} variant="light" className="rounded-2xl p-6">
                <div className="relative flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-border font-mono text-xs font-semibold text-muted-foreground">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-heading">{ch.title}</h3>
                    {ch.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ch.description}</p>}
                  </div>
                </div>
              </HoloTiltCard>
            ))}
          </RevealSection>
        </div>
      </section>

      <WaveDivider from="light" to="dark" />

      {/* 3. Capabilities, Process Phases, Deliverables & Benefits — Midnight Slate (#0B0F19 -> #131A2A) */}
      <section id="solution-capabilities" className="bg-gradient-to-b from-background to-card py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
              {config.approachEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-heading sm:text-5xl">
              {config.approachHeading}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-muted-foreground sm:text-[17px]">{config.approachSubtitle}</p>
          </RevealSection>

          <RevealSection className="mt-10 grid gap-6 md:grid-cols-2">
            {config.capabilities.map((cap, idx) => (
              <HoloTiltCard key={cap.title} className="rounded-3xl p-7">
                <div className="relative flex h-full flex-col">
                  <span className="font-mono text-xs font-medium text-brand-deep">CAPABILITY · 0{idx + 1}</span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-heading">{cap.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{cap.description}</p>
                  {cap.bullets && (
                    <ul className="mt-5 space-y-2 border-t border-border pt-4">
                      {cap.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-heading">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </HoloTiltCard>
            ))}
          </RevealSection>

          {/* Optional Execution Phases */}
          {config.phases && config.phasesHeading && (
            <RevealSection className="mt-20">
              <h3 className="font-display text-2xl font-medium text-heading sm:text-3xl">{config.phasesHeading}</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {config.phases.map((p) => (
                  <HoloTiltCard key={p.phase} className="rounded-2xl p-5">
                    <span className="inline-block rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-[11px] font-medium text-brand-deep">
                      {p.phase}
                    </span>
                    <h4 className="mt-4 font-display text-lg font-medium text-heading">{p.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.detail}</p>
                  </HoloTiltCard>
                ))}
              </div>
            </RevealSection>
          )}

          {/* Optional Deliverables & Pricing / Bundle Table */}
          {(config.deliverables || config.specTableRows) && (
            <RevealSection className="mt-16 grid gap-6 lg:grid-cols-2">
              {config.deliverables && (
                <HoloTiltCard className="rounded-3xl p-7">
                  <h3 className="font-display text-xl font-medium text-heading">
                    {config.deliverablesHeading ?? "Key Deliverables"}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {config.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </HoloTiltCard>
              )}

              {config.specTableRows && (
                <HoloTiltCard className="rounded-3xl p-7">
                  <h3 className="font-display text-xl font-medium text-heading">
                    {config.specTableHeading ?? "Structure & Components"}
                  </h3>
                  <div className="mt-5 space-y-3">
                    {config.specTableRows.map((row) => (
                      <div
                        key={row.component}
                        className="rounded-2xl border border-border bg-secondary/70 px-4 py-3.5"
                      >
                        <p className="font-mono text-xs font-semibold text-brand-deep">{row.component}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{row.details}</p>
                      </div>
                    ))}
                  </div>
                </HoloTiltCard>
              )}
            </RevealSection>
          )}

          {/* Business Outcomes & Benefits */}
          <RevealSection className="mt-20">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
              {config.benefitsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-heading sm:text-4xl">
              {config.benefitsHeading}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.benefits.map((b) => (
                <HoloTiltCard key={b.title} className="rounded-2xl p-6">
                  <div className="relative flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" />
                    <div>
                      <h3 className="font-display text-base font-medium text-heading">{b.title}</h3>
                      {b.description && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.description}</p>}
                    </div>
                  </div>
                </HoloTiltCard>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="relative isolate overflow-hidden border-t border-border bg-background py-28 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.34),rgba(240,138,60,0.06)_40%,transparent_72%)]"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 hidden opacity-85 lg:block" aria-hidden="true">
          {mounted && (
            <Suspense fallback={null}>
              <FinalOrbPortal />
            </Suspense>
          )}
        </div>

        <RevealSection className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-brand-deep">
            {config.ctaEyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium text-heading sm:text-5xl">
            {config.ctaHeadingPrefix}
            <span className="holo-gradient-text font-semibold">{config.ctaHeadingHighlight}</span>
            {config.ctaHeadingSuffix ?? ""}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
            {config.ctaSubtitle}
          </p>
          <a
            href="https://s5.nuvepro.com/demo/"
            target="_blank"
            rel="noreferrer"
            className="btn-holo-primary mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            {config.ctaPrimaryLabel} <ArrowRight className="h-4 w-4" />
          </a>
        </RevealSection>
      </section>
    </main>
  );
}
