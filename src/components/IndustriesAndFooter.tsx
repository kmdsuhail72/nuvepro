import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { FOOTER_COLUMNS, INDUSTRIES, SOCIAL_LINKS } from "../data/nuveproData";
import { navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection, WaveDivider } from "./CrystalPrimitives";

const FinalOrbPortal = lazy(() => import("./FinalOrbPortal"));

/** 5 refined 2-color Cyan-to-Periwinkle isometric glyphs for Industry Sectors cards */
function SectorGlyph({ index }: { index: number }) {
  const id = `sector-grad-${index}`;
  return (
    <svg viewBox="0 0 44 44" className="h-11 w-11" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E7490" />
          <stop offset="100%" stopColor="#5B53D6" />
        </linearGradient>
      </defs>
      {index === 0 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="22,6 36,14 22,22 8,14" fill="rgba(136,221,255,0.2)" />
          <polygon points="8,14 22,22 22,38 8,30" fill="rgba(165,156,255,0.16)" />
          <polygon points="36,14 22,22 22,38 36,30" fill="rgba(136,221,255,0.12)" />
        </g>
      )}
      {index === 1 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5">
          <line x1="22" y1="22" x2="10" y2="12" />
          <line x1="22" y1="22" x2="34" y2="12" />
          <line x1="22" y1="22" x2="10" y2="32" />
          <line x1="22" y1="22" x2="34" y2="32" />
          <circle cx="22" cy="22" r="5" fill="rgba(136,221,255,0.24)" />
          <circle cx="10" cy="12" r="3" fill="rgba(165,156,255,0.26)" />
          <circle cx="34" cy="12" r="3" fill="rgba(136,221,255,0.24)" />
          <circle cx="10" cy="32" r="3" fill="rgba(165,156,255,0.26)" />
          <circle cx="34" cy="32" r="3" fill="rgba(136,221,255,0.24)" />
        </g>
      )}
      {index === 2 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="22,8 38,16 22,24 6,16" fill="rgba(136,221,255,0.2)" />
          <path d="M13,20 V30 C13,33 31,33 31,30 V20" fill="rgba(165,156,255,0.16)" />
          <line x1="36" y1="17" x2="36" y2="29" />
        </g>
      )}
      {index === 3 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <circle cx="22" cy="22" r="10" fill="rgba(165,156,255,0.16)" />
          <circle cx="22" cy="22" r="4.5" fill="rgba(136,221,255,0.24)" />
          <path d="M22 7V11M22 33V37M7 22H11M33 22H37M11.5 11.5L14.5 14.5M29.5 29.5L32.5 32.5M32.5 11.5L29.5 14.5M14.5 29.5L11.5 32.5" strokeLinecap="round" />
        </g>
      )}
      {index === 4 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5">
          <circle cx="22" cy="22" r="14" fill="rgba(136,221,255,0.16)" />
          <ellipse cx="22" cy="22" rx="7" ry="14" />
          <line x1="8" y1="22" x2="36" y2="22" />
          <path d="M10.5 15H33.5M10.5 29H33.5" />
        </g>
      )}
    </svg>
  );
}

export function IndustriesAndFooter() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <WaveDivider from="dark" to="light" />

      {/* Industry Sectors — Pearl Titanium (#F4F6F9) */}
      <section className="bg-[#F4F6F9] py-20 text-[#1E293B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#5B53D6]">Industries</p>
            <h2 className="mt-3 font-display text-4xl font-medium text-[#1E293B] sm:text-5xl">
              Driving Workforce Capability in{" "}
              <span className="holo-gradient-text-light font-semibold">Every Industry</span>
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#475569] sm:text-[17px]">
              Nuvepro&rsquo;s Transformational Role in Experiential learning &ndash; Unveiling Our Impact Across These
              Key Sectors.
            </p>
          </RevealSection>

          <RevealSection className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((sector, idx) => (
              <HoloTiltCard key={sector.title} variant="light" className="flex flex-col rounded-2xl p-6">
                <div className="relative flex h-full flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E293B]/[0.04]">
                    <SectorGlyph index={idx} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-medium text-[#1E293B]">{sector.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{sector.description}</p>
                  <a
                    href={sector.href}
                    {...(sector.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {
                          onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                            e.preventDefault();
                            navigateTo(sector.href);
                          },
                        })}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs font-medium uppercase tracking-wider text-[#0EA5E9] hover:text-[#1E293B]"
                  >
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </HoloTiltCard>
            ))}
          </RevealSection>
        </div>
      </section>

      <WaveDivider from="light" to="dark" />

      {/* Final CTA — Midnight Slate with Translucent Luminous Glass Orb */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#131A2A] py-28 text-center">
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
            Start Building Readiness
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium text-[#F8FAFC] sm:text-5xl">
            Ready to Build a <span className="holo-gradient-text font-semibold">Project-Ready</span> Workforce?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.6] text-[#94A3B8] sm:text-[17px]">
            Your next-gen workforce doesn&rsquo;t need another course. They need the right skills, in the right
            environment, at the right time. Schedule a quick call to see how Nuvepro can enable project-ready teams in
            weeks.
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
      </section>
    </>
  );
}

export function FooterSection() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0B0F19] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(5,1fr)]">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/");
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#88DDFF]/45 bg-white/[0.04] font-display text-sm font-semibold text-[#F8FAFC]">
                N
              </span>
              <span className="font-display text-lg font-medium text-[#F8FAFC]">Nuvepro</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#94A3B8]">
              Empowering Enterprises with AI-Powered, Real-World Project Readiness
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#94A3B8] transition hover:border-[#88DDFF]/45 hover:bg-[#88DDFF]/10 hover:text-[#F8FAFC]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-display text-sm font-medium text-[#F8FAFC]">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {
                            onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                              e.preventDefault();
                              navigateTo(l.href);
                            },
                          })}
                      className="transition hover:text-[#88DDFF]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-6 text-center font-mono text-xs text-[#94A3B8]/70">
          Copyright&copy;2025 | Nuvepro Technologies Pvt Ltd. | All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
