import type { SolutionPageKey } from "../lib/router";

export type SolutionChallenge = {
  title: string;
  description?: string;
};

export type SolutionCapability = {
  title: string;
  description: string;
  bullets?: string[];
};

export type SolutionBenefit = {
  title: string;
  description?: string;
};

export type SolutionSpecRow = {
  component: string;
  details: string;
};

export type SolutionPageConfig = {
  key: SolutionPageKey;
  slug: string;
  breadcrumb: string;
  eyebrow: string;
  heroKicker?: string;
  heroPrefix: string;
  heroHighlight: string;
  heroSuffix?: string;
  heroSubtitle: string;
  telemetryTitle: string;
  heroMetrics: { value: string; label: string }[];
  telemetryNote: string;
  challengesEyebrow: string;
  challengesHeading: string;
  challengesSubtitle?: string;
  challenges: SolutionChallenge[];
  approachEyebrow: string;
  approachHeading: string;
  approachSubtitle: string;
  capabilities: SolutionCapability[];
  phasesHeading?: string;
  phases?: { phase: string; title: string; detail: string }[];
  deliverablesHeading?: string;
  deliverables?: string[];
  specTableHeading?: string;
  specTableRows?: SolutionSpecRow[];
  benefitsEyebrow: string;
  benefitsHeading: string;
  benefits: SolutionBenefit[];
  ctaEyebrow: string;
  ctaHeadingPrefix: string;
  ctaHeadingHighlight: string;
  ctaHeadingSuffix?: string;
  ctaSubtitle: string;
  ctaPrimaryLabel: string;
};

