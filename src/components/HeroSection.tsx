import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Cpu, Layers, Rocket, Sparkles } from "lucide-react";
import { BOOTCAMP_PILLARS, IMPACT_METRICS } from "../data/nuveproData";
import { HudStatPanel, HoloTiltCard, RevealSection } from "./CrystalPrimitives";
import { LiveLabIde } from "./LiveLabIde";

const PILLAR_ICONS = [Layers, Cpu, Rocket];
const TRUSTED_LOGOS = ["TCS", "Tech Mahindra", "Genpact", "AWS Partner", "Workday", "Cornerstone", "Degreed", "Coursera"];

/** Slow ambient dust-mote particle field drifting gently like light motes in a sunbeam */
function HeroDustMotes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motes = Array.from({ length: 64 }, (_, i) => ({
      x: ((i * 89) % 1000) / 1000,
      y: ((i * 151) % 1000) / 1000,
      r: i % 4 === 0 ? 1.05 : 0.75,
      vy: 0.0028 + (i % 5) * 0.0011,
      vx: ((i % 3) - 1) * 0.0008,
      color: i % 3 === 0 ? "rgba(136, 221, 255, 0.24)" : "rgba(248, 250, 252, 0.16)",
    }));

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = performance.now();
    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scrollOffset = (window.scrollY * 0.5) / Math.max(canvas.height, 1);

      for (const m of motes) {
        if (!reduced) {
          m.y -= m.vy * dt;
          m.x += m.vx * dt;
          if (m.y < 0) m.y += 1;
          if (m.x < 0) m.x += 1;
          if (m.x > 1) m.x -= 1;
        }
        const drawY = ((m.y - scrollOffset + 10) % 1) * canvas.height;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x * canvas.width, drawY, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

export function HeroSection() {
  return (
    <section id="top" className="crystal-grid-bg relative overflow-hidden pt-24 lg:pt-28">
      <HeroDustMotes />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        {/* Hero Split: Editorial Headline + Live Lab IDE Holographic Interface */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div>
            {/* Subtle Glass Chip Eyebrow */}
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[12px] font-normal tracking-[0.06em] text-[#94A3B8] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#88DDFF]" />
              Personalized Hands-On Skill Development | Verifiable Readiness
            </span>

            <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#F8FAFC] sm:text-5xl lg:text-[64px]">
              This Isn&rsquo;t Just an AI Bootcamp &mdash; Build Your First{" "}
              <span className="holo-sweep-text font-semibold">AI-Enabled Task</span>{" "}
              <a
                href="https://nuvepro.ai/bootcamp"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 hover:text-[#88DDFF]"
              >
                In 14 Days
              </a>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.6] text-[#94A3B8] sm:text-[17px]">
              We leverage AI to create real-world scenarios to develop and validate skills, to make your workforce truly
              project-ready. Start a pilot program on your actual workflows.
            </p>

            {/* Dual CTAs: Ice White Primary + Clean Ghost Secondary */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="https://s5.nuvepro.com/contact-us/"
                target="_blank"
                rel="noreferrer"
                className="btn-holo-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Launch Your AI Pilot <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://s5.nuvepro.com/demo/"
                target="_blank"
                rel="noreferrer"
                className="btn-holo-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Schedule a Readiness Demo <ArrowRight className="h-4 w-4 text-[#88DDFF]" />
              </a>
            </div>
          </div>

          {/* Live Lab IDE — Interactive Holographic Sandbox Viewport */}
          <div className="py-4 lg:py-6">
            <LiveLabIde />
          </div>
        </div>

        {/* 3 Pilot Pillars Strip */}
        <RevealSection className="mt-10 grid gap-4 md:grid-cols-3">
          {BOOTCAMP_PILLARS.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i] ?? CheckCircle2;
            return (
              <HoloTiltCard key={pillar.title} className="rounded-2xl p-5">
                <div className="relative flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#88DDFF]/15 to-[#A59CFF]/15 text-[#88DDFF]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-medium text-[#F8FAFC]">{pillar.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">{pillar.description}</p>
                  </div>
                </div>
              </HoloTiltCard>
            );
          })}
        </RevealSection>

        {/* Holographic HUD Stats Bar */}
        <RevealSection className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((m, idx) => (
            <HudStatPanel key={m.label} value={m.value} label={m.label} progress={0.78 + idx * 0.05} />
          ))}
        </RevealSection>
      </div>

      {/* Trusted By Infinite Marquee with Edge Fade Masks */}
      <div className="border-t border-white/[0.06] bg-[#0B0F19]/90 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
            Nuvepro is Project Readiness &middot; Upskilling + Skill Validation = Skill Development
          </p>
          <div
            className="overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div className="animate-marquee items-center gap-12">
              {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((logo, idx) => (
                <span
                  key={`${logo}-${idx}`}
                  className="whitespace-nowrap font-display text-lg font-medium tracking-tight text-[#F8FAFC]/55 transition duration-200 hover:text-[#F8FAFC]"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
