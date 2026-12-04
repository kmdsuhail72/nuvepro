import type { ChallengeSolutionPair, EdtechOutcome, EdtechSolutionItem } from "./edtechData";
import {
  EDTECH_CHALLENGES,
  EDTECH_CTA_POINTS,
  EDTECH_OUTCOMES,
  EDTECH_UPSKILLING_SOLUTIONS,
  EDTECH_VALIDATION_SOLUTIONS,
} from "./edtechData";

export type SectorMetric = {
  value: string;
  label: string;
};

export type SectorPageConfig = {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  telemetryTitle: string;
  heroMetrics: SectorMetric[];
  telemetryNote: string;
  trustedHeading: string;
  trustedOrgs: string[];
  whyLabel: string;
  whyHeadingPrefix: string;
  whyHeadingHighlight: string;
  whySubtitle: string;
  challenges: ChallengeSolutionPair[];
  outcomesHeadingPrefix: string;
  outcomesHeadingHighlight: string;
  outcomesSubtitle: string;
  featuredStatBadge: string;
  featuredStatValue: string;
  outcomes: EdtechOutcome[];
  solutionsHeadingPrefix: string;
  solutionsHeadingHighlight: string;
  solutionsSubtitle: string;
  upskillingSolutions: EdtechSolutionItem[];
  validationSolutions: EdtechSolutionItem[];
  complianceSubtitle: string;
  integrationsSubtitle: string;
  ctaEyebrow: string;
  ctaHeadingPrefix: string;
  ctaHeadingHighlight: string;
  ctaHeadingSuffix: string;
  ctaSubtitle: string;
  ctaPoints: string[];
  ctaFooter: string;
};

export const EDTECH_PAGE_CONFIG: SectorPageConfig = {
  slug: "/edtechs-and-skilling-providers/",
  breadcrumbLabel: "EdTechs & Skilling Providers",
  eyebrow: "Hands-On Labs for EdTech Platforms & Universities",
  titlePrefix: "Deliver Job-Ready Talent. Not Just ",
  titleHighlight: "Course Completions.",
  subtitle:
    "Nuvepro enables EdTechs and skilling providers to offer hands-on learning experiences that build real capabilities, improve learner outcomes, and increase placement rates.",
  telemetryTitle: "EdTech Readiness Telemetry",
  heroMetrics: [
    { value: "2–3X", label: "Learner Job-Readiness Score Lift" },
    { value: "1,000+", label: "Role-Aligned Cloud Lab Templates" },
  ],
  telemetryNote: "Zero-setup browser cloud labs, auto-graded assessments & placement dashboards.",
  trustedHeading: "Trusted by Enterprises and EdTechs Focused on Real-World Outcomes",
  trustedOrgs: ["TCS", "Genpact", "Tech Mahindra", "Coursera Partners", "Workday", "Degreed", "AWS"],
  whyLabel: "Why Nuvepro for EdTechs & Skilling Providers",
  whyHeadingPrefix: "Most EdTechs focus on video-based learning and MCQ assessments. ",
  whyHeadingHighlight: "That’s no longer enough",
  whySubtitle:
    "Nuvepro brings real-world labs, role-based assessments, and deployment readiness – helping your learners gain skills that employers trust.",
  challenges: EDTECH_CHALLENGES,
  outcomesHeadingPrefix: "Go Beyond Certifications to ",
  outcomesHeadingHighlight: "Measurable Placement Success",
  outcomesSubtitle:
    "Nuvepro helps EdTechs go beyond certifications – by enabling job-readiness, increasing learner success, and reducing the placement gap.",
  featuredStatBadge: "Flagship Impact",
  featuredStatValue: "2–3X",
  outcomes: EDTECH_OUTCOMES,
  solutionsHeadingPrefix: "Upskill, Assess, and Activate Talent ",
  solutionsHeadingHighlight: "at Scale",
  solutionsSubtitle:
    "Nuvepro offers an integrated platform to upskill, assess, and activate your workforce for project delivery – at scale.",
  upskillingSolutions: EDTECH_UPSKILLING_SOLUTIONS,
  validationSolutions: EDTECH_VALIDATION_SOLUTIONS,
  complianceSubtitle: "Built for trust and scale across global institutions.",
  integrationsSubtitle: "Connect seamlessly with your LMS, LXP, or cohort learning portal via LTI & APIs.",
  ctaEyebrow: "Transform Learner Outcomes",
  ctaHeadingPrefix: "Ready to Power ",
  ctaHeadingHighlight: "Job-Ready Learning",
  ctaHeadingSuffix: " at Scale?",
  ctaSubtitle:
    "Your learners need more than lectures – they need experience. Nuvepro helps you deliver real-world learning with real-world outcomes.",
  ctaPoints: EDTECH_CTA_POINTS,
  ctaFooter: "Schedule a quick call to see how Nuvepro can power hands-on learning for your programs.",
};