export const SOLUTION_PAGES: Record<SolutionPageKey, SolutionPageConfig> = {
  "solution-freshers": {
    key: "solution-freshers",
    slug: "/job-readiness-for-new-graduates/",
    breadcrumb: "Freshers Onboarding Training",
    eyebrow: "Nuvepro Solutions · Campus-to-Billable Onboarding",
    heroPrefix: "Accelerate Job Readiness for New Graduates with ",
    heroHighlight: "Role-Aligned Learning Paths",
    heroSubtitle: "Deliver project-ready talent from Day one.",
    telemetryTitle: "Fresher Readiness Telemetry",
    heroMetrics: [
      { value: "Day 1", label: "Project-Ready Onboarding Simulations" },
      { value: "100%", label: "Real-World Cloud, GenAI & DevOps Labs" },
    ],
    telemetryNote:
      "Measure what truly matters with auto-evaluated sandboxes across Cloud, GenAI, DevOps, Full-Stack & Cybersecurity.",
    challengesEyebrow: "Why Traditional Programs Fall Short",
    challengesHeading: "Many organizations struggle with effectively onboarding fresh graduates",
    challengesSubtitle: "Bridge the gap between academic theory and enterprise production execution.",
    challenges: [
      { title: "No access to scalable, hands-on labs or sandboxes." },
      { title: "Technical gaps between academic learning and real job expectations." },
      { title: "Training that doesn’t simulate real project execution." },
      { title: "Zero exposure to real-world scenarios before deployment." },
    ],
    approachEyebrow: "Nuvepro's Solution: Future-Ready Onboarding",
    approachHeading: "Accelerate Fresher Productivity From Day One",
    approachSubtitle:
      "We bridge the gap between learning and execution through immersive, project-based onboarding experiences.",
    capabilities: [
      {
        title: "Comprehensive Skill Assessments",
        description: "Measure what truly matters with hands-on problem-solving scenarios across critical stacks.",
        bullets: ["Gen AI & Cloud (AWS, Azure, GCP)", "DevOps & Automation", "Full-Stack, Cybersecurity & Blockchain"],
      },
      {
        title: "Real-World Learning Scenarios",
        description: "Equip freshers with simulated, project-based tasks reflecting actual business use cases.",
        bullets: [
          "Curated Skill Bundles designed for job roles",
          "Project-based tasks to build portfolios",
          "Fast-track deployment into real projects",
        ],
      },
      {
        title: "Progress Tracking & Insights",
        description: "Stay informed with real-time visibility into learning paths and cohort readiness.",
        bullets: [
          "Role-based dashboards for HR and managers",
          "Continuous formative & summative assessments",
          "Data-driven onboarding deployment decisions",
        ],
      },
      {
        title: "Safe, Simulated Project Experience",
        description: "Replicate real project execution inside production-like cloud environments.",
        bullets: [
          "On-the-job simulations for process + tech alignment",
          "Improves productivity and developer confidence",
          "Reduces ramp-up time into customer projects",
        ],
      },
    ],
    benefitsEyebrow: "Business Benefits",
    benefitsHeading: "Measurable Impact on Campus Onboarding",
    benefits: [
      { title: "Faster time-to-productivity for new hires" },
      { title: "Skill-based onboarding decisions backed by lab data" },
      { title: "Lower cost of on-the-job training" },
      { title: "Minimized project risk with deployment-ready talent" },
      { title: "Improved workforce skill alignment with market demand" },
    ],
    ctaEyebrow: "Let's Build Success Together",
    ctaHeadingPrefix: "Ready to Deliver ",
    ctaHeadingHighlight: "Project-Ready Freshers",
    ctaHeadingSuffix: " from Day One?",
    ctaSubtitle: "We’re more than a platform — we're your partner in building a future-ready, job-ready workforce.",
    ctaPrimaryLabel: "Book a Demo",
  },

  "solution-bench": {
    key: "solution-bench",
    slug: "/accelerate-bench-to-billable-transition/",
    breadcrumb: "Bench Management",
    eyebrow: "Nuvepro Solutions · Bench-to-Billable Acceleration",
    heroPrefix: "Accelerate Bench-to-Billable Transition with ",
    heroHighlight: "Role-Ready Skilling Tracks",
    heroSubtitle: "Shorten idle time and boost utilization with targeted, hands-on upskilling.",
    telemetryTitle: "Bench Activation Telemetry",
    heroMetrics: [
      { value: "40%+", label: "Reduction in Time-to-Billability" },
      { value: "4 Phases", label: "Assessment to Project Allocation Workflow" },
    ],
    telemetryNote:
      "Even top-tier talent becomes a liability when unutilized. Transform bench capacity into validated, deployable delivery teams.",
    challengesEyebrow: "The Bench Management Dilemma",
    challengesHeading: "The problem isn’t just bench size — it’s skill readiness",
    challengesSubtitle: "Key challenges enterprises face when managing bench utilization:",
    challenges: [
      {
        title: "Bench Attrition and Skill Decay",
        description: "Without active engagement, bench talent experiences rapid technical stagnation and lower morale.",
      },
      {
        title: "Misaligned Training Initiatives",
        description: "Generic, one-size-fits-all training fails to address role-specific client delivery demands.",
      },
      {
        title: "Delayed Deployment Due to Readiness Gaps",
        description: "Certifications alone don’t prove real-world readiness, leaving project timelines exposed to risk.",
      },
      {
        title: "Lack of Visibility into Bench Readiness",
        description: "Without data-driven insights, it's hard to prioritize, allocate, or forecast bench movement.",
      },
    ],
    approachEyebrow: "Nuvepro’s Bench Management Solution",
    approachHeading: "Transform Your Bench Into a Pipeline of Deployment-Ready Talent",
    approachSubtitle: "Through personalized, browser-based hands-on labs and real-time skill validation.",
    capabilities: [
      {
        title: "Skill Gap Identification",
        description: "Start with a readiness diagnosis using our assessment engine to uncover technical gaps by role.",
      },
      {
        title: "Personalized Hands-On Labs",
        description: "Role-specific, browser-based labs aligned to your internal Cloud, DevOps, Full-Stack & Data stacks.",
      },
      {
        title: "Real-Time Skill Validation",
        description: "Auto-evaluated practice projects and simulations that benchmark true execution performance.",
      },
      {
        title: "Project Readiness Dashboards",
        description: "Full visibility into learner progress, readiness levels, and allocation potential by account.",
      },
    ],
    phasesHeading: "The Bench-to-Billable Journey with Nuvepro",
    phases: [
      { phase: "Phase 01", title: "Readiness Assessment", detail: "Evaluate current skill levels with auto-graded role-based tests." },
      { phase: "Phase 02", title: "Learning Path Deployment", detail: "Assign hands-on labs and guided challenges to close identified gaps." },
      { phase: "Phase 03", title: "Skill Validation", detail: "Deploy final skill validation assessments and simulations with analytics." },
      { phase: "Phase 04", title: "Allocation Support", detail: "Leverage readiness dashboards to align validated talent with live demand." },
    ],
    deliverablesHeading: "Bench Management Deliverables",
    deliverables: [
      "Pre-built and custom learning paths",
      "Cloud lab environments with real-world use cases",
      "Role-based assessment frameworks",
      "Live dashboards for tracking progress and readiness",
      "Reports and analytics to support resource allocation",
      "Optional integration with internal LMS or HRMS platforms",
    ],
    specTableHeading: "Clear, Scalable Pricing Structure",
    specTableRows: [
      { component: "Setup Cost", details: "Learning path configuration, lab setup, integration" },
      { component: "Per-User Cost", details: "Cloud infra, support, auto-evaluation, analytics access" },
    ],
    benefitsEyebrow: "Business Outcomes",
    benefitsHeading: "Effective Bench-to-Billable Results",
    benefits: [
      { title: "Reduce Time-to-Billability by 40% or More", description: "Faster, validated upskilling ensures quicker project deployment." },
      { title: "Improve Utilization Rates with Confidence", description: "Allocate talent based on proven capability, not assumption." },
      { title: "Retain Top Talent with Engaging Skill Journeys", description: "Keep your bench motivated with purposeful hands-on learning." },
      { title: "Boost Delivery Success with Ready Talent", description: "Match the right people to the right projects on time, every time." },
      { title: "Scale Across Geographies, Teams, and Roles", description: "Enterprise-level skilling without infrastructure complexity." },
    ],
    ctaEyebrow: "Turn Your Bench Into an Advantage",
    ctaHeadingPrefix: "Ready to Cut Idle Time & ",
    ctaHeadingHighlight: "Boost Utilization",
    ctaHeadingSuffix: "?",
    ctaSubtitle:
      "Nuvepro’s Bench Management platform is built to create value, accelerate delivery, and retain top talent.",
    ctaPrimaryLabel: "Book a Readiness Consultation",
  },

  "solution-project": {
    key: "solution-project",
    slug: "/develop-skills-with-project-based-learning/",
    breadcrumb: "Project Readiness Training",
    eyebrow: "Nuvepro Solutions · Applied Project-Based Learning",
    heroPrefix: "Develop Deep Skills with ",
    heroHighlight: "Project-Based Learning",
    heroSuffix: " Aligned to Business Goals",
    heroSubtitle: "Build confident, job-ready professionals through real-world simulations.",
    telemetryTitle: "Project Readiness Telemetry",
    heroMetrics: [
      { value: "Days", label: "Weeks of Training Cut to Applied Labs" },
      { value: "Day 1", label: "Client Evaluation & Billing Readiness" },
    ],
    telemetryNote:
      "We bring industry scenarios into your learning pipeline — so employees haven't just read concepts, they've already done the work.",
    challengesEyebrow: "Key Challenges We Address",
    challengesHeading: "Bridging the Gap Between Training and On-the-Ground Performance",
    challengesSubtitle: "Eliminate the bottlenecks that stall delivery readiness:",
    challenges: [
      { title: "Disconnection between theoretical training and actual project requirements" },
      { title: "Revenue loss due to delayed billing for unproductive bench time" },
      { title: "Failure to clear client evaluations or project-readiness assessments" },
      { title: "Lack of exposure to real project workflows, tools, and execution models" },
    ],
    approachEyebrow: "How Nuvepro Accelerates Project-Based Learning",
    approachHeading: "Empower Your Teams to Conquer Real-World Projects",
    approachSubtitle: "Role-specific, fail-safe sandbox environments mirror production delivery.",
    capabilities: [
      {
        title: "Time-to-Deployment Optimization",
        description: "Cut weeks of theory into days of realistic domain-aligned project simulations.",
        bullets: ["Real-world project simulations", "Domain-aligned skill practice", "Faster project readiness"],
      },
      {
        title: "Improved Client Interview Performance",
        description: "A portfolio of completed project work equips teams to clear technical evaluations.",
        bullets: ["Confidence showcasing real achievements", "Higher success in technical interviews", "Proof backed by execution"],
      },
      {
        title: "Increased Billable Value",
        description: "Project-ready talent hits the ground running and commands stronger client value.",
        bullets: ["Upfront value for customers", "Stronger ROI on training", "Competitive project placement"],
      },
      {
        title: "Safe, Controlled Learning Environments",
        description: "Guard-railed sandbox environments enable safe trial, failure, and mastery.",
        bullets: ["Fail-safe practice zones", "Controlled experimentation", "Mirrors production-like setups"],
      },
    ],
    benefitsEyebrow: "Platform Benefits",
    benefitsHeading: "Built for Real Enterprise Delivery Outcomes",
    benefits: [
      { title: "Skill Development That Mirrors Industry Scenarios", description: "Real use cases across Cloud, DevOps, Data, Security & AI." },
      { title: "Accelerated Time-to-Bill", description: "Shorten the gap between hire and high-impact project deployment." },
      { title: "Assessment-Driven Learning Journeys", description: "Adaptive learning paths guided by individual skill progress." },
      { title: "Stronger Client Trust", description: "Teams demonstrate applied capability from day one — not just certificates." },
    ],
    ctaEyebrow: "Partner With Nuvepro",
    ctaHeadingPrefix: "Build a ",
    ctaHeadingHighlight: "Future-Ready Workforce",
    ctaHeadingSuffix: " That Delivers",
    ctaSubtitle:
      "We're not just a platform — we're a productivity accelerator ensuring your talent is trained, tested, and ready for delivery.",
    ctaPrimaryLabel: "Book a Demo",
  },

  "solution-digital": {
    key: "solution-digital",
    slug: "/improve-roi-of-digital-learning-platforms/",
    breadcrumb: "Complements Digital/In Person Training",
    eyebrow: "Nuvepro Solutions · Embedded Practice Environments",
    heroPrefix: "Improve ROI of Digital Learning Platforms with ",
    heroHighlight: "Embedded Practice Environments",
    heroSubtitle: "Turn course consumption across Udemy, LMS, and cohort training into real skill development.",
    telemetryTitle: "Digital Learning ROI Telemetry",
    heroMetrics: [
      { value: "12–15", label: "Readiness Test Cases per Lab Module" },
      { value: "100%", label: "Hands-On Alignment with LMS Courses" },
    ],
    telemetryNote:
      "Extend video libraries like Udemy for Business into a measurable, hands-on skilling engine without custom infra burden.",
    challengesEyebrow: "Challenges With Traditional Online Learning",
    challengesHeading: "Video Consumption Alone Doesn’t Build Project Capability",
    challenges: [
      {
        title: "Lack of Practical Experience",
        description: "Online courses are rich in content but often lack live labs for real-world application.",
      },
      {
        title: "Skill Coverage Gaps",
        description: "Coordinating hands-on paths across Azure, DevOps, AI/ML & Cloud is operationally complex.",
      },
      {
        title: "Ineffective Skill Validation",
        description: "Organizations struggle to measure true execution readiness beyond completion badges.",
      },
      {
        title: "Scalability vs. Customization",
        description: "Balancing tailored labs with enterprise scale and budget constraints is challenging.",
      },
    ],
    approachEyebrow: "How Nuvepro Adds Real-World Experience",
    approachHeading: "Experiential Labs Mapped Directly to Your Courses",
    approachSubtitle: "Each Nuvepro-enhanced course integrates guided labs, scenarios, and readiness validation.",
    capabilities: [
      {
        title: "Guided Hands-On Labs",
        description: "Turn passive video lessons into interactive coding & cloud sandbox practice.",
      },
      {
        title: "Project-Based Scenarios",
        description: "Scenario challenges mapped directly to certification standards and delivery workflows.",
      },
      {
        title: "12–15 Test Cases Per Module",
        description: "Module-wise automated readiness checks verify practical proficiency automatically.",
      },
      {
        title: "Ready-to-Deploy Infrastructure",
        description: "Browser-based provisioning, navigation guides, and unified learner outcomes tracking.",
      },
    ],
    phasesHeading: "Lab Build Process with Your L&D Team",
    phases: [
      { phase: "Step 01", title: "Map Courses", detail: "Map Udemy / LMS courses to appropriate hands-on lab scenarios." },
      { phase: "Step 02", title: "Validate Outcomes", detail: "Review and align technical learning outcomes to skill benchmarks." },
      { phase: "Step 03", title: "Design & Align", detail: "Configure labs aligned with certifications and internal workflows." },
      { phase: "Step 04", title: "Deploy at Scale", detail: "Test, document, and roll out browser-ready labs to all learners." },
    ],
    deliverablesHeading: "Lab Course Deliverables",
    deliverables: [
      "Ready-to-deploy cloud lab infrastructure",
      "Course navigation guides and module-wise documentation",
      "Integrated lab instructions and outcomes tracking",
      "Optional support for certification alignment",
    ],
    specTableHeading: "Transparent Pricing Structure",
    specTableRows: [
      { component: "Setup Cost", details: "Course mapping, lab design, documentation creation" },
      { component: "Per-User Cost", details: "Platform access, infrastructure usage, delivery & support" },
    ],
    benefitsEyebrow: "Benefits of Nuvepro + Digital Learning",
    benefitsHeading: "Maximize Every Dollar of Learning Investment",
    benefits: [
      { title: "Make learning actionable with real-world lab practice" },
      { title: "Skill validation through project-based assessments" },
      { title: "Faster job readiness and time-to-deployment" },
      { title: "Cost-effective scaling for large and diverse teams" },
      { title: "Certification-aligned outcomes to drive learner motivation" },
    ],
    ctaEyebrow: "Let's Build a Skilling Solution That Works",
    ctaHeadingPrefix: "Turn Video Courses Into ",
    ctaHeadingHighlight: "Measurable Capability",
    ctaSubtitle:
      "Nuvepro extends Udemy for Business and existing LMS platforms into a hands-on skilling engine.",
    ctaPrimaryLabel: "Book a Demo",
  },

  "solution-genai": {
    key: "solution-genai",
    slug: "/powering-genai-readiness/",
    breadcrumb: "Gen AI Skilling",
    eyebrow: "Nuvepro Solutions · Enterprise GenAI Enablement",
    heroPrefix: "Powering ",
    heroHighlight: "GenAI Readiness",
    heroSuffix: " with Nuvepro’s Hands-On Skilling",
    heroSubtitle: "Equip developers, data teams, and business roles to apply GenAI confidently in real workflows.",
    telemetryTitle: "GenAI Enablement Telemetry",
    heroMetrics: [
      { value: "Sandboxes", label: "Safe Isolated LLM, Agent & RAG Workspaces" },
      { value: "Role-Ready", label: "OpenAI, Bedrock, LangChain & CrewAI Stacks" },
    ],
    telemetryNote:
      "Curated, modular GenAI Skill Bundles take teams from AI curiosity to building copilots, agents, and document automation.",
    challengesEyebrow: "Challenges Enterprises Face in GenAI Skilling",
    challengesHeading: "Move From GenAI Curiosity to Production Capability",
    challenges: [
      {
        title: "Generic Training Content",
        description: "One-size-fits-all GenAI courses miss enterprise-specific workflows, data privacy, and tools.",
      },
      {
        title: "No Skill Validation Framework",
        description: "Certifications don’t prove who can safely integrate GenAI into live business workflows.",
      },
      {
        title: "Lack of Hands-On Practice",
        description: "Teams struggle to apply LLM concepts without safe access to model APIs and orchestration tools.",
      },
      {
        title: "Slower Innovation Cycles",
        description: "Without role-ready GenAI talent, pilot projects stall or underdeliver on ROI.",
      },
    ],
    approachEyebrow: "Introducing Nuvepro GenAI Skilling Bundles",
    approachHeading: "What's Inside a Nuvepro GenAI Skill Bundle?",
    approachSubtitle: "Modular, hands-on workspaces built so teams learn by building real enterprise AI tools.",
    capabilities: [
      {
        title: "AI Foundation & Tool-Specific Labs",
        description: "Master LLMs, prompt engineering, responsible AI, OpenAI, Amazon Bedrock, LangChain, and Crew AI.",
      },
      {
        title: "Business-Aligned Functional Use Cases",
        description: "Practice challenges tailored for engineering, marketing, operations, finance, and customer service.",
      },
      {
        title: "Deployment Simulations",
        description: "Build real AI Agents, copilots, chatbots, document intelligence, summarization, and code automation.",
      },
      {
        title: "GenAI Skill Validation Assessments",
        description: "Auto-evaluated assessments and readiness dashboards benchmark individual and cohort mastery.",
      },
    ],
    specTableHeading: "What You Get With Nuvepro’s GenAI Bundles",
    specTableRows: [
      { component: "Sandboxes", details: "Safe, isolated guided environments to test and innovate with GenAI tools" },
      { component: "Practice Projects", details: "Scenario-based, time-bound challenges solving real GenAI problems" },
      { component: "Skill Validation Assessments", details: "Role-specific assessments validating practical GenAI job readiness" },
    ],
    benefitsEyebrow: "Fast-Track GenAI Talent From Learning to Delivery",
    benefitsHeading: "Turn GenAI Into Every Team’s Superpower",
    benefits: [
      { title: "Faster Time-to-Deploy GenAI Solutions", description: "Teams build confidence while assembling working enterprise tools." },
      { title: "Cross-Functional Collaboration", description: "Upskill technical builders and business stakeholders on shared workflows." },
      { title: "Measurable ROI on GenAI Initiatives", description: "Map skilling to productivity metrics, innovation output, and error reduction." },
      { title: "Mindset Shift from Consumption to Creation", description: "Move beyond passive prompting to real experimentation and shipping." },
    ],
    ctaEyebrow: "Accelerate Your GenAI Journey",
    ctaHeadingPrefix: "Ready to Deploy ",
    ctaHeadingHighlight: "Production-Ready GenAI",
    ctaHeadingSuffix: " Teams?",
    ctaSubtitle:
      "Nuvepro helps enterprises use GenAI meaningfully across engineering and business workflows.",
    ctaPrimaryLabel: "Book a Demo of GenAI Bundles",
  },

  "solution-hackathons": {
    key: "solution-hackathons",
    slug: "/real-world-readiness-with-hackathons/",
    breadcrumb: "Hackathons",
    eyebrow: "Nuvepro Solutions · Challenge-Based Workforce Readiness",
    heroKicker: "AI Training Lab & Environments",
    heroPrefix: "Drive Real-World Readiness Through ",
    heroHighlight: "Industry-Aligned Hackathons",
    heroSubtitle: "Bridge the readiness gap with time-bound problem-solving inside preconfigured cloud sandboxes.",
    telemetryTitle: "Hackathon Readiness Telemetry",
    heroMetrics: [
      { value: "Auto-Scored", label: "Built-In Skill Validation & Scorecards" },
      { value: "Multi-Geo", label: "Concurrent Cloud Sandboxes at Scale" },
    ],
    telemetryNote:
      "Challenge-based environments test, strengthen, and prove practical engineering & teamwork in real time.",
    challengesEyebrow: "Challenges With Conventional Skilling",
    challengesHeading: "Why Static Training Doesn’t Test Execution Under Pressure",
    challenges: [
      {
        title: "Erosion of Technical Skills",
        description: "Without regular hands-on practice, skillsets stagnate — hurting productivity and innovation.",
      },
      {
        title: "Lack of Real-World Exposure",
        description: "Traditional training omits real-world ambiguity and architectural trade-offs.",
      },
      {
        title: "Gaps in Skill Validation",
        description: "Completion badges don't reveal who can execute cleanly under pressure or across teams.",
      },
      {
        title: "Scaling With Confidence",
        description: "Hard to run high-impact practical assessments at scale while preserving role relevance.",
      },
    ],
    approachEyebrow: "How Nuvepro Hackathons Build Deployment-Ready Teams",
    approachHeading: "4 Pillars of Every Nuvepro Hackathon",
    approachSubtitle: "Simulate live project delivery conditions with automated scorecards.",
    capabilities: [
      {
        title: "01. Scenario-Driven Challenges",
        description: "Guided, business-relevant problem statements aligned to Cloud, DevOps, AI/ML & Full-Stack.",
      },
      {
        title: "02. Sandbox-Based Environments",
        description: "Pre-configured cloud setups simulating live production conditions with zero setup friction.",
      },
      {
        title: "03. Role-Specific Skill Benchmarking",
        description: "Automated evaluation & detailed performance scorecards mapped directly to job roles.",
      },
      {
        title: "04. Team Collaboration Modules",
        description: "Structured cross-functional problem solving in live project-like team workflows.",
      },
    ],
    phasesHeading: "Custom Hackathon Execution Process",
    phases: [
      { phase: "Step 01", title: "Curate Challenges", detail: "Partner with L&D / CoE teams to craft business-relevant problem statements." },
      { phase: "Step 02", title: "Align Tech Stack", detail: "Map challenges cleanly to Cloud, DevOps, AI/ML, or data architectures." },
      { phase: "Step 03", title: "Launch Sandboxes", detail: "Provision secure, isolated hackathon cloud environments automatically." },
      { phase: "Step 04", title: "Auto-Evaluate", detail: "Capture telemetry, automated test results, and leaderboard insights." },
    ],
    deliverablesHeading: "Hackathon Catalog Deliverables",
    deliverables: [
      "Pre-configured cloud lab setup for the challenge",
      "Detailed challenge guides and documentation",
      "Built-in skill assessment framework",
      "Real-time reporting and feedback dashboards",
      "Optional proctoring and certification alignment",
    ],
    specTableHeading: "Transparent Pricing Structure",
    specTableRows: [
      { component: "Setup Cost", details: "Challenge design, lab setup, documentation, and integration" },
      { component: "Per-User Cost", details: "Platform access, cloud infra usage, support, analytics & evaluations" },
    ],
    benefitsEyebrow: "Benefits of Nuvepro Hackathons",
    benefitsHeading: "Prove Real Capability In Real Time",
    benefits: [
      { title: "Enable job- and project-readiness through hands-on challenge" },
      { title: "Validate real-world technical and problem-solving skills" },
      { title: "Foster innovation, agility, and cross-functional collaboration" },
      { title: "Scale seamlessly across roles, geographies, and teams" },
      { title: "Benchmark and visualize talent readiness with actionable insights" },
    ],
    ctaEyebrow: "Build a Workforce Ready to Deliver",
    ctaHeadingPrefix: "Launch an ",
    ctaHeadingHighlight: "Enterprise Hackathon",
    ctaHeadingSuffix: " at Scale",
    ctaSubtitle:
      "Provide immersive challenge-based environments where skills are tested, strengthened, and proven.",
    ctaPrimaryLabel: "Book a Demo",
  },
};
