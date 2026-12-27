"use client";

import { useRouter } from "next/navigation";
import { baloo, poppins } from "../site/fonts";
import Link from "@/components/site/LocalLink";
import siteStyles from "../site/site.module.css";
import styles from "../collection/CollectionPage.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import AskFirst from "../site/AskFirst";
import Reveal from "../site/Reveal";
import { useLang } from "../site/useLang";
import { TR } from "../collection/translations";

// German landing page for people looking for a keepsake of their pet
// (SEO, 2026-12-27). German only for now: there is no English version, so
// the EN switch goes to the English home page.

const SIDE_BY_SIDE = [
  { src: "p_cats", alt: "Zwei Katzen neben ihrem Porträt" },
  { src: "p_orange", alt: "Rote Katze neben ihrem Porträt" },
  { src: "p_desk", alt: "Perserkatze neben ihrem Porträt" },
  { src: "p_pom", alt: "Zwergspitz neben seinem Porträt" },
];

const FAQ = [
  {
    q: "Kann ich auch ein älteres oder unscharfes Foto schicken?",
    a: "Ja, schicken Sie es uns gern. Wir sagen Ihnen ehrlich, ob es für ein Portrait reicht.",
  },
  { q: "Wie lange dauert es?", a: "Etwa drei Wochen Handarbeit, dazu kommt der Versand." },
  { q: "Was kostet ein Portrait?", a: "Ab 179 €. Alle Größen und Preise finden Sie in unserer Kollektion." },
];

const prose = { maxWidth: 680, margin: "0 auto", fontSize: 17, lineHeight: 1.7, display: "grid", gap: 14 } as const;

export default function AndenkenPage() {
  const [, setLang] = useLang();
  const router = useRouter();
  const t = TR.de;
  const onLangChange = (next: "en" | "de") => {
    setLang(next);
    if (next === "en") router.push("/");
  };

  const buttons = (
    <div className={styles.ctaRow}>
      <Link href="/de/collection" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
        Portrait bestellen
      </Link>
      <Link href="/de/gift-card" className={`${siteStyles.btn} ${siteStyles.btnOutline}`}>
        Geschenkgutschein
      </Link>
    </div>
  );

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <SiteNav t={t} lang="de" onLangChange={onLangChange} current="home" />

      <section className={styles.hero}>
        <p className={siteStyles.kicker}>Andenken an Ihr Haustier</p>
        <h1 className={styles.pageTitle} data-nofit>
          Ein Andenken, das bleibt
        </h1>
        <div style={prose}>
          <p>
            Wenn ein geliebtes Tier gegangen ist, bleibt eine Lücke, die sich mit Worten kaum beschreiben lässt. Viele
            Menschen wünschen sich dann etwas, das sie jeden Tag sehen können. Kein Foto im Handy, sondern etwas Echtes im
            Raum.
          </p>
          <p>
            Genau dafür malen wir unsere Portraits. Wir malen Ihr Haustier von Hand auf mehrere Schichten aus klarem
            Acryl. Hintereinander gestellt entsteht so ein räumliches Bild, das fast lebendig wirkt.
          </p>
        </div>
        {buttons}
      </section>

      <Reveal>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>Seite an Seite mit ihrem Portrait</h2>
            <p className={styles.sectionSub}>Die Tiere unserer Kunden, direkt neben ihrem Portrait.</p>
            <div className={styles.grid4}>
              {SIDE_BY_SIDE.map((p) => (
                <figure key={p.src} className={styles.center}>
                  <img src={`/images/rd/${p.src}.webp`} alt={p.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.section}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>Ein Foto genügt</h2>
            <div style={prose}>
              <p>
                Sie brauchen kein perfektes Bild. Ein Foto, auf dem man das Gesicht gut erkennt, reicht uns. Gerne helfen
                wir Ihnen bei der Auswahl, wenn Sie mehrere Fotos haben. Schicken Sie sie uns einfach per WhatsApp oder
                beim Bestellen.
              </p>
            </div>
            <div style={{ maxWidth: 680, margin: "24px auto 0" }}>
              <AskFirst lang="de" />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>So entsteht Ihr Andenken</h2>
            <ol style={{ ...prose, display: "block", paddingLeft: 24 }}>
              <li>Sie wählen eine Größe und laden Ihr Foto hoch.</li>
              <li>Wir malen Ihr Haustier in etwa drei Wochen von Hand, Schicht für Schicht.</li>
              <li>
                Wir verpacken das Portrait sorgfältig und schicken es zu Ihnen. Innerhalb der EU ist der Versand
                kostenlos.
              </li>
            </ol>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.section}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>Für sich selbst oder als Geschenk</h2>
            <div style={prose}>
              <p>
                Manchmal möchte man einem Freund oder einer Freundin zeigen, dass man an sie denkt. Ein Portrait ihres
                Tieres kann mehr sagen als viele Worte. Wenn Sie kein Foto zur Hand haben, gibt es unseren
                Geschenkgutschein. Die beschenkte Person sucht das Foto dann selbst aus.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>Häufige Fragen</h2>
            <div style={prose}>
              {FAQ.map((f) => (
                <div key={f.q} style={{ marginBottom: 20 }}>
                  <h3 style={{ fontSize: 18, margin: "0 0 6px" }}>{f.q}</h3>
                  <p style={{ margin: 0 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.sectionTitle}>Wir sind für Sie da</h2>
          <div style={prose}>
            <p>
              Wenn Sie Fragen haben oder einfach erzählen möchten, wer Ihr Tier war, schreiben Sie uns. Wir nehmen uns Zeit
              für Sie.
            </p>
          </div>
          {buttons}
        </div>
      </section>

      <SiteFooter
        links={[
          { href: "/about", label: t.navAbout },
          { href: "/faqs", label: t.navFaqs },
          { href: "/contact", label: t.navContact },
          { href: "/gift-card", label: t.navGift },
          { href: "/policies#privacy", label: t.privacy },
          { href: "/policies#returns", label: t.returns },
        ]}
      />
    </div>
  );
}
