const env = import.meta.env;

export const personal = {
  name: "Mayank Bansal",
  role: "Senior Software Engineer",
  company: "Nucleus Software Exports Ltd.",
  location: "Noida, India",
  email:      env.VITE_EMAIL      || "bansalmk24@gmail.com",
  phone:      env.VITE_PHONE      || "+91-9636993445",
  github:     env.VITE_GITHUB     || "https://github.com/Mayank-Bansal24",
  linkedin:   env.VITE_LINKEDIN   || "https://www.linkedin.com/in/mayank-bansal-395067228/",
  codeforces: env.VITE_CODEFORCES || "https://codeforces.com/profile/Mayank_Bansal",
  summary: "Senior Software Engineer at Nucleus Software with 2 years of experience building production AI platforms, streaming data lakehouses, and distributed backend systems for the financial services domain.",
  typewriterWords: [
    "production AI platforms.",
    "streaming data lakehouses.",
    "multi-agent LLM systems.",
    "event-driven microservices.",
    "low-code integration engines.",
    "distributed financial systems.",
  ],
};

export const education = {
  institution: "Indian Institute of Technology, Mandi",
  location: "Himachal Pradesh, India",
  degree: "B.Tech, Computer Science and Engineering",
  minor: "Minor in Management",
  cgpa: "8.17",
  period: "August 2020 — June 2024",
};

export const stats = [
  { value: 99.7, unit: "%",  label: "Integration Time Reduction", detail: "60 days → under 3 hours",      decimals: 1 },
  { value: 1500, unit: "+",  label: "Platform Users",             detail: "Multi-Agent AI · 99% uptime",  decimals: 0 },
  { value: 25,   unit: "%",  label: "Latency Reduction",          detail: "Kafka event-driven arch.",      decimals: 0 },
  { value: 90,   unit: "%+", label: "Faster Client Onboarding",   detail: "Low-code platform impact",      decimals: 0 },
];

export const experience = [
  {
    id: "nucleus",
    role: "Senior Software Engineer",
    company: "Nucleus Software Exports Ltd.",
    companyUrl: env.VITE_NUCLEUS_LINKEDIN || "https://in.linkedin.com/company/nucleus-software-exports-limited",
    period: "July 2024 — Present",
    current: true,
    badgeChar: "N",
    badgeClass: "nucleus",
    items: [
      {
        title: "End-to-End CDC Architecture & Data Handling (Oracle → DMS → Kafka → StarRocks)",
        desc: "Architected a high-throughput streaming CDC ingestion pipeline streaming enterprise Oracle transactions through AWS DMS and Kafka into StarRocks OLAP tables. Ingested micro-batches of up to 50 MB / 50,000 records across 10 concurrent worker threads, routing events via primary-key hashing and parsing microsecond commit timestamps (dms_seq) with StarRocks merge_condition to guarantee deterministic row ordering and prevent stale-data overwrites. Eliminated 100% of read/lock contention on source Oracle OLTP database by offloading CDC to asynchronous log-reading; engineered an unconditional fail-fast concurrency model with atomic Kafka checkpointing for strict at-least-once delivery with 0 offset drift.",
        tags: ["Oracle", "AWS DMS", "Kafka", "StarRocks", "CDC", "OLAP"],
      },
      {
        title: "Production 7-Node LangGraph Multi-Agent AI Platform",
        desc: "Designed and shipped a 7-node LangGraph pipeline (input_guard → LLM classifier → SVM router → specialist agents → guardrail) serving 1,500+ active users at 99% uptime. BAAI BGE embeddings on Milvus index 10,000+ enterprise datapoints across 8 product modules including RAG chat, document Q&A, Jira, HR ops, GST reconciliation, and RFP automation.",
        tags: ["LangChain", "LangGraph", "MCP", "Milvus", "FastAPI", "OpenShift"],
      },
      {
        title: "Low-Code API Integration Platform",
        desc: "Visual workflow engine with runtime schema-driven field mapping via Apache Camel + AtlasMap — new integrations configured without code redeployment. Cut integration time from 60 days → under 3 hours, accelerated client onboarding by >90%, and enabled zero-downtime legacy migrations.",
        tags: ["Apache Camel", "AtlasMap", "Groovy", "Spring Boot"],
      },
      {
        title: "Streaming Data Lakehouse",
        desc: "Medallion architecture (Bronze→Silver→Gold) with Kafka + Spark Structured Streaming + Apache Iceberg on MinIO. StarRocks as OLAP engine for sub-second analytical queries over large-scale streaming financial datasets.",
        tags: ["Kafka", "Spark", "Iceberg", "StarRocks", "MinIO", "Debezium"],
      },
      {
        title: "Event-Driven Microservices",
        desc: "Apache Kafka + Avro for schema-governed inter-service communication with stateful Kafka Streams pipelines. Reduced end-to-end communication latency by 25% across distributed financial services.",
        tags: ["Kafka", "Avro", "Java", "Spring Boot", "Microservices"],
      },
    ],
  },
  {
    id: "ode",
    role: "Software Development Intern",
    company: "ODE Holdings, Inc.",
    companyUrl: env.VITE_ODE_LINKEDIN   || "https://www.linkedin.com/company/opendataeconomy/",
    certificate: env.VITE_ODE_CERTIFICATE || "https://drive.google.com/file/d/14v5OOkyp_0LQwAv1bQSDkmb0oHFyZJ4o/view?usp=sharing",
    period: "January 2023 — June 2023",
    current: false,
    badgeChar: "O",
    badgeClass: "ode",
    items: [
      {
        title: "Privacy Data Access Framework",
        desc: "Built serverless backend APIs on AWS (Lambda, API Gateway, DynamoDB) enabling users to query, retrieve, and revoke personal data from third-party platforms with contract-level access policies.",
        tags: ["AWS Lambda", "API Gateway", "DynamoDB", "JSON-RPC"],
      },
      {
        title: "Graph-Based Data Awareness Platform",
        desc: "Modelled user data, platform entities, and access permissions as a traversable knowledge graph. Built interactive quizzes with progressive badge-based rewards to drive user data literacy.",
        tags: ["Knowledge Graph", "Graph DB", "Gamification", "Backend"],
      },
    ],
  },
];

