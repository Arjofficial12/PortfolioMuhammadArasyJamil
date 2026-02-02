import React from 'react';
import { Brain, Code, Cloud, LineChart, Globe, ShieldCheck } from 'lucide-react';
import { ExperienceItem, ProjectItem, SkillCategory, CertificationItem, EducationItem, TestimonialItem, BlogPostItem } from './types';

export const PROFILE = {
  name: "Muhammad Arasy Jamil",
  role: "AI Engineer | Full Stack Developer | Tech Entrepreneur",
  email: "arasyjamilmuhammad@gmail.com",
  phone: "082170774189",
  linkedin: "https://www.linkedin.com/in/muhammad-arasy-jamil-59418b253/",
  location: "West Sumatra, Indonesia",
  about: `Informatics Engineering Student & Tech Entrepreneur specializing in Digital Economics and Artificial Intelligence. I bridge advanced AI Engineering with deep Financial Market Analysis. Currently serving as a National Appointee (SK Pusat) for the Ministry of Investment (BKPM) and the Ministry of Religious Affairs (BPJPH), managing high-stakes validation for thousands of certifications. Head of Dicoding Community Network, leading strategic technology roadmaps.`
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "arj",
    role: "Lead AI Engineer & Full Stack Developer",
    company: "ArjCreative Studio",
    location: "Padang, West Sumatra",
    period: "Feb 2023 – Present",
    type: "Founder / Lead",
    description: [
      "Architected and coded the entire pipeline from Machine Learning models (Python) to production-ready user interfaces on Web (Next.js) and Mobile (Flutter).",
      "Developed robust APIs using FastAPI to serve RAG & Agentic AI inference models directly into production environments.",
      "Built responsive dashboards for financial analytics and cross-platform mobile apps, ensuring seamless UX for complex AI features.",
      "Designed automated pipelines for structured and unstructured financial data ingestion to feed high-quality inputs for prediction models."
    ]
  },
  {
    id: "vixel",
    role: "Founder, Game Director & Lead Developer",
    company: "Vixelworks Studio",
    location: "Remote / Global",
    period: "Jul 2025 – Present",
    type: "Founder",
    description: [
      "Built and currently directing a multidisciplinary team of 12+ specialists across Creative, Engineering, and Public Relations divisions.",
      "Collaborated directly with the University Rector to execute the 'Virtual Independence Day' mega-event, engaging thousands of participants.",
      "Capitalized on Roblox ecosystem growth to launch a studio addressing demand for immersive virtual experiences.",
      "Leading strategic R&D migration from proprietary engines (Lua) to Unity/Unreal Engine 5 for high-fidelity development."
    ]
  },
  {
    id: "bkpm",
    role: "Business Licensing & Compliance Analyst",
    company: "Ministry of Investment / BKPM",
    location: "West Sumatra (National Appointment)",
    period: "Nov 2022 – Present",
    type: "National Appointee (SK Pusat)",
    description: [
      "Appointed via National Decree (SK Pusat) to oversee investment compliance and OSS implementation across West Sumatra.",
      "Successfully validated over 3,000 Business Identification Numbers (NIB), serving as a key driver for regional economic formalization.",
      "Conducted rigorous province-wide field audits to all districts, ensuring strict regulatory adherence for Risk-Based Licensing (OSS-RBA).",
      "Delivered regulatory guidance to MSMEs & Corporations, significantly increasing regional understanding of compliance frameworks."
    ]
  },
  {
    id: "kemenag",
    role: "Halal Certification Surveyor & Analyst",
    company: "Ministry of Religious Affairs",
    location: "West Sumatra (National Appointee)",
    period: "Mar 2023 – Present",
    type: "National Appointee (SK Pusat)",
    description: [
      "Facilitated the issuance of 3,000+ Official Halal Certificates through rigorous verification and SIHALAL system entry.",
      "Entrusted to execute specialized hygiene & halal surveys for the 'Makan Bergizi Gratis' (MBG) program kitchens.",
      "Conducted on-site surveys for diverse entities ranging from Micro-Enterprises to Large Corporations.",
      "Provided extensive public education to business owners, significantly improving regional literacy on Halal standards."
    ]
  },
  {
    id: "independent",
    role: "Independent Financial Market Analyst",
    company: "Self-Driven Learning & Practice",
    location: "Global Markets",
    period: "Sep 2019 – Present",
    type: "Research",
    description: [
      "6+ years of independent research tracking real-time price movements in global stocks, cryptocurrencies, and commodities.",
      "Synthesized geopolitical data to develop 'Garuda Sentinel' (Inflation EWS), bridging economic theory with AI execution.",
      "Regularly assesses 'ripple effects' of global conflicts and policy shifts on market volatility and regional stability.",
      "Conducts rigorous technical and fundamental analysis to model market cycles and portfolio diversification strategies."
    ]
  },
  {
    id: "freelance",
    role: "Full Stack Developer & AI Consultant",
    company: "Freelance Professional",
    location: "Remote",
    period: "Feb 2019 – Present",
    type: "Consulting",
    description: [
      "Delivered end-to-end web, mobile, and AI architectures for a diverse client portfolio in Fintech and Digital Services.",
      "Engineered practical Machine Learning and Generative AI components for financial analytics prototypes.",
      "Independently managed complete software lifecycles from requirements gathering to deployment.",
      "Acted as technical consultant translating complex business needs into actionable technical specifications."
    ]
  },
  {
    id: "garuda",
    role: "IT Support & Full Stack Developer (Intern)",
    company: "PT. Garuda Cyber Indonesia",
    location: "Pekanbaru City",
    period: "Jul 2022 – Dec 2022",
    type: "Internship",
    description: [
      "Designed and built a capstone project combining Web System (CodeIgniter) and Mobile Application (React Native).",
      "Conducted direct field marketing to MSMEs and Universities, effectively communicating technical value.",
      "Provided critical technical support ensuring zero downtime in daily operations.",
      "Trusted to onboard and train new interns on company workflows and protocols."
    ]
  }
];

