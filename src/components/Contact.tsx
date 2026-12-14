import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { GitHubIcon, LinkedInIcon } from "./icons";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section className={`section ${styles.contact}`} aria-labelledby="contact-title" id="contact">
      <div className="container">
        <div className={styles.rule}>
          <span className="label">
            <span className={styles.index}>05</span> — Contact
          </span>
          <span className="label">{site.timezone}</span>
        </div>

        <h2 id="contact-title" className={styles.title}>
          Let&apos;s build something <em>reliable.</em>
        </h2>
        <p className={styles.availability}>{site.availability}</p>

        <div className={styles.emailRow}>
          <a href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </div>

        <ul className={styles.channels} role="list">
          <li>
            <a href={site.resume} download className={styles.channel}>
              <span className="label">Résumé</span>
              <span className={styles.channelValue}>
                <ArrowDownToLine size={18} aria-hidden="true" /> Download PDF
              </span>
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={styles.channel}>
              <span className="label">LinkedIn</span>
              <span className={styles.channelValue}>
                <LinkedInIcon size={17} /> /in/{site.linkedinHandle}
                <ArrowUpRight size={16} aria-hidden="true" className={styles.out} />
              </span>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={styles.channel}>
              <span className="label">GitHub</span>
              <span className={styles.channelValue}>
                <GitHubIcon size={17} /> @{site.githubHandle}
                <ArrowUpRight size={16} aria-hidden="true" className={styles.out} />
              </span>
              <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <div className={styles.channel}>
              <span className="label">Based in</span>
              <span className={styles.channelValue}>{site.location}</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