export const projects = [
  {
    id: "multi-agent-ai",
    title: "Production 7-Node LangGraph Multi-Agent AI Platform",
    atWork: true,
    workLabel: "Built at Nucleus Software",
    desc: [
      "7-node LangGraph pipeline: input guard → classifier → SVM router → specialist agents → guardrail",
      "1,500+ active users, 99% uptime across 8 modules (RAG, Jira, HR, GST, RFP, VoC, dev tools)",
      "BAAI BGE embeddings + Milvus over 10,000+ datapoints — ~2.5s query latency, 30-50 tok/s SSE",
      "Multi-layer safety: 14 injection patterns, SVM intent routing, LLM output guardrail",
    ],
    tags: ["LangChain", "LangGraph", "MCP", "Milvus", "FastAPI", "Next.js", "PostgreSQL", "Redis", "OpenShift", "Keycloak", "OpenTelemetry"],
    metrics: ["1,500+ Active Users", "99% Uptime", "10K+ Datapoints", "8 Modules"],
    github: null,
    video: null,
  },
  {
    id: "cdc-pipeline",
    title: "End-to-End CDC Architecture & Data Handling (Oracle → DMS → Kafka → StarRocks)",
    atWork: true,
    workLabel: "Built at Nucleus Software",
    desc: [
      "High-throughput streaming CDC ingestion pipeline routing enterprise Oracle transactions through AWS DMS and Kafka into StarRocks OLAP tables",
      "Ingested micro-batches up to 50 MB / 50,000 records across 10 concurrent worker threads via primary-key hashing",
      "Parsed microsecond commit timestamps (dms_seq) with StarRocks merge_condition to guarantee deterministic row ordering and prevent stale-data overwrites",
      "Eliminated 100% of read/lock contention on source Oracle OLTP; built fail-fast concurrency with atomic Kafka checkpointing (strict at-least-once delivery, 0 offset drift)",
    ],
    tags: ["Oracle", "AWS DMS", "Kafka", "StarRocks", "CDC", "OLAP", "Distributed Systems"],
    metrics: ["50 MB / 50K Records", "10 Worker Threads", "0 Offset Drift", "Zero OLTP Contention"],
    github: null,
    video: null,
  },
  {
    id: "enterprise-data-lake",
    title: "Enterprise Data Lake",
    atWork: false,
    desc: [
      "High-throughput CDC pipeline: PostgreSQL WAL → Debezium → Kafka (KRaft) → PySpark → Iceberg",
      "Bronze / Silver / Gold medallion on MinIO with Nessie catalog",
      "Implemented stateful lifecycle engine tracking 10+ domain state transitions",
      "StarRocks OLAP for sub-second analytical queries",
      "Streamlit + Plotly dashboard, FastAPI backend, 15 Docker services",
    ],
    tags: ["PySpark", "Kafka", "Debezium", "Iceberg", "Nessie", "StarRocks", "FastAPI", "Docker"],
    metrics: ["3-Layer Medallion", "15 Docker Services", "High-Throughput CDC"],
    github: "https://github.com/Mayank-Bansal24/Datalake",
    video: null,
  },
  {
    id: "backup",
    title: "Backup Utility",
    atWork: false,
    desc: [
      "Privacy-focused backup utility in C++ with modular OOP architecture",
      "Git commit metadata parsing for incremental sync — only modified files transferred",
      "Firebase Remote Storage for encrypted cloud backup with conflict resolution and restore",
    ],
    tags: ["C++", "OOP", "Firebase", "Git"],
    metrics: ["Encrypted Storage", "Incremental Sync"],
    github: "https://github.com/Mayank-Bansal24/Backup_utility",
    video: `${import.meta.env.BASE_URL}backup_utility_demo.mp4`,
  },
  {
    id: "chatx",
    title: "Chatx",
    atWork: false,
    desc: [
      "Live chat application with user registration, login, messaging, and avatar customisation",
      "WebSockets for instant communication, MongoDB for persistence",
      "React.js frontend with one-time login via browser local storage",
    ],
    tags: ["Node.js", "React.js", "MongoDB", "Socket.io", "Express.js"],
    metrics: ["Instant Messaging", "WebSocket Architecture"],
    github: "https://github.com/Mayank-Bansal24/Chatx",
    video: `${import.meta.env.BASE_URL}chatx_demo.mp4`,
  },
  {
    id: "stocks",
    title: "YourStocks Bot",
    atWork: false,
    desc: [
      "Live stock monitoring bot in Python with configurable price threshold alerts",
      "Telegram Bot integration for instant push notifications",
      "Command interface to manage watchlist conditions",
    ],
    tags: ["Python", "Telegram API", "Market Data"],
    metrics: ["Instant Alerts", "Telegram Integration"],
    github: "https://github.com/Mayank-Bansal24/Yourstocks_bot",
    video: `${import.meta.env.BASE_URL}yourstocks_bot_demo.mp4`,
  },
];


