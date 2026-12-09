import { useEffect, useRef, useState, type ReactNode } from "react";

type TiltVariant = "dark" | "light";

/**
 * Frosted glass card with gentle 3D tilt and cursor-following icy specular highlight.
 */
export function HoloTiltCard({
  children,
  className = "",
  variant = "dark",
}: {
  children: ReactNode;
  className?: string;
  variant?: TiltVariant;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 9;

    setTransform(`perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  }

  function handleLeave() {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)");
    setGlare((g) => ({ ...g, opacity: 0 }));
  }

  const baseClass = variant === "light" ? "crystal-glass-light" : "crystal-glass";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform }}
      className={`${baseClass} relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background:
            variant === "light"
              ? `radial-gradient(circle 220px at ${glare.x}% ${glare.y}%, color-mix(in oklab, var(--brand) 16%, transparent), color-mix(in oklab, var(--nebula) 10%, transparent) 45%, transparent 72%)`
              : `radial-gradient(circle 240px at ${glare.x}% ${glare.y}%, color-mix(in oklab, var(--brand) 14%, transparent), color-mix(in oklab, var(--nebula) 10%, transparent) 45%, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * IntersectionObserver scroll-reveal (fade + 20px translateY, 0.6s ease-out).
 */
export function RevealSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transition: "opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(20px)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Delicate 2-color Cyan-to-Periwinkle SVG wave divider between Midnight Slate (#0B0F19) and Pearl Titanium (#F4F6F9).
 */
export function WaveDivider({ from, to }: { from: "dark" | "light"; to: "dark" | "light" }) {
  const bg = from === "dark" ? "var(--background)" : "var(--secondary)";
  const fill = to === "dark" ? "var(--background)" : "var(--secondary)";
  const gradId = `wave-stroke-${from}-${to}`;

  return (
    <div className="relative h-14 w-full overflow-hidden sm:h-20" style={{ backgroundColor: bg }} aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--nebula)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path d="M0,48 C360,4 1080,84 1440,28 L1440,80 L0,80 Z" fill={fill} />
        <path d="M0,48 C360,4 1080,84 1440,28" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/**
 * Animated count-up metric inside a luminous glass HUD panel with subtle circular arc.
 */
export function HudStatPanel({
  value,
  label,
  progress = 0.84,
}: {
  value: string;
  label: string;
  progress?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/^([\d,.]+)(.*)$/);
    if (!match) return;
    const rawNum = Number(match[1]!.replace(/,/g, ""));
    const suffix = match[2] ?? "";
    const decimals = match[1]!.includes(".") ? (match[1]!.split(".")[1]?.length ?? 0) : 0;
    const hasComma = match[1]!.includes(",");

    const format = (n: number) => {
      const fixed = n.toFixed(decimals);
      if (!hasComma) return `${fixed}${suffix}`;
      const [intPart, decPart] = fixed.split(".");
      const withComma = Number(intPart).toLocaleString("en-US");
      return `${decPart ? `${withComma}.${decPart}` : withComma}${suffix}`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setDrawn(true);
        const start = performance.now();
        const duration = 1100;

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(format(rawNum * eased));
          if (t < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = drawn ? circumference * (1 - progress) : circumference;

  return (
    <div
      ref={ref}
      className="hud-panel-bg relative flex flex-col items-center rounded-2xl p-6 text-center"
    >
      {/* Animated SVG progress arc + slow rotating scanning arc */}
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 80 80" className="animate-hud-arc absolute inset-0 h-full w-full" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r={38}
            fill="none"
            stroke="color-mix(in oklab, var(--brand) 35%, transparent)"
            strokeWidth="1"
            strokeDasharray="16 44"
            strokeLinecap="round"
          />
        </svg>
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id={`hud-arc-${value.replace(/\W/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--brand)" />
              <stop offset="100%" stopColor="var(--nebula)" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r={radius} fill="none" stroke="color-mix(in oklab, var(--border) 65%, transparent)" strokeWidth="2" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={`url(#hud-arc-${value.replace(/\W/g, "")})`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        </svg>
        <span className="hud-glow-num absolute font-mono text-lg font-semibold text-heading">{display}</span>
      </div>

      <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">{label}</p>
    </div>
  );
}
