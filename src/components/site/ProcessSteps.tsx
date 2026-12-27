import styles from "./ProcessSteps.module.css";

export interface ProcessStepItem {
  title: string;
  caption: string;
  icon: "order" | "confirm" | "paint" | "ship" | "enjoy";
}

const BADGE_COLORS = [
  { bg: "var(--sun)", fg: "var(--ink)" },
  { bg: "var(--berry)", fg: "#fff" },
  { bg: "var(--plum-badge)", fg: "#fff" },
  { bg: "var(--sun)", fg: "var(--ink)" },
  { bg: "var(--berry)", fg: "#fff" },
];

export default function ProcessSteps({ steps }: { steps: ProcessStepItem[] }) {
  return (
    <ol className={styles.timeline}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.badge} style={{ background: BADGE_COLORS[i % BADGE_COLORS.length].bg }}>
            <span className={styles.num} style={{ color: BADGE_COLORS[i % BADGE_COLORS.length].fg }}>
              {i + 1}
            </span>
          </span>
          <span className={styles.content}>
            <span className={styles.stepTitle}>
              {step.title}
            </span>
            <span className={styles.stepCaption}>{step.caption}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
