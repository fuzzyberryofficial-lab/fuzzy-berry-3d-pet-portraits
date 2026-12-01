import type { Lang } from "./navTypes";
import styles from "./PhotoGuide.module.css";

// Real examples of a photo we can paint from and three we can't.
export default function PhotoGuide({ lang }: { lang: Lang }) {
  const items: { src: string; ok: boolean; title: string; text: string }[] =
    lang === "en"
      ? [
          { src: "ph-good", ok: true, title: "✓ Like this", text: "Sharp, daylight, eyes clearly visible" },
          { src: "ph-blur", ok: false, title: "✗ Blurry", text: "Fur and eyes can't be painted" },
          { src: "ph-dark", ok: false, title: "✗ Too dark", text: "Colours get lost" },
          { src: "ph-far", ok: false, title: "✗ Too far away", text: "Your pet is too small in the picture" },
        ]
      : [
          { src: "ph-good", ok: true, title: "✓ So ist es ideal", text: "Scharf, Tageslicht, Augen gut sichtbar" },
          { src: "ph-blur", ok: false, title: "✗ Unscharf", text: "Fell und Augen lassen sich nicht malen" },
          { src: "ph-dark", ok: false, title: "✗ Zu dunkel", text: "Farben gehen verloren" },
          { src: "ph-far", ok: false, title: "✗ Zu weit weg", text: "Ihr Tier ist zu klein im Bild" },
        ];
  return (
    <div className={styles.grid}>
      {items.map((i) => (
        <figure key={i.src} className={i.ok ? styles.ok : styles.no}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/rd/${i.src}.webp`} alt={i.title} loading="lazy" />
          <figcaption>
            <b>{i.title}</b>
            {i.text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
