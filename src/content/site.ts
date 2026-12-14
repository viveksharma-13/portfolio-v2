/**
 * Profile facts. Source of truth: public/vivek-sharma-resume.pdf.
 * Keep wording here in step with the resume; do not add claims it does not make.
 */
export const site = {
  name: "Vivek Sharma",
  role: "Full Stack & AI Engineer",
  positioning:
    "Building scalable software, intelligent automation systems, and production-ready AI applications.",
  summary:
    "2+ years shipping enterprise Angular applications, Azure data pipelines and OCI generative-AI workflows. I design workflow engines, graph-based execution and asynchronous task processing, and I'm completing an M.Tech in Artificial Intelligence & Data Science.",
  location: "Pune, India",
  timezone: "IST · UTC+5:30",
  availability: "Open to Full Stack, AI Engineering, Generative AI and AI Automation roles, remote or hybrid.",
  email: "vivek.sharma227777@gmail.com",
  github: "https://github.com/viveksharma-13",
  githubHandle: "viveksharma-13",
  githubRepos: "https://github.com/viveksharma-13?tab=repositories",
  linkedin: "https://linkedin.com/in/vivek-sharma-ai",
  linkedinHandle: "vivek-sharma-ai",
  resume: "/vivek-sharma-resume.pdf",
  portrait: "/vivek-sharma.jpeg",
  /** Production alias of the linked Vercel project. */
  url: "https://portfolio-v2-mu-two-91.vercel.app",
} as const;

export const navItems = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "capabilities", label: "Capabilities" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

/** Headline proof points. Every number here appears verbatim on the resume. */
export const proofPoints = [
  { value: "5M+", unit: "records / day", context: "Azure Data Factory + PySpark ETL, zero data loss", source: "Celebal Technologies" },
  { value: "~40%", unit: "faster retrieval", context: "MySQL query optimisation", source: "Inventive Inteltech" },
  { value: "~30%", unit: "frontend gain", context: "Angular optimisation and lazy loading", source: "Inventive Inteltech" },
  { value: "100+ GB", unit: "migrated securely", context: "On-prem → Azure Data Lake via self-hosted IR", source: "Celebal Technologies" },
] as const;
