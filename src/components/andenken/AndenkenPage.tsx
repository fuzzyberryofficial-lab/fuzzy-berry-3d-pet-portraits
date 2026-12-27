"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { baloo, poppins } from "../site/fonts";
import Link from "@/components/site/LocalLink";
import siteStyles from "../site/site.module.css";
import cStyles from "../collection/CollectionPage.module.css";
import styles from "./AndenkenPage.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import AskFirst from "../site/AskFirst";
import Reveal from "../site/Reveal";
import { useLang } from "../site/useLang";
import { TR } from "../collection/translations";

// German landing page for a keepsake of your pet (SEO, 2026-12-27). Short and
// visual on purpose (Luna: less text). German only for now, so the EN switch
// goes to the English home page.

const SIDE_BY_SIDE = [
  { src: "p_cats", alt: "Zwei Katzen neben ihrem Porträt" },
  { src: "p_orange", alt: "Rote Katze neben ihrem Porträt" },
  { src: "p_desk", alt: "Perserkatze neben ihrem Porträt" },
  { src: "p_pom", alt: "Zwergspitz neben seinem Porträt" },
];

const CARDS = [
  {
    title: "Ein Foto genügt",
    text: "Das Gesicht sollte gut zu erkennen sein, mehr braucht es nicht.",
  },
  {
    title: "Von Hand gemalt",
    text: "Schicht für Schicht, in etwa drei Wochen.",
  },
  {
    title: "Sicher verschickt",
    text: "Innerhalb der EU kostenlos.",
  },
];

const FAQ = [
  {
    q: "Kann ich auch ein älteres oder unscharfes Foto schicken?",
    a: "Ja, schicken Sie es uns gern. Wir sagen Ihnen ehrlich, ob es für ein Porträt reicht.",
  },
  { q: "Wie lange dauert es?", a: "Etwa drei Wochen Handarbeit, dazu kommt der Versand." },
  { q: "Was kostet ein Porträt?", a: "Ab 179 €. Alle Größen und Preise finden Sie in unserer Kollektion." },
];

export default function AndenkenPage() {
  const [, setLang] = useLang();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const t = TR.de;

  // Same muted autoplay nudge as the home page hero (iOS / Low Power Mode).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    v.addEventListener("canplay", tryPlay);
    document.addEventListener("pointerdown", tryPlay, { once: true });
    return () => v.removeEventListener("canplay", tryPlay);
  }, []);

  const onLangChange = (next: "en" | "de") => {
    setLang(next);
    if (next === "en") router.push("/");
  };

  const giftBtn = (
    <Link href="/de/gift-card" className={`${siteStyles.btn} ${siteStyles.btnOutline}`}>
      Geschenkgutschein
    </Link>
  );

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <SiteNav t={t} lang="de" onLangChange={onLangChange} current="home" />

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={siteStyles.kicker}>Andenken an Ihr Haustier</p>
          <h1 className={cStyles.pageTitle} data-nofit>
            Ein Andenken, das bleibt
          </h1>
          <p className={styles.lead}>
            Ihr Haustier, von Hand gemalt auf Schichten aus klarem Acryl. Fast lebendig und jeden Tag bei Ihnen.
          </p>
          <div className={styles.buttons}>
            <Link href="/de/collection" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              Porträt bestellen
            </Link>
            {giftBtn}
          </div>
        </div>
        <video
          ref={videoRef}
          className={styles.video}
          src="/video/pet-layers-720.mp4"
          poster="/video/pet-layers-poster.jpg?v=2"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
          aria-label="Ein Tierporträt, Schicht für Schicht auf Acryl gemalt"
        />
      </section>

      <section className={styles.icons}>
        {CARDS.map((c) => (
          <div key={c.title} className={styles.iconCard}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </section>

      <Reveal>
        <section className={`${cStyles.section} ${cStyles.tinted}`}>
          <div className={cStyles.wrap}>
            <h2 className={cStyles.sectionTitle}>Seite an Seite mit ihrem Porträt</h2>
            <p className={cStyles.sectionSub}>Echte Fotos</p>
            <div className={cStyles.grid4}>
              {SIDE_BY_SIDE.map((p) => (
                <figure key={p.src} className={cStyles.center}>
                  <img src={`/images/rd/${p.src}.webp`} alt={p.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <section className={cStyles.section}>
        <div className={cStyles.wrap}>
          <div className={styles.giftStrip}>
            <div>
              <h3>Als Geschenk</h3>
              <p>Mit unserem Gutschein wählt die beschenkte Person das Foto selbst.</p>
            </div>
            {giftBtn}
          </div>
        </div>
      </section>

      <section className={`${cStyles.section} ${cStyles.tinted}`}>
        <div className={cStyles.wrap}>
          <h2 className={cStyles.sectionTitle}>Häufige Fragen</h2>
          <div className={styles.faq}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={cStyles.section}>
        <div className={styles.end}>
          <h2 className={cStyles.sectionTitle}>Fragen? Schreiben Sie uns.</h2>
          <AskFirst lang="de" />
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