export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript / TypeScript", "C++", "SQL", "Groovy"],
  },
  {
    category: "AI & LLM",
    items: [
      "LangChain", "LangGraph", "RAG Pipelines",
      "Model Context Protocol (MCP)", "Milvus",
      "BAAI BGE Embeddings", "Prompt Engineering", "LLM Guardrails",
    ],
  },
  {
    category: "Data Engineering",
    items: [
      "Apache Kafka", "Kafka Streams", "Apache Avro",
      "Spark Structured Streaming", "Apache Iceberg",
      "Debezium (CDC)", "Nessie", "StarRocks", "MinIO", "PostgreSQL",
    ],
  },
  {
    category: "Backend & Infrastructure",
    items: [
      "Spring Boot", "FastAPI", "Apache Camel", "AtlasMap",
      "Node.js", "Django", "Redis", "DynamoDB", "Docker",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "OpenShift / Kubernetes", "GitHub Actions",
      "AWS (Lambda · API Gateway · Cognito)",
      "Keycloak OIDC", "Infisical Vault", "OpenTelemetry",
    ],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "HTML", "CSS", "Vite"],
    supplementary: true,
  },
];

export const achievements = [
  {
    id: "cf",
    type: "cp",
    platform: "Codeforces",
    rating: 1514,
    rank: "Specialist",
    highlights: ["Rank 167 / 11,460 participants in a contest", "Codeforces Specialist rating"],
    link: "https://codeforces.com/profile/Mayank_Bansal",
    linkText: "View Profile →",
    colorClass: "cf-card",
    badgeClass: "specialist",
    badgeText: "Specialist",
  },
  {
    id: "cc",
    type: "cp",
    platform: "CodeChef",
    rating: 1809,
    rank: "4 Star",
    highlights: ["Global Rank 121 — July Cook-Off 2022 Div 2", "Top 0.5% globally"],
    link: "https://www.codechef.com/users/mayank_2402",
    linkText: "View Profile →",
    colorClass: "cc-card",
    badgeClass: "star4",
    badgeText: "4★",
  },
  {
    id: "icpc",
    type: "milestone",
    title: "ICPC Asia Amritapuri — Pre-Regional Round",
    rankDisplay: "Rank 176",
    sub: "Team: Accidental Derangement · September 2022",
    link: "https://webfiles.amrita.edu/2022/09/ICPC-Asia-Amritapuri-Preliminary-Rank-List-2021.pdf",
    linkText: "Verify →",
  },
  {
    id: "kickstart",
    type: "milestone",
    title: "Google Kickstart 2022 — Round C",
    rankDisplay: "Global Rank 2534",
    sub: "Competed among hundreds of thousands globally",
  },
];
