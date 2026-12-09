import { ArrowRight, CheckCircle2, Newspaper } from "lucide-react";
import { JOURNEY_IMPACTS, JOURNEY_STEPS, SOLUTIONS } from "../data/nuveproData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection } from "./CrystalPrimitives";

export function JourneyAndSolutions() {
  return (
    <>
      {/* How We Do It — Isometric Glass Platform Pathway */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-card py-20">
        <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full border border-brand/10" />
        <div className="pointer-events-none absolute -right-12 top-28 h-56 w-56 rounded-full border border-nebula-light/15" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">How We Do It</p>
            <h2 className="mt-3 font-display text-4xl font-medium text-heading sm:text-5xl">
              From Capability Gaps to <span className="holo-gradient-text font-semibold">Delivery-Ready</span> Teams
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-muted-foreground sm:text-[17px]">
              Nuvepro ensures your workforce is ready to perform from day one, by combining hands-on skill development
              with real-world validation &ndash; all mapped to the outcomes that matter.
            </p>
          </RevealSection>

          <p className="mt-12 font-mono text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            A Proven Journey for a Skills-Ready Organisation
          </p>

          {/* 3D Isometric Floating Glass Platforms Connected by Soft Traveling Pulse Line */}
          <div className="relative mt-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-1/2 hidden h-px -translate-y-1/2 overflow-hidden bg-gradient-to-r from-brand/30 to-nebula-light/30 md:block"
            >
              <div className="animate-scan-pulse h-full w-1/4 bg-gradient-to-r from-transparent via-brand to-nebula-light" />
            </div>

            <RevealSection className="relative grid gap-8 md:grid-cols-3">
              {JOURNEY_STEPS.map((s) => (
                <div key={s.step} className="group relative pb-8">
                  {/* 2 stacked subtle frosted glass data layers beneath each platform */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-6 bottom-1 h-14 rounded-2xl border border-nebula-light/20 bg-secondary/70 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-1"
                    style={{ transform: "perspective(800px) rotateX(18deg)" }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-4 h-14 rounded-2xl border border-brand/25 bg-secondary/70 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0.5"
                    style={{ transform: "perspective(800px) rotateX(12deg)" }}
                  />

                  <HoloTiltCard className="relative rounded-2xl p-7">
                    <span className="inline-block rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-xs font-medium text-brand-deep">
                      {s.step}
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-medium text-heading">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  </HoloTiltCard>
                </div>
              ))}
            </RevealSection>
          </div>

          <RevealSection className="mt-10">
            <HoloTiltCard className="rounded-3xl p-7 sm:p-10">
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-deep">
                    While others offer course libraries,
                  </p>
                  <p className="mt-2 font-display text-2xl font-medium leading-snug text-heading sm:text-3xl">
                    Nuvepro ensures that{" "}
                    <span className="holo-gradient-text font-semibold">learning leads to readiness,</span> so you stop
                    training for the sake of it and start building teams that perform.
                  </p>
                  <a
                    href="https://s5.nuvepro.com/demo/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-holo-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                  >
                    Connect for Enterprise Impact <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {JOURNEY_IMPACTS.map((impact) => (
                    <li
                      key={impact}
                      className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary/70 px-4 py-3 text-sm font-medium text-heading"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-deep" />
                      {impact}
                    </li>
                  ))}
                </ul>
              </div>
            </HoloTiltCard>
          </RevealSection>
        </div>
      </section>

      {/* Nuvepro's Solutions */}
      <section id="solutions" className="relative border-t border-border bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
                Nuvepro&rsquo;s Solutions
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium text-heading sm:text-5xl">
                Solving Enterprise <span className="holo-gradient-text font-semibold">Talent Readiness</span> at Scale
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/solutions/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("/solutions/");
                }}
                className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                View All Solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://s5.nuvepro.com/press-releases/"
                target="_blank"
                rel="noreferrer"
                className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-medium"
              >
                <Newspaper className="h-4 w-4 text-brand-deep" />
                Nuvepro in the News
              </a>
            </div>
          </RevealSection>

          <RevealSection className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol) => (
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
                <HoloTiltCard className="flex h-full flex-col rounded-2xl p-6">
                  <div className="relative flex h-full flex-col">
                    <h3 className="font-display text-xl font-medium text-heading transition group-hover:text-brand-deep">
                      {sol.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{sol.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs font-medium uppercase tracking-wider text-brand-deep">
                      Explore Solution{" "}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </HoloTiltCard>
              </a>
            ))}
          </RevealSection>
        </div>
      </section>
    </>
  );
}
