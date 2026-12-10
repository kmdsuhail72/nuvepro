import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import { CLIENT_STORIES, TEAM_SHOUTOUTS } from "../data/nuveproData";
import { HoloTiltCard, RevealSection } from "./CrystalPrimitives";

export function TestimonialsAndShoutouts() {
  const [storyIdx, setStoryIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const activeStory = CLIENT_STORIES[storyIdx] ?? CLIENT_STORIES[0]!;
  const stepStory = (delta: number) => setStoryIdx((i) => (i + delta + CLIENT_STORIES.length) % CLIENT_STORIES.length);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setStoryIdx((i) => (i + 1) % CLIENT_STORIES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const initials = activeStory.name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");

  return (
    <>
      {/* Success and Satisfied Client Stories */}
      <section className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
                Client Stories
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium text-heading sm:text-5xl">
                Success and <span className="holo-gradient-text font-semibold">Satisfied Client</span> Stories
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepStory(-1)}
                aria-label="Previous client story"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/70 text-heading transition hover:border-brand hover:text-brand-deep"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepStory(1)}
                aria-label="Next client story"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/70 text-heading transition hover:border-brand hover:text-brand-deep"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </RevealSection>

          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="mt-8">
            <HoloTiltCard className="rounded-3xl p-7 sm:p-10">
              <div className="relative">
                <span className="holo-gradient-text font-display text-5xl font-medium leading-none select-none">
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-lg leading-relaxed text-heading sm:text-xl">
                  {activeStory.quote}
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <div className="flex items-center gap-4">
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_0_20px_-6px_rgba(240,138,60,0.4)]">
                      <span aria-hidden="true" className="conic-ring-spin absolute inset-0 rounded-full opacity-80" />
                      <span className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full bg-background font-display text-sm font-medium text-heading">
                        {initials}
                      </span>
                    </span>
                    <div>
                      <p className="font-display text-base font-medium text-heading">{activeStory.name}</p>
                      <p className="text-sm text-brand-deep">{activeStory.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {CLIENT_STORIES.map((s, idx) => (
                      <button
                        key={s.company}
                        type="button"
                        onClick={() => setStoryIdx(idx)}
                        aria-label={`Show ${s.company} story`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === storyIdx
                            ? "w-8 bg-gradient-to-r from-brand to-nebula-light"
                            : "w-2 bg-heading/25 hover:bg-heading/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </HoloTiltCard>
          </div>
        </div>
      </section>

      {/* Shoutouts From Customers For The Team */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
              Team Recognition
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-heading sm:text-5xl">
              Shoutouts From Customers <span className="holo-gradient-text font-semibold">For The Team</span>
            </h2>
          </RevealSection>

          <RevealSection className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_SHOUTOUTS.map((s) => {
              const isOpen = !!expanded[s.name];
              const isLong = s.quote.length > 230;
              const text = !isLong || isOpen ? s.quote : `${s.quote.slice(0, 230)}...`;
              return (
                <HoloTiltCard key={s.name} className="flex flex-col rounded-2xl p-6">
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-base font-medium text-heading">{s.name}</h3>
                        <p className="font-mono text-xs font-medium text-brand-deep">{s.title}</p>
                      </div>
                      <MessageSquareQuote className="h-5 w-5 shrink-0 text-brand-deep/55" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => setExpanded((prev) => ({ ...prev, [s.name]: !prev[s.name] }))}
                        className="mt-2 self-start font-mono text-xs font-medium text-brand-deep hover:text-heading"
                      >
                        {isOpen ? "Show less" : "Read more"}
                      </button>
                    )}

                    <p className="mt-auto border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground/80">
                      {s.from}
                    </p>
                  </div>
                </HoloTiltCard>
              );
            })}
          </RevealSection>
        </div>
      </section>
    </>
  );
}
