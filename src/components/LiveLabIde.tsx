import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Play, Sparkles, Terminal } from "lucide-react";

const CloudArchScene = lazy(() => import("./CloudArchScene"));

const CODE_LINES = [
  "// Real-world AWS EKS AI sandbox lab",
  "import { NuveproLab } from '@nuvepro/core';",
  "const lab = new NuveproLab({ env: 'aws-eks' });",
  "await lab.provision();",
  "const project = lab.project('ai-readiness');",
  "await project.deploy();",
  "console.log('Project Ready ✓');",
];

type TerminalLine = {
  text: string;
  kind: "cmd" | "wait" | "pass" | "validated";
};

const TERMINAL_LINES: TerminalLine[] = [
  { text: "$ nuvepro init --env aws-eks", kind: "cmd" },
  { text: "⏳ Provisioning cluster...", kind: "wait" },
  { text: "✓ EKS cluster created (3 nodes)", kind: "pass" },
  { text: "✓ Deploying AI workload...", kind: "pass" },
  { text: "✓ Running validation tests...", kind: "pass" },
  { text: "✓ All tests passed (14/14)", kind: "pass" },
  { text: "> Project Readiness: VALIDATED ✓", kind: "validated" },
];

const EXTRA_LIVE_LOGS: TerminalLine[] = [
  { text: "✓ Telemetry streaming: 18ms latency", kind: "pass" },
  { text: "✓ Skill rubric verified: 98/100 score", kind: "pass" },
  { text: "> Sandbox idle-guard armed · Live ✓", kind: "validated" },
];

const KEYWORDS = new Set(["import", "from", "const", "new", "await"]);

