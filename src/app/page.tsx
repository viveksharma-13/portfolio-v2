"use client";

import { motion } from "framer-motion";
import {
  Code,
  Brain,
  Zap,
  Database,
  Server,
  ExternalLink,
  ChevronRight,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Layers,
  Terminal,
  Globe,
  CheckCircle,
} from "lucide-react";
import { useState, useEffect } from "react";

// Custom icons since lucide-react doesn't have GitHub, LinkedIn, or Mail
const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v12h16V6H4zm8 8l-7-5 7-5 7 5-7 5z"/>
  </svg>
);

// ============================================
// DATA
// ============================================

const projects = [
  {
    id: "ai-automation-platform",
    title: "AI Automation Platform",
    tagline: "Visual workflow orchestration with LLM integration",
    description: "Full-stack AI-powered workflow automation platform with a visual React Flow editor and FastAPI execution engine. Supports 8 node types, versioning, scheduling, webhooks, JWT auth, and credential encryption.",
    tech: ["Next.js 15", "React 19", "React Flow", "FastAPI", "PostgreSQL", "Redis", "Celery", "Docker", "OpenAI"],
    category: "AI Engineering",
    github: "https://github.com/viveksharma-13/ai-automation-platform",
    demo: "https://ai-automation-platform.vercel.app",
    apiDocs: "https://ai-automation-platform-api.onrender.com/docs",
    status: "Live",
    featured: true,
    highlights: ["Visual workflow builder", "8 node types", "Async execution with Celery", "JWT + Fernet encryption"],
  },
  {
    id: "commerce-order-console",
    title: "Commerce Order Console",
    tagline: "Full-stack order management with atomic transactions",
    description: "Production-grade operations console for store staff to manage products, inventory, customer orders, and fulfillment lifecycle. Features atomic order creation, real-time dashboard, and comprehensive API.",
    tech: ["React 19", "TypeScript", "Vite", "FastAPI", "SQLite (WAL)", "pytest", "Lucide Icons"],
    category: "Full Stack",
    github: "https://github.com/viveksharma-13/Commerce-Order-Console",
    demo: "https://commerce-order-console.vercel.app",
    apiDocs: "https://commerce-order-console-api.onrender.com/docs",
    status: "Live",
    featured: true,
    highlights: ["Atomic transactions", "Fulfillment lifecycle", "Real-time dashboard", "OpenAPI docs"],
  },
  {
    id: "amazon-price-analyzer",
    title: "Amazon Price Competitor Analysis",
    tagline: "AI-powered pricing intelligence with LLM insights",
    description: "Streamlit-based Amazon price intelligence platform. Scrape product data via Oxylabs, discover competitors automatically, and generate AI-powered pricing strategy recommendations.",
    tech: ["Streamlit", "Python", "Oxylabs API", "OpenAI GPT", "LangChain", "TinyDB"],
    category: "AI/ML",
    github: "https://github.com/viveksharma-13/Amazon-Price-Competitor-Analysis-LLM",
    demo: "https://amazon-price-analyzer.streamlit.app",
    status: "Live",
    featured: true,
    highlights: ["Product scraping", "Competitor discovery", "LLM pricing analysis", "Multi-domain support"],
  },
  {
    id: "ag-space",
    title: "AgSpace",
    tagline: "Persistent storage layer for AI agents with semantic search",
    description: "File system-like storage for AI agents combining PostgreSQL + pgvector for semantic search and MinIO for binary storage. Includes FastAPI HTTP layer and React demo frontend.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "MinIO", "React 19", "TypeScript", "Docker"],
    category: "AI Engineering",
    github: "https://github.com/viveksharma-13/Ag-Space",
    demo: "https://ag-space.vercel.app",
    apiDocs: "https://ag-space-api.onrender.com/docs",
    status: "Deploying",
    featured: true,
    highlights: ["Semantic vector search", "S3-compatible storage", "Async-first design", "Multi-agent namespaces"],
  },
  {
    id: "quickbite",
    title: "QuickBite",
    tagline: "Food delivery platform with Stripe payments",
    description: "Complete food ordering system with customer React app, admin dashboard, and Express/MongoDB backend. Features JWT authentication, Stripe Checkout integration, and real-time order management.",
    tech: ["React 18", "Vite", "Express.js", "MongoDB", "Mongoose", "JWT", "Stripe", "Axios"],
    category: "Full Stack",
    github: "https://github.com/viveksharma-13/QuickBite",
    demo: "https://quickbite.vercel.app",
    adminDemo: "https://quickbite-admin.vercel.app",
    api: "https://quickbite-api.onrender.com",
    status: "Deploying",
    featured: true,
    highlights: ["Customer + Admin apps", "Stripe Checkout", "JWT authentication", "Order lifecycle management"],
  },
];

