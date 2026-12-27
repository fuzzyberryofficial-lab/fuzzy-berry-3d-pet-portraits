"use client";

import { useEffect, useState } from "react";
import { baloo, poppins } from "../site/fonts";
import Link from "@/components/site/LocalLink";
import Image from "next/image";
import siteStyles from "../site/site.module.css";
import styles from "./CollectionPage.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import Reveal from "../site/Reveal";
import { useLang } from "../site/useLang";
import type { Lang } from "../site/navTypes";
import { TR } from "./translations";

// Layout follows version 2 (Luna, 2026-12-01): price cards first, then
// customers' pets beside their portraits, a gallery and before/after sliders.

const SIDE_BY_SIDE = [
  { src: "p_cats", en: "Two cats, 20 × 20 cm", de: "Zwei Katzen, 20 × 20 cm" },
  { src: "p_orange", en: "Ginger cat, 20 × 20 cm", de: "Rote Katze, 20 × 20 cm" },
  { src: "p_desk", en: "Persian cat, 25 × 25 cm", de: "Perserkatze, 25 × 25 cm" },
  { src: "p_pom", en: "Pomeranian, 20 × 20 cm", de: "Zwergspitz, 20 × 20 cm" },
];

const GALLERY = [
  { src: "g3b-34", en: "Rabbit, 25 × 25 cm", de: "Hase, 25 × 25 cm" },
  { src: "w_framedog-34", en: "Dog, 30 × 30 cm", de: "Hund, 30 × 30 cm" },
  { src: "w_ragdollfr-34", en: "Ragdoll, 30 × 30 cm", de: "Ragdoll, 30 × 30 cm" },
  { src: "w_twodogs-34", en: "Two dogs, 20 × 40 cm", de: "Zwei Hunde, 20 × 40 cm" },
  { src: "g5-34", en: "Two cats, 20 × 30 cm", de: "Zwei Katzen, 20 × 30 cm" },
  { src: "w_poodle-34", en: "Poodle, 25 × 25 cm", de: "Pudel, 25 × 25 cm" },
];

const BEFORE_AFTER = [
  { before: "pom-before-w", after: "pom-after-w", en: "Pomeranian, 20 × 20 cm", de: "Zwergspitz, 20 × 20 cm" },
  { before: "golden-before-w", after: "golden-after-w", en: "Golden Retriever, 30 × 30 cm", de: "Golden Retriever, 30 × 30 cm" },
  { before: "duo-before-w", after: "duo-after-w", en: "Two dogs, 20 × 40 cm", de: "Zwei Hunde, 20 × 40 cm" },
];

function BaSlider({ before, after, lang }: { before: string; after: string; lang: Lang }) {
  const [pos, setPos] = useState(50);
  const en = lang === "en";
  return (
    <div className={styles.ba}>
      <img src={after} alt={en ? "Finished portrait" : "Fertiges Porträt"} loading="lazy" />
      <img
        src={before}
        alt={en ? "Original photo" : "Originalfoto"}
        loading="lazy"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className={styles.pill} style={{ left: 10 }}>{en ? "Your photo" : "Ihr Foto"}</span>
      <span className={styles.pill} style={{ right: 10 }}>{en ? "Our portrait" : "Unser Porträt"}</span>
      <div className={styles.knob} style={{ left: `${pos}%` }}>
        <span>⇆</span>
      </div>
      <input
        className={styles.baRange}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={en ? "Compare photo and portrait" : "Foto und Porträt vergleichen"}
      />
    </div>
  );
}

type Row = { label: string; price: number; popular?: boolean };

