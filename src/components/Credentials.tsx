import { alsoBuilt, certifications, education, research } from "@/content/credentials";
import { SectionHead } from "./SectionHead";
import styles from "./Credentials.module.css";

export function Credentials() {
  return (
    <section className="section" aria-labelledby="credentials-title" id="credentials">
      <div className="container">
        <SectionHead
          id="credentials-title"
          index="04"
          label="Credentials"
          title={
            <>
              Education, certification <em>&amp; research.</em>
            </>
          }
        />

        <div className={styles.layout}>
          <div className={styles.column}>
            <section aria-labelledby="edu-title" className={styles.group}>
              <h3 id="edu-title" className="label">
                Education
              </h3>
              <ul role="list" className={styles.entries}>
                {education.map((e) => (
                  <li key={e.degree} className={styles.entry}>
                    <p className={styles.entryTitle}>{e.degree}</p>
                    <p className={styles.entrySub}>{e.school}</p>
                    <p className={styles.entryMeta}>
                      <span>{e.period}</span>
                      <span>{e.grade}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="cert-title" className={styles.group}>
              <h3 id="cert-title" className="label">
                Certifications
              </h3>
              <ul role="list" className={styles.entries}>
                {certifications.map((c) => (
                  <li key={c.title} className={styles.entry}>
                    <p className={styles.issuer}>{c.issuer}</p>
                    <p className={styles.entryTitle}>{c.title}</p>
                    <p className={styles.entrySub}>{c.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section aria-labelledby="research-title" className={`${styles.research} reveal`}>
            <h3 id="research-title" className="label">
              Research
            </h3>
            <p className={styles.researchLead}>{research.summary}</p>
            <ul role="list" className={styles.papers}>
              {research.items.map((r) => (
                <li key={r.status}>
                  <span className={styles.paperStatus} data-published={r.status.startsWith("Published") ? "" : undefined}>
                    {r.status}
                  </span>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>

            <div className={styles.system}>
              <p className="label">Research system</p>
              <h4 className={styles.systemTitle}>{research.system.title}</h4>
              <p className={styles.systemText}>{research.system.text}</p>
              <dl className={styles.metrics}>
                {research.system.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="tags" role="list" aria-label="Technology">
                {research.system.stack.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section aria-labelledby="also-title" className={styles.also}>
          <h3 id="also-title" className="label">
            Also on the résumé
          </h3>
          <ul role="list" className={styles.alsoList}>
            {alsoBuilt.map((a) => (
              <li key={a.title}>
                <p className={styles.entryTitle}>{a.title}</p>
                <p className={styles.entrySub}>{a.text}</p>
                <ul className="tags" role="list" aria-label="Technology">
                  {a.stack.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
