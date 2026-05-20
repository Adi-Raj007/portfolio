export type RoleId = "backend" | "genai" | "analyst";

export type LogoId =
  | "api"
  | "communication"
  | "dashboard"
  | "deployment"
  | "eda"
  | "embeddings"
  | "etl"
  | "excel"
  | "fastapi"
  | "git"
  | "ingest"
  | "kpi"
  | "langchain"
  | "langgraph"
  | "llm"
  | "memory"
  | "mongodb"
  | "mysql"
  | "numpy"
  | "ownership"
  | "pandas"
  | "postman"
  | "problem-solving"
  | "prompt"
  | "python"
  | "rag"
  | "sql"
  | "structured-output"
  | "tool-call"
  | "transform"
  | "validate"
  | "vector-search"
  | "vscode"
  | "workflow"
  | "schedule"
  | "serve"
  | "chunk"
  | "embed"
  | "retrieve"
  | "route"
  | "respond"
  | "collect"
  | "profile"
  | "model-kpi"
  | "explain"
  | "visualize"
  | "report"
  | "certificate"
  | "file"
  | "image";

export type IconTag = {
  label: string;
  icon: LogoId;
};

export type BubbleNode = IconTag & {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  shape: 1 | 2 | 3 | 4 | 5;
  tone?: "accent" | "neutral" | "warm" | "bright";
};

export type OrbitPanelData = {
  eyebrow: string;
  title: string;
  description: string;
  footer: string;
  role: RoleId | "shared";
  nodes: BubbleNode[];
};

type RoleMode = {
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  accentLabel: string;
  chips: IconTag[];
  metrics: Array<{ value: string; label: string }>;
  palette: {
    primary: string;
    secondary: string;
    glow: string;
    warm: string;
  };
};

type Project = {
  title: string;
  type: string;
  summary: string;
  highlight: string;
  stack: IconTag[];
  outcome: string;
  liveLink?: string;
  repoLink?: string;
  priorities: Record<RoleId, number>;
};

type TimelineEntry = {
  title: string;
  company: string;
  period: string;
  body: string;
  bullets: string[];
};

type Certification = {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  assetPath?: string;
  assetType?: "pdf" | "image";
  link?: string;
};

export const portfolioMeta = {
  name: "Aditya Raj",
  title: "Data Analyst | Generative AI Developer | Python & Backend Engineer",
  summary:
    "Systems-minded engineer building live data products, automation pipelines, and LLM workflows that stay useful after the demo ends.",
  location: "Delhi, India",
  email: "subh7282@gmail.com",
  phone: "+91 82717 63379",
  website: "https://prepozone.com",
  github: "https://github.com/Adi-Raj007",
  resumePath: "/Aditya_Raj_Resume_ATS.pdf",
};

export const roleModes: Record<RoleId, RoleMode> = {
  backend: {
    label: "Backend Engineer",
    eyebrow: "Architecture Mode",
    headline: "Backend systems that move data cleanly and scale with intent.",
    summary:
      "FastAPI services, ETL jobs, data stores, and REST integrations designed as maintainable systems instead of one-off scripts.",
    accentLabel: "Service-first systems",
    chips: [
      { label: "Python", icon: "python" },
      { label: "FastAPI", icon: "fastapi" },
      { label: "MongoDB", icon: "mongodb" },
      { label: "MySQL", icon: "mysql" },
    ],
    metrics: [
      { value: "01", label: "live product shipped" },
      { value: "40%", label: "manual work reduced" },
      { value: "2x", label: "production databases used" },
    ],
    palette: {
      primary: "#64d8ff",
      secondary: "#7d8dff",
      glow: "#31b8ff",
      warm: "#ffa868",
    },
  },
  genai: {
    label: "GenAI Developer",
    eyebrow: "Reasoning Mode",
    headline: "LLM workflows that feel like products instead of fragile demos.",
    summary:
      "RAG pipelines, agentic flows, memory-aware orchestration, and structured outputs wrapped in APIs that teams can actually use.",
    accentLabel: "Model-aware systems",
    chips: [
      { label: "LangChain", icon: "langchain" },
      { label: "LangGraph", icon: "langgraph" },
      { label: "RAG", icon: "rag" },
      { label: "Embeddings", icon: "embeddings" },
    ],
    metrics: [
      { value: "RAG", label: "retrieval stack built" },
      { value: "Agents", label: "tool-driven flows" },
      { value: "API", label: "served by FastAPI" },
    ],
    palette: {
      primary: "#8ff2c8",
      secondary: "#4ad39e",
      glow: "#15d497",
      warm: "#d9ff87",
    },
  },
  analyst: {
    label: "Data Analyst",
    eyebrow: "Insight Mode",
    headline: "Messy data translated into repeatable reporting and usable decisions.",
    summary:
      "KPI tracking, data cleaning, exploratory analysis, and dashboard thinking shaped around business questions instead of raw tables.",
    accentLabel: "Decision systems",
    chips: [
      { label: "Pandas", icon: "pandas" },
      { label: "SQL", icon: "sql" },
      { label: "Dashboards", icon: "dashboard" },
      { label: "NumPy", icon: "numpy" },
    ],
    metrics: [
      { value: "KPI", label: "decision views built" },
      { value: "EDA", label: "analysis workflows shipped" },
      { value: "~40%", label: "processing time removed" },
    ],
    palette: {
      primary: "#ffc97a",
      secondary: "#ff9d61",
      glow: "#ffb458",
      warm: "#ffe28b",
    },
  },
};

