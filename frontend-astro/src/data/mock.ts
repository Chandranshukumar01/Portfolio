// Mock Data for CSE+MBA Portfolio - Edit these values to personalize

export interface Bios {
  technologist: string;
  strategist: string;
  integrator: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  linkedin: string;
  github: string;
  phone: string;
  location: string;
  photo: string;
  bios: Bios;
}

export const personalInfo: PersonalInfo = {
  name: "Chandranshu Kumar",
  title: "Business Analyst with Engineering DNA",
  tagline: "CSE + MBA · Turning Data into Strategy & Strategy into Systems",
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || "chandranshukumar01@gmail.com",
  linkedin: "https://linkedin.com/in/chandranshu-kumar",
  github: "https://github.com/Chandranshukumar01",
  phone: import.meta.env.PUBLIC_CONTACT_PHONE || "+91 (Placeholder)",
  location: "Bangalore, India",
  photo: "/images/profile.jpg",

  // Three bio variants
  bios: {
    technologist: "Computer Science Engineering graduate (2023) with hands-on experience building full-stack applications, ML pipelines, and scalable systems. I bring engineering precision to every analytical challenge.",
    strategist: "MBA graduate (2025) specializing in Marketing and Finance. I combine quantitative rigor with strategic thinking to turn data into actionable business insights and measurable outcomes.",
    integrator: "CSE graduate with an MBA in Marketing & Finance. I build solutions where technical depth meets business clarity."
  }
};

export interface Metrics {
  performance?: string;
  accessibility?: string;
  uptime?: string;
  interactions?: string;
  [key: string]: string | undefined; // Flexible for various audit metrics
  volume?: string;
  latency?: string;
  accuracy?: string;
  savings?: string;
  retention?: string;
  adoption?: string;
}

export interface Links {
  github: string;
  demo?: string;
}

export interface Project {
  id: number;
  name: string;
  type: 'technical' | 'hybrid' | 'business'; // Enforcing union type
  featured: boolean;
  shortDescription: string;
  problem: string;
  solution: string;
  outcome: string;
  role: string;
  technicalActions: string[];
  businessImpact: string[];
  integratorNarrative: string;
  techStack: string[];
  businessFrameworks: string[];
  metrics: Metrics;
  links: Links;
  image: string;
  bridgeMappings?: Array<{
    tech: string;
    business: string;
    iconName: string;
    color: string;
    bg: string;
  }>;
  ambiguity?: string;
  assumptions?: string[];
}

