import { ArrowUpRight, Check } from "lucide-react";
import { caseStudies, moreProjects, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";
import { ProjectLinks, StatusBadge } from "./ProjectLinks";
import { SystemDiagram } from "./SystemDiagram";
import styles from "./Work.module.css";

function CaseStudy({ project, n }: { project: Project; n: number }) {
  const index = String(n).padStart(2, "0");
  const titleId = `case-${project.slug}`;
  return (
    <article className={`${styles.case} reveal`} aria-labelledby={titleId} data-flip={n % 2 === 0 ? "" : undefined}>
      <header className={styles.caseHead}>
        <span className={styles.caseIndex} aria-hidden="true">
          {index}
        </span>
        <div className={styles.caseTitleBlock}>
          <p className="label">{project.kicker}</p>
          <h3 id={titleId} className={styles.caseTitle}>
            {project.title}
          </h3>
        </div>
        <div className={styles.caseMeta}>
          <StatusBadge status={project.status} />
          <ProjectLinks project={project} />
        </div>
      </header>

      <div className={styles.caseBody}>
        <div className={styles.narrative}>
          <p className={styles.lead}>{project.summary}</p>

          {project.problem && (
            <section className={styles.block} aria-label="The problem">
              <h4 className="label">The problem</h4>
              <p>{project.problem}</p>
            </section>
          )}

          {project.decisions && (
            <section className={styles.block} aria-label="Engineering decisions">
              <h4 className="label">Engineering decisions</h4>
              <ol className={styles.decisions} role="list">
                {project.decisions.map((d, i) => (
                  <li key={i}>
                    <span className={styles.decisionIndex} aria-hidden="true">
                      {index}.{i + 1}
                    </span>
                    <p>{d}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className={styles.block} aria-label="Verified in the repository">
            <h4 className="label">Verified in the repository</h4>
            <ul className={styles.facts} role="list">
              {project.facts.map((f) => (
                <li key={f}>
                  <Check size={14} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <ul className="tags" role="list" aria-label="Technology">
            {project.stack.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>

          <p className={styles.statusNote}>{project.status.note}</p>
        </div>

        {project.diagram && (
          <div className={styles.visual}>
            <SystemDiagram id={project.slug} diagram={project.diagram} index={`${n}.0`} />
          </div>
        )}
      </div>
    </article>
  );
}

function CompactProject({ project, n }: { project: Project; n: number }) {
  const titleId = `project-${project.slug}`;
  return (
    <article className={`${styles.compact} reveal`} aria-labelledby={titleId}>
      <div className={styles.compactTop}>
        <span className="label">
          {String(n).padStart(2, "0")} · {project.kicker}
        </span>
        <StatusBadge status={project.status} />
      </div>
      <h3 id={titleId} className={styles.compactTitle}>
        {project.title}
      </h3>
      <p className={styles.compactSummary}>{project.summary}</p>
      {project.highlights && (
        <ul className={styles.highlights} role="list">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <ul className="tags" role="list" aria-label="Technology">
        {project.stack.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
      <div className={styles.compactFoot}>
        <ProjectLinks project={project} />
        <p className={styles.statusNote}>{project.status.note}</p>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="section" aria-labelledby="work-title" id="work">
      <div className="container">
        <SectionHead
          id="work-title"
          index="01"
          label="Selected work"
          aside={`${caseStudies.length + moreProjects.length} projects`}
          title={
            <>
              Systems, drawn <em>as they run.</em>
            </>
          }
          intro="Three case studies traced from their repositories: the request path, where state lives, and the decisions that keep each one correct. Every diagram matches the code."
        />

        <div className={styles.cases}>
          {caseStudies.map((p, i) => (
            <CaseStudy key={p.slug} project={p} n={i + 1} />
          ))}
        </div>

        <div className={styles.moreHead}>
          <p className="label">Also shipped</p>
          <a href={site.githubRepos} target="_blank" rel="noopener noreferrer" className="link-arrow">
            All repositories on GitHub
            <span className="visually-hidden"> (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className={styles.more}>
          {moreProjects.map((p, i) => (
            <CompactProject key={p.slug} project={p} n={caseStudies.length + i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