export const projects: Project[] = [
  {
    title: "PrepOzone.com",
    type: "Live Product",
    summary:
      "A government jobs information platform aggregating updates across jobs, answer keys, admit cards, and results for Indian aspirants.",
    highlight:
      "Built independently end to end across backend architecture, database design, ETL ingestion, and AI-assisted features.",
    stack: [
      { label: "Python", icon: "python" },
      { label: "FastAPI", icon: "fastapi" },
      { label: "MongoDB", icon: "mongodb" },
      { label: "MySQL", icon: "mysql" },
      { label: "ETL", icon: "etl" },
      { label: "REST APIs", icon: "api" },
    ],
    outcome: "Demonstrates ownership from ingestion to deployment on a real public product.",
    liveLink: "https://prepozone.com",
    repoLink: "https://github.com/Adi-Raj007/GovRecruit-Intelligence-Platform",
    priorities: {
      backend: 3,
      genai: 2,
      analyst: 2,
    },
  },
  {
    title: "RAG-based Q&A System",
    type: "Generative AI",
    summary:
      "Retrieval pipeline using LangChain, vector storage, embeddings, search, and structured response handling through a FastAPI layer.",
    highlight:
      "Focused on document ingestion, retrieval quality, and turning language model output into a predictable service contract.",
    stack: [
      { label: "LangChain", icon: "langchain" },
      { label: "FastAPI", icon: "fastapi" },
      { label: "Embeddings", icon: "embeddings" },
      { label: "Vector Search", icon: "vector-search" },
      { label: "Structured Output", icon: "structured-output" },
    ],
    outcome: "Shows product-minded use of retrieval and API delivery rather than prompt demos.",
    repoLink: "https://github.com/Adi-Raj007/Langchain",
    priorities: {
      backend: 2,
      genai: 3,
      analyst: 1,
    },
  },
  {
    title: "Agentic AI Workflow",
    type: "Automation System",
    summary:
      "LangGraph-based workflow that routes multi-step tasks through tools, memory, conditional branching, and transformer-driven decisions.",
    highlight:
      "Built for orchestration, not novelty, with a focus on controllable multi-step execution.",
    stack: [
      { label: "LangGraph", icon: "langgraph" },
      { label: "LLMs", icon: "llm" },
      { label: "Prompt Engineering", icon: "prompt" },
      { label: "Tool Use", icon: "tool-call" },
      { label: "Memory", icon: "memory" },
    ],
    outcome: "Highlights system design around agent behavior and stateful automation.",
    repoLink: "https://github.com/Adi-Raj007/ai_ops_incident_agent",
    priorities: {
      backend: 2,
      genai: 3,
      analyst: 1,
    },
  },
  {
    title: "Predictive Analysis for Manufacturing Operations",
    type: "Data Analytics",
    summary:
      "Predictive analytics workflow for manufacturing downtime using supervised learning, API delivery, and operational data handling.",
    highlight:
      "Adds a stronger analyst-facing project to the portfolio with an applied ML and reporting angle instead of only backend and GenAI work.",
    stack: [
      { label: "Python", icon: "python" },
      { label: "Pandas", icon: "pandas" },
      { label: "NumPy", icon: "numpy" },
      { label: "SQL", icon: "sql" },
      { label: "REST APIs", icon: "api" },
    ],
    outcome:
      "Strengthens the data analyst mode with a project built around forecasting, operational signals, and API-backed predictions.",
    repoLink: "https://github.com/Adi-Raj007/Predictive_Analysis_Project",
    priorities: {
      backend: 1,
      genai: 1,
      analyst: 3,
    },
  },
];