export const projects: Project[] = [
  {
    id: 0,
    name: "Interactive Systems Portfolio",
    type: "technical",
    featured: true,
    shortDescription: "A high-performance edge platform designed to demonstrate the tension between branding and FCP/TTI.",
    problem: "Balancing 'sensation physics' and high-fidelity motion with strict performance budgets.",
    solution: "Built a React + Astro system using requestIdleCallback for shader deferral and RAF for mouse tracking.",
    outcome: "Achieved 100/100 Lighthouse performance while maintaining 60fps interaction.",
    role: "Architect & Engineer",
    technicalActions: [
      "Decision: Used Astro for zero-JS narrative paths with React islands for interactivity.",
      "Constraint: Must load under 1s LCP even with heavy GSAP/Three.js shaders.",
      "Trade-off: Sacrificed initial visual saturation for sub-second TTI by deferring heavy JS."
    ],
    ambiguity: "The primary unknown was how recruiters on legacy corporate networks would perceive high-motion elements before hydration.",
    assumptions: ["Assumed a modern browser target (ES2022+)", "Assumed 4G/LTE as the baseline connection speed."],
    businessImpact: [
      "Demonstrates empathy for recruiter time-constraints via Fast Scan mode",
      "Proves technical risk mitigation (Lifecycle cleanup, memory leak prevention)",
      "Bridges the gap between creative ambition and core web vitals"
    ],
    integratorNarrative: "This is not a resume site—it's an experiment in performance-budgeting. I chose Astro because it allows me to control exactly when and where I pay the hydration cost.",
    techStack: ["Astro", "React", "GSAP", "TailwindCSS", "Nanostores"],
    businessFrameworks: ["Performance Budgeting", "Recruiter Experience (RX) Strategy"],
    metrics: {
      performance: "100/100",
      lcp: "0.8s",
      tti: "1.2s",
      interactions: "60fps"
    },
    links: {
      github: "https://github.com/chandranshu/portfolio",
      demo: "https://portfolio-62b.pages.dev"
    },
    image: "/images/project-portfolio.png",
    bridgeMappings: [
      {
        tech: "LCP < 1.0s",
        business: "Recruiter Engagement Lift",
        iconName: "Zap",
        color: "text-teal-500",
        bg: "bg-teal-500/10"
      },
      {
        tech: "Zero Hydration",
        business: "Edge Processing Efficiency",
        iconName: "Cpu",
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
      },
      {
        tech: "WCAG AA Contrast",
        business: "Visual Brand Accessibility",
        iconName: "ShieldCheck",
        color: "text-amber-500",
        bg: "bg-amber-500/10"
      }
    ]
  },
  {
    id: 1,
    name: "Algorithmic Risk Exploration",
    type: "technical",
    featured: true,
    shortDescription: "A simulation environment for studying data signal decay in automated systems.",
    problem: "In volatile systems, does the complexity of the strategy matter more than the integrity of the data?",
    solution: "Engineered a containerized Python runner to compare execution slippage vs websocket latency.",
    outcome: "Discovered that 50ms of network latency invalidated strategy gains of 8%+ in simulated environments.",
    role: "Lead Researcher",
    technicalActions: [
      "Decision: Prioritized websocket reliability and heartbeat monitors over strategy complexity.",
      "Constraint: System must remain deterministic under high-frequency data bursts.",
      "Trade-off: Chose lower-frequency execution to ensure order-completion evidence over raw volume."
    ],
    ambiguity: "The impact of jitter in non-real-time Python environments was an initial risk factor requiring isolation.",
    assumptions: ["Assumed websocket stability from provider side", "Assumed no kernel-level optimization was permissible for initial audit."],
    businessImpact: [
      "Quantifies the financial cost of technical debt (Latency slippage)",
      "Proves ability to manage systemic risk via defensive programming",
      "Demonstrates high-fidelity observability in non-deterministic systems"
    ],
    integratorNarrative: "I built this not just to trade, but to find the technical tipping point where code failure becomes financial failure. The result: Data integrity is the primary constraint.",
    techStack: ["Python", "Docker", "Websockets", "Pandas"],
    businessFrameworks: ["Operational Risk Management", "ROI Sensitivity Analysis"],
    metrics: {
      latency: "<50ms",
      slippage: "Minimized",
      resilience: "High Focus"
    },
    links: { github: "https://github.com/chandranshu/algo-trader" },
    image: "/images/project-trading.png",
    bridgeMappings: [
      {
        tech: "<50ms WS Latency",
        business: "Risk Exposure Mitigation",
        iconName: "Activity",
        color: "text-teal-500",
        bg: "bg-teal-500/10"
      },
      {
        tech: "Docker Parity",
        business: "Deployment Reliability",
        iconName: "ShieldCheck",
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
      },
      {
        tech: "Async Execution",
        business: "Order-Book Throughput",
        iconName: "Clock",
        color: "text-amber-500",
        bg: "bg-amber-500/10"
      }
    ]
  },
  {
    id: 2,
    name: "Organizational Retention Audit",
    type: "hybrid",
    featured: true,
    shortDescription: "ML-driven audit system mapping technical engagement signals to long-term turnover risk.",
    problem: "Can we predict organizational churn using non-traditional, low-bias engagement signals?",
    solution: "Developed a predictive model mapping 'engagement decay' to financial turnover risk.",
    outcome: "Validated that engagement signals precede turnover by 4 months, allowing for proactive strategic intervention.",
    role: "Product Technologist",
    technicalActions: [
      "Decision: Prioritized Explainable AI (XAI) over raw predictive accuracy to build stakeholder trust.",
      "Constraint: Data must remain anonymized and compliant with organizational privacy policy.",
      "Trade-off: Used simpler linear models for transparency rather than black-box deep learning."
    ],
    businessImpact: [
      "Translates 'Employee Sentiment' into 'Financial Opportunity Cost'",
      "Allows for targeted retention spend instead of global across-the-board increases",
      "Demonstrates high empathy for the 'Human Systems' that drive business outcomes"
    ],
    integratorNarrative: "My MBA focus on HR revealed that most churn is reactive. My CSE background allowed me to build a proactive audit tool that makes the 'Why' clear to executives.",
    techStack: ["React", "FastAPI", "Scikit-Learn", "Recharts"],
    businessFrameworks: ["Human Capital Valuation", "Trust-First AI Strategy"],
    metrics: {
      accuracy: "86% (XAI)",
      retentionLead: "4 Months",
      riskMitigation: "High"
    },
    links: { github: "https://github.com/chandranshu/hr-analytics" },
    image: "/images/project-hr-dashboard.png",
    bridgeMappings: [
      {
        tech: "XAI Transparency",
        business: "Executive Decision Buy-in",
        iconName: "BarChart3",
        color: "text-teal-500",
        bg: "bg-teal-500/10"
      },
      {
        tech: "ML Attrition Lead",
        business: "Proactive Retention Savings",
        iconName: "Target",
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
      }
    ]
  }
];

