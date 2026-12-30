import type { Lang } from "./navTypes";
import styles from "./TrustStrip.module.css";

// The four worries a first-time buyer has, answered right under the hero.
export default function TrustStrip({ lang }: { lang: Lang }) {
  const items =
    lang === "en"
      ? [
          ["Photo before shipping", "You see your finished portrait first."],
          ["Full refund", "until we start painting."],
          ["Hand-painted", "layer by layer on acrylic."],
          ["Real people answer", "Luna and Max, on WhatsApp."],
        ]
      : [
          ["Foto vor dem Versand", "Sie sehen Ihr Porträt zuerst."],
          ["Volle Rückerstattung", "bis wir mit dem Malen beginnen."],
          ["Von Hand gemalt", "Schicht für Schicht auf Acryl."],
          ["Persönlich erreichbar", "Luna und Max, per WhatsApp."],
        ];
  return (
    <section className={styles.band}>
      <div className={styles.grid}>
        {items.map(([title, text]) => (
          <div key={title} className={styles.item}>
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
