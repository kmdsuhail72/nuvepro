import { useEffect, useState } from "react";

export type SolutionPageKey =
  | "solution-freshers"
  | "solution-bench"
  | "solution-project"
  | "solution-digital"
  | "solution-genai"
  | "solution-hackathons";

export type NuveproPage = "home" | "edtech" | "its" | "solutions" | "contact" | SolutionPageKey;

export const EDTECH_PATH = "/edtechs-and-skilling-providers/";
export const ITS_PATH = "/its-enterprises/";
export const SOLUTIONS_PATH = "/solutions/";
export const CONTACT_PATH = "/contact-us/";

const PATH_TO_PAGE: Record<string, NuveproPage> = {
  "/solutions": "solutions",
  "/contact-us": "contact",
  "/contact": "contact",
  "/edtechs-and-skilling-providers": "edtech",
  "/hands-on-labs-for-edtech-platforms": "edtech",
  "/its-enterprises": "its",
  "/ai-powered-skilling-for-it-services-companies": "its",
  "/job-readiness-for-new-graduates": "solution-freshers",
  "/job-readiness-for-graduates": "solution-freshers",
  "/accelerate-bench-to-billable-transition": "solution-bench",
  "/bench-to-billable-transition": "solution-bench",
  "/develop-skills-with-project-based-learning": "solution-project",
  "/project-based-learning-for-workforce": "solution-project",
  "/improve-roi-of-digital-learning-platforms": "solution-digital",
  "/improve-roi-of-digital-learning": "solution-digital",
  "/powering-genai-readiness": "solution-genai",
  "/generative-ai-readiness": "solution-genai",
  "/real-world-readiness-with-hackathons": "solution-hackathons",
  "/hackathons-for-workforce-readiness": "solution-hackathons",
};

const PAGE_TITLES: Record<NuveproPage, string> = {
  home: "Nuvepro — AI-Powered Project Readiness & Hands-On Skill Development",
  solutions: "Solutions | Enterprise Talent & Project Readiness — Nuvepro",
  contact: "Contact Us | Schedule a Demo or Launch an AI Pilot — Nuvepro",
  edtech: "EdTechs & Skilling Providers | Hands-On Labs & AI Skilling — Nuvepro",
  its: "ITS Enterprises | AI-Powered Skilling for IT Services — Nuvepro",
  "solution-freshers": "Freshers Onboarding Training | Job Readiness for New Graduates — Nuvepro",
  "solution-bench": "Bench Management | Accelerate Bench-to-Billable Transition — Nuvepro",
  "solution-project": "Project Readiness Training | Project-Based Learning — Nuvepro",
  "solution-digital": "Improve ROI of Digital Learning Platforms | Hands-On Labs — Nuvepro",
  "solution-genai": "GenAI Skilling | Powering GenAI Readiness — Nuvepro",
  "solution-hackathons": "Hackathons | Real-World Readiness with Hackathons — Nuvepro",
};

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

function stripBasePath(pathname: string): string {
  if (!BASE_PREFIX) return pathname || "/";
  const lower = pathname.toLowerCase();
  const baseLower = BASE_PREFIX.toLowerCase();
  if (lower === baseLower || lower.startsWith(`${baseLower}/`)) {
    const rest = pathname.slice(BASE_PREFIX.length);
    return rest.length > 0 ? rest : "/";
  }
  return pathname || "/";
}

function withBasePath(appPath: string): string {
  const normalized = appPath.startsWith("/") ? appPath : `/${appPath}`;
  if (!BASE_PREFIX) return normalized;
  return normalized === "/" ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`;
}

export function resolvePageFromPath(pathname: string): NuveproPage {
  const clean = stripBasePath(pathname).toLowerCase().replace(/\/+$/, "");
  return PATH_TO_PAGE[clean] ?? "home";
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id || id === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function navigateTo(href: string) {
  if (href.startsWith("http://") || href.startsWith("https://")) {
    window.open(href, "_blank", "noopener,noreferrer");
    return;
  }

  const [rawPath, rawHash] = href.split("#");
  const targetAppPath = rawPath && rawPath.length > 0 ? rawPath : "/";
  const fullTargetPath = withBasePath(targetAppPath);
  const currentPage = resolvePageFromPath(window.location.pathname);
  const targetPage = resolvePageFromPath(targetAppPath);

  if (targetPage !== currentPage || window.location.pathname !== fullTargetPath) {
    const nextUrl = rawHash ? `${fullTargetPath}#${rawHash}` : fullTargetPath;
    window.history.pushState({}, "", nextUrl);
    window.dispatchEvent(new CustomEvent("nuvepro:navigate", { detail: { page: targetPage, hash: rawHash ?? "" } }));
  }

  if (rawHash) {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => scrollToHash(rawHash), 60);
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function useNuveproRoute() {
  const [page, setPage] = useState<NuveproPage>(() => resolvePageFromPath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPage(resolvePageFromPath(window.location.pathname));
    };

    const onCustomNav = (e: Event) => {
      const detail = (e as CustomEvent<{ page: NuveproPage }>).detail;
      if (detail?.page) setPage(detail.page);
      else setPage(resolvePageFromPath(window.location.pathname));
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("nuvepro:navigate", onCustomNav);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("nuvepro:navigate", onCustomNav);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[page];
  }, [page]);

  return { page, navigateTo };
}
