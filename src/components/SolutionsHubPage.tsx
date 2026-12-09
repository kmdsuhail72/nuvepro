import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Newspaper, Sparkles } from "lucide-react";
import { JOURNEY_STEPS, SOLUTIONS } from "../data/nuveproData";
import { EDTECH_VALIDATION_SOLUTIONS } from "../data/edtechData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection, WaveDivider } from "./CrystalPrimitives";
import luminousGlassIrisImg from "../assets/luminous-glass-iris.jpg";

const FinalOrbPortal = lazy(() => import("./FinalOrbPortal"));

type SolutionCategory = "all" | "upskilling" | "validation" | "class";

const EXTRA_UPSKILLING = [
  {
    title: "Just in Time for Boosting Learning Retention",
    href: "https://s5.nuvepro.com/demo/",
    summary: "Reinforce workflow fluency right when teams need applied practice for active client deliverables.",
  },
  {
    title: "Making Internships Outcome-Driven",
    href: "/job-readiness-for-new-graduates/",
    summary: "Convert university & corporate internships into portfolio-backed project readiness evaluations.",
  },
];

const EXTRA_VALIDATION = [
  {
    title: "Role Readiness Assessments",
    description: "Benchmark engineers, cloud architects, and data practitioners against target role rubrics.",
  },
  {
    title: "Measure Coding Skills with Real World Assessments",
    description: "Go beyond algorithm puzzles by grading live pull requests, microservices, and multi-file projects.",
  },
];

const CLASS_SOLUTIONS = [
  {
    title: "Cohort Labs for Teams",
    description: "Run synchronized, instructor-assisted cloud lab cohorts across distributed enterprise teams.",
    href: "https://s5.nuvepro.com/demo/",
  },
  {
    title: "Task Intelligence",
    description: "Identify workflow-level AI readiness tasks and build executable sandboxes tailored to real operations.",
    href: "/powering-genai-readiness/",
  },
];

