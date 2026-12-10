import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "../data/nuveproData";
import { CONTACT_PATH, navigateTo } from "../lib/router";
import { HoloTiltCard, RevealSection } from "./CrystalPrimitives";

/**
 * Refined 2-color Cyan-to-Periwinkle isometric frosted glyph for each product card corner.
 */
function HoloGlyph({ index }: { index: number }) {
  const id = `glyph-grad-${index}`;
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--brand)" />
          <stop offset="100%" stopColor="var(--nebula)" />
        </linearGradient>
      </defs>
      {index === 0 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="24,5 39,17 34,39 14,39 9,17" fill="rgba(168,85,247,0.1)" />
          <polyline points="17,24 22,29 31,19" stroke="var(--heading)" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {index === 1 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="24,6 40,15 24,24 8,15" fill="rgba(168,85,247,0.12)" />
          <polygon points="8,15 24,24 24,42 8,33" fill="rgba(139,92,246,0.08)" />
          <polygon points="40,15 24,24 24,42 40,33" fill="rgba(168,85,247,0.06)" />
        </g>
      )}
      {index === 2 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <rect x="9" y="13" width="30" height="24" rx="4" fill="rgba(139,92,246,0.09)" />
          <line x1="9" y1="21" x2="39" y2="21" />
          <circle cx="24" cy="29" r="4" fill="rgba(168,85,247,0.18)" />
        </g>
      )}
      {index === 3 && (
        <g fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round">
          <polygon points="24,8 39,16 24,24 9,16" fill="rgba(168,85,247,0.12)" />
          <polyline points="9,24 24,32 39,24" />
          <polyline points="9,32 24,40 39,32" />
        </g>
      )}
    </svg>
  );
}

export function ProductsSection() {
  return (
    <section
      id="products"
      className="relative overflow-hidden border-t border-border bg-gradient-to-b from-background to-card py-20"
    >
      {/* Subtle architectural glow instead of busy neon matrix image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_15%,rgba(168,85,247,0.05),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-brand-deep">
              Nuvepro&rsquo;s Products
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-heading sm:text-5xl">
              Built for <span className="holo-gradient-text font-semibold">ProjectReady,</span> Outcome Driven Talent
            </h2>
          </div>
          <a
            href={CONTACT_PATH}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(CONTACT_PATH);
            }}
            className="btn-holo-ghost inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-medium"
          >
            Contact Us <ArrowRight className="h-3.5 w-3.5 text-brand-deep" />
          </a>
        </RevealSection>

        {/* 2x2 Frosted Glass Grid with 3D Tilt + Corner Glass Glyphs */}
        <RevealSection className="mt-10 grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p, idx) => (
            <HoloTiltCard key={p.code} className="rounded-3xl p-7 sm:p-8">
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-xs font-medium text-brand-deep">
                      {p.code}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-medium text-heading">{p.title}</h3>
                  </div>
                  <HoloGlyph index={idx} />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{p.description}</p>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2.5 text-sm font-normal text-heading">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-deep" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </HoloTiltCard>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
