export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshot?: string;
  features: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Achievement {
  title: string;
  issuer: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  aboutText: string;
  stats: { label: string; value: string }[];
  skillCategories: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
  achievements: Achievement[];
  socials: {
    email: string;
    github: string;
    linkedin: string;
  };
}

export const portfolioData: PortfolioData = {
  name: "Siva Sai Smaran",
  role: "Building AI Agents, RAG Systems & Production-Ready AI Applications",
  tagline: "I build autonomous AI agents, context-aware RAG systems, and robust full-stack applications that connect LLMs to production-scale user environments.",
  bio: "",
  aboutText: "My focus is on transforming complex language models into robust, autonomous workflows that solve real business problems. From optimizing retrieval context to orchestrating multi-agent systems, I design systems that reason, search, and execute tasks reliably. Previously, as an AI Intern at VISWAM.AI, I collaborated on Meta-partnered initiatives to enhance native language LLMs. I am dedicated to bridging engineering gaps, building software that behaves predictably, scales efficiently, and delivers intuitive user experiences.",
  stats: [
    { label: "Public Repositories", value: "15+" },
    { label: "Featured Case Studies", value: "3" },
    { label: "Live Production Deploys", value: "2" },
    { label: "Multilingual Tokens Processed", value: "50K+" }
  ],
  skillCategories: [
    {
      title: "Agentic AI & LLMs",
      skills: ["LangGraph / LangChain", "Multi-Agent Systems", "Retrieval-Augmented Generation (RAG)", "Vector Databases (Qdrant, ChromaDB)", "Semantic Search & BM25", "PyTorch", "Prompt Engineering"]
    },
    {
      title: "Core Languages",
      skills: ["Python (Core & AI)", "TypeScript", "JavaScript (ES6+)", "SQL (PostgreSQL/NoSQL)", "Java", "Bash & Shell Scripting", "HTML5 & CSS3"]
    },
    {
      title: "Web & API Architecture",
      skills: ["Next.js (App Router)", "React.js", "FastAPI", "Express.js", "Tailwind CSS & Shadcn UI", "Node.js", "RESTful APIs"]
    },
    {
      title: "Cloud & Infrastructure",
      skills: ["Google Cloud Platform (GCP)", "Vertex AI / Model Registry", "Gemini API", "Docker Containerization", "Git & GitHub CI/CD Actions", "PostgreSQL & pgvector", "MongoDB", "Vercel & Railway"]
    }
  ],
  projects: [
    {
      title: "AgentOS",
      description: "An enterprise-grade orchestration workspace coordinating multi-agent systems via LangGraph to parse, execute RAG chats, and perform codebase analysis over imported GitHub repositories.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Gemini", "Qdrant Cloud", "LangGraph", "Clerk"],
      liveUrl: "https://agent-os-seven-theta.vercel.app/",
      githubUrl: "https://github.com/Smaran1202/Agent-OS",
      screenshot: "/agentos-screenshot.png",
      features: [
        "Architected a LangGraph multi-agent system combining Planner, Researcher, and Reporter agents with dynamic routing",
        "Designed a hybrid retrieval pipeline combining Qdrant Cloud dense embeddings and BM25 sparse lexical indexing",
        "Implemented secure repository integrations supporting chunked code parsing and source-backed citation maps",
        "Built an interactive real-time run execution timeline logs module to visually trace agent reasoning paths"
      ]
    },
    {
      title: "DocIntel",
      description: "A multi-cloud SaaS AI document intelligence platform utilizing advanced OCR pipelines and semantic search to extract risk vectors and generate contextual analyses.",
      tags: ["React.js", "FastAPI", "PostgreSQL", "ChromaDB", "Google Gemini", "JWT", "Tesseract OCR", "SQLAlchemy"],
      liveUrl: "https://doc-intel-olive.vercel.app/",
      githubUrl: "https://github.com/Smaran1202/DocIntel",
      screenshot: "/docintel-screenshot.png",
      features: [
        "Built high-throughput document ingestion workers using FastAPI and PostgreSQL with schema-level tenant isolation",
        "Integrated Tesseract OCR with adaptive image preprocessing to ingest and structure scan-heavy PDF and DOCX formats",
        "Developed a custom Chunk-and-Refine text splitting algorithm, yielding a 35% improvement in semantic search precision",
        "Engineered secure JWT-based stateless authentication with strict multi-user document sandboxing"
      ]
    },
    {
      title: "LivingArchitecture",
      description: "A self-hosted tool that tracks how a codebase's architecture evolves over time, turning raw commit history into an interactive, explorable timeline of diagrams.",
      tags: ["Next.js", "TypeScript", "FastAPI", "LangGraph", "Gemini", "Qdrant", "PostgreSQL", "Mermaid"],
      githubUrl: "https://github.com/Smaran1202/LivingArchitecture",
      features: [
        "Built a GitHub ingestion pipeline using webhooks and polling to continuously fetch commit history",
        "Designed a LangGraph agent that classifies file-level changes as structural or cosmetic using RAG context over Gemini embeddings stored in Qdrant",
        "Generated valid Mermaid architecture diagrams via LLM-driven node operations to visualize codebase structure at any commit",
        "Built an interactive timeline UI to scrub through architecture snapshots, verified against manual review with 100% PR-level agreement across 20 commits"
      ]
    }
  ],
  experiences: [
    {
      role: "AI Intern",
      company: "VISWAM.AI (Partnership with Meta, IIIT Hyderabad, Swecha Telangana)",
      period: "June 2025 - July 2025",
      description: [
        "Contributed to Meta-partnered multilingual AI initiatives, preprocessing and aligning over 50,000 native-language text tokens for LLM pre-training.",
        "Designed custom prompt templates and evaluation frameworks, improving translation accuracy and intent parsing across regional dialects by 22%.",
        "Configured and ran automated pipeline evaluations on Vertex AI to benchmark model latency, throughput, and cross-lingual performance.",
        "Collaborated with engineers from Swecha Telangana and IIIT Hyderabad to integrate responsible AI data filters, mitigating hate-speech and toxic outputs."
      ]
    }
  ],
  achievements: [
    { title: "National AI/ML Hackathon Participant", issuer: "IIT Hyderabad, AVEVA (YUVAAN)" },
    { title: "Deloitte Data Analytics Job Simulation", issuer: "Forage" },
    { title: "Python for Data Professionals: Beginner to Advanced", issuer: "Codebasics" },
    { title: "MERN Full Stack Development", issuer: "Blackbucks" }
  ],
  socials: {
    email: "smaran1244@gmail.com",
    github: "https://github.com/Smaran1202",
    linkedin: "https://www.linkedin.com/in/smaran-pidathala/"
  }
};

