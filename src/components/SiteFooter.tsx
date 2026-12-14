import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {site.name}. Set in Instrument Serif, Geist &amp; Geist Mono. Built with Next.js 16, statically exported.
        </p>
        <nav aria-label="Footer" className={styles.links}>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.resume} download>
            Résumé
          </a>
          <a href="#top" className={styles.top}>
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
