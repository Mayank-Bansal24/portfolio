const env = import.meta.env;
const asset = (file) => `${env.BASE_URL}${file}`;

export const personal = {
  name: "Mayank Bansal",
  headline: "Mayank Bansal builds data platforms and AI platforms.",
  summary:
    "Senior Software Engineer at Nucleus Software, building for financial services. My replication platform keeps StarRocks in step with live Oracle databases, and my AI platform serves 1,500+ active users.",
  availability: "Open to remote data platform, AI platform and backend roles. I reply within 24 hours.",
  photo: asset("hero.webp"),
  email:      env.VITE_EMAIL      || "bansalmk24@gmail.com",
  phone:      env.VITE_PHONE      || "+91-9636993445",
  github:     env.VITE_GITHUB     || "https://github.com/Mayank-Bansal24",
  linkedin:   env.VITE_LINKEDIN   || "https://www.linkedin.com/in/mayank-bansal-395067228/",
  codeforces: env.VITE_CODEFORCES || "https://codeforces.com/profile/Mayank_Bansal",
  codechef:   env.VITE_CODECHEF   || "https://www.codechef.com/users/mayank_2402",
};

export const job = {
  company: "Nucleus Software",
  companyUrl: env.VITE_NUCLEUS_LINKEDIN || "https://in.linkedin.com/company/nucleus-software-exports-limited",
  role: "Senior Software Engineer",
  period: "July 2024 to present",
  location: "Noida, India",
};

/*
  Work systems. Optional fields:
    route:    ordered stages, shown as clickable blocks (`wide` gives a stage more room)
    failures: what the system does when something goes wrong
    half:     share a row with the next half-width system
  color: yellow | blue | green | orange
*/
export const systems = [
  {
    id: "cdc",
    color: "blue",
    title: "Oracle to StarRocks replication",
    result: "Many tables in one service, and no data lost in a crash",
    desc: "My most recent project: a loader that keeps StarRocks continuously in step with Oracle, from the first full load through every later insert, update and delete. It ships with tools that compare row counts and generate the StarRocks table scripts, and it deploys to Kubernetes or OpenShift.",
    routeLabel: "The path of one change",
    route: [
      { name: "Oracle", detail: "Changes are read asynchronously from the log, so the live database carries no extra read or lock contention." },
      { name: "AWS DMS", detail: "Publishes each change as a JSON message, with the event time that later decides which version of a row is newest." },
      { name: "Kafka", detail: "One topic per table. Offsets are committed only after StarRocks confirms the load, and more pods can share the work up to the number of partitions." },
      { name: "Shared buffer", detail: "Merges events for the same key, so a row changed five times is written once. Batches reach up to 50 MB or 50,000 records." },
      { name: "Bulk load", detail: "Loads up to 10 tables at the same time over HTTP. The same batch always gets the same label, so repeating it is safe." },
      { name: "StarRocks", detail: "Newest version wins: a merge condition on dms_seq ignores any upsert older than the row already there." },
    ],
    failures: [
      { problem: "A message is malformed", response: "It goes to a dead letter topic with the reason, and loading continues." },
      { problem: "StarRocks rejects some rows", response: "The good rows load. The rejected ones go to the dead letter topic." },
      { problem: "StarRocks falls behind Kafka", response: "Reading pauses and resumes automatically, without leaving the consumer group." },
      { problem: "A load still fails after retries", response: "The loader stops without committing. After a restart, Kafka sends the data again." },
    ],
    tools: ["Oracle", "AWS DMS", "Kafka", "StarRocks", "Docker", "Kubernetes", "OpenShift"],
  },
  {
    id: "agents",
    color: "yellow",
    title: "Multi-agent AI platform",
    result: "1,500+ active users at 99% uptime",
    desc: "A 7-node LangGraph pipeline that sends each question to the right specialist agent. BGE embeddings in Milvus index more than 10,000 enterprise datapoints, with query latency around 2.5 seconds. Agents query databases through MCP tools, and OpenTelemetry traces every step.",
    routeLabel: "The main path through the graph",
    route: [
      { name: "Input guard", detail: "A rule-based check that screens every message against 14 prompt-injection patterns." },
      { name: "LLM classifier", detail: "Classifies the request before it is routed." },
      { name: "SVM router", detail: "Uses the detected intent to choose which specialist agent takes over." },
      { name: "Specialist agents", wide: true, detail: "Eight product modules, including RAG chat, document Q&A, Jira, HR operations, GST reconciliation and RFP automation." },
      { name: "Guardrail", detail: "An LLM guardrail checks the output. Answers stream over SSE at 30 to 50 tokens per second." },
    ],
    tools: ["LangChain", "LangGraph", "MCP", "Milvus", "FastAPI", "Next.js", "PostgreSQL", "Redis", "OpenShift", "Keycloak", "OpenTelemetry"],
  },
  {
    id: "lakehouse",
    color: "orange",
    half: true,
    title: "Streaming data lakehouse",
    result: "Sub-second queries over streaming financial data",
    desc: "Spark Structured Streaming refines Kafka events through bronze, silver and gold Iceberg tables on MinIO, and StarRocks serves the analytical queries.",
    tools: ["Kafka", "Spark", "Iceberg", "StarRocks", "MinIO", "Debezium"],
  },
  {
    id: "events",
    color: "green",
    half: true,
    title: "Event-driven microservices",
    result: "End-to-end latency down 25%",
    desc: "Services exchange schema-governed Avro messages over Kafka, with stateful Kafka Streams pipelines and automated tests in JUnit 5 and Mockito.",
    tools: ["Kafka", "Avro", "Java", "Spring Boot", "JUnit 5", "Mockito"],
  },
];