export const COMMUNITY_DATA: ExperienceItem[] = [
  {
    id: "dicoding-builder",
    role: "Tech Ecosystem & Education Community Builder",
    company: "Dicoding Indonesia",
    location: "National Selection",
    period: "Nov 2025 – Present",
    type: "National Selection (Batch 2)",
    description: [
      "Selected as 1 of 223 builders nationwide (out of thousands of applicants) recognized for technical excellence.",
      "Conducted technical reviews of coding assignments for thousands of developer learners, ensuring high accuracy.",
      "Provided structured, high-level feedback to optimize learner comprehension in AI and Software Development tracks."
    ]
  },
  {
    id: "dicoding-head",
    role: "Head of Community / Campus Lead",
    company: "Dicoding Community Network",
    location: "Universitas Putra Indonesia YPTK",
    period: "Nov 2025 – Present",
    type: "Leadership",
    description: [
      "Orchestrated the tech community roadmap driving developer engagement and ecosystem growth.",
      "Curated and executed technical workshops (AI & Web Dev) bridging academic theory and industry demands.",
      "Mentored junior members, successfully preparing them to compete in national-level coding challenges."
    ]
  },
  {
    id: "paragon",
    role: "Future Leader & Innovation Program Member",
    company: "Paragon Corp (Novo Club)",
    location: "Indonesia",
    period: "Active Member",
    type: "Development",
    description: [
      "Selected for exclusive student development ecosystem focused on leadership and corporate innovation culture.",
      "Developing complex problem-solving skills and collaborative project management for professional consultancy."
    ]
  },
  {
    id: "gdgoc",
    role: "Active Member (Cross-Campus Network)",
    company: "Google Developer Groups on Campus",
    location: "BINUS Bandung",
    period: "Nov 2023 – Present",
    type: "Community",
    description: [
      "Engaged in cross-institutional knowledge exchange focusing on Enterprise AI and Cloud Computing trends.",
      "Collaborating with developers to explore scalable tech solutions."
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sentinel",
    title: "Garuda Sentinel",
    subtitle: "Macroeconomic Inflation EWS",
    techStack: ["Python", "Time-Series Forecasting", "Streamlit"],
    description: "A predictive analytics engine monitoring regional inflation trends and volatile economic indicators to support strategic policy decision-making.",
    status: "Functional Prototype",
    details: {
      challenge: "Regional inflation data is often fragmented and delayed, making it difficult for policymakers to respond proactively to economic shifts.",
      solution: "Engineered a time-series forecasting model that aggregates real-time commodities data to simulate Bank Indonesia's inflation framework.",
      features: [
        "Real-time Data Ingestion Pipeline",
        "SARIMA/Prophet Model Integration",
        "Interactive Policymaker Dashboard",
        "Automated PDF Report Generation"
      ]
    }
  },
  {
    id: "garuda-ai",
    title: "Garuda-AI",
    subtitle: "Financial Fraud Intelligence",
    techStack: ["Scikit-learn", "Streamlit", "Python"],
    description: "High-precision fraud detection system tailored for Fintech & AML (Anti-Money Laundering) compliance utilizing 65+ distinct transaction features.",
    status: "MVP",
    details: {
      challenge: "Digital transaction volume is exploding, and traditional rule-based systems generate too many false positives.",
      solution: "Developed an anomaly detection system using Random Forest and Isolation Forest algorithms to score transaction risk in milliseconds.",
      features: [
        "Real-time Transaction Scoring API",
        "65+ Feature Vector Analysis",
        "Explainable AI (SHAP Values)",
        "Compliance Reporting Module"
      ]
    }
  },
  {
    id: "rag",
    title: "Multimodal RAG AI",
    subtitle: "Financial Compliance System",
    techStack: ["LLM", "Vector DB", "OCR", "Generative AI"],
    description: "Built a 'Regulator-Grade' Explainable AI system capable of extracting and synthesizing actionable insights from complex Indonesian financial documents.",
    status: "Advanced Prototype",
    details: {
      challenge: "Financial audits involve manually reviewing thousands of unstructured PDF documents and scanned images.",
      solution: "Implemented a Retrieval-Augmented Generation (RAG) pipeline with OCR to ingest, index, and query complex financial archives.",
      features: [
        "Optical Character Recognition (OCR) for Scans",
        "Vector Embeddings for Semantic Search",
        "Citation-Backed Answers",
        "Multi-Document Synthesis"
      ]
    }
  },
  {
    id: "crypto",
    title: "CryptoAI V2",
    subtitle: "Autonomous Trading Engine",
    techStack: ["Agentic AI", "Tool-Calling", "Auto-Risk Mgmt"],
    description: "Designed a sophisticated multi-agent architecture where AI agents autonomously execute market analysis, risk assessment, and portfolio management.",
    status: "System Architecture",
    details: {
      challenge: "Crypto markets move 24/7, making human monitoring impossible without emotional bias.",
      solution: "Designed an Agentic AI system where different 'agents' (Analyst, Trader, Risk Manager) debate and execute trades autonomously.",
      features: [
        "Multi-Agent Debate Protocol",
        "Real-time Sentiment Analysis",
        "Automated Stop-Loss Execution",
        "Portfolio Rebalancing Logic"
      ]
    }
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: ["Deep Learning (ANN)", "NLP", "Generative AI", "RAG", "Agentic AI", "Prompt Engineering", "TensorFlow", "Scikit-learn"]
  },
  {
    category: "Full Stack Development",
    skills: ["Next.js", "React", "Flutter (Dart)", "TypeScript", "FastAPI", "Node.js", "Python", "Laravel"]
  },
  {
    category: "Cloud & DevOps",
    skills: ["Google Cloud (GCP)", "AWS", "Azure", "Docker", "Vercel", "PostgreSQL", "Firebase"]
  },
  {
    category: "Domain Expertise",
    skills: ["Fintech & Fraud Detection", "Macro-Economic Analysis", "Public Policy Support", "Game Development", "Risk Management"]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  { id: "ibm", issuer: "IBM", name: "Enterprise AI & Data Science Practitioner" },
  { id: "gcp", issuer: "Google Cloud", name: "Cloud Infrastructure & Data Engineering" },
  { id: "aws", issuer: "AWS", name: "Cloud Solutions Architecture & Serverless" },
  { id: "dbs", issuer: "DBS Bank", name: "Financial Literacy & Fintech Program" },
  { id: "ms", issuer: "Microsoft", name: "Azure Generative AI & Fabric Analytics" },
  { id: "dicoding", issuer: "Dicoding", name: "Machine Learning & TensorFlow Developer" }
];

export const EDUCATION: EducationItem = {
  institution: "Universitas Putra Indonesia YPTK Padang",
  degree: "Bachelor of Computer Science (Informatics Engineering)",
  period: "2023 – Present (Exp. 2027)",
  details: [
    "Specialization in Artificial Intelligence.",
    "Project Lead for Campus Digitalization (Metaverse Project).",
    "Head of Dicoding Community Network.",
    "Active Member of Google Developer Groups on Campus (GDGOC)."
  ]
};

export const RADAR_DATA = [
  { subject: 'AI Engineering', A: 95, fullMark: 100 },
  { subject: 'Financial Analysis', A: 85, fullMark: 100 },
  { subject: 'Full Stack Dev', A: 90, fullMark: 100 },
  { subject: 'Cloud Arch', A: 75, fullMark: 100 },
  { subject: 'Leadership', A: 85, fullMark: 100 },
  { subject: 'Game Dev', A: 70, fullMark: 100 },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    name: "Regional Supervisor",
    role: "Head of Licensing",
    company: "Ministry of Investment (BKPM)",
    content: "Muhammad Arasy Jamil has shown exceptional diligence in Validating over 3,000 NIBs. His understanding of the OSS-RBA framework is invaluable to our regional operations."
  },
  {
    id: "2",
    name: "Program Director",
    role: "Education Lead",
    company: "Dicoding Indonesia",
    content: "As a Community Builder, Arasy doesn't just write code; he elevates the entire ecosystem. His ability to mentor junior developers and lead initiatives is top-tier."
  },
  {
    id: "3",
    name: "Senior Client",
    role: "CEO",
    company: "Fintech Startup",
    content: "The fraud detection system Arasy built wasn't just accurate; it was explainable. That difference allowed us to get regulatory approval much faster."
  }
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: "1",
    title: "The Future of RAG in Financial Auditing",
    excerpt: "How Retrieval-Augmented Generation is reducing audit times by 60% while maintaining regulator-grade accuracy.",
    date: "Oct 12, 2024",
    category: "AI & Finance",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Agentic AI: Beyond Chatbots",
    excerpt: "Moving from passive LLMs to active Agents that can execute trades and manage risk autonomously.",
    date: "Sep 28, 2024",
    category: "AI Engineering",
    readTime: "7 min read"
  },
  {
    id: "3",
    title: "Macro-Economic Indicators in Python",
    excerpt: "Building a custom inflation early warning system using open-source tools and public government data.",
    date: "Aug 15, 2024",
    category: "Data Science",
    readTime: "6 min read"
  }
];