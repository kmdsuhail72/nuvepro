export type ChallengeSolutionPair = {
  challenge: string;
  solution: string;
};

export type EdtechOutcome = {
  title: string;
  description: string;
  featured?: boolean;
};

export type EdtechSolutionItem = {
  title: string;
  description: string;
  href?: string;
};

export const EDTECH_CHALLENGES: ChallengeSolutionPair[] = [
  {
    challenge: "Passive, theory-heavy learning lacks real impact.",
    solution: "Hands-on labs and project-based learning simulate real-world scenarios.",
  },
  {
    challenge: "Low placement rates due to skill gaps.",
    solution: "Role-aligned skilling that maps directly to industry demands.",
  },
  {
    challenge: "MCQs don’t prove capability.",
    solution: "Project-aligned skilling paths with job-role simulations ensure readiness before deployment.",
  },
  {
    challenge: "High churn, low course completion.",
    solution: "Engaging lab experiences that improve retention and learner satisfaction.",
  },
  {
    challenge: "Limited infra to scale practical learning.",
    solution: "Scalable, cloud-based labs that work across regions and programs.",
  },
  {
    challenge: "No visibility into learner readiness.",
    solution: "Real-time analytics and skill dashboards for learners and instructors.",
  },
];

export const EDTECH_OUTCOMES: EdtechOutcome[] = [
  {
    title: "2-3X Increase in Learner Job-Readiness Scores",
    description: "Validate practical capability through guided labs and assessments.",
    featured: true,
  },
  {
    title: "Higher Course Completion and Engagement",
    description: "Make learning sticky with interactive, hands-on experiences.",
  },
  {
    title: "Clear Visibility into Workforce Skills",
    description: "Benchmark and track talent readiness across roles, functions, and locations.",
  },
  {
    title: "Real-World Lab Environments for CoE Teams",
    description: "Enable continuous hands-on learning on enterprise tech stacks.",
  },
  {
    title: "Improved Placement Success",
    description: "Equip learners with portfolio-ready skills employers recognize and trust.",
  },
  {
    title: "Scalable Hands-on Infrastructure",
    description: "Deliver real-world skilling at scale, without infra bottlenecks.",
  },
  {
    title: "Skill Visibility for Learners and Employers",
    description: "Showcase learner strengths with live dashboards and readiness metrics.",
  },
  {
    title: "Role-Aligned Curriculum Support",
    description: "Integrate job-role simulations and lab-based projects directly into your content.",
  },
  {
    title: "Faster Program Launch Cycles",
    description: "Reuse lab templates and pre-configured environments to scale faster.",
  },
  {
    title: "Reduced Manual Evaluation Load",
    description: "Automate practical assessments and reduce instructor bandwidth.",
  },
];

export const EDTECH_UPSKILLING_SOLUTIONS: EdtechSolutionItem[] = [
  {
    title: "Freshers Onboarding Training",
    description: "Bridge campus-to-career readiness with guided real-world engineering simulations.",
    href: "/job-readiness-for-new-graduates/",
  },
  {
    title: "Bench Management",
    description: "Keep learners and transitioning talent ready for real deployment pipelines.",
    href: "/accelerate-bench-to-billable-transition/",
  },
  {
    title: "Project Readiness Training",
    description: "Deliver project-based learning paths tailored to real employer workflows.",
    href: "/develop-skills-with-project-based-learning/",
  },
  {
    title: "Complements Digital/In Person Training",
    description: "Maximize ROI of video courses, LMS platforms, and live instructor-led cohorts.",
    href: "/improve-roi-of-digital-learning-platforms/",
  },
  {
    title: "Gen AI Skilling",
    description: "Hands-on AI & LLM sandboxes where learners build applied AI workflows safely.",
    href: "/powering-genai-readiness/",
  },
  {
    title: "Hackathons",
    description: "Run multi-region coding challenges and capstone evaluations inside cloud sandboxes.",
    href: "/real-world-readiness-with-hackathons/",
  },
];

export const EDTECH_VALIDATION_SOLUTIONS: EdtechSolutionItem[] = [
  {
    title: "Assessments for Career Progression",
    description: "Measure applied proficiency as learners advance across multi-tier skill tracks.",
  },
  {
    title: "Assessments for Measuring Learning Effectiveness",
    description: "Verify curriculum impact with objective, auto-graded hands-on lab performance.",
  },
  {
    title: "Assessments for Measuring On-Demand Skills",
    description: "Evaluate specialized cloud, data, and AI skill readiness on demand.",
  },
  {
    title: "Assessments for Measuring Project Readiness",
    description: "Certify that graduating cohorts can execute real delivery tasks from day one.",
  },
];

export const EDTECH_CTA_POINTS = [
  "Improve learner outcomes.",
  "Differentiate your courses.",
  "Drive better placement and credibility.",
];
