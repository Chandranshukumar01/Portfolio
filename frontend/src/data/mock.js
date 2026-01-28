// Mock Data for CSE+MBA Portfolio - Edit these values to personalize

export const personalInfo = {
  name: "Alex Johnson",
  title: "CSE + MBA Graduate",
  tagline: "Bridging Technology & Business Strategy",
  email: "alex.johnson@email.com",
  linkedin: "https://linkedin.com/in/alexjohnson",
  github: "https://github.com/alexjohnson",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=320&fit=crop&crop=face&q=80&auto=format",
  
  // Three bio variants for different pathways
  bios: {
    technologist: "A Master's graduate in Computer Science with a passion for building scalable systems and data-driven solutions. My MBA training enhances my ability to create technology that directly addresses business objectives and user needs.",
    strategist: "An MBA graduate with deep technical fluency in software development and data analytics. I leverage my Computer Science background to bring quantitative rigor and technical feasibility analysis to business strategy.",
    integrator: "A dual-degree holder in Computer Science and Business Administration, passionate about leveraging data-driven insights and technical solutions to drive product strategy and business growth. I thrive at the intersection where technology meets business impact."
  }
};

export const projects = [
  {
    id: 1,
    name: "Customer Churn Prediction Engine",
    type: "hybrid",
    featured: true,
    shortDescription: "ML-powered system that predicts customer churn and drives retention strategy",
    problem: "A SaaS company was losing 15% of customers annually without understanding the underlying patterns.",
    solution: "Developed a machine learning prediction system that analyzes customer behavior patterns and identifies at-risk segments before churn occurs, enabling proactive retention strategies.",
    outcome: "Achieved 89% prediction accuracy, identified 3 key churn predictors, and enabled retention campaigns projected to save $240K annually.",
    role: "Solo Developer & Business Analyst",
    technicalActions: [
      "Built a TensorFlow neural network model with 89% accuracy on test data",
      "Developed Python ETL pipeline using Pandas to process 50,000+ customer records",
      "Created REST API with FastAPI for real-time prediction serving",
      "Deployed on AWS EC2 with Docker containerization"
    ],
    businessImpact: [
      "Identified 3 key churn predictors that informed product roadmap changes",
      "Enabled proactive retention campaigns for high-risk segments",
      "Projected annual savings of $240K through reduced churn",
      "Presented findings to executive stakeholders with actionable recommendations"
    ],
    integratorNarrative: "Identified a critical 15% revenue risk from customer churn by analyzing business metrics. Built a TensorFlow prediction model achieving 89% accuracy, which segmented at-risk users into actionable cohorts. This technical solution directly informed a new retention campaign projected to save $240K annually.",
    techStack: ["Python", "TensorFlow", "FastAPI", "PostgreSQL", "AWS", "Docker"],
    businessFrameworks: ["Customer Lifetime Value Analysis", "Cohort Analysis", "ROI Modeling"],
    metrics: {
      users: "50,000+",
      performance: "89%",
      impact: "Reduced churn by 15%",
      conversion: "$240K saved"
    },
    links: {
      github: "https://github.com/alexjohnson/churn-predictor",
      demo: "https://churn-demo.vercel.app",
      deck: "https://slides.com/alexjohnson/churn-analysis"
    },
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
  },
  {
    id: 2,
    name: "Real-Time Analytics Dashboard",
    type: "technical",
    featured: false,
    shortDescription: "Full-stack application for monitoring business KPIs in real-time",
    problem: "Stakeholders lacked visibility into real-time operational metrics, causing delayed decision-making.",
    solution: "Built a full-stack real-time dashboard with WebSocket connections, Redis caching, and D3.js visualizations to provide instant access to operational KPIs and enable data-driven decisions.",
    outcome: "Reduced time-to-insight from 24 hours to real-time, adopted by 5 department heads, and improved operational efficiency through faster anomaly detection.",
    role: "Full-Stack Developer",
    technicalActions: [
      "Architected React frontend with D3.js visualizations and WebSocket updates",
      "Built Node.js backend with Express and MongoDB for data aggregation",
      "Implemented Redis caching layer reducing API response time by 70%",
      "Set up CI/CD pipeline with GitHub Actions and automated testing"
    ],
    businessImpact: [
      "Reduced time-to-insight from 24 hours to real-time",
      "Adopted by 5 department heads for daily operations",
      "Improved operational efficiency by enabling faster response to anomalies"
    ],
    integratorNarrative: "Recognized the business need for real-time operational visibility. Developed a full-stack dashboard with React and D3.js, featuring WebSocket-powered live updates. The solution reduced decision-making latency from 24 hours to real-time, now used daily by executive leadership.",
    techStack: ["React", "Node.js", "MongoDB", "Redis", "D3.js", "WebSocket"],
    businessFrameworks: ["KPI Definition", "Stakeholder Analysis"],
    metrics: {
      users: "5 departments",
      performance: "100/100",
      uptime: "99.9%",
      loadTime: "< 1.2s"
    },
    links: {
      github: "https://github.com/alexjohnson/analytics-dashboard",
      demo: "https://dashboard-demo.vercel.app"
    },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
  },
  {
    id: 3,
    name: "Market Entry Strategy: Southeast Asia Expansion",
    type: "business",
    featured: false,
    shortDescription: "Comprehensive market analysis and go-to-market strategy for fintech expansion",
    problem: "A fintech startup needed to identify optimal markets and entry strategies for Southeast Asian expansion.",
    solution: "Conducted comprehensive market analysis using Porter's Five Forces and TAM/SAM/SOM frameworks, combined with quantitative data modeling to evaluate market potential and entry costs.",
    outcome: "Recommended Vietnam and Philippines as priority markets with a partnership strategy projected to reduce entry costs by 40%, adopted by client for 2024 roadmap.",
    role: "Strategy Consultant (Team Lead)",
    technicalActions: [
      "Built financial models in Excel with sensitivity analysis",
      "Conducted quantitative market sizing using Python data analysis",
      "Created Tableau dashboards for competitive landscape visualization"
    ],
    businessImpact: [
      "Recommended Vietnam and Philippines as priority markets based on TAM analysis",
      "Identified partnership strategy projected to reduce market entry costs by 40%",
      "Presented to client executives, strategy adopted for 2024 roadmap",
      "Won 2nd place in university case competition"
    ],
    integratorNarrative: "Led a team to analyze Southeast Asian fintech markets using quantitative market sizing and financial modeling. Our data-driven recommendation of Vietnam and Philippines as priority markets, with a partnership-first strategy, was adopted by the client and projected to save 40% on entry costs.",
    techStack: ["Python", "Excel", "Tableau", "SQL"],
    businessFrameworks: ["Porter's Five Forces", "TAM/SAM/SOM", "PESTEL Analysis", "Partnership Strategy"],
    metrics: {
      impact: "40% cost reduction",
      conversion: "Strategy adopted",
      performance: "2nd place"
    },
    links: {
      deck: "https://slides.com/alexjohnson/sea-expansion"
    },
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=500&fit=crop"
  },
  {
    id: 4,
    name: "Microservices E-Commerce Platform",
    type: "technical",
    featured: false,
    shortDescription: "Scalable e-commerce backend built with microservices architecture",
    problem: "Needed to demonstrate enterprise-level system design skills with a production-ready architecture.",
    solution: "Designed and implemented a microservices architecture with event-driven communication, containerization, and orchestration to create a scalable, maintainable e-commerce platform.",
    outcome: "Achieved 99.9% uptime with 10,000 concurrent users, enabling horizontal scaling for business growth and reducing deployment risk through independent service updates.",
    role: "Backend Developer",
    technicalActions: [
      "Designed microservices architecture with 6 independent services",
      "Implemented event-driven communication using RabbitMQ",
      "Built authentication service with JWT and OAuth2.0",
      "Containerized all services with Docker and orchestrated with Kubernetes",
      "Achieved 99.9% uptime in load testing with 10,000 concurrent users"
    ],
    businessImpact: [
      "Architecture supports horizontal scaling for business growth",
      "Reduced deployment risk through independent service updates",
      "Documentation enables team onboarding in under a week"
    ],
    integratorNarrative: "Built a production-ready microservices e-commerce platform to demonstrate enterprise architecture skills. The system handles 10,000 concurrent users with 99.9% uptime, featuring independent scaling capabilities that support business growth without architectural rewrites.",
    techStack: ["Go", "Python", "RabbitMQ", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
    businessFrameworks: ["Scalability Planning", "Risk Mitigation"],
    metrics: {
      users: "10,000+",
      performance: "99.9%",
      uptime: "99.9%",
      loadTime: "< 200ms"
    },
    links: {
      github: "https://github.com/alexjohnson/ecommerce-microservices"
    },
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop"
  },
  {
    id: 5,
    name: "Product Launch Financial Model",
    type: "business",
    featured: false,
    shortDescription: "Comprehensive financial model for B2B SaaS product launch decision",
    problem: "Leadership needed data-driven justification for a $2M product development investment.",
    solution: "Developed a comprehensive financial model combining DCF valuation with Monte Carlo risk simulation to evaluate investment returns under multiple scenarios and identify key assumptions.",
    outcome: "Projected 34% IRR with 18-month payback period, identified critical assumptions requiring validation, and secured board approval for phased investment approach.",
    role: "Financial Analyst",
    technicalActions: [
      "Built 5-year DCF model with multiple revenue scenarios",
      "Conducted Monte Carlo simulation for risk assessment using Python",
      "Created sensitivity analysis dashboard in Excel"
    ],
    businessImpact: [
      "Model projected IRR of 34% with 18-month payback period",
      "Identified key assumptions requiring validation before investment",
      "Recommendations led to phased investment approach reducing initial risk",
      "Presented to board of directors, securing project approval"
    ],
    integratorNarrative: "Developed a comprehensive financial model combining DCF analysis with Monte Carlo risk simulation to evaluate a $2M product investment. The analysis revealed a 34% IRR potential while identifying critical assumptions, leading to a board-approved phased investment strategy.",
    techStack: ["Excel", "Python", "PowerBI"],
    businessFrameworks: ["DCF Valuation", "Monte Carlo Simulation", "Sensitivity Analysis", "Investment Committee Presentation"],
    metrics: {
      impact: "34% IRR",
      conversion: "Board approved",
      performance: "$2M investment"
    },
    links: {
      deck: "https://slides.com/alexjohnson/product-launch-model"
    },
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop"
  }
];

export const skills = {
  technical: {
    programming: ["Python", "JavaScript", "Go", "SQL", "R"],
    frameworks: ["React", "Node.js", "FastAPI", "TensorFlow", "PyTorch"],
    databases: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
    cloud: ["AWS", "GCP", "Docker", "Kubernetes"],
    tools: ["Git", "Linux", "CI/CD", "Jupyter"]
  },
  business: {
    analysis: ["Financial Modeling", "Market Sizing", "Competitive Analysis", "Due Diligence"],
    strategy: ["Go-to-Market Strategy", "Product Strategy", "Business Development"],
    frameworks: ["Porter's Five Forces", "SWOT", "PESTEL", "Blue Ocean Strategy"],
    communication: ["Executive Presentations", "Stakeholder Management", "Cross-functional Leadership"]
  },
  tools: {
    dataViz: ["Tableau", "PowerBI", "D3.js", "Matplotlib"],
    productivity: ["Jira", "Confluence", "Notion", "Figma"],
    analytics: ["Google Analytics", "Mixpanel", "Amplitude"]
  }
};

export const testimonials = [
  {
    id: 1,
    quote: "Alex demonstrates a rare ability to translate complex technical concepts into actionable business insights. Their work on the churn prediction project showed exceptional analytical rigor combined with strategic thinking.",
    author: "Dr. Sarah Chen",
    title: "Professor of Computer Science",
    organization: "Stanford University",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    quote: "One of the strongest analytical minds I've mentored. Alex's ability to build financial models while understanding the technical feasibility of solutions made them invaluable in our consulting projects.",
    author: "Michael Torres",
    title: "Adjunct Professor, Strategy",
    organization: "Kellogg School of Management",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    quote: "Alex led our case competition team to a winning position by combining data-driven analysis with compelling storytelling. A true hybrid thinker who bridges the gap between engineering and business.",
    author: "Jennifer Park",
    title: "Case Competition Coach",
    organization: "MBA Program",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

export const education = [
  {
    degree: "Master of Business Administration (MBA)",
    school: "Kellogg School of Management",
    year: "2024",
    highlights: ["Strategy & Finance concentration", "Case Competition Winner"]
  },
  {
    degree: "Master of Science in Computer Science",
    school: "Stanford University",
    year: "2023",
    highlights: ["Machine Learning specialization", "3.9 GPA"]
  },
  {
    degree: "Bachelor of Technology in Computer Science",
    school: "Indian Institute of Technology",
    year: "2021",
    highlights: ["First Class with Distinction"]
  }
];

export const experience = [
  {
    title: "Product Strategy Intern",
    company: "Tech Startup (Stealth)",
    period: "Summer 2023",
    description: "Led market analysis for new product line, built financial models for investment decisions."
  },
  {
    title: "Software Engineering Intern",
    company: "Google",
    period: "Summer 2022",
    description: "Developed microservices for cloud infrastructure team, improved system reliability by 15%."
  }
];

export const pathwayDescriptions = {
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