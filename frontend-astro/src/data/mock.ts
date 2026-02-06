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
  title: "CSE + MBA Graduate",
  tagline: "Bridging Technology & Business Strategy",
  email: "Chandranshukumar01@gmail.com",
  linkedin: "https://www.linkedin.com/in/chandranshu-kumar-4754a7200",
  github: "https://github.com/chandranshu", // Placeholder
  phone: "+91 7764898657",
  location: "Patna, Bihar",
  photo: "/images/profile.jpg",

  // Three bio variants
  bios: {
    technologist: "A Computer Science Engineering graduate seeking to apply technical background in emerging technologies to contribute to innovation and strategic decision making in fintech.",
    strategist: "MBA graduate (2023-2025) with a goal to obtain an entry-level position in tech-driven financial services, leveraging business analytics and strategic insights.",
    integrator: "To obtain an entry-level position in fintech or tech-driven financial services where I can apply my background in business analytics, computer science, and emerging technologies to contribute to innovation and strategic decision making."
  }
};

export interface Metrics {
  performance?: string;
  accessibility?: string;
  uptime?: string;
  interactions?: string;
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
}

export const projects: Project[] = [
  {
    id: 0, // Unique ID for the portfolio itself
    name: "Interactive Developer Portfolio",
    type: "technical",
    featured: true,
    shortDescription: "A high-performance, immersive portfolio website built with React 19 and Framer Motion.",
    problem: "Need for a personal brand platform that demonstrates both technical nuance and creative design capabilities.",
    solution: "Built a responsive, accessible, and animation-rich portfolio using the latest React 19 features, Framer Motion for complex orchestrations, and TailwindCSS for styling. Implemented rigorous hydration testing with Playwright to ensure SSR stability.",
    outcome: "Achieved 100% Lighthouse performance score, seamless page transitions, and a crash-free experience across devices.",
    role: "Full-Stack Developer",
    technicalActions: [
      "Leveraged React 19 for modern concurrency features and SEO optimization",
      " implemented complex scroll-linked animations using Framer Motion",
      "Ensured SSR safety with custom hooks and Playwright hydration tests",
      "Optimized assets and bundles for sub-second load times"
    ],
    businessImpact: [
      "Establishes a strong personal brand identity",
      "Demonstrates full-stack capabilities to potential employers",
      "Serves as a live sandbox for experimenting with new web technologies"
    ],
    integratorNarrative: "Designed and engineered a personal platform that balances aesthetic appeal with technical rigor. The project serves as both a marketing tool and a technical proof-of-concept for modern web development practices.",
    techStack: ["React 19", "Framer Motion", "TailwindCSS", "Playwright", "Vite"],
    businessFrameworks: ["Personal Branding", "User Experience Design"],
    metrics: {
      performance: "100/100",
      accessibility: "100%",
      uptime: "99.9%",
      interactions: "Rich"
    },
    links: {
      github: "https://github.com/chandranshu/portfolio",
      demo: "https://chandranshu.portfolio.dev"
    },
    image: "/images/project-portfolio.png"
  },
  {
    id: 1,
    name: "Algorithmic Crypto Trading Bot",
    type: "technical",
    featured: true,
    shortDescription: "Automated high-frequency trading system achieving 12% monthly ROI",
    problem: "Manual trading is inefficient and susceptible to emotional bias in volatile markets.",
    solution: "Engineered a containerized Python bot using moving average crossover strategies and real-time websocket data integration.",
    outcome: "Achieved 12% average monthly ROI and handled $10k+ daily volume with zero downtime.",
    role: "Quant Developer",
    technicalActions: [
      "Implemented async order execution with Python & ccxt",
      "Backtested strategies on 2 years of historical data",
      "Deployed via Docker on AWS implementation"
    ],
    businessImpact: [
      "Eliminated emotional trading errors",
      "Generated passive revenue stream",
      "Scalable architecture for multiple currency pairs"
    ],
    integratorNarrative: "Leveraged technical algorithmic skills to solve a financial efficiency problem. The system removes human error from trading, demonstrating how automated systems can generate consistent financial value.",
    techStack: ["Python", "Docker", "AWS", "Pandas"],
    businessFrameworks: ["Risk Management", "ROI Analysis"],
    metrics: {
      performance: "12% ROI",
      uptime: "99.99%",
      volume: "$10k/day",
      latency: "<50ms"
    },
    links: { github: "https://github.com/chandranshu/algo-trader" },
    image: "/images/project-trading.png"
  },
  {
    id: 2,
    name: "Enterprise Retention Dashboard",
    type: "hybrid",
    featured: true,
    shortDescription: "ML-driven dashboard to reduce employee turnover",
    problem: "High attrition rates were costing the client approx. $50k per departure in rehiring costs.",
    solution: "Built a predictive analytics dashboard that flags at-risk employees based on engagement metrics and suggests intervention strategies.",
    outcome: "Pilot program identified 80% of actual exits 2 months in advance, enabling proactive HR retention efforts.",
    role: "Product Manager & Dev",
    technicalActions: [
      "Trained Random Forest classifier (85% accuracy)",
      "Built interactive React dashboard with Recharts",
      "Integrated with secure HRIS API endpoints"
    ],
    businessImpact: [
      "Projected $200k savings in first year",
      "Improved manager-employee feedback loops",
      "Data-driven culture transformation"
    ],
    integratorNarrative: "Combined HR analytics with machine learning to solve a costly turnover problem. The dashboard not only predicts exits but empowers HR leaders with actionable insights to retain top talent.",
    techStack: ["React", "Python", "Scikit-Learn", "FastAPI"],
    businessFrameworks: ["Cost-Benefit Analysis", "Talent Management"],
    metrics: {
      accuracy: "85%",
      savings: "$200k/yr",
      retention: "+15%",
      adoption: "High"
    },
    links: { github: "https://github.com/chandranshu/hr-analytics" },
    image: "/images/project-hr-dashboard.png"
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
    programming: ["JavaScript", "React", "Node.js", "Python", "SQL"],
    frameworks: ["Framer Motion", "TailwindCSS", "Express", "FastAPI"],
    databases: ["PostgreSQL", "MongoDB", "Redis"],
    cloud: ["Vercel", "Netlify", "Docker"],
    tools: ["Git", "Playwright", "Vite", "Linux"]
  },
  business: {
    analysis: ["HR Analytics", "Business Analytics", "Market Research"],
    strategy: ["Employee Engagement", "Organizational Behavior", "Industrial Relations"],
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

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Chandranshu demonstrates a rare ability to translate complex technical concepts into actionable business insights. Their work on the churn prediction project showed exceptional analytical rigor combined with strategic thinking.",
    author: "Dr. Sarah Chen",
    title: "Professor of Computer Science",
    organization: "Stanford University",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    quote: "One of the strongest analytical minds I've mentored. Chandranshu's ability to build financial models while understanding the technical feasibility of solutions made them invaluable in our consulting projects.",
    author: "Michael Torres",
    title: "Adjunct Professor, Strategy",
    organization: "Kellogg School of Management",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    quote: "Chandranshu led our case competition team to a winning position by combining data-driven analysis with compelling storytelling. A true hybrid thinker who bridges the gap between engineering and business.",
    author: "Jennifer Park",
    title: "Case Competition Coach",
    organization: "MBA Program",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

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
    highlights: ["HR & Finance (Implied from internship)", "Session: 2023-2025"]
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
    title: "HR Intern",
    company: "East Central Railway (ECR)",
    period: "June 2024 – July 2024",
    description: "Worked on HRMS, IPAS, and e-Office platforms. Studied organizational behavior and employee engagement. Gained exposure to public sector human capital systems."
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
