import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { GitHubIcon } from "./icons";
import styles from "./ProjectLinks.module.css";

/** Honest demo status: the label reflects what a visitor actually gets today. */
export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className={styles.status} data-kind={status.kind}>
      <span className={styles.dot} aria-hidden="true" />
      {status.label}
    </span>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className={styles.links}>
      <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-arrow">
        <GitHubIcon size={15} />
        Source code
        <span className="visually-hidden"> for {project.title} on GitHub (opens in a new tab)</span>
        <ArrowUpRight aria-hidden="true" />
      </a>
      {project.demo && (
        <a href={project.demo.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {project.demo.label}
          <span className="visually-hidden"> of {project.title} (opens in a new tab)</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