function HighlightedCodeLine({ text }: { text: string }) {
  if (text.trimStart().startsWith("//")) {
    return <span className="text-[#94A3B8]/50">{text}</span>;
  }

  // Split around single-quoted strings, keywords, and identifiers cleanly
  const tokens = text.split(/('[^']*')|\b(import|from|const|new|await)\b/g).filter((t) => t !== undefined && t !== "");

  return (
    <>
      {tokens.map((tok, i) => {
        if (tok.startsWith("'") && tok.endsWith("'")) {
          return (
            <span key={i} className="text-[#FFB8A9]">
              {tok}
            </span>
          );
        }
        if (KEYWORDS.has(tok)) {
          return (
            <span key={i} className="text-[#88DDFF]">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-[#F8FAFC]">
            {tok}
          </span>
        );
      })}
    </>
  );
}

export function LiveLabIde() {
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const fullCode = useMemo(() => CODE_LINES.join("\n"), []);

  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [termCount, setTermCount] = useState(0);
  const [extraCount, setExtraCount] = useState(0);
  const [fastMode, setFastMode] = useState(false);
  const [termFlash, setTermFlash] = useState(false);
  const [showCopilot, setShowCopilot] = useState(false);
  const [runCycle, setRunCycle] = useState(0);

  // Hover tilt (+/- 4 deg) & live cursor tracking inside editor
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });
  const [ghostCursor, setGhostCursor] = useState({ top: 44, left: 110 });
  const [scrollState, setScrollState] = useState({ bgOpacity: 1, ideOpacity: 1, driftY: 0 });

  useEffect(() => {
    setMounted(true);
    const t = window.setTimeout(() => setEntered(true), 40);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll Choreography: background 3D fades first after 20%, IDE drifts down & fades gently
  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight * 0.95, 720), 1);
      if (progress <= 0.2) {
        setScrollState({ bgOpacity: 1, ideOpacity: 1, driftY: 0 });
      } else {
        const after20 = (progress - 0.2) / 0.8;
        setScrollState({
          bgOpacity: Math.max(0, 1 - after20 * 1.45),
          ideOpacity: Math.max(0.12, 1 - after20 * 0.88),
          driftY: after20 * 48,
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sequential Typewriter + Terminal Runner Simulation
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedCount(fullCode.length);
      setTermCount(TERMINAL_LINES.length);
      return;
    }

    setTypedCount(0);
    setTermCount(0);
    setExtraCount(0);

    const charDelay = fastMode ? 18 : 64; // ~15 chars/sec normally
    const stepDelay = fastMode ? 190 : 520;

    let currentChar = 0;
    let termTimer = 0;
    let extraTimer = 0;

    const typeTimer = window.setInterval(() => {
      currentChar += 1;
      setTypedCount(currentChar);
      if (currentChar >= fullCode.length) {
        window.clearInterval(typeTimer);
        let currentTerm = 0;
        termTimer = window.setInterval(() => {
          currentTerm += 1;
          setTermCount(currentTerm);
          if (currentTerm >= TERMINAL_LINES.length) {
            window.clearInterval(termTimer);
            // Continuous Live state: append a new log line every 3s
            let extra = 0;
            extraTimer = window.setInterval(() => {
              extra += 1;
              if (extra <= EXTRA_LIVE_LOGS.length) {
                setExtraCount(extra);
              } else {
                // Loop cleanly
                extra = 0;
                setExtraCount(0);
                setTermCount(TERMINAL_LINES.length);
              }
            }, 3000);
          }
        }, stepDelay);
      }
    }, charDelay);

    return () => {
      window.clearInterval(typeTimer);
      window.clearInterval(termTimer);
      window.clearInterval(extraTimer);
    };
  }, [fullCode, fastMode, runCycle]);

  // Auto-scroll live terminal as lines append
  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [termCount, extraCount]);

  // Periodic AI Copilot suggestion popup every 8s (visible for 3s)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const triggerCopilot = () => {
      setShowCopilot(true);
      window.setTimeout(() => setShowCopilot(false), 3000);
    };

    const initial = window.setTimeout(triggerCopilot, 3200);
    const interval = window.setInterval(triggerCopilot, 8000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  // Simulated glowing live cyan developer/AI cursor inside the code editor
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const positions = [
      { top: 44, left: 132 },
      { top: 72, left: 196 },
      { top: 100, left: 118 },
      { top: 128, left: 218 },
      { top: 156, left: 162 },
    ];
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % positions.length;
      setGhostCursor(positions[idx]!);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  function triggerFastRun() {
    setFastMode(true);
    setTermFlash(true);
    setRunCycle((c) => c + 1);
    window.setTimeout(() => setTermFlash(false), 320);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      ry: (px - 0.5) * 8, // max +/- 4 deg
      rx: (0.5 - py) * 8,
      hovering: true,
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, hovering: false });
  }

  const visibleCodeText = fullCode.slice(0, typedCount);
  const renderedCodeLines = visibleCodeText.split("\n");
  const isCodeDone = typedCount >= fullCode.length;
  const deployedNodeActive = termCount >= 4;
  const isValidated = termCount >= TERMINAL_LINES.length;

  const visibleTerminalLines = [
    ...TERMINAL_LINES.slice(0, termCount),
    ...EXTRA_LIVE_LOGS.slice(0, extraCount),
  ];

  return (
    <div
      className="relative mx-auto w-[92%] max-w-[660px] lg:mr-[-10%] lg:w-[110%] lg:max-w-none"
      style={{
        opacity: scrollState.ideOpacity,
        transform: `translateY(${scrollState.driftY}px)`,
        transition: "opacity 160ms linear",
      }}
    >
      {/* Background 3D Cloud Architecture Diagram behind the IDE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 hidden sm:block"
        style={{ opacity: scrollState.bgOpacity * 0.9 }}
      >
        {mounted && (
          <Suspense fallback={null}>
            <CloudArchScene deployedActive={deployedNodeActive} fastMode={fastMode} />
          </Suspense>
        )}
      </div>

      {/* Soft Periwinkle & Icy Cyan radial aura behind window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_55%_48%,rgba(165,156,255,0.16),rgba(136,221,255,0.08)_46%,transparent_72%)] blur-2xl"
        style={{ opacity: scrollState.bgOpacity }}
      />

      {/* Interactive Tilt Wrapper + Page-load Fade & Scale */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative"
        style={{
          opacity: entered ? 1 : 0,
          transform: entered
            ? `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1)`
            : "perspective(1200px) scale(0.95)",
          transition: tilt.hovering
            ? "transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 800ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 800ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Top-Right Floating Glass Tag: "Skills Validated: 98%" */}
        <div
          className="pointer-events-none absolute -right-3 -top-6 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-[#131A2A]/85 px-3.5 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-transform duration-300 md:flex"
          style={{
            transform: tilt.hovering ? "translate(4px, -4px)" : "translate(0px, 0px)",
          }}
        >
          <svg viewBox="0 0 28 28" className="h-6 w-6 -rotate-90" aria-hidden="true">
            <circle cx="14" cy="14" r="10" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2.5" />
            <circle
              cx="14"
              cy="14"
              r="10"
              fill="none"
              stroke="#88DDFF"
              strokeWidth="2.5"
              strokeDasharray="62.83"
              strokeDashoffset="1.26"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-mono text-[11px] font-medium text-[#F8FAFC]">
            Skills Validated: <span className="text-[#88DDFF]">98%</span>
          </span>
        </div>

        {/* Bottom-Left Floating Glass Tag: "Deployment Time: 4m 12s" */}
        <div
          className="pointer-events-none absolute -bottom-5 -left-4 z-20 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#131A2A]/85 px-3.5 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-transform duration-300 md:flex"
          style={{
            transform: tilt.hovering ? "translate(-4px, 4px)" : "translate(0px, 0px)",
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFB8A9]" />
          <span className="font-mono text-[11px] text-[#94A3B8]">
            Deployment Time: <span className="font-medium text-[#F8FAFC]">4m 12s</span>
          </span>
        </div>

        {/* Floating Holographic Glass IDE Window */}
        <div className="ide-window relative overflow-hidden rounded-[20px]">
          {/* A. Window Chrome (Top Bar) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#131A2A]/75 px-4 py-3">
            {/* Left: Soft Cyan, Periwinkle & Rose Gold Dots */}
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#88DDFF]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#A59CFF]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFB8A9]" />
            </div>

            {/* Center: Tab Pill */}
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-[#0B0F19]/75 px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
              <Terminal className="h-3 w-3 text-[#88DDFF]" aria-hidden="true" />
              <span>nuvepro-lab:~/aws-eks-cluster</span>
            </div>

            {/* Right: Live Status & Run Trigger */}
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#88DDFF]" />
                Live
              </span>
              <button
                type="button"
                onMouseEnter={triggerFastRun}
                onMouseLeave={() => setFastMode(false)}
                onClick={triggerFastRun}
                className="inline-flex items-center gap-1 rounded-full border border-[#88DDFF]/40 bg-gradient-to-r from-[#88DDFF]/15 to-[#A59CFF]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F8FAFC] transition hover:border-[#88DDFF] hover:from-[#88DDFF]/25 hover:to-[#A59CFF]/25"
              >
                <Play className="h-2.5 w-2.5 fill-current text-[#88DDFF]" aria-hidden="true" />
                Run
              </button>
            </div>
          </div>

          {/* B. Split View: Code Editor (Left 58%) + Live Terminal (Right 42%) */}
          <div className="grid md:grid-cols-[1.38fr_1fr]">
            {/* Left Code Editor */}
            <div className="relative min-h-[260px] bg-[#0B0F19]/92 p-4 font-mono text-[11.5px] leading-[1.7] sm:min-h-[290px] sm:text-[12px]">
              {/* Live Moving Cyan Cursor Dot */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-2 w-2 rounded-full bg-[#88DDFF] shadow-[0_0_12px_2px_rgba(136,221,255,0.65)] transition-all duration-700 ease-out"
                style={{ top: `${ghostCursor.top}px`, left: `${ghostCursor.left}px`, opacity: 0.72 }}
              />

              {/* AI Copilot Suggestion Floating Glass Bubble */}
              <div
                aria-live="polite"
                className={`pointer-events-none absolute bottom-4 right-3 z-10 flex items-center gap-1.5 rounded-xl border border-[#88DDFF]/30 bg-[#131A2A]/95 px-3 py-1.5 text-[11px] text-[#F8FAFC] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 ${
                  showCopilot ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
              >
                <Sparkles className="h-3 w-3 shrink-0 text-[#88DDFF]" aria-hidden="true" />
                <span className="font-sans">AI Suggestion: Optimize for cost</span>
              </div>

              <div className="space-y-0.5 overflow-x-auto">
                {CODE_LINES.map((_, idx) => {
                  const lineText = renderedCodeLines[idx] ?? "";
                  const isActiveLine =
                    idx === renderedCodeLines.length - 1 || (isCodeDone && idx === CODE_LINES.length - 1);
                  return (
                    <div key={idx} className="flex items-baseline gap-3 whitespace-pre">
                      <span className="w-5 select-none text-right text-[10.5px] text-[#94A3B8]/35">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="min-h-[1.25em]">
                        <HighlightedCodeLine text={lineText} />
                        {isActiveLine && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[13px] w-[6px] translate-y-[2px] animate-[pulse_1s_steps(2,end)_infinite] bg-[#88DDFF]"
                          />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Live Terminal */}
            <div
              className={`flex min-h-[230px] flex-col border-t border-white/[0.07] bg-[#0A0E19]/85 p-4 font-mono text-[11.5px] leading-[1.65] transition-colors duration-200 md:border-l md:border-t-0 sm:min-h-[290px] ${
                termFlash ? "bg-[#88DDFF]/10" : ""
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.06] pb-2 text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]/70">
                <span>Live Output</span>
                <span>{isValidated ? "Ready" : isCodeDone ? "Deploying" : "Standby"}</span>
              </div>

              <div ref={terminalScrollRef} className="flex-1 space-y-1.5 overflow-y-auto pr-1">
                {visibleTerminalLines.length === 0 ? (
                  <p className="text-[#94A3B8]/50">Waiting for deployment script...</p>
                ) : (
                  visibleTerminalLines.map((line, i) => (
                    <div
                      key={`${line.text}-${i}`}
                      className={
                        line.kind === "validated"
                          ? "pt-1 font-semibold text-[#88DDFF] drop-shadow-[0_0_12px_rgba(136,221,255,0.45)]"
                          : line.kind === "cmd"
                            ? "text-[#F8FAFC]"
                            : line.kind === "wait"
                              ? "text-[#94A3B8]"
                              : "text-[#94A3B8]"
                      }
                    >
                      {line.text.startsWith("✓") ? (
                        <>
                          <span className="mr-1.5 text-[#4ADE80]">✓</span>
                          <span>{line.text.slice(1).trim()}</span>
                        </>
                      ) : line.kind === "validated" && line.text.includes("✓") ? (
                        <>
                          <span>{line.text.replace("✓", "")}</span>
                          <span className="text-[#4ADE80]">✓</span>
                        </>
                      ) : (
                        <span>{line.text}</span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