export const techPanels: OrbitPanelData[] = [
  {
    eyebrow: "Stack Orbit",
    title: "Backend Surface",
    description:
      "The runtime layer I trust when the work needs durable APIs, clean data flow, and room to grow.",
    footer: "Clean interfaces, reliable ingestion, and room for future features.",
    role: "backend",
    nodes: [
      { label: "Python", icon: "python", x: 18, y: 22, size: 7.8, delay: 0, duration: 8.2, drift: 14, shape: 1, tone: "bright" },
      { label: "FastAPI", icon: "fastapi", x: 51, y: 16, size: 7.1, delay: 0.6, duration: 7.2, drift: 10, shape: 3, tone: "accent" },
      { label: "REST APIs", icon: "api", x: 80, y: 35, size: 6.5, delay: 0.2, duration: 7.8, drift: 12, shape: 4, tone: "neutral" },
      { label: "ETL", icon: "etl", x: 30, y: 54, size: 6.8, delay: 1.1, duration: 6.9, drift: 16, shape: 5, tone: "warm" },
      { label: "MySQL", icon: "mysql", x: 66, y: 59, size: 6.6, delay: 0.4, duration: 8.1, drift: 14, shape: 2, tone: "accent" },
      { label: "MongoDB", icon: "mongodb", x: 20, y: 80, size: 6.3, delay: 0.9, duration: 8.4, drift: 11, shape: 1, tone: "neutral" },
      { label: "Deploy", icon: "deployment", x: 78, y: 78, size: 6, delay: 1.4, duration: 7.1, drift: 13, shape: 3, tone: "bright" },
    ],
  },
  {
    eyebrow: "Stack Orbit",
    title: "GenAI Surface",
    description:
      "The reasoning layer for retrieval, tools, memory, and structured outputs that can survive real usage.",
    footer: "Use the role switcher to pull this layer into the front row.",
    role: "genai",
    nodes: [
      { label: "LangChain", icon: "langchain", x: 20, y: 22, size: 7.4, delay: 0.3, duration: 7.4, drift: 12, shape: 2, tone: "bright" },
      { label: "LangGraph", icon: "langgraph", x: 56, y: 16, size: 7.4, delay: 0.7, duration: 8.1, drift: 16, shape: 4, tone: "accent" },
      { label: "RAG", icon: "rag", x: 81, y: 37, size: 6.1, delay: 0.4, duration: 6.8, drift: 12, shape: 5, tone: "warm" },
      { label: "Embeddings", icon: "embeddings", x: 30, y: 50, size: 6.4, delay: 1.1, duration: 7.5, drift: 9, shape: 3, tone: "neutral" },
      { label: "Vector Search", icon: "vector-search", x: 64, y: 58, size: 6.7, delay: 0.9, duration: 7.8, drift: 12, shape: 1, tone: "accent" },
      { label: "Structured Output", icon: "structured-output", x: 18, y: 78, size: 6.2, delay: 0.2, duration: 8.3, drift: 13, shape: 4, tone: "neutral" },
      { label: "Tool Use", icon: "tool-call", x: 79, y: 79, size: 6, delay: 1.5, duration: 6.9, drift: 11, shape: 2, tone: "bright" },
    ],
  },
  {
    eyebrow: "Stack Orbit",
    title: "Analytics Surface",
    description:
      "The reporting and decision layer where raw data becomes KPIs, dashboards, and usable insight.",
    footer: "Designed for repeatable reporting instead of spreadsheet churn.",
    role: "analyst",
    nodes: [
      { label: "Pandas", icon: "pandas", x: 18, y: 20, size: 7.5, delay: 0.5, duration: 7.2, drift: 13, shape: 5, tone: "bright" },
      { label: "SQL", icon: "sql", x: 55, y: 18, size: 7.1, delay: 0.1, duration: 7.9, drift: 14, shape: 2, tone: "accent" },
      { label: "EDA", icon: "eda", x: 81, y: 37, size: 6, delay: 0.9, duration: 6.9, drift: 10, shape: 3, tone: "warm" },
      { label: "KPIs", icon: "kpi", x: 29, y: 48, size: 6.2, delay: 0.7, duration: 7.3, drift: 12, shape: 1, tone: "neutral" },
      { label: "Dashboards", icon: "dashboard", x: 63, y: 57, size: 6.9, delay: 1.3, duration: 8.2, drift: 15, shape: 4, tone: "accent" },
      { label: "NumPy", icon: "numpy", x: 18, y: 80, size: 6, delay: 0.2, duration: 8, drift: 12, shape: 2, tone: "neutral" },
      { label: "Excel", icon: "excel", x: 78, y: 79, size: 6, delay: 1, duration: 6.5, drift: 10, shape: 5, tone: "bright" },
    ],
  },
  {
    eyebrow: "Stack Orbit",
    title: "Delivery Surface",
    description:
      "Cross-functional tools and habits that keep shipping practical instead of overdesigned.",
    footer: "A shared layer that supports every mode without stealing the spotlight.",
    role: "shared",
    nodes: [
      { label: "Git", icon: "git", x: 18, y: 24, size: 6.1, delay: 0.3, duration: 7.6, drift: 10, shape: 3, tone: "bright" },
      { label: "Postman", icon: "postman", x: 54, y: 18, size: 6.6, delay: 0.8, duration: 6.9, drift: 12, shape: 5, tone: "accent" },
      { label: "VS Code", icon: "vscode", x: 81, y: 35, size: 6.2, delay: 0.2, duration: 7.4, drift: 12, shape: 1, tone: "neutral" },
      { label: "Ownership", icon: "ownership", x: 29, y: 49, size: 6.6, delay: 1.2, duration: 7.3, drift: 16, shape: 4, tone: "warm" },
      { label: "Communication", icon: "communication", x: 64, y: 58, size: 6.9, delay: 0.9, duration: 7.1, drift: 14, shape: 2, tone: "accent" },
      { label: "Problem Solving", icon: "problem-solving", x: 19, y: 79, size: 6.6, delay: 0.5, duration: 8.2, drift: 12, shape: 5, tone: "neutral" },
      { label: "Deploy", icon: "deployment", x: 78, y: 78, size: 5.9, delay: 1.4, duration: 6.5, drift: 11, shape: 3, tone: "bright" },
    ],
  },
];