export const ITS_PAGE_CONFIG: SectorPageConfig = {
  slug: "/its-enterprises/",
  breadcrumbLabel: "ITS Enterprises",
  eyebrow: "AI-Powered Skilling for IT Services Enterprises",
  titlePrefix: "Build Project-Ready Teams. Accelerate ",
  titleHighlight: "Client Impact",
  subtitle:
    "Hands-on skilling solutions tailored for IT Services firms to boost utilization, reduce time-to-bill, and deliver faster outcomes.",
  telemetryTitle: "IT Services Delivery Telemetry",
  heroMetrics: [
    { value: "40–50%", label: "Faster Deployment of Project-Ready Talent" },
    { value: "90%", label: "Reduction in SME Evaluation Load" },
  ],
  telemetryNote: "Validate deployability across accounts with role-based labs and real-world project simulations.",
  trustedHeading: "Trusted by Enterprises and EdTechs Focused on Real-World Outcomes",
  trustedOrgs: ["TCS", "Tech Mahindra", "Genpact", "AWS Partner", "Workday", "Cornerstone", "Degreed"],
  whyLabel: "Why Nuvepro for IT Services",
  whyHeadingPrefix: "Traditional skilling models focus on completion – ",
  whyHeadingHighlight: "not deployability.",
  whySubtitle:
    "At Nuvepro, we shift the focus to Project readiness, helping your teams deliver where it counts: on live projects.",
  challenges: [
    {
      challenge: "Course Completions ≠ Real Capability.",
      solution: "Focus on validating what the workforce can do, not just what they know.",
    },
    {
      challenge: "High SME dependency for project readiness checks.",
      solution: "Automated, role-based assessments reduce SME bandwidth drain.",
    },
    {
      challenge: "SLA risks from mismatched skills on delivery teams.",
      solution: "Project-aligned skilling paths with job-role simulations ensure readiness before deployment.",
    },
    {
      challenge: "Lack of visibility into skill gaps across accounts.",
      solution: "Skill analytics & benchmarks mapped to delivery KPIs help plan with confidence.",
    },
  ],
  outcomesHeadingPrefix: "Deploy Faster, Reduce Risk, and ",
  outcomesHeadingHighlight: "Boost Utilization",
  outcomesSubtitle:
    "With Nuvepro, IT Services firms don’t just train – they deploy faster, reduce risk, and improve client satisfaction. Here’s what you can expect.",
  featuredStatBadge: "Delivery Acceleration",
  featuredStatValue: "40–50%",
  outcomes: [
    {
      title: "40-50% Faster Deployment of Project-Ready Talent",
      description: "Eliminate delays in bench-to-bill transitions with validated, real-world skilling.",
      featured: true,
    },
    {
      title: "Improved SLA Adherence",
      description: "Ensure delivery-ready teams through role-based, outcome-aligned assessments.",
    },
    {
      title: "Enhanced Skill Visibility Across Accounts",
      description: "Track skills across delivery functions, geographies, and project lines.",
    },
    {
      title: "Cross-Functional Skill Mapping",
      description: "Gain clear insights into workforce skills across roles, levels, and verticals.",
    },
    {
      title: "90% Reduction in SME Load",
      description: "Automate assessments and reduce manual effort in readiness checks.",
    },
    {
      title: "Sandboxes for Experimentation & Hackathons",
      description: "Empower innovation and continuous learning with self-serve labs.",
    },
    {
      title: "Improved Fresher Deployment Accuracy",
      description: "Cut training rework and enable faster ramp-up for new joiners.",
    },
    {
      title: "Enterprise-Grade Integration & Compliance",
      description: "Plug into your existing ecosystem with secure, compliant architecture.",
    },
  ],
  solutionsHeadingPrefix: "Upskill, Assess, and Activate Talent ",
  solutionsHeadingHighlight: "at Scale",
  solutionsSubtitle:
    "Nuvepro offers an integrated platform to upskill, assess, and activate your workforce for project delivery – at scale.",
  upskillingSolutions: EDTECH_UPSKILLING_SOLUTIONS,
  validationSolutions: EDTECH_VALIDATION_SOLUTIONS,
  complianceSubtitle: "Built for trust and scale across global enterprises.",
  integrationsSubtitle:
    "Nuvepro connects with your existing learning and talent infrastructure to deliver hands-on labs and real-time skill validation.",
  ctaEyebrow: "Start Building Readiness",
  ctaHeadingPrefix: "Ready to Build a ",
  ctaHeadingHighlight: "Project-Ready",
  ctaHeadingSuffix: " Workforce?",
  ctaSubtitle:
    "Your next-gen IT workforce doesn’t need another course. They need the right skills, in the right environment, at the right time.",
  ctaPoints: ["Accelerate project readiness.", "Reduce bench time.", "Deliver real business outcomes."],
  ctaFooter: "Schedule a quick call to see how Nuvepro can enable project-ready teams in weeks.",
};
