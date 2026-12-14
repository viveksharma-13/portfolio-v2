import styles from "./SectionHead.module.css";

type Props = {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
};

/** Numbered notebook-style section heading: index rule, serif title, optional intro. */
export function SectionHead({ id, index, label, title, intro, aside }: Props) {
  return (
    <header className={styles.head}>
      <div className={styles.rule}>
        <span className="label">
          <span className={styles.index}>{index}</span> — {label}
        </span>
        {aside && <span className="label">{aside}</span>}
      </div>
      <div className={styles.body}>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
    </header>
  );
}
