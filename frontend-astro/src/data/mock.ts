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
    name: "BharatMarket AI",
    type: "hybrid",
    featured: true,
    shortDescription: "AI-powered marketing campaign platform with cultural intelligence for Indian SMEs—generating localized campaigns in <2 seconds with ROI predictions.",
    problem: "Indian SMEs lose market share to competitors with dedicated marketing teams. Creating culturally-relevant campaigns requires manual research on local customs, language nuances, and festival timing—2-3 days per campaign with high rejection risk.",
    solution: "Built a 4-agent AI workflow (LangGraph) that mimics a human marketing team: Analyzer extracts requirements, Researcher retrieves cultural intelligence, Creator generates content, Validator checks cultural safety.",
    outcome: "Campaign generation time: 2-3 days → <2 seconds. Cultural accuracy validated by 4-agent pipeline. ROI predictions based on historical data (350% Diwali uplift for Jaipur jewelry sector).",
    role: "Solo Developer & Product Strategist",
    technicalActions: [
      "Decision: LangGraph 4-agent workflow over simple LLM for explainability and debugging",
      "Constraint: Must run on $0/month infrastructure (SME budget constraint)",
      "Trade-off: YAML knowledge base vs vector DB for transparency and version control"
    ],
    ambiguity: "Initial uncertainty around LLM reliability for culturally-sensitive content—solved with multi-agent validation pipeline and fallback mechanisms.",
    assumptions: [
      "Assume SME owners prefer speed over pixel-perfect creative assets",
      "Assume festival-based campaigns drive 80% of annual SME marketing ROI"
    ],
    businessImpact: [
      "Reduces campaign creation time by 99% (2-3 days → <2 seconds)",
      "Democratizes cultural marketing expertise for tier-2/3 city SMEs",
      "ROI prediction engine enables data-driven budget allocation"
    ],
    integratorNarrative: "Where most AI projects focus on technology, I focused on cultural nuance. BharatMarket AI isn't just an LLM wrapper—it's a business intelligence platform that understands Jaipur's jewelry market celebrates Diwali differently than Mumbai's finance sector.",
    techStack: ["Next.js 15", "FastAPI", "LangGraph", "Gemini", "Supabase", "Clerk"],
    businessFrameworks: ["Product Strategy", "Go-to-Market", "ROI Modeling", "Cultural Localization"],
    metrics: {
      generationTime: "<2 seconds",
      citiesSupported: "4 (Jaipur, Mumbai, Lucknow, Surat)",
      culturalAccuracy: "4-agent validation",
      infrastructureCost: "$0/month",
      roiPrediction: "350% Diwali uplift (Jaipur jewelry)"
    },
    links: {
      github: "https://github.com/Chandranshukumar01/bharatmarket-ai",
      demo: "https://bharatmarket-ai.vercel.app"
    },
    image: "/images/project-bharatmarket.png",
    bridgeMappings: [
      {
        tech: "4-Agent AI Workflow",
        business: "Explainable Campaign Decisions",
        iconName: "Brain",
        color: "text-teal-500",
        bg: "bg-teal-500/10"
      },
      {
        tech: "Cultural YAML KB",
        business: "Localized Market Intelligence",
        iconName: "Globe",
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
      },
      {
        tech: "Zero-Cost Stack",
        business: "SME-Affordable Solution",
        iconName: "Wallet",
        color: "text-amber-500",
        bg: "bg-amber-500/10"
      }
    ]
  },
  {
    id: 1,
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
    ambiguity: "The primary challenge was validating engagement signal causality vs correlation in turnover prediction.",
    assumptions: ["Assumed engagement signals correlate with turnover intent", "Assumed XAI increases stakeholder trust vs black-box models"],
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
  },
  {
    id: 2,
    name: "Interactive Systems Portfolio",
    type: "technical",
    featured: false,
    shortDescription: "A high-performance edge platform demonstrating the balance between branding and performance.",
    problem: "Balancing 'sensation physics' and high-fidelity motion with strict performance budgets.",
    solution: "Built an Astro system using requestIdleCallback for shader deferral and RAF for mouse tracking.",
    outcome: "Achieved strong Lighthouse performance while maintaining 60fps interaction.",
    role: "Architect & Engineer",
    technicalActions: [
      "Decision: Used Astro for zero-JS narrative paths with React islands for interactivity.",
      "Constraint: Must load under 1s LCP even with heavy GSAP/Three.js shaders.",
      "Trade-off: Sacrificed initial visual saturation for sub-second TTI by deferring heavy JS."
    ],
    businessImpact: [
      "Demonstrates empathy for recruiter time-constraints via Fast Scan mode",
      "Proves technical risk mitigation (Lifecycle cleanup, memory leak prevention)",
      "Bridges the gap between creative ambition and core web vitals"
    ],
    integratorNarrative: "This portfolio site demonstrates performance-budgeting principles. I chose Astro because it allows precise control over when and where to pay the hydration cost.",
    techStack: ["Astro", "React", "GSAP", "TailwindCSS", "Nanostores"],
    businessFrameworks: ["Performance Budgeting", "Recruiter Experience (RX) Strategy"],
    metrics: {
      performance: "Strong",
      interactions: "60fps"
    },
    links: {
      github: "https://github.com/chandranshu/portfolio",
      demo: "https://portfolio-62b.pages.dev"
    },
    image: "/images/project-portfolio.png",
    bridgeMappings: [
      {
        tech: "Zero Hydration",
        business: "Edge Processing Efficiency",
        iconName: "Cpu",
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