export const buildModules: OrbitPanelData[] = [
  {
    eyebrow: "Module Layer",
    title: "Pipeline Core",
    description:
      "How I move from incoming sources to usable, validated, and automated data assets.",
    footer: "Useful for new job boards, reporting flows, and internal data operations.",
    role: "backend",
    nodes: [
      { label: "Ingest", icon: "ingest", x: 18, y: 22, size: 6.5, delay: 0, duration: 7.2, drift: 12, shape: 1, tone: "accent" },
      { label: "Clean", icon: "workflow", x: 57, y: 18, size: 6.1, delay: 1.1, duration: 6.4, drift: 10, shape: 4, tone: "bright" },
      { label: "Transform", icon: "transform", x: 81, y: 42, size: 6.3, delay: 0.7, duration: 7.5, drift: 14, shape: 2, tone: "warm" },
      { label: "Validate", icon: "validate", x: 28, y: 56, size: 6, delay: 0.3, duration: 6.9, drift: 12, shape: 3, tone: "neutral" },
      { label: "Schedule", icon: "schedule", x: 64, y: 65, size: 6.2, delay: 1.5, duration: 8, drift: 16, shape: 5, tone: "accent" },
      { label: "Serve", icon: "serve", x: 18, y: 79, size: 5.9, delay: 0.9, duration: 6.8, drift: 11, shape: 4, tone: "bright" },
    ],
  },
  {
    eyebrow: "Module Layer",
    title: "Reasoning Core",
    description:
      "A modular flow for retrieval, context management, and tool-backed decisions inside LLM applications.",
    footer: "Keeps GenAI work organized around controllable stages.",
    role: "genai",
    nodes: [
      { label: "Chunk", icon: "chunk", x: 17, y: 20, size: 6.1, delay: 0.4, duration: 7.2, drift: 9, shape: 2, tone: "neutral" },
      { label: "Embed", icon: "embed", x: 54, y: 17, size: 6.1, delay: 1.1, duration: 6.7, drift: 11, shape: 5, tone: "bright" },
      { label: "Retrieve", icon: "retrieve", x: 80, y: 36, size: 6.5, delay: 0.7, duration: 7.8, drift: 14, shape: 3, tone: "accent" },
      { label: "Route", icon: "route", x: 31, y: 52, size: 5.9, delay: 0.2, duration: 6.3, drift: 10, shape: 1, tone: "warm" },
      { label: "Tool Call", icon: "tool-call", x: 62, y: 61, size: 6.2, delay: 1.5, duration: 7.4, drift: 13, shape: 4, tone: "accent" },
      { label: "Respond", icon: "respond", x: 21, y: 79, size: 6, delay: 0.9, duration: 6.9, drift: 11, shape: 2, tone: "bright" },
    ],
  },
  {
    eyebrow: "Module Layer",
    title: "Insight Core",
    description:
      "A decision layer for KPI monitoring, exploratory analysis, stakeholder-ready dashboards, and recurring reports.",
    footer: "Built to reduce repeated manual analysis as the data grows.",
    role: "analyst",
    nodes: [
      { label: "Collect", icon: "collect", x: 17, y: 18, size: 6.2, delay: 0.2, duration: 7, drift: 11, shape: 5, tone: "neutral" },
      { label: "Profile", icon: "profile", x: 53, y: 17, size: 6, delay: 0.9, duration: 6.5, drift: 10, shape: 3, tone: "bright" },
      { label: "Model KPIs", icon: "model-kpi", x: 79, y: 38, size: 6.5, delay: 1.4, duration: 7.8, drift: 15, shape: 1, tone: "accent" },
      { label: "Explain", icon: "explain", x: 30, y: 53, size: 5.9, delay: 0.5, duration: 6.2, drift: 12, shape: 4, tone: "warm" },
      { label: "Visualize", icon: "visualize", x: 61, y: 63, size: 6.4, delay: 1.1, duration: 7.4, drift: 14, shape: 2, tone: "accent" },
      { label: "Report", icon: "report", x: 19, y: 80, size: 5.8, delay: 0.8, duration: 6.9, drift: 10, shape: 5, tone: "bright" },
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    title: "Data Analyst Intern",
    company: "Surepass Technologies",
    period: "15 Jan 2025 - 05 May 2025",
    body:
      "Worked on data reporting, automation, and API-connected workflows that supported internal business decision-making.",
    bullets: [
      "Created repeatable ETL flows with Python, Pandas, and SQL for cleaner reporting.",
      "Reduced manual processing effort by around 40% through workflow automation.",
      "Connected backend data services with internal workflows to make delivery faster and easier to track.",
    ],
  },
  {
    title: "Data Science Intern",
    company: "LetsGrowMore",
    period: "June 2024 - August 2024",
    body:
      "Worked on classification models, exploratory analysis, and weekly reporting with real-world datasets.",
    bullets: [
      "Built machine learning classification models with Scikit-learn, Pandas, and NumPy.",
      "Performed feature engineering and EDA for better model and reporting outcomes.",
      "Presented findings through recurring visualization reports.",
    ],
  },
  {
    title: "B.Tech Computer Science",
    company: "Central University of Haryana",
    period: "2021 - 2025",
    body:
      "Academic base in programming, data systems, and machine learning that now feeds into production-minded portfolio work.",
    bullets: [
      "Focused on data analytics, machine learning, and software engineering foundations.",
      "Built toward a practical skill set spanning backend, data, and AI workflows.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    title: "Introduction to Cybersecurity Essentials",
    issuer: "IBM | Coursera",
    date: "February 7, 2026",
    detail: "Verified Coursera completion certificate.",
    assetPath: "/certificates/introduction-to-cybersecurity-essentials.pdf",
    assetType: "pdf",
    link: "https://coursera.org/verify/FP27XGYFAJCE",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI, Stanford University | Coursera",
    date: "September 23, 2023",
    detail: "Verified Coursera completion certificate.",
    assetPath: "/certificates/supervised-machine-learning-regression-classification.pdf",
    assetType: "pdf",
    link: "https://coursera.org/verify/KVG77H2SMCT3",
  },
  {
    title: "Basic Python Programming and its Application in Finance",
    issuer: "SWAYAM | JAIN (Deemed-to-be University), Bengaluru",
    date: "Issued January 31, 2026",
    detail: "Consolidated score: 83.2%.",
    assetPath: "/certificates/basic-python-programming-application-finance.pdf",
    assetType: "pdf",
    link: "https://swayam.gov.in/",
  },
];