// One quiet line under the work panels.
export const inDevelopment =
  "Also in development: a low-code API integration platform, built with Apache Camel, AtlasMap and Spring Boot.";

export const internship = {
  company: "ODE Holdings",
  companyUrl: env.VITE_ODE_LINKEDIN || "https://www.linkedin.com/company/opendataeconomy/",
  certificate: env.VITE_ODE_CERTIFICATE || "https://drive.google.com/file/d/14v5OOkyp_0LQwAv1bQSDkmb0oHFyZJ4o/view?usp=sharing",
  role: "Software Development Intern",
  period: "January to June 2023",
  items: [
    {
      title: "Privacy data access",
      desc: "Serverless APIs that let people query, retrieve and revoke the personal data third-party platforms hold on them, with contract-level access policies.",
      tools: ["AWS Lambda", "API Gateway", "DynamoDB", "JSON-RPC"],
    },
    {
      title: "Data awareness graph",
      desc: "User data, platforms and permissions modelled as one traversable knowledge graph, with quizzes and badges that teach people where their data goes.",
      tools: ["Knowledge graph", "Graph DB"],
    },
  ],
};

export const featuredProject = {
  id: "enterprise-data-lake",
  color: "yellow",
  title: "Enterprise Data Lake",
  result: "17 Docker services, from change capture to dashboard",
  desc: "A complete loan data platform you can read end to end. The ETL tracks Iceberg snapshots, so each run processes only what changed, and deletes in PostgreSQL carry through to the lake.",
  routeLabel: "The full pipeline",
  route: [
    { name: "PostgreSQL", detail: "The write-ahead log is the source of every change." },
    { name: "Debezium", detail: "Turns write-ahead log entries into change events." },
    { name: "Kafka", detail: "Runs in KRaft mode and carries the change events." },
    { name: "PySpark", detail: "Processes the events and writes them to Iceberg." },
    { name: "Iceberg", detail: "Bronze, silver and gold tables on MinIO, with a Nessie catalog." },
    { name: "StarRocks", detail: "Queries the Iceberg tables directly for ad-hoc SQL, with Superset on top. A Next.js dashboard reads the gold tables through FastAPI." },
  ],
  github: "https://github.com/Mayank-Bansal24/Datalake",
  tools: ["PySpark", "Kafka", "Debezium", "Iceberg", "Nessie", "StarRocks", "FastAPI", "Next.js", "Superset", "Docker"],
};