function PriceCards({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const popular = en ? "Most popular" : "Am beliebtesten";
  const two = en ? "Two pets" : "Zwei Tiere";
  const three = en ? "Three pets" : "Drei Tiere";
  const cards: { img: string; alt: string; title: string; rows: Row[] }[] = [
    {
      img: "/images/rd/g4c.webp",
      alt: en ? "Portrait of a Bichon" : "Einzelporträt eines Bichons",
      title: en ? "One pet, head" : "Ein Tier, Kopf",
      rows: [
        { label: "20 × 20 cm", price: 179 },
        { label: "25 × 25 cm", price: 199, popular: true },
        { label: "30 × 30 cm", price: 209 },
      ],
    },
    {
      img: "/images/rd/body-z.webp",
      alt: en ? "Full-body cat portrait on a stand" : "Porträt einer ganzen Katze auf dem Aufsteller",
      title: en ? "One pet, full body" : "Ein Tier, ganzer Körper",
      rows: [
        { label: "25 × 25 cm", price: 209 },
        { label: "20 × 30 cm", price: 229, popular: true },
        { label: "30 × 30 cm", price: 229 },
      ],
    },
    {
      img: "/images/rd/multi-3cats.webp",
      alt: en ? "Three cats in one portrait" : "Drei Katzen in einem Porträt",
      title: en ? "Two or three pets" : "Zwei oder drei Tiere",
      rows: [
        { label: `${two}, 20 × 30 cm`, price: 279 },
        { label: `${two}, 20 × 40 cm`, price: 279 },
        { label: `${three}, 20 × 40 cm`, price: 329 },
      ],
    },
  ];
  return (
    <div className={styles.cards}>
      {cards.map((c) => (
        <Link key={c.title} href="/checkout" className={styles.card}>
          <img src={c.img} alt={c.alt} loading="lazy" />
          <div className={styles.cardIn}>
            <h3 className={styles.cardTitle}>{c.title}</h3>
            {c.rows.map((r) => (
              <div key={r.label} className={styles.row}>
                <span>
                  {r.label}
                  {r.popular && <span className={styles.badge}>{popular}</span>}
                </span>
                <b>{en ? `€${r.price}` : `${r.price} €`}</b>
              </div>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function CollectionPage() {
  const [lang, setLang] = useLang();
  const [showFrameGuide, setShowFrameGuide] = useState(false);
  const t = TR[lang];
  const en = lang === "en";

  useEffect(() => {
    if (!showFrameGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowFrameGuide(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showFrameGuide]);

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <SiteNav t={t} lang={lang} onLangChange={setLang} current="collection" />

      <section className={styles.hero}>
        <p className={siteStyles.kicker}>{en ? "Collection" : "Kollektion"}</p>
        <h1 className={styles.pageTitle} data-nofit>{en ? "Choose who we get to paint." : "Wählen Sie, wen wir malen dürfen."}</h1>
        <p className={styles.pageSub}>
          {en
            ? "Every portrait is hand-painted on six layers of acrylic. Prices include shipping within the EU, a frame is optional for €20."
            : "Alle Porträts sind von Hand auf sechs Schichten Acryl gemalt. Preise inklusive Versand innerhalb der EU, Rahmen optional für 20 €."}
        </p>
      </section>

      <section id="single-pet" className={styles.section} style={{ paddingTop: 32 }}>
        <div id="multi-pet" className={styles.wrap}>
          <PriceCards lang={lang} />
          <div className={styles.ctaRow}>
            <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              {en ? "Order your portrait" : "Porträt bestellen"}
            </Link>
            <span className={styles.frameNote}>
              + {t.frameAddon}, 20 €
              <button type="button" className={styles.frameGuideLink} onClick={() => setShowFrameGuide(true)}>
                🖼️ {t.frameGuideLink}
              </button>
            </span>
          </div>
          <div className={styles.pay}>
            {en ? "Secure payment:" : "Sicher bezahlen:"}
            {["Visa", "Mastercard", "Apple Pay", "Klarna"].map((m) => (
              <span key={m} className={styles.payMark}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>{en ? "Side by side with their portrait" : "Seite an Seite mit ihrem Porträt"}</h2>
            <p className={styles.sectionSub}>
              {en ? "Real photos, right beside their portraits." : "Echte Fotos, direkt neben ihrem Porträt."}
            </p>
            <div className={styles.grid4}>
              {SIDE_BY_SIDE.map((p) => (
                <figure key={p.src} className={styles.center}>
                  <img src={`/images/rd/${p.src}.webp`} alt={en ? p.en : p.de} loading="lazy" />
                  <figcaption className={styles.figcap}>{en ? p.en : p.de}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.section}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle}>{en ? "Portraits we have painted" : "Porträts, die wir gemalt haben"}</h2>
            <p className={styles.sectionSub}>{en ? "Real photos of our work, no renderings." : "Echte Fotos unserer Arbeiten, keine Renderings."}</p>
            <div className={styles.gallery}>
              {GALLERY.map((p) => (
                <figure key={p.src} className={styles.center}>
                  <img src={`/images/rd/${p.src}.webp`} alt={en ? p.en : p.de} loading="lazy" />
                  <figcaption className={styles.figcap}>{en ? p.en : p.de}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className={styles.wrap}>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 36 }}>{en ? "From photo to portrait" : "Vom Foto zum Porträt"}</h2>
            <div className={styles.grid3}>
              {BEFORE_AFTER.map((b) => (
                <div key={b.before}>
                  <BaSlider before={`/images/rd/${b.before}.webp`} after={`/images/rd/${b.after}.webp`} lang={lang} />
                  <p className={styles.baCap}>{en ? b.en : b.de}</p>
                </div>
              ))}
            </div>
            <div className={styles.ctaRow}>
              <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
                {t.startPortrait}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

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

      {showFrameGuide && (
        <div className={styles.frameGuideOverlay} onClick={() => setShowFrameGuide(false)}>
          <button
            type="button"
            className={styles.frameGuideCloseBtn}
            onClick={() => setShowFrameGuide(false)}
            aria-label={t.frameGuideClose}
          >
            ×
          </button>
          <div className={styles.frameGuideImageWrap} onClick={(e) => e.stopPropagation()}>
            <Image
              src={lang === "de" ? "/images/frame-color-guide-de.webp" : "/images/frame-color-guide.jpg"}
              alt={t.frameGuideTitle}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
