import type { Lang } from "./navTypes";
import styles from "./TrustStrip.module.css";

const ICONS = [
  // photo
  <svg key="p" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2" /><circle cx="12" cy="13" r="3.5" /><path d="M8.5 6l1.5-2h4l1.5 2" /></svg>,
  // refund (euro)
  <svg key="r" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4h4" /><path d="M15 9.2a3.4 3.4 0 1 0 0 5.6M8.6 11.2h4.4M8.6 12.9h4.4" /></svg>,
  // location
  <svg key="l" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></svg>,
  // chat
  <svg key="c" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z" /></svg>,
];

// The four worries a first-time buyer has, answered right under the hero.
export default function TrustStrip({ lang }: { lang: Lang }) {
  const items =
    lang === "en"
      ? [
          ["Photo before shipping", "You see your finished portrait first."],
          ["Full refund", "until we start painting."],
          ["See them in person", "in Frankfurt and Munich."],
          ["Real people answer", "Luna and Max, on WhatsApp."],
        ]
      : [
          ["Foto vor dem Versand", "Sie sehen Ihr Porträt zuerst."],
          ["Volle Rückerstattung", "bis wir mit dem Malen beginnen."],
          ["Live ansehen", "in Frankfurt und München."],
          ["Persönlich erreichbar", "Luna und Max, per WhatsApp."],
        ];
  return (
    <section className={styles.band}>
      <div className={styles.grid}>
        {items.map(([title, text], i) => (
          <div key={title} className={styles.item}>
            <span className={`${styles.icon} ${styles["c" + i]}`}>{ICONS[i]}</span>
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
