import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const APPEARANCE_KEY = "nuvepro-appearance";
type Appearance = "dark" | "bright";

function resolveAppearance(saved: string | null): Appearance {
  return saved === "bright" ? "bright" : "dark";
}

function applyAppearance(appearance: Appearance) {
  document.documentElement.dataset["theme"] = appearance;
  document.documentElement.classList.toggle("dark", appearance === "dark");
}

export function AppearanceSwitch() {
  const [appearance, setAppearance] = useState<Appearance>("dark");

  useEffect(() => {
    let saved: Appearance = "dark";
    try {
      saved = resolveAppearance(localStorage.getItem(APPEARANCE_KEY));
    } catch {
      // Appearance remains usable when browser storage is unavailable.
    }
    setAppearance(saved);
    applyAppearance(saved);
  }, []);

  const label = appearance === "dark" ? "Switch to bright mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        const next: Appearance = appearance === "dark" ? "bright" : "dark";
        setAppearance(next);
        applyAppearance(next);
        try {
          localStorage.setItem(APPEARANCE_KEY, next);
        } catch {
          // Still switch modes if browser storage is unavailable.
        }
      }}
      className="fixed bottom-5 left-5 z-[950] flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-heading shadow-float transition-colors hover:border-brand/60 hover:text-brand"
    >
      {appearance === "dark" ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}
