import { experience } from "@/content/experience";
import { SectionHead } from "./SectionHead";
import styles from "./Experience.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const RULER_START = 2022;
const RULER_YEARS = [2022, 2023, 2024, 2025, 2026];
const RULER_MONTHS = RULER_YEARS.length * 12;

/** "Aug 2025" → months since Jan of RULER_START. */
function monthIndex(label: string) {
  const [m, y] = label.split(" ");
  return (Number(y) - RULER_START) * 12 + MONTHS.indexOf(m);
}

export function Experience() {
  const chronological = [...experience].reverse();
  return (
    <section className="section" aria-labelledby="experience-title" id="experience">
      <div className="container">
        <SectionHead
          id="experience-title"
          index="02"
          label="Experience"
          aside="Nov 2022 — Nov 2025"
          title={
            <>
              From enterprise UI to <em>grounded AI.</em>
            </>
          }
          intro="Nearly two years building enterprise Angular applications, then internships in cloud data engineering and generative AI, alongside an M.Tech in AI & Data Science."
        />

        <figure className={styles.ruler} aria-label="Timeline of roles from 2022 to 2025">
          <div className={styles.track}>
            {chronological.map((r) => {
              const start = monthIndex(r.start);
              const end = monthIndex(r.end);
              return (
                <span
                  key={r.company}
                  className={styles.segment}
                  data-kind={r.kind}
                  style={{
                    left: `${(start / RULER_MONTHS) * 100}%`,
                    width: `${((end - start) / RULER_MONTHS) * 100}%`,
                  }}
                >
                  <span className={styles.segmentLabel}>{r.company}</span>
                </span>
              );
            })}
          </div>
          <div className={styles.ticks} aria-hidden="true">
            {RULER_YEARS.map((y) => (
              <span key={y} style={{ left: `${((y - RULER_START) * 12 * 100) / RULER_MONTHS}%` }}>
                {y}
              </span>
            ))}
          </div>
          <figcaption className={styles.legend}>
            <span data-kind="Full-time">Full-time</span>
            <span data-kind="Internship">Internship</span>
          </figcaption>
        </figure>

        <ol className={styles.log} role="list">
          {experience.map((r) => (
            <li key={r.company} className={`${styles.entry} reveal`}>
              <div className={styles.when}>
                <p className={styles.dates}>
                  <time>{r.start}</time> — <time>{r.end}</time>
                </p>
                <p className="label">
                  {r.kind} · {r.location}
                </p>
              </div>

              <div className={styles.who}>
                <h3 className={styles.role}>{r.role}</h3>
                <p className={styles.company}>{r.company}</p>
                <p className={styles.focus}>{r.focus}</p>
              </div>

              <div className={styles.what}>
                <ul className={styles.highlights} role="list">
                  {r.highlights.map((h) => (
                    <li key={h.text}>
                      {h.metric && <strong className={styles.metric}>{h.metric}</strong>}
                      <span>{h.text}</span>
                    </li>
                  ))}
                </ul>
                <ul className="tags" role="list" aria-label="Technology">
                  {r.stack.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
