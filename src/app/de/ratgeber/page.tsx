import type { Metadata } from "next";
import Link from "@/components/site/LocalLink";
import { SITE_URL } from "@/lib/site";
import { RATGEBER } from "@/lib/ratgeber";
import RatgeberShell from "@/components/ratgeber/RatgeberShell";
import styles from "@/components/ratgeber/Ratgeber.module.css";

export const metadata: Metadata = {
  title: { absolute: "Ratgeber | FuzzyBerry" },
  description: "Ideen und Tipps rund um Ihr Haustier: Andenken, Geschenke und das richtige Foto für ein handgemaltes Porträt.",
  alternates: { canonical: `${SITE_URL}/de/ratgeber` },
};

export default function Page() {
  return (
    <RatgeberShell>
      <main className={styles.index}>
        <h1 data-nofit>Ratgeber</h1>
        <ul className={styles.list}>
          {RATGEBER.map((a) => (
            <li key={a.slug}>
              <Link href={`/de/ratgeber/${a.slug}`} className={styles.item}>
                <img src={encodeURI(a.photos[0].src)} alt={a.photos[0].alt} loading="lazy" />
                <div>
                  <h2>{a.title}</h2>
                  <p>{a.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </RatgeberShell>
  );
}
