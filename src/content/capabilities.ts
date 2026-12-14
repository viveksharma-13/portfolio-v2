/**
 * Skills grouped by outcome rather than by tool list.
 * Every tool named here appears in the resume's Technical Skills section.
 */
export const capabilities = [
  {
    title: "Ship LLM features that stay grounded",
    text: "RAG pipelines, agentic workflows and semantic search — wired to real data and real guard rails.",
    tools: ["LLMs", "OpenAI API", "RAG", "AI Agents", "Agentic Workflows", "Prompt Engineering", "Semantic Search", "OCI Generative AI"],
  },
  {
    title: "Build workflow engines and async systems",
    text: "Graph-based execution, retries, timeouts and background workers with every step persisted.",
    tools: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "SQLAlchemy", "Alembic", "Workflow Automation"],
  },
  {
    title: "Design full-stack products",
    text: "Typed frontends and clean REST APIs, from enterprise Angular modules to React Flow editors.",
    tools: ["TypeScript", "Next.js", "React", "React Flow", "Angular", "Flask", "Django", "REST APIs"],
  },
  {
    title: "Move data reliably at scale",
    text: "Incremental cloud ETL with retries and zero data loss, tuned Spark jobs and query optimisation.",
    tools: ["PySpark", "Databricks", "Azure Data Factory", "Azure Data Lake", "SQL", "MySQL", "Power BI"],
  },
  {
    title: "Run it safely",
    text: "Containerised services, authenticated APIs, encrypted secrets and tests that guard the rules.",
    tools: ["Docker", "Docker Compose", "JWT", "Fernet Encryption", "Pytest", "Git", "OCI"],
  },
] as const;
