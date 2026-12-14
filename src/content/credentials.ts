/** Education, certifications and research, worded as on the resume. */

export const education = [
  {
    degree: "M.Tech, Artificial Intelligence & Data Science",
    school: "Pimpri Chinchwad College of Engineering, Pune",
    period: "2024 – 2026",
    grade: "CGPA 8.5 / 10",
  },
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "MIT Academy of Engineering, Pune",
    period: "2018 – 2022",
    grade: "CGPA 7.5 / 10",
  },
] as const;

export const certifications = [
  {
    issuer: "Oracle Cloud Infrastructure",
    title: "OCI Certified Professional",
    detail: "Generative AI · Data Science · Cloud Foundations",
  },
  {
    issuer: "Anthropic",
    title: "Claude Code in Action",
    detail: "Agentic development · AI-assisted software development",
  },
] as const;

export const research = {
  summary: "Author of three research papers in Artificial Intelligence and Data Science.",
  items: [
    {
      status: "Published · peer-reviewed",
      text: "AI-based food spoilage prediction: system architecture, ML validation methodology and sustainability impact.",
    },
    {
      status: "Under review",
      text: "Two papers submitted to Springer Scopus-indexed publications.",
    },
  ],
  system: {
    title: "AI–ML Food Spoilage Prediction & Smart Redistribution",
    text: "The research system behind the published paper: DHT11 and MQ-4 sensors on a NodeMCU stream readings over MQTT to a Flask API serving a Random Forest classifier.",
    metrics: [
      { value: "95%+", label: "classification accuracy" },
      { value: "<5%", label: "false-positive rate" },
      { value: "<15 s", label: "alert latency" },
    ],
    stack: ["Python", "Flask", "Random Forest", "ESP8266 / NodeMCU", "MQTT"],
  },
} as const;

/** Further resume projects without a public repository. */
export const alsoBuilt = [
  {
    title: "NYC Taxi Data Analytics Platform",
    text: "Distributed Databricks ETL over large-scale NYC taxi data; Spark execution-plan tuning cut end-to-end runtime by ~35%.",
    stack: ["PySpark", "Databricks", "Azure Data Lake", "SQL"],
  },
  {
    title: "Multi-Agent Customer Service Chatbot",
    text: "Multi-agent assistant on LLM APIs with a RAG pipeline over AI Vector Search to ground answers in proprietary knowledge.",
    stack: ["Python", "RAG", "LLM APIs", "React Native"],
  },
] as const;
