export type Role = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  kind: "Full-time" | "Internship";
  focus: string;
  highlights: { text: string; metric?: string }[];
  stack: string[];
};

/** Mirrors the resume's Professional Experience section. */
export const experience: Role[] = [
  {
    role: "Oracle Cloud & Generative AI Intern",
    company: "BHSSYEN System Pvt. Ltd.",
    location: "Pune, India",
    start: "Aug 2025",
    end: "Nov 2025",
    kind: "Internship",
    focus: "Grounded generative AI on Oracle Cloud",
    highlights: [
      { text: "Implemented production-grade RAG workflows with OCI Generative AI Agents for contextual, grounded answers in enterprise use cases." },
      { text: "Designed serverless AI-enabled workflows on OCI API Gateway and OCI Functions for scalable cloud deployment." },
      { text: "Prototyped semantic-search pipelines with OCI Data Science and AI Vector Search for document-heavy applications." },
      { text: "Built Oracle BI dashboards for reporting and operational visibility across multi-service OCI workloads." },
    ],
    stack: ["OCI Generative AI Agents", "OCI Functions", "API Gateway", "AI Vector Search", "Oracle BI"],
  },
  {
    role: "Data Engineer Intern",
    company: "Celebal Technologies",
    location: "Pune, India",
    start: "May 2025",
    end: "Aug 2025",
    kind: "Internship",
    focus: "Cloud ETL that doesn't lose data",
    highlights: [
      { text: "Architected end-to-end ETL pipelines with Azure Data Factory and PySpark, moving records from FTP/SFTP sources into Azure Data Lake with zero data loss.", metric: "5M+ records daily" },
      { text: "Configured a Self-hosted Integration Runtime for secure transfer of on-premise enterprise datasets to Azure Data Lake Storage.", metric: "100+ GB" },
      { text: "Engineered incremental-load logic with automated retries, eliminating recurring failure-driven pipeline downtime." },
      { text: "Optimised Databricks PySpark transformations, improving downstream query performance for analytics and ML inference." },
    ],
    stack: ["Azure Data Factory", "PySpark", "Databricks", "Azure Data Lake", "SHIR"],
  },
  {
    role: "Associate Software Developer",
    company: "Inventive Inteltech",
    location: "Pune, India",
    start: "Nov 2022",
    end: "Aug 2024",
    kind: "Full-time",
    focus: "Enterprise Angular, end to end",
    highlights: [
      { text: "Developed and maintained enterprise Angular applications across multiple business modules, with optimisation and lazy loading.", metric: "~30% faster frontend" },
      { text: "Optimised MySQL backend queries, cutting end-user page-load times.", metric: "~40% faster retrieval" },
      { text: "Integrated AI-driven analytics and reporting modules into dashboards; built configurable, workflow-driven UI features for business teams." },
      { text: "Architected reusable modular UI components, improving cross-device responsiveness and reducing development effort." },
    ],
    stack: ["Angular", "TypeScript", "MySQL", "REST APIs"],
  },
];