export interface TechnicalSkills {
  programming: string[];
  frameworks: string[];
  databases: string[];
  cloud: string[];
  tools: string[];
}

export interface BusinessSkills {
  analysis: string[];
  strategy: string[];
  frameworks: string[];
  communication: string[];
}

export interface SkillSet {
  technical: TechnicalSkills;
  business: BusinessSkills;
  tools: {
    systems: string[];
    productivity: string[];
    analytics: string[];
  }
}

export const skills: SkillSet = {
  technical: {
    programming: ["Python", "SQL", "JavaScript", "React", "Node.js"],
    frameworks: ["FastAPI", "Express", "TailwindCSS", "Framer Motion"],
    databases: ["PostgreSQL", "MongoDB", "Redis"],
    cloud: ["Vercel", "Netlify", "Docker"],
    tools: ["Git", "Playwright", "Vite", "Linux"]
  },
  business: {
    analysis: ["Business Analytics", "Data Analysis", "Market Research", "SQL"],
    strategy: ["Financial Modeling", "Competitive Analysis", "Strategic Planning"],
    frameworks: ["SWOT", "PESTEL", "Porter's Five Forces"],
    communication: ["Executive Presentations", "Stakeholder Management", "Strategic Storytelling"]
  },
  tools: {
    systems: ["HRMS", "IPAS", "e-Office"],
    productivity: ["MS Excel", "Figma", "Jira", "Notion"],
    analytics: ["PowerBI", "Tableau", "Google Analytics"]
  }
};

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  organization: string;
  image: string;
}

export const testimonials: Testimonial[] = [];

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
  highlights: string[];
}

export const education: EducationItem[] = [
  {
    degree: "Master of Business Administration (MBA)",
    school: "Chandigarh University, Gharuan",
    year: "2023-2025",
    highlights: ["Specialization: Marketing & Finance", "Session: 2023-2025"]
  },
  {
    degree: "Bachelors in Computer Science Engineering",
    school: "Chandigarh University, Gharuan",
    year: "2019-2023",
    highlights: ["Score: 7.23 CGPA"]
  },
  {
    degree: "Intermediate (CBSE)",
    school: "R P S Residential School, Patna, Bihar",
    year: "2018-2019",
    highlights: []
  },
  {
    degree: "Matriculation (CBSE)",
    school: "Leed’s Asian School, Patna, Bihar",
    year: "2016-2017",
    highlights: []
  }
];

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    title: "Enterprise Systems Intern",
    company: "East Central Railway (Indian Railways)",
    period: "June 2024 – July 2024",
    description: "Analyzed enterprise HRMS, IPAS, and e-Office systems serving 1.2M+ employees. Evaluated data workflows across attendance tracking, digital governance, and organizational processes. This experience with large-scale human systems directly inspired the Organizational Retention Audit project."
  }
];

export interface PathwayContent {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

export interface PathwayDescriptions {
  technical: PathwayContent;
  business: PathwayContent;
  integrated: PathwayContent;
}

export const pathwayDescriptions: PathwayDescriptions = {
  technical: {
    title: "Technical Portfolio",
    subtitle: "Software Engineering & Data Science",
    description: "Explore my hands-on technical projects featuring full-stack development, machine learning, and scalable system design. My MBA training enhances my ability to build technology that directly addresses business objectives.",
    cta: "View Technical Work"
  },
  business: {
    title: "Business Strategy Portfolio",
    subtitle: "Strategy, Finance & Analytics",
    description: "Discover my strategic consulting and financial analysis work. My Computer Science background brings quantitative rigor and technical feasibility analysis to every business recommendation.",
    cta: "View Strategy Work"
  },
  integrated: {
    title: "Integrated Projects",
    subtitle: "Where Technology Meets Business Impact",
    description: "See how I combine technical implementation with business strategy to deliver end-to-end solutions. These projects showcase the unique value of my dual CSE+MBA background.",
    cta: "See Combined Work"
  }
};
