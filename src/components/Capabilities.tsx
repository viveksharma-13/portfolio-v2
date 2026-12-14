import { capabilities } from "@/content/capabilities";
import { SectionHead } from "./SectionHead";
import styles from "./Capabilities.module.css";

export function Capabilities() {
  return (
    <section className="section" aria-labelledby="capabilities-title" id="capabilities">
      <div className="container">
        <SectionHead
          id="capabilities-title"
          index="03"
          label="Capabilities"
          title={
            <>
              What I can <em>take off your plate.</em>
            </>
          }
          intro="Skills grouped by the outcome they deliver. Every tool listed is one I've used in work or projects on this page."
        />
        <ol className={styles.list} role="list">
          {capabilities.map((c, i) => (
            <li key={c.title} className={`${styles.row} reveal`}>
              <span className={styles.index} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={styles.text}>
                <h3 className={styles.title}>{c.title}</h3>
                <p>{c.text}</p>
              </div>
              <ul className={`tags ${styles.tools}`} role="list" aria-label={`Tools for: ${c.title}`}>
                {c.tools.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