export const projects = [
  {
    id: "backup",
    title: "Backup Utility",
    desc: "A team project: a Git-style backup tool for Linux that tracks changed files, saves versions with commit messages and restores any of them. I worked mainly on the Firebase upload and restore.",
    tools: ["C++", "Python", "Firebase"],
    github: "https://github.com/Mayank-Bansal24/Backup_utility",
    video: asset("backup_utility_demo.mp4"),
    poster: asset("poster-backup.webp"),
  },
  {
    id: "chatx",
    title: "Chatx",
    desc: "A live chat app with accounts, avatars and instant messaging over WebSockets. Messages persist in MongoDB, and you only log in once.",
    tools: ["Node.js", "React", "MongoDB", "Socket.io", "Express"],
    github: "https://github.com/Mayank-Bansal24/Chatx",
    video: asset("chatx_demo.mp4"),
    poster: asset("poster-chatx.webp"),
  },
  {
    id: "stocks",
    title: "YourStocks Bot",
    desc: "A Telegram bot that watches live stock prices and messages you when one crosses your threshold. The watchlist is managed with chat commands.",
    tools: ["Python", "Telegram API"],
    github: "https://github.com/Mayank-Bansal24/Yourstocks_bot",
    video: asset("yourstocks_bot_demo.mp4"),
    poster: asset("poster-stocks.webp"),
  },
];

export const education = {
  institution: "Indian Institute of Technology, Mandi",
  degree: "B.Tech in Computer Science and Engineering, with a minor in Management",
  period: "December 2020 to May 2024",
  cgpa: "8.17",
};

export const achievements = [
  { id: "cc", name: "CodeChef", score: "1809", detail: "Rating, 4 star. Global rank 121 in the July 2022 Cook-Off (Div 2), top 0.5% globally.", link: personal.codechef, linkText: "CodeChef profile" },
  { id: "cf", name: "Codeforces", score: "1514", detail: "Maximum rating, Specialist. Placed 167th of 11,460 in a contest.", link: personal.codeforces, linkText: "Codeforces profile" },
  { id: "icpc", name: "ICPC Asia Amritapuri", score: "176th", detail: "Preliminary regional round 2021, with team Accidental Derangement.", link: "https://webfiles.amrita.edu/2022/09/ICPC-Asia-Amritapuri-Preliminary-Rank-List-2021.pdf", linkText: "Rank list (PDF)" },
];

export const otherContests = "Also ranked 2534th globally in Google Kick Start 2022, Round C.";

export const skills = [
  { category: "Data engineering", items: ["Kafka", "Kafka Streams", "Avro", "Spark Structured Streaming", "PySpark", "Iceberg", "Debezium", "Nessie", "StarRocks", "MinIO", "PostgreSQL"] },
  { category: "AI and LLMs", items: ["LangChain", "LangGraph", "RAG pipelines", "Model Context Protocol", "Milvus", "pgvector", "BGE embeddings", "Prompt engineering", "LLM guardrails"] },
  { category: "Languages", items: ["Python", "Java", "JavaScript and TypeScript", "C++", "SQL", "Groovy"] },
  { category: "Backend", items: ["Spring Boot", "FastAPI", "Apache Camel", "AtlasMap", "Node.js", "Django", "Redis", "DynamoDB", "Docker", "JUnit 5", "Mockito"] },
  { category: "Cloud and DevOps", items: ["OpenShift and Kubernetes", "GitHub Actions", "AWS DMS, Lambda, API Gateway and Cognito", "Keycloak OIDC", "Infisical Vault", "OpenTelemetry"] },
  { category: "Frontend", items: ["React", "Next.js", "HTML", "CSS", "Vite"] },
];
