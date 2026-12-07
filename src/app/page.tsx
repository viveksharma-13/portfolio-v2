"use client";

import { useState, useEffect } from "react";
import {
  Code, Brain, Zap, Database, Server, ExternalLink, ArrowRight, Sparkles,
  Award, BookOpen, GraduationCap, Layers, Terminal, Globe, CheckCircle,
  Sun, Moon, Menu, X,
} from "lucide-react";

/* ---------- Inline brand icons (lucide-react has no brand icons) ---------- */

const GitHubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.1 5 18.1 5.3 18.1 5.3c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

const LinkedInIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z" />
  </svg>
);

const MailIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

/* ---------- Data ---------- */

const projects = [
  {
    id: "ai-automation-platform",
    title: "AI Automation Platform",
    tagline: "Visual workflow orchestration with LLM integration",
    description:
      "Full-stack workflow automation platform with a visual React Flow editor and FastAPI execution engine. Eight node types, versioning, scheduling, webhooks, JWT auth, and encrypted credentials.",
    tech: ["Next.js 15", "React Flow", "FastAPI", "PostgreSQL", "Redis", "Celery", "Docker", "OpenAI"],
    category: "AI Engineering",
    icon: Brain,
    github: "https://github.com/viveksharma-13/ai-automation-platform",
    demo: "https://web-kxv6hlw6l-vivek-sharmas-projects-c608da27.vercel.app",
    status: "Live" as const,
  },
  {
    id: "commerce-order-console",
    title: "Commerce Order Console",
    tagline: "Order management with atomic transactions",
    description:
      "Operations console for products, inventory, and the full order fulfillment lifecycle. Atomic order creation with guarded stock updates, backend-enforced state transitions, and real-time dashboard.",
    tech: ["React 19", "TypeScript", "Vite", "FastAPI", "SQLite (WAL)", "pytest"],
    category: "Full Stack",
    icon: Layers,
    github: "https://github.com/viveksharma-13/Commerce-Order-Console",
    demo: "https://web-six-eta-31.vercel.app",
    status: "Live" as const,
  },
  {
    id: "amazon-price-analyzer",
    title: "Amazon Price Competitor Analysis",
    tagline: "AI-powered pricing intelligence",
    description:
      "Scrapes Amazon product data, discovers competitors automatically, and generates LLM-driven pricing strategy insights. Multi-domain support with TinyDB persistence.",
    tech: ["Streamlit", "Python", "Oxylabs API", "OpenAI GPT", "LangChain", "TinyDB"],
    category: "AI / ML",
    icon: Zap,
    github: "https://github.com/viveksharma-13/Amazon-Price-Competitor-Analysis-LLM",
    demo: "https://amazon-price-competitor-analysis-llm-atkbtu9rdf2zdqz5chtsvd.streamlit.app/",
    status: "Live" as const,
  },
  {
    id: "ag-space",
    title: "AgSpace",
    tagline: "Persistent storage for AI agents",
    description:
      "File system-like storage layer for AI agents: PostgreSQL + pgvector semantic search, S3-compatible binary storage, and a FastAPI HTTP layer with a React demo frontend.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "MinIO", "React"],
    category: "AI Engineering",
    icon: Database,
    github: "https://github.com/viveksharma-13/Ag-Space",
    demo: null,
    status: "Deploying" as const,
  },
  {
    id: "quickbite",
    title: "QuickBite",
    tagline: "Food delivery platform with Stripe payments",
    description:
      "Customer ordering app, admin dashboard, and Express/MongoDB backend with JWT auth and Stripe Checkout. Full menu management and order lifecycle.",
    tech: ["React 18", "Vite", "Express.js", "MongoDB", "JWT", "Stripe"],
    category: "Full Stack",
    icon: Server,
    github: "https://github.com/viveksharma-13/QuickBite",
    demo: "https://dist-ivory-sigma-rpytw0ey06.vercel.app",
    status: "Live" as const,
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
      "Worked with Azure Data Lake, secure data transfer, and incremental loads",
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
  {
    degree: "M.Tech — Artificial Intelligence & Data Science",
    school: "Pimpri Chinchwad College of Engineering, Pune",
    period: "2024–2026 · CGPA 8.5/10",
  },
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "MIT Academy of Engineering, Pune",
    period: "2018–2022 · CGPA 7.5/10",
  },
];