const experience = [
  {
    role: "Oracle Cloud & Generative AI Intern",
    company: "BHSSYEN System Pvt. Ltd.",
    period: "Aug 2025 – Nov 2025",
    highlights: [
      "Implemented enterprise RAG workflows using OCI Generative AI Agents",
      "Designed serverless AI-enabled workflows with OCI API Gateway and OCI Functions",
      "Prototyped semantic search with OCI Data Science and AI Vector Search",
    ],
  },
  {
    role: "Data Engineer Intern",
    company: "Celebal Technologies",
    period: "May 2025 – Aug 2025",
    highlights: [
      "Built Azure Data Factory and PySpark pipelines processing 5M+ records daily",
      "Worked with Azure Data Lake, secure data transfer, incremental loads",
      "Databricks optimization and Spark execution plan tuning",
    ],
  },
  {
    role: "Associate Software Developer",
    company: "Inventive Inteltech",
    period: "Nov 2022 – Aug 2024",
    highlights: [
      "Developed and maintained enterprise Angular applications across business modules",
      "Improved frontend performance through optimization and lazy loading",
      "Optimized MySQL queries for faster data retrieval",
    ],
  },
];

const certifications = [
  { name: "Claude Code in Action", issuer: "Anthropic", year: 2025, icon: Brain },
  { name: "OCI Generative AI Certified", issuer: "Oracle", year: 2025, icon: Award },
  { name: "OCI Data Science Certified", issuer: "Oracle", year: 2025, icon: Database },
  { name: "OCI Cloud Foundations Certified", issuer: "Oracle", year: 2025, icon: Server },
];

const education = [
  { degree: "M.Tech — Artificial Intelligence & Data Science", school: "Pimpri Chinchwad College of Engineering, Pune", period: "2024–2026", cgpa: "8.5/10", icon: GraduationCap },
  { degree: "B.Tech — Computer Science & Engineering", school: "MIT Academy of Engineering, Pune", period: "2018–2022", cgpa: "7.5/10", icon: GraduationCap },
];

const techStack = [
  { category: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Nix"] },
  { category: "Frontend", items: ["React 19", "Next.js 15", "Vite", "React Flow", "Tailwind CSS", "Angular"] },
  { category: "Backend", items: ["FastAPI", "Express.js", "Flask", "Django", "Node.js"] },
  { category: "AI & Generative AI", items: ["OpenAI API", "LangChain", "RAG", "AI Agents", "Semantic Search", "Prompt Engineering"] },
  { category: "Data & Infrastructure", items: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "Celery", "SQLAlchemy", "FAISS", "TinyDB"] },
  { category: "Cloud & DevOps", items: ["Azure", "Oracle Cloud", "Docker", "Git", "GitHub Actions", "Vercel", "Render", "Streamlit Cloud"] },
];

// ============================================
// COMPONENTS
// ============================================

const TechBadge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 text-xs font-medium bg-zinc-800/50 dark:bg-zinc-200/50 border border-zinc-700/50 dark:border-zinc-300/50 rounded-full transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/10">
    {children}
  </span>
);

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="text-center max-w-2xl mx-auto mb-16">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-lg text-zinc-500 dark:text-zinc-400"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const ThemeToggle = () => {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setDark(saved === "dark");
    else setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <button
      onClick={() => setDark(!dark)}
      className="p-2 rounded-lg bg-zinc-800/50 dark:bg-zinc-200/50 border border-zinc-700/50 dark:border-zinc-300/50 hover:border-emerald-500/50 transition-all"
      aria-label="Toggle theme"
    >
      {dark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-zinc-600" />}
    </button>
  );
};

