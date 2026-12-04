export type NavDropdownItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavGroup = {
  label: string;
  items: NavDropdownItem[];
};

export const NAV_DROPDOWNS: NavGroup[] = [
  {
    label: "We Cater To",
    items: [
      { label: "IT Product Organizations", href: "/its-enterprises/" },
      { label: "ITS Enterprises", href: "/its-enterprises/" },
      { label: "GCC Enterprises", href: "https://s5.nuvepro.com/ai-powered-skilling-for-gccs/", external: true },
      { label: "EdTechs & Skilling Providers", href: "/edtechs-and-skilling-providers/" },
      { label: "Skilling Ecosystem Partners", href: "https://s5.nuvepro.com/skilling-ecosystem-partnerships/", external: true },
    ],
  },
  {
    label: "Products",
    items: [
      { label: "Skills Validation Assessments", href: "/#products" },
      { label: "Practice Projects", href: "/#products" },
      { label: "Sandboxes", href: "/#products" },
      { label: "Skill-Bundles", href: "/#products" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "All Solutions Overview", href: "/solutions/" },
      { label: "Freshers Onboarding Training", href: "/job-readiness-for-new-graduates/" },
      { label: "Bench Management", href: "/accelerate-bench-to-billable-transition/" },
      { label: "Project Readiness Training", href: "/develop-skills-with-project-based-learning/" },
      { label: "Complements Digital/In Person Training", href: "/improve-roi-of-digital-learning-platforms/" },
      { label: "Gen AI Skilling", href: "/powering-genai-readiness/" },
      { label: "Hackathons", href: "/real-world-readiness-with-hackathons/" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Blogs", href: "https://s5.nuvepro.com/blog/", external: true },
      { label: "Newsletters", href: "https://s5.nuvepro.com/newsletter/", external: true },
      { label: "EBooks", href: "https://s5.nuvepro.com/ebook/", external: true },
      { label: "Press Releases", href: "https://s5.nuvepro.com/press-release/", external: true },
      { label: "Nuvepro in the News", href: "https://s5.nuvepro.com/press-releases/", external: true },
    ],
  },
];

export const BOOTCAMP_PILLARS = [
  {
    title: "From idea to execution",
    description: "with guided simulations and real data.",
  },
  {
    title: "Hands-on, instructor-led",
    description: "on your actual workflows.",
  },
  {
    title: "Proven, production-ready",
    description: "built by your team in 14 days.",
  },
];

export const IMPACT_METRICS = [
  { value: "3.1M+", label: "Project Readiness Labs Delivered Till Date." },
  { value: "100+", label: "Enterprises Enabled as Skill-Based Orgs." },
  { value: "2.1M+", label: "Enterprise Learners Skilled." },
  { value: "1,000+", label: "Enterprise-Aligned Skill Paths." },
];

export const ENTERPRISE_OUTCOMES = [
  "De-Risk High-Stakes Projects by ensuring teams have the validated skills for the specific \"Jobs to be Done\"",
  "Accelerate Time-to-Revenue by making your workforce billable in just 4-6 weeks.",
  "Optimize Project Staffing for Higher Margins with near-perfect skills visibility, reducing costly rework.",
  "Optimize Your Training Budget by eliminating wasteful spending with targeted skills gap recommendations.",
  "Cut High-Value Labor Costs by freeing up over 90% of your SMEs' time from creating and delivering learning content.",
  "Assessment-led productivity benchmarking across 1000+ tech stacks.",
];

export const COMPLIANCE_ITEMS = [
  "SOC 2 Type II Ready Controls",
  "ISO/IEC 27001 Security Practices",
  "GDPR & Data Privacy Aligned",
  "Isolated Cloud Sandbox Tenants",
];

export const INTEGRATIONS = [
  "Workday Learning",
  "Cornerstone LXP",
  "SAP SuccessFactors",
  "Degreed",
  "Udemy Business",
  "Coursera Enterprise",
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
];

export const TECHNOLOGIES = [
  "Generative AI & LLMs",
  "AWS Cloud & Serverless",
  "Kubernetes & Docker",
  "Terraform & DevOps CI/CD",
  "Data Engineering & Databricks",
  "Python & Microservices",
  "Cybersecurity & Cloud SecOps",
  "Java, .NET & Full-Stack",
];

export const JOURNEY_STEPS = [
  {
    step: "Step - 01",
    title: "Pre-Assessment",
    description: "Validate baseline skills.",
  },
  {
    step: "Step - 02",
    title: "Skill Development",
    description: "Upskill through doing.",
  },
  {
    step: "Step - 03",
    title: "Post-Assessment",
    description: "Revalidate to be project-ready.",
  },
];

export const JOURNEY_IMPACTS = [
  "On-Time Project Delivery",
  "Faster Talent Ramp-Up",
  "Reduced Rework & Risk",
  "Higher Utilization of Internal Talent",
];

export const SOLUTIONS = [
  {
    title: "Freshers Onboarding Training",
    href: "/job-readiness-for-new-graduates/",
    summary: "Transform campus hires into billable, project-ready contributors through real-world engineering simulations.",
  },
  {
    title: "Bench Management",
    href: "/accelerate-bench-to-billable-transition/",
    summary: "Accelerate bench-to-billable transitions by upskilling and validating talent against live project demand.",
  },
  {
    title: "Project Readiness Training",
    href: "/develop-skills-with-project-based-learning/",
    summary: "Develop applied capabilities through project-based learning mapped directly to customer delivery milestones.",
  },
  {
    title: "Complements Digital/In Person Training",
    href: "/improve-roi-of-digital-learning-platforms/",
    summary: "Maximize the ROI of existing LMS, LXP, and instructor-led programs with hands-on labs and validation.",
  },
  {
    title: "Gen AI Skilling",
    href: "/powering-genai-readiness/",
    summary: "Equip developers, data teams, and business roles to build and deploy safe, production-ready GenAI workflows.",
  },
  {
    title: "Hackathons",
    href: "/real-world-readiness-with-hackathons/",
    summary: "Drive innovation and evaluate practical problem-solving at scale inside preconfigured cloud sandboxes.",
  },
];

export const PRODUCTS = [
  {
    code: "01/04",
    title: "Skills Validation Assessments",
    description: "Auto graded assessments enabling customers to measure learning effectiveness.",
    outcomes: [
      "Confident project staffing.",
      "Reduced rework and delivery risk.",
      "Data-backed internal mobility.",
    ],
  },
  {
    code: "02/04",
    title: "Practice Projects",
    description:
      "Simulated, real-world projects that walk employees through solving domain-specific challenges - mapped to actual roles, tools, and delivery needs.",
    outcomes: [
      "On-time project delivery.",
      "Deployment-ready teams.",
      "Higher utilization of internal talent.",
    ],
  },
  {
    code: "03/04",
    title: "Sandboxes",
    description:
      "Preconfigured environments integrating organizational apps, third-party tools, and software to meet diverse training needs.",
    outcomes: [
      "Faster talent ramp-up.",
      "Reduced onboarding/training overhead.",
      "Minimized trainer dependency.",
    ],
  },
  {
    code: "04/04",
    title: "Skill-Bundles",
    description: "Curated selection of Practice Projects and Skill Validation Assessments aligned to roles.",
    outcomes: [
      "Multi-tech solution for Project.",
      "Hands-on experiential learning.",
      "Accurately aligned to your business.",
    ],
  },
];

export const CLIENT_STORIES = [
  {
    name: "Janardhan Santhanam",
    role: "Global Head, Talent Development at TCS",
    company: "TCS",
    quote:
      "Any learning is incomplete if it is not amply practiced and assessed in a real-world like environment. At TCS, we want our employees to get hands-on experience so they can effectively use that learning to design transformational solutions for our customers' real life business problems. Hand-on labs like the ones Nuvepro helped us rapidly set up, deliver a balanced learning of theory and practice. The scalability and flexibility in setting up a production-like environment.",
  },
  {
    name: "Harshvendra Soin",
    role: "Global CPO & Head of Marketing at Tech Mahindra",
    company: "Tech Mahindra",
    quote:
      "At Tech Mahindra, we are focused on supporting the digital transformation journey of our customers across the globe by providing relevant solutions powered by emerging technologies such as cloud. In all this, our tech talent serves as a pillar of support. With our partnership with Nuvepro, we are looking to further strengthen the base by investing in niche skills to build a future-ready talent ecosystem.",
  },
  {
    name: "Sreekanth Menon",
    role: "AI/ML Global Practice Lead, Genpact",
    company: "Genpact",
    quote:
      "At Genpact, one of our key pillars of success has been the sustained investment in the learning and development of our employees to build critical new skills in areas such as digital, data, and analytics that are needed in a changing world. Our collaboration with Nuvepro for their Playground Labs reaffirms our ongoing commitment to build talent for the future and enables them to continue creating value for our clients while building career resilience.",
  },
];

export const TEAM_SHOUTOUTS = [
  {
    name: "Syed Noor Ul Islam",
    title: "Senior Cloud Engineer",
    quote:
      "True commitment shines through action, and Syed has exemplified just that! His unwavering dedication, responsiveness, and problem-solving expertise have made a lasting impact, earning immense appreciation from an industry-leading learning solutions provider. Going above and beyond—even beyond working hours—Syed has consistently ensured smooth operations, quick resolutions, and outstanding support. His professionalism and customer-first approach have set a new benchmark for excellence! This well-earned recognition speaks volumes about his incredible contribution. Keep inspiring, Syed!",
    from: "Delivery Manager, Enterprise Operations at a Leading Learning Solutions Provider",
  },
  {
    name: "Chandra Prakash & Support Team",
    title: "Senior Technical Manager",
    quote:
      "I truly appreciate your dedication and hard work in making this project live in such a short time. Really appreciated how quickly you responded and the teamwork you demonstrated throughout this process. Looking forward to more successes together!",
    from: "Program Manager, Learning & Development, an Indian multinational technology services company.",
  },
  {
    name: "Deepa Narasgonda",
    title: "Senior Sales Manager",
    quote:
      "Your consistent coordination, attention to detail, and proactive follow-ups to ensure every project is in place and on track have been exceptional. Both of you embody true professionalism and teamwork. I genuinely appreciate your continued support and the positive energy you bring to every interaction. Keep up the great work, it truly makes a difference.",
    from: "Head - Global Enterprise Learning Solutions | A Leading Enterprise IT Training Provider",
  },
  {
    name: "Balaji MB",
    title: "Cloud Support Engineer",
    quote:
      "Your technical expertise, dedication, and problem-solving attitude truly stand out. The way you handle lab creation, resolve issues promptly, and make yourself available whenever support is needed reflects a great sense of ownership and commitment. Your contribution has been invaluable in ensuring everything runs smoothly from a technical standpoint.",
    from: "Head - Global Enterprise Learning Solutions | A Leading Enterprise IT Training Provider",
  },
  {
    name: "Karthik Kumar PL",
    title: "Lead Cloud Support",
    quote:
      "Your unwavering support and commitment have truly made a difference! By ensuring a seamless, disruption-free experience, you have helped learners stay focused and engaged in their hands-on sessions. Your quick resolutions and problem-solving expertise have enhanced the overall training environment, making learning more effective and enjoyable. A special thanks to the dedicated support team for their round-the-clock assistance, making things easier for everyone involved. Your efforts are invaluable, and this recognition from a leading learning platform is well deserved! Keep up the incredible work, Karthik!",
    from: "Trainer for a Renowned EdTech Platform",
  },
  {
    name: "Darshan Kurdekar",
    title: "Senior Cloud Engineer",
    quote:
      "A direct inquiry from a leading security practice, referred by an esteemed corporate client in IT services and consulting, is a testament to the exceptional value Darshan has delivered through his expert consulting and solutioning. Receiving praise from a Head of Cybersecurity Competency highlights the trust he has built and the impact he has created. His dedication has not only strengthened relationships but also unlocked new opportunities for us. Kudos to Darshan for being the \"Go-To Person\" and setting new benchmarks of excellence!",
    from: "Practice Competency Lead - Data Security, Cyber Security & Risk Services. Leading Global IT Services and Consulting Firm",
  },
];

export const INDUSTRIES = [
  {
    title: "IT Product Organizations",
    description: "Driving technological innovation with cloud-ready solutions.",
    href: "/its-enterprises/",
  },
  {
    title: "Skilling Ecosystem Partners",
    description: "Empowering learners with hands-on, industry-relevant skills.",
    href: "https://s5.nuvepro.com/skilling-ecosystem-partners/",
  },
  {
    title: "Edtechs and HigherEd / Universities",
    description: "Bridging the gap between academic knowledge and real-world applications.",
    href: "/edtechs-and-skilling-providers/",
  },
  {
    title: "IT Service Organizations",
    description: "Pioneering Tech-Driven Excellence with hands on learning solutions.",
    href: "/its-enterprises/",
  },
  {
    title: "GCC Enterprises",
    description: "Delivering excellence in IT services through collaborative problem-solving.",
    href: "https://s5.nuvepro.com/gcc-enterprises/",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "All Solutions", href: "/solutions/" },
      { label: "About Us", href: "https://s5.nuvepro.com/about-us/" },
      { label: "Contact Us", href: "https://s5.nuvepro.com/contact-us/" },
    ],
  },
  {
    heading: "Partners",
    links: [
      { label: "AWS", href: "https://s5.nuvepro.com/aws-skilling-partner/" },
      { label: "Other Partners", href: "https://s5.nuvepro.com/skilling-ecosystem-partners/" },
    ],
  },
  {
    heading: "We Cater To",
    links: [
      { label: "ITS Enterprises", href: "/its-enterprises/" },
      { label: "GCC Enterprises", href: "https://s5.nuvepro.com/ai-powered-skilling-for-gccs/" },
      { label: "EdTechs and Skilling Providers", href: "/edtechs-and-skilling-providers/" },
      { label: "Skilling Ecosystem Partners", href: "https://s5.nuvepro.com/skilling-ecosystem-partnerships/" },
    ],
  },
  {
    heading: "Legals",
    links: [
      { label: "Terms & Conditions", href: "https://s5.nuvepro.com/terms-and-conditions/" },
      { label: "Privacy Policy", href: "https://s5.nuvepro.com/privacy-policy/" },
      { label: "Refund and Cancellation Policy", href: "https://s5.nuvepro.com/refund-and-cancellation-policy/" },
      { label: "Shipping and Delivery Policy", href: "https://s5.nuvepro.com/shipping-and-delivery-policy/" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blogs", href: "https://s5.nuvepro.com/blog/" },
      { label: "Newsletters", href: "https://s5.nuvepro.com/newsletter/" },
      { label: "EBooks", href: "https://s5.nuvepro.com/ebook/" },
      { label: "Press Releases", href: "https://s5.nuvepro.com/press-release/" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/nuvepro/" },
  { label: "X", href: "https://x.com/nuvepro" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCLLjCimdktRuP1W-dt2lChA" },
  { label: "LinkedIn", href: "https://in.linkedin.com/company/nuvepro-technologies-private-ltd" },
  { label: "Instagram", href: "https://www.instagram.com/nuveprotechnologies/" },
  { label: "Medium", href: "https://nuveprotechnologies-08.medium.com/" },
];