export function SolutionsHubPage() {
  const [category, setCategory] = useState<SolutionCategory>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const allUpskilling = [...SOLUTIONS, ...EXTRA_UPSKILLING];
  const allValidation = [...EDTECH_VALIDATION_SOLUTIONS, ...EXTRA_VALIDATION];

  return (
    <main id="main-content">
      {/* 1. Hero — Midnight Slate (#0B0F19) */}
      <section className="crystal-grid-bg relative overflow-hidden pt-24 lg:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-6 hidden h-[580px] w-[580px] overflow-hidden rounded-full opacity-35 lg:block xl:right-[-2%] xl:h-[660px] xl:w-[660px]"
          style={{
            maskImage: "radial-gradient(circle at center, black 44%, rgba(0, 0, 0, 0.4) 64%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 44%, rgba(0, 0, 0, 0.4) 64%, transparent 78%)",
          }}
        >
          <img src={luminousGlassIrisImg} alt="" className="animate-iris-spin h-full w-full scale-105 object-cover" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-10">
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
              Back to Home
            </a>
            <span aria-hidden="true" className="text-muted-foreground/40">
              /
            </span>
            <span className="font-mono text-brand-deep">Solutions Hub</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 font-mono text-[12px] font-normal tracking-[0.06em] text-muted-foreground backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-brand-deep" />
                Nuvepro Solutions · End-to-End Workforce Readiness
              </span>

              <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-heading sm:text-5xl lg:text-[62px]">
                Solving Enterprise{" "}
                <span className="holo-sweep-text font-semibold">Talent Readiness</span> at Scale
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
                Explore every Nuvepro solution — from campus onboarding, bench activation, and GenAI skilling to
                auto-evaluated skill validation assessments and cohort labs.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#solutions-catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo("/solutions/#solutions-catalog");
                  }}
                  className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  Explore All Solutions <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://s5.nuvepro.com/demo/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
                >
                  Schedule a Readiness Demo <ArrowRight className="h-4 w-4 text-brand-deep" />
                </a>
              </div>
            </div>

            <HoloTiltCard className="rounded-3xl p-7">
              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand-deep">
                    Solutions Portfolio
                  </span>
                  <span className="h-2 w-2 rounded-full bg-brand text-primary-foreground" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-border bg-secondary/70 p-4">
                    <p className="hud-glow-num font-mono text-2xl font-semibold text-heading">6 Core</p>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">Dedicated Upskilling Tracks</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-secondary/70 p-4">
                    <p className="hud-glow-num font-mono text-2xl font-semibold text-heading">1,000+</p>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">Enterprise-Aligned Skill Paths</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-white/[0.025] px-4 py-3 text-xs text-muted-foreground">
                  <Layers className="h-4 w-4 shrink-0 text-nebula-light" />
                  <span>Upskilling + Skill Validation + CLASS Cohort Sandboxes unified in one platform.</span>
                </div>
              </div>
            </HoloTiltCard>
          </div>
        </div>
      </section>

      <WaveDivider from="dark" to="light" />

      {/* 2. Interactive Filterable Solutions Catalog — Pearl Titanium (#F4F6F9) */}
      <section id="solutions-catalog" className="bg-secondary py-20 text-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
                Solution Catalog
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-heading sm:text-5xl">
                Upskill, Validate, and Deploy{" "}
                <span className="holo-gradient-text-light font-semibold">Project-Ready Teams</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter solutions by category"
                className="inline-flex flex-wrap rounded-full border border-heading/10 bg-white p-1 shadow-sm"
              >
                {(
                  [
                    { id: "all", label: "All Solutions" },
                    { id: "upskilling", label: "Upskilling" },
                    { id: "validation", label: "Skills Validation" },
                    { id: "class", label: "CLASS & AI" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={category === tab.id}
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      category === tab.id ? "bg-background text-heading" : "text-muted-foreground hover:text-heading"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <a
                href="https://s5.nuvepro.com/press-releases/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-heading/15 bg-white px-4 py-2.5 font-mono text-xs font-medium text-heading transition hover:border-brand"
              >
                <Newspaper className="h-4 w-4 text-brand-deep" />
                Nuvepro in the News
              </a>
            </div>
          </div>

          {/* Upskilling Section */}
          {(category === "all" || category === "upskilling") && (
            <RevealSection className="mt-14">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                01 · Upskilling &amp; Applied Readiness
              </h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {allUpskilling.map((sol) => (
                  <a
                    key={sol.title}
                    href={sol.href}
                    {...(sol.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {
                          onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                            e.preventDefault();
                            navigateTo(sol.href);
                          },
                        })}
                    className="group block h-full"
                  >
                    <HoloTiltCard variant="light" className="flex h-full flex-col rounded-2xl p-6">
                      <div className="relative flex h-full flex-col">
                        <h4 className="font-display text-xl font-medium text-heading transition group-hover:text-brand-deep">
                          {sol.title}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{sol.summary}</p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs font-medium uppercase tracking-wider text-brand-deep">
                          Explore Solution{" "}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </HoloTiltCard>
                  </a>
                ))}
              </div>
            </RevealSection>
          )}

          {/* Skills Validation Section */}
          {(category === "all" || category === "validation") && (
            <RevealSection className="mt-16">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                02 · Skills Validation Assessments
              </h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {allValidation.map((item) => (
                  <HoloTiltCard key={item.title} variant="light" className="flex flex-col rounded-2xl p-6">
                    <div className="relative flex h-full flex-col">
                      <CheckCircle2 className="h-5 w-5 text-brand-deep" />
                      <h4 className="mt-3 font-display text-lg font-medium text-heading">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      <a
                        href="https://s5.nuvepro.com/demo/"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs font-medium uppercase tracking-wider text-brand-deep hover:text-heading"
                      >
                        Request Assessment Demo <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </HoloTiltCard>
                ))}
              </div>
            </RevealSection>
          )}

          {/* CLASS & Task Intelligence */}
          {(category === "all" || category === "class") && (
            <RevealSection className="mt-16">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                03 · CLASS (Cohort Labs) &amp; Task Intelligence
              </h3>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {CLASS_SOLUTIONS.map((c) => (
                  <HoloTiltCard key={c.title} variant="light" className="rounded-2xl p-7">
                    <div className="relative flex h-full flex-col">
                      <h4 className="font-display text-xl font-medium text-heading">{c.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                      <a
                        href={c.href}
                        {...(c.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {
                              onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                                e.preventDefault();
                                navigateTo(c.href);
                              },
                            })}
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs font-medium uppercase tracking-wider text-brand-deep hover:text-heading"
                      >
                        Learn More <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </HoloTiltCard>
                ))}
              </div>
            </RevealSection>
          )}
        </div>
      </section>

      <WaveDivider from="light" to="dark" />

      {/* 3. Methodology Strip & Final CTA — Midnight Slate (#0B0F19) */}
      <section className="relative isolate overflow-hidden bg-background py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_65%,rgba(139,92,246,0.34),rgba(240,138,60,0.06)_40%,transparent_72%)]"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 hidden opacity-70 lg:block" aria-hidden="true">
          {mounted && (
            <Suspense fallback={null}>
              <FinalOrbPortal />
            </Suspense>
          )}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid gap-5 md:grid-cols-3">
            {JOURNEY_STEPS.map((s) => (
              <HoloTiltCard key={s.step} className="rounded-2xl p-6">
                <span className="inline-block rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-xs font-medium text-brand-deep">
                  {s.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-heading">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
              </HoloTiltCard>
            ))}
          </RevealSection>

          <RevealSection className="mx-auto mt-20 max-w-3xl text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-brand-deep">
              Start Building Readiness
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium text-heading sm:text-5xl">
              Ready to Build a <span className="holo-gradient-text font-semibold">Project-Ready</span> Workforce?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
              Schedule a personalized walkthrough of our cloud sandboxes, practice projects, and readiness assessments.
            </p>
            <a
              href="https://s5.nuvepro.com/demo/"
              target="_blank"
              rel="noreferrer"
              className="btn-holo-primary mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
            >
              Book a Demo <ArrowRight className="h-4 w-4" />
            </a>
          </RevealSection>
        </div>
      </section>
    </main>
  );
}
