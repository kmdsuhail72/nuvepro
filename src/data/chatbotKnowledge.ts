import {
  BOOTCAMP_PILLARS,
  CLIENT_STORIES,
  COMPLIANCE_ITEMS,
  ENTERPRISE_OUTCOMES,
  IMPACT_METRICS,
  INDUSTRIES,
  INTEGRATIONS,
  JOURNEY_STEPS,
  PRODUCTS,
  SOLUTIONS,
  TECHNOLOGIES,
} from "./nuveproData";

export type ChatAction = {
  label: string;
  href: string;
  external?: boolean;
};

export type BotReply = {
  text: string;
  bullets?: string[];
  actions?: ChatAction[];
  showDemoForm?: boolean;
};

export const QUICK_PROMPTS = [
  "14-Day AI Bootcamp",
  "ITS Enterprises",
  "EdTechs & Skilling Providers",
  "Products (Labs & Sandboxes)",
  "Solutions & Use Cases",
  "Integrations & Compliance",
  "G2 Reviews & Outcomes",
  "Book a Readiness Demo",
] as const;

type IntentRule = {
  keywords: string[];
  respond: () => BotReply;
};

const RULES: IntentRule[] = [
  {
    keywords: ["demo", "book", "schedule", "pilot", "contact", "talk", "call", "sales", "pricing"],
    respond: () => ({
      text: "You can schedule a Readiness Demo or launch a 14-day AI Pilot right here. Fill out the quick details below or jump directly to Nuvepro's booking page:",
      showDemoForm: true,
      actions: [
        { label: "Book Demo on Nuvepro", href: "https://s5.nuvepro.com/demo/", external: true },
        { label: "Contact Us", href: "https://s5.nuvepro.com/contact-us/", external: true },
      ],
    }),
  },
  {
    keywords: ["bootcamp", "14 day", "14-day", "ai task", "ai-enabled", "nuvepro.ai"],
    respond: () => ({
      text: "The 14-Day AI Bootcamp helps your team build its first production-ready, AI-enabled task on your actual workflows:",
      bullets: BOOTCAMP_PILLARS.map((p) => `${p.title} — ${p.description}`),
      actions: [
        { label: "Explore 14-Day Bootcamp", href: "https://nuvepro.ai/bootcamp", external: true },
        { label: "Launch your AI Pilot", href: "https://s5.nuvepro.com/contact-us/", external: true },
      ],
    }),
  },
  {
    keywords: ["product", "assessment", "practice project", "sandbox", "skill-bundle", "bundle", "01/04"],
    respond: () => ({
      text: "Nuvepro offers four core products built for ProjectReady, outcome-driven talent:",
      bullets: PRODUCTS.map((p) => `${p.code} ${p.title}: ${p.description}`),
      actions: [{ label: "Jump to Products", href: "#products" }],
    }),
  },
  {
    keywords: ["solution", "fresher", "onboarding", "bench", "hackathon", "genai", "gen ai", "use case", "udemy", "project-based"],
    respond: () => ({
      text: "Nuvepro solves enterprise talent readiness at scale across six specialized solution pages:",
      bullets: SOLUTIONS.map((s) => `${s.title} — ${s.summary}`),
      actions: [{ label: "All Solutions Hub", href: "/solutions/" }, ...SOLUTIONS.map((s) => ({ label: s.title, href: s.href }))],
    }),
  },
  {
    keywords: ["how", "step", "journey", "process", "pre-assessment", "post-assessment", "method"],
    respond: () => ({
      text: "Nuvepro follows a proven 3-step journey from capability gaps to delivery-ready teams (unlike passive course libraries):",
      bullets: JOURNEY_STEPS.map((j) => `${j.step} · ${j.title}: ${j.description}`),
      actions: [{ label: "Connect for Enterprise Impact", href: "https://s5.nuvepro.com/demo/", external: true }],
    }),
  },
  {
    keywords: ["integrat", "lms", "lxp", "hris", "workday", "cornerstone", "compliance", "soc", "iso", "gdpr", "tech"],
    respond: () => ({
      text: `Nuvepro integrates effortlessly with your talent stack (${INTEGRATIONS.slice(0, 6).join(", ")}, and cloud providers) and spans ${TECHNOLOGIES.slice(0, 4).join(", ")}:`,
      bullets: COMPLIANCE_ITEMS,
      actions: [{ label: "Connect Your Talent Stack", href: "https://s5.nuvepro.com/contact-us/", external: true }],
    }),
  },
  {
    keywords: ["g2", "review", "rating", "metric", "outcome", "roi", "margin", "billable", "stat", "why"],
    respond: () => ({
      text: "Nuvepro is rated 4.8/5 and recognized as a G2 High Performer in Virtual IT Labs Software, with measurable enterprise outcomes:",
      bullets: [
        ...IMPACT_METRICS.map((m) => `${m.value} ${m.label}`),
        ...ENTERPRISE_OUTCOMES.slice(0, 3),
      ],
      actions: [{ label: "Read G2 Reviews", href: "https://www.g2.com/products/nuvepro/reviews", external: true }],
    }),
  },
  {
    keywords: ["its enterprise", "it service", "utilization", "time-to-bill", "sme load", "sla adherence", "bench-to-bill"],
    respond: () => ({
      text: "Nuvepro empowers IT Services (ITS) Enterprises to build project-ready teams and accelerate client impact with 40–50% faster deployment and 90% lower SME evaluation load:",
      bullets: [
        "Bench-to-bill acceleration with role-based project simulations",
        "Automated skill validation assessments mapped to delivery KPIs",
        "Fresher deployment accuracy & self-serve experimentation sandboxes",
      ],
      actions: [
        { label: "Open ITS Enterprises Page", href: "/its-enterprises/" },
        { label: "Book a Demo", href: "https://s5.nuvepro.com/demo/", external: true },
      ],
    }),
  },
  {
    keywords: ["edtech", "skilling provider", "university", "highered", "placement", "completion", "course"],
    respond: () => ({
      text: "Nuvepro enables EdTechs and skilling providers to deliver job-ready talent (not just course completions) with cloud labs, role-aligned simulations, and 2-3X higher learner readiness scores:",
      bullets: [
        "Hands-on labs and project-based learning replacing passive MCQs",
        "Role-aligned curriculum support & real-time skill dashboards",
        "Automated practical assessments and scalable cloud infrastructure",
      ],
      actions: [
        { label: "Open EdTechs & Skilling Page", href: "/edtechs-and-skilling-providers/" },
        { label: "Book a Demo", href: "https://s5.nuvepro.com/demo/", external: true },
      ],
    }),
  },
  {
    keywords: ["client", "tcs", "mahindra", "genpact", "industry", "sector", "gcc", "case"],
    respond: () => ({
      text: `Global leaders including ${CLIENT_STORIES.map((c) => c.company).join(", ")} partner with Nuvepro across ${INDUSTRIES.length} key sectors:`,
      bullets: INDUSTRIES.map((ind) => `${ind.title}: ${ind.description}`),
      actions: [
        { label: "EdTechs & Skilling Providers", href: "/edtechs-and-skilling-providers/" },
        { label: "Book a Demo", href: "https://s5.nuvepro.com/demo/", external: true },
      ],
    }),
  },
];

export function generateNuveproReply(input: string): BotReply {
  const q = input.trim().toLowerCase();
  if (!q) {
    return {
      text: "Ask me about Nuvepro's 14-Day AI Bootcamp, Sandboxes, Practice Projects, LMS integrations, or booking a Readiness Demo.",
    };
  }

  let bestRule: IntentRule | null = null;
  let bestScore = 0;

  for (const rule of RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (q.includes(kw)) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule) return bestRule.respond();

  return {
    text: "Nuvepro leverages AI to create real-world scenarios that develop and validate skills — with 3.1M+ labs delivered across 1,000+ tech stacks. Here are a few areas I can help with:",
    bullets: [
      "14-Day AI Bootcamp & Workforce Pilot",
      "Products: Skills Validation Assessments, Practice Projects, Sandboxes & Skill-Bundles",
      "LMS / LXP / HRIS Integrations & Enterprise Compliance",
      "Scheduling a live Readiness Demo",
    ],
    actions: [{ label: "Schedule a Readiness Demo", href: "https://s5.nuvepro.com/demo/", external: true }],
  };
}