const NavLink = ({ href, children, external = false }: { href: string; children: React.ReactNode; external?: boolean }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="text-zinc-400 hover:text-emerald-400 dark:text-zinc-500 dark:hover:text-emerald-400 transition-colors text-sm font-medium"
  >
    {children}
  </a>
);

const MobileNavLink = ({ href, children, onClick, className = "" }: { href: string; children: React.ReactNode; onClick: () => void; className?: string }) => (
  <a
    href={href}
    onClick={onClick}
    className={`py-2 text-zinc-400 hover:text-emerald-400 dark:text-zinc-500 dark:hover:text-emerald-400 transition-colors text-sm font-medium ${className}`}
  >
    {children}
  </a>
);

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="group relative bg-zinc-900/30 dark:bg-zinc-100/50 border border-zinc-700/50 dark:border-zinc-300/50 rounded-2xl p-6 md:p-8 transition-all hover:border-emerald-500/50 hover:bg-zinc-900/50 dark:hover:bg-zinc-100/80"
  >
    <div className="flex items-start justify-between gap-4 mb-4">
      <div className="flex items-center gap-2">
        {project.category === "AI Engineering" && <Brain className="w-5 h-5 text-emerald-400" />}
        {project.category === "Full Stack" && <Layers className="w-5 h-5 text-blue-400" />}
        {project.category === "AI/ML" && <Zap className="w-5 h-5 text-amber-400" />}
        <span className="text-xs font-semibold text-emerald-400 dark:text-emerald-500 uppercase tracking-wide">
          {project.category}
        </span>
      </div>
      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
        project.status === "Live" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
        : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
      }`}>
        {project.status}
      </span>
    </div>

    <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">
      {project.title}
    </h3>
    <p className="text-zinc-400 dark:text-zinc-500 text-sm mb-3 font-medium">{project.tagline}</p>
    <p className="text-zinc-500 dark:text-zinc-400 text-base leading-relaxed mb-5 line-clamp-3">
      {project.description}
    </p>

    <div className="flex flex-wrap gap-2 mb-5" role="list" aria-label="Technologies">
      {project.tech.slice(0, 6).map((t) => (
        <TechBadge key={t}>{t}</TechBadge>
      ))}
      {project.tech.length > 6 && (
        <TechBadge>+{project.tech.length - 6} more</TechBadge>
      )}
    </div>

    <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-700/50 dark:border-zinc-300/50">
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-400 dark:text-zinc-500 dark:hover:text-emerald-400 transition-colors"
      >
        <GitHubIcon />
        Code
      </a>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-400 dark:text-zinc-500 dark:hover:text-emerald-400 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Demo
        </a>
      )}
      {project.adminDemo && (
        <a
          href={project.adminDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-400 dark:text-zinc-500 dark:hover:text-emerald-400 transition-colors"
        >
          <Server className="w-4 h-4" />
          Admin
        </a>
      )}
      {project.apiDocs && (
        <a
          href={project.apiDocs}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-400 dark:text-zinc-500 dark:hover:text-emerald-400 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          API Docs
        </a>
      )}
    </div>

    {project.featured && (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute top-4 right-4"
      >
        <Sparkles className="w-5 h-5 text-emerald-400" />
      </motion.div>
    )}
  </motion.article>
);

const ExperienceCard = ({ exp, index }: { exp: typeof experience[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="relative pl-8 border-l border-zinc-700/50 dark:border-zinc-300/50"
  >
    <div className="absolute left-[-10px] top-2 w-4 h-4 rounded-full bg-emerald-400 border-4 border-zinc-950 dark:border-white" />
    <p className="text-sm text-emerald-400 font-medium mb-1">{exp.period}</p>
    <h4 className="text-lg font-bold mb-1">{exp.role}</h4>
    <p className="text-zinc-400 dark:text-zinc-500 mb-3">{exp.company}</p>
    <ul className="space-y-1.5">
      {exp.highlights.map((h, i) => (
        <li key={i} className="text-zinc-300 dark:text-zinc-600 text-sm flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
          {h}
        </li>
      ))}
    </ul>
  </motion.div>
);

const CertCard = ({ cert }: { cert: typeof certifications[0] }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="p-5 bg-zinc-900/30 dark:bg-zinc-100/50 border border-zinc-700/50 dark:border-zinc-300/50 rounded-xl hover:border-emerald-500/50 transition-all"
  >
    <cert.icon className="w-6 h-6 text-emerald-400 mb-2" />
    <h4 className="font-bold text-sm mb-1">{cert.name}</h4>
    <p className="text-zinc-500 dark:text-zinc-400 text-xs">{cert.issuer} • {cert.year}</p>
  </motion.div>
);

const EduCard = ({ edu }: { edu: typeof education[0] }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-5 bg-zinc-900/30 dark:bg-zinc-100/50 border border-zinc-700/50 dark:border-zinc-300/50 rounded-xl"
  >
    <edu.icon className="w-6 h-6 text-emerald-400 mb-2" />
    <h4 className="font-bold text-sm mb-1">{edu.degree}</h4>
    <p className="text-zinc-500 dark:text-zinc-400 text-xs mb-1">{edu.school}</p>
    <p className="text-zinc-400 dark:text-zinc-500 text-xs">{edu.period} • CGPA: {edu.cgpa}</p>
  </motion.div>
);

// ============================================
// MAIN PAGE
// ============================================

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 dark:bg-white text-zinc-100 dark:text-zinc-900 font-sans antialiased">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-zinc-950/80 dark:bg-white/80 backdrop-blur-md border-b border-zinc-800/50 dark:border-zinc-200/50" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.a
              href="#"
              className="font-bold text-xl tracking-tight"
              whileHover={{ scale: 1.02 }}
            >
              VS
            </motion.a>

            <div className="hidden md:flex items-center gap-8">
              {["#projects", "#experience", "#tech", "#certifications", "#education", "#contact"].map((href) => (
                <NavLink key={href} href={href}>{href.replace("#", "")}</NavLink>
              ))}
              <ThemeToggle />
            </div>

            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-zinc-800/50 dark:bg-zinc-200/50"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-zinc-800/50 dark:border-zinc-200/50"
            >
              <div className="flex flex-col gap-4 pt-4">
                {["#projects", "#experience", "#tech", "#certifications", "#education", "#contact"].map((href) => (
                  <MobileNavLink key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="py-2">
                    {href.replace("#", "")}
                  </MobileNavLink>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-20 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>Full Stack Engineer · AI Engineer · Generative AI · AI Automation</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white via-emerald-300 to-white dark:from-zinc-900 dark:via-emerald-400 dark:to-zinc-900 bg-clip-text text-transparent"
            >
              Building Practical Software.<br />
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                Exploring Intelligent Systems.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-zinc-400 dark:text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              I build production-grade full-stack applications, LLM-powered systems with RAG and agentic workflows,
              automation platforms, and distributed data pipelines. Focused on reliable, maintainable engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-500 text-zinc-950 font-semibold hover:bg-emerald-400 transition-all"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://github.com/viveksharma-13"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-zinc-700/50 dark:border-zinc-300/50 text-zinc-200 dark:text-zinc-800 font-semibold hover:border-emerald-500/50 hover:bg-zinc-800/50 dark:hover:bg-zinc-200/50 transition-all"
              >
                <GitHubIcon />
                GitHub
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-16 flex items-center justify-center gap-8 text-sm text-zinc-500 dark:text-zinc-400"
            >
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-emerald-400" />
                <span>2+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-emerald-400" />
                <span>M.Tech AI & DS</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>4× Oracle Certified</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Background decoration */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/5 to-transparent rounded-full blur-3xl" />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle
              title="Featured Projects"
              subtitle="Five production-ready applications showcasing full-stack engineering, AI/ML, and automation expertise"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <a
                href="https://github.com/viveksharma-13?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium"
              >
                View All Repositories
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-24 px-6 bg-zinc-900/30 dark:bg-zinc-100/30">
          <div className="max-w-4xl mx-auto">
            <SectionTitle
              title="Professional Experience"
              subtitle="Building scalable systems across AI, data engineering, and full-stack development"
            />

            <div className="space-y-8">
              {experience.map((exp, i) => (
                <ExperienceCard key={exp.role} exp={exp} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section id="tech" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              title="Technology Stack"
              subtitle="Modern tools and frameworks for building robust, scalable applications"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {techStack.map((cat, i) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 bg-zinc-900/30 dark:bg-zinc-100/50 border border-zinc-700/50 dark:border-zinc-300/50 rounded-2xl hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex items-center gap-2 mb-4">
                    {cat.category === "Languages" && <Code className="w-5 h-5 text-emerald-400" />}
                    {cat.category === "Frontend" && <Globe className="w-5 h-5 text-emerald-400" />}
                    {cat.category === "Backend" && <Server className="w-5 h-5 text-emerald-400" />}
                    {cat.category === "AI & Generative AI" && <Brain className="w-5 h-5 text-emerald-400" />}
                    {cat.category === "Data & Infrastructure" && <Database className="w-5 h-5 text-emerald-400" />}
                    {cat.category === "Cloud & DevOps" && <Terminal className="w-5 h-5 text-emerald-400" />}
                    <h3 className="font-semibold">{cat.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <TechBadge key={item}>{item}</TechBadge>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="py-24 px-6 bg-zinc-900/30 dark:bg-zinc-100/30">
          <div className="max-w-4xl mx-auto">
            <SectionTitle
              title="Certifications & Research"
              subtitle="Validated expertise and peer-reviewed contributions to AI and Data Science"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {certifications.map((cert) => (
                <CertCard key={cert.name} cert={cert} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 bg-zinc-900/30 dark:bg-zinc-100/50 border border-zinc-700/50 dark:border-zinc-300/50 rounded-2xl"
            >
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Research Publications
              </h3>
              <ul className="space-y-2 text-zinc-400 dark:text-zinc-500 text-sm">
                <li>• Author of three research papers in AI and Data Science, including AI-based food spoilage prediction</li>
                <li>• Two papers submitted to Springer Scopus-indexed publications under review</li>
                <li>• Research focus: Applied ML, IoT sensor systems, generative AI applications</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-24 px-6">
          <div className="max-w-2xl mx-auto">
            <SectionTitle
              title="Education"
              subtitle="Academic foundation in computer science and artificial intelligence"
            />

            <div className="space-y-4">
              {education.map((edu) => (
                <EduCard key={edu.degree} edu={edu} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6 bg-zinc-900/30 dark:bg-zinc-100/30">
          <div className="max-w-2xl mx-auto text-center">
            <SectionTitle
              title="Let's Connect"
              subtitle="Open to Full Stack Engineering, AI Engineering, Generative AI, and AI Automation roles"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
            >
              <a
                href="https://linkedin.com/in/vivek-sharma-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700/50 dark:border-zinc-300/50 text-zinc-200 dark:text-zinc-800 font-medium hover:border-emerald-500/50 hover:bg-zinc-800/50 dark:hover:bg-zinc-200/50 transition-all"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href="https://github.com/viveksharma-13"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700/50 dark:border-zinc-300/50 text-zinc-200 dark:text-zinc-800 font-medium hover:border-emerald-500/50 hover:bg-zinc-800/50 dark:hover:bg-zinc-200/50 transition-all"
              >
                <GitHubIcon />
                GitHub
              </a>
              <a
                href="mailto:vivek.sharma227777@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-zinc-950 font-medium hover:bg-emerald-400 transition-all"
              >
                <MailIcon />
                Email
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-500 dark:text-zinc-400 text-sm"
            >
              Pune, India · Available for remote & hybrid roles
            </motion.p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-zinc-800/50 dark:border-zinc-200/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            © 2026 Vivek Sharma. Built with Next.js 15, Tailwind CSS, and Framer Motion.
          </p>
          <div className="flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
            <a href="https://github.com/viveksharma-13" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com/in/vivek-sharma-ai" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
              LinkedIn
            </a>
            <a href="mailto:vivek.sharma227777@gmail.com" className="hover:text-emerald-400 transition-colors">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}