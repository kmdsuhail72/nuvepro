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
      <section className="border-t border-white/[0.07] bg-[#0B0F19] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#88DDFF]">
                Client Stories
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium text-[#F8FAFC] sm:text-5xl">
                Success and <span className="holo-gradient-text font-semibold">Satisfied Client</span> Stories
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepStory(-1)}
                aria-label="Previous client story"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F8FAFC] transition hover:border-[#88DDFF] hover:text-[#88DDFF]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepStory(1)}
                aria-label="Next client story"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F8FAFC] transition hover:border-[#88DDFF] hover:text-[#88DDFF]"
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
                <blockquote className="mt-2 text-lg leading-relaxed text-[#F8FAFC] sm:text-xl">
                  {activeStory.quote}
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                  <div className="flex items-center gap-4">
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_0_20px_-6px_rgba(136,221,255,0.4)]">
                      <span aria-hidden="true" className="conic-ring-spin absolute inset-0 rounded-full opacity-80" />
                      <span className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#0B0F19] font-display text-sm font-medium text-[#F8FAFC]">
                        {initials}
                      </span>
                    </span>
                    <div>
                      <p className="font-display text-base font-medium text-[#F8FAFC]">{activeStory.name}</p>
                      <p className="text-sm text-[#88DDFF]">{activeStory.role}</p>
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
                            ? "w-8 bg-gradient-to-r from-[#88DDFF] to-[#A59CFF]"
                            : "w-2 bg-white/20 hover:bg-white/40"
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
      <section className="bg-[#0B0F19] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#88DDFF]">
              Team Recognition
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#F8FAFC] sm:text-5xl">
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
                        <h3 className="font-display text-base font-medium text-[#F8FAFC]">{s.name}</h3>
                        <p className="font-mono text-xs font-medium text-[#88DDFF]">{s.title}</p>
                      </div>
                      <MessageSquareQuote className="h-5 w-5 shrink-0 text-[#88DDFF]/55" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">{text}</p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => setExpanded((prev) => ({ ...prev, [s.name]: !prev[s.name] }))}
                        className="mt-2 self-start font-mono text-xs font-medium text-[#88DDFF] hover:text-[#F8FAFC]"
                      >
                        {isOpen ? "Show less" : "Read more"}
                      </button>
                    )}

                    <p className="mt-auto border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#94A3B8]/80">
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
