import Image from "next/image";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { proofPoints, site } from "@/content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={`label ${styles.status}`}>
            <span className={styles.pulse} aria-hidden="true" />
            Open to roles · {site.location}
            <span className={styles.tz}> · {site.timezone}</span>
          </p>

          <h1 id="hero-title" className={styles.title}>
            <span className={styles.name}>
              Vivek <em>Sharma</em>
            </span>{" "}
            <span className={styles.role}>{site.role}</span>
          </h1>

          <p className={styles.statement}>
            Building scalable software, intelligent automation systems, and{" "}
            <em className={`accent ${styles.nowrap}`}>production-ready</em> AI applications.
          </p>

          <p className={styles.summary}>{site.summary}</p>

          <div className={styles.ctas}>
            <a href={site.resume} download className="btn btn-primary">
              <ArrowDownToLine aria-hidden="true" />
              Download résumé
              <span className={styles.fileMeta}>PDF</span>
            </a>
            <a href="#work" className="btn">
              Selected work
              <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <dl className={styles.meta}>
            <div>
              <dt className="label">Focus</dt>
              <dd>Full-stack · Generative AI · Automation</dd>
            </div>
            <div>
              <dt className="label">Education</dt>
              <dd>M.Tech AI &amp; Data Science, 2024–26</dd>
            </div>
            <div>
              <dt className="label">Work mode</dt>
              <dd>Remote or hybrid</dd>
            </div>
          </dl>
        </div>

        <figure className={styles.plate}>
          <div className={styles.frame}>
            <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
            <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
            <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
            <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
            <div className={styles.photo}>
              <Image
                src={site.portrait}
                alt="Portrait of Vivek Sharma in a dark suit and tie"
                width={882}
                height={1024}
                priority
                sizes="(max-width: 900px) 78vw, 440px"
              />
            </div>
            <ul className={styles.notes} role="list" aria-label="Core stack">
              <li style={{ "--i": 0 } as React.CSSProperties}>
                <span className={styles.leader} aria-hidden="true" />
                Python · FastAPI
              </li>
              <li style={{ "--i": 1 } as React.CSSProperties}>
                <span className={styles.leader} aria-hidden="true" />
                Next.js · React
              </li>
              <li style={{ "--i": 2 } as React.CSSProperties}>
                <span className={styles.leader} aria-hidden="true" />
                LLMs · RAG · Agents
              </li>
            </ul>
          </div>
          <figcaption className={styles.caption}>
            <span>Pl. 01</span>
            <span className={styles.captionName}>
              {site.name} — {site.location}
            </span>
          </figcaption>
        </figure>
      </div>

      <div className="container">
        <section className={styles.proof} aria-labelledby="proof-title">
          <h2 id="proof-title" className={`label ${styles.proofTitle}`}>
            Measured results <span aria-hidden="true">/</span> from the résumé
          </h2>
          <ul className={styles.proofList} role="list">
            {proofPoints.map((p) => (
              <li key={p.value + p.unit} className={styles.proofItem}>
                <p className={styles.proofValue}>
                  {p.value} <span className={styles.proofUnit}>{p.unit}</span>
                </p>
                <p className={styles.proofContext}>{p.context}</p>
                <p className={`label ${styles.proofSource}`}>{p.source}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