const techStack = [
  { category: "Languages", icon: Code, items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { category: "Frontend", icon: Globe, items: ["React", "Next.js", "Vite", "React Flow", "Angular"] },
  { category: "Backend", icon: Server, items: ["FastAPI", "Express.js", "Flask", "Django", "Node.js"] },
  { category: "AI & Generative AI", icon: Brain, items: ["OpenAI API", "LangChain", "RAG", "AI Agents", "Semantic Search"] },
  { category: "Data & Infrastructure", icon: Database, items: ["PostgreSQL", "MongoDB", "Redis", "Celery", "FAISS"] },
  { category: "Cloud & DevOps", icon: Terminal, items: ["Azure", "Oracle Cloud", "Docker", "Vercel", "Render"] },
];

const navLinks = ["Projects", "Experience", "Skills", "Certifications", "Education", "Contact"];

function statusLabel(status: string) {
  return status === "Live" ? "LIVE" : status === "Deploying" ? "DEPLOYING" : "SOURCE AVAILABLE";
}

/* ---------- Page ---------- */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setDark(saved === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--bg", dark ? "#0a0a0f" : "#f7f7f8");
    document.documentElement.style.setProperty("--bg-raised", dark ? "#111318" : "#ffffff");
    document.documentElement.style.setProperty("--bg-hover", dark ? "#16181f" : "#f0f0f2");
    document.documentElement.style.setProperty("--border", dark ? "#23262f" : "#e4e4e7");
    document.documentElement.style.setProperty("--border-hover", dark ? "#2e323d" : "#d4d4d8");
    document.documentElement.style.setProperty("--text", dark ? "#e7e9ee" : "#18181b");
    document.documentElement.style.setProperty("--text-muted", dark ? "#9aa0ad" : "#52525b");
    document.documentElement.style.setProperty("--text-faint", dark ? "#6b7280" : "#71717a");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkProps = dark ? {} : { style: {} as React.CSSProperties };

  return (
    <div className="page" {...darkProps}>
      {/* Navigation */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#top" className="nav-logo">
            VS<span>.</span>
          </a>
          <div className="nav-links">
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`}>
                {l}
              </a>
            ))}
          </div>
          <div className="nav-right">
            <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              className="icon-btn nav-burger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {l}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="hero" id="top">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="container hero-content">
          <div className="hero-badge anim anim-1">
            <Sparkles className="w-3.5 h-3.5" />
            Full Stack Engineer · AI Engineer · Generative AI
          </div>
          <h1 className="anim anim-2">
            Building Practical Software.
            <br />
            <span className="accent">Engineering Intelligent Systems.</span>
          </h1>
          <p className="hero-sub anim anim-3">
            I build production-grade full-stack applications, LLM-powered systems with RAG and agentic
            workflows, automation platforms, and distributed data pipelines — focused on reliable,
            maintainable engineering.
          </p>
          <div className="hero-actions anim anim-4">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://github.com/viveksharma-13" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <GitHubIcon className="w-4 h-4" /> GitHub
            </a>
          </div>
          <div className="hero-stats anim anim-5">
            <div className="hero-stat">
              <Code className="w-4 h-4" /> 2+ Years Experience
            </div>
            <div className="hero-stat">
              <Brain className="w-4 h-4" /> M.Tech AI &amp; Data Science
            </div>
            <div className="hero-stat">
              <Award className="w-4 h-4" /> 4× Oracle Certified
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <div className="container">
          <div className="section-head">
            <h2>Featured Projects</h2>
            <p>Five production applications spanning full-stack engineering, AI/ML, and automation.</p>
          </div>
          <div className="projects-grid">
            {projects.map((p) => (
              <article key={p.id} className="project-card">
                <div className="project-top">
                  <div className="project-category">
                    <p.icon className="w-4 h-4" />
                    {p.category}
                  </div>
                  <span className={`status-pill status-${p.status.toLowerCase().replace(" ", "-")}`}>
                    {statusLabel(p.status)}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p className="project-tagline">{p.tagline}</p>
                <p className="project-desc">{p.description}</p>
                <div className="tech-row">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <GitHubIcon /> Code
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="projects-more">
            <a href="https://github.com/viveksharma-13?tab=repositories" target="_blank" rel="noopener noreferrer">
              View all repositories <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Professional Experience</h2>
            <p>Building scalable systems across AI, data engineering, and full-stack development.</p>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div key={e.role} className="timeline-item">
                <p className="timeline-period">{e.period}</p>
                <h3>{e.role}</h3>
                <p className="timeline-company">{e.company}</p>
                <ul>
                  {e.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle className="w-4 h-4" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <div className="container">
          <div className="section-head">
            <h2>Technology Stack</h2>
            <p>Modern tools and frameworks for building robust, scalable applications.</p>
          </div>
          <div className="stack-grid">
            {techStack.map((c) => (
              <div key={c.category} className="stack-card">
                <div className="stack-head">
                  <c.icon className="w-5 h-5" />
                  {c.category}
                </div>
                <div className="tech-row">
                  {c.items.map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Research */}
      <section id="certifications" className="section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Certifications &amp; Research</h2>
            <p>Validated expertise and peer-reviewed contributions to AI and Data Science.</p>
          </div>
          <div className="certs-grid">
            {certifications.map((c) => (
              <div key={c.name} className="cert-card">
                <c.icon className="w-6 h-6" />
                <h4>{c.name}</h4>
                <p>{c.issuer} · {c.year}</p>
              </div>
            ))}
          </div>
          <div className="research-box">
            <h3>
              <BookOpen className="w-5 h-5" />
              Research Publications
            </h3>
            <ul>
              <li>• Author of three research papers in AI and Data Science, including AI-based food spoilage prediction</li>
              <li>• Two papers submitted to Springer Scopus-indexed publications, currently under review</li>
              <li>• Research focus: applied ML, IoT sensor systems, and generative AI applications</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education">
        <div className="container">
          <div className="section-head">
            <h2>Education</h2>
            <p>Academic foundation in computer science and artificial intelligence.</p>
          </div>
          <div className="edu-grid">
            {education.map((e) => (
              <div key={e.degree} className="edu-card">
                <GraduationCap className="w-6 h-6" />
                <h4>{e.degree}</h4>
                <p>{e.school}</p>
                <p>{e.period}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-alt">
        <div className="container contact-inner">
          <div className="section-head">
            <h2>Let&apos;s Connect</h2>
            <p>Open to Full Stack Engineering, AI Engineering, Generative AI, and AI Automation roles.</p>
          </div>
          <div className="contact-actions">
            <a href="https://linkedin.com/in/vivek-sharma-ai" target="_blank" rel="noopener noreferrer" className="contact-btn">
              <LinkedInIcon className="w-4 h-4" /> LinkedIn
            </a>
            <a href="https://github.com/viveksharma-13" target="_blank" rel="noopener noreferrer" className="contact-btn">
              <GitHubIcon className="w-4 h-4" /> GitHub
            </a>
            <a href="mailto:vivek.sharma227777@gmail.com" className="contact-btn contact-btn-primary">
              <MailIcon className="w-4 h-4" /> Email Me
            </a>
          </div>
          <p className="contact-note">Pune, India · Available for remote &amp; hybrid roles</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Vivek Sharma. Built with Next.js 16.</p>
          <div className="footer-links">
            <a href="https://github.com/viveksharma-13" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/vivek-sharma-ai" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:vivek.sharma227777@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
