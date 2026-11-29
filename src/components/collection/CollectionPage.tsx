"use client";

import Link from "next/link";
import { baloo, poppins, logoFont } from "../site/fonts";
import siteStyles from "../site/site.module.css";
import rd from "../rd/rd.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import { useLang } from "../site/useLang";
import { BaSlider, PayMarks, PriceCards } from "../rd/parts";
import { TR } from "./translations";

// "With or without a frame" section is hidden on purpose (Luna, 2026-11-29):
// it comes back once she has added her own frame photos.

const SIDE_BY_SIDE = [
  { src: "p_cats", en: "Two cats · 20 × 20 cm", de: "Zwei Katzen · 20 × 20 cm" },
  { src: "p_orange", en: "Ginger cat · 20 × 20 cm", de: "Rote Katze · 20 × 20 cm" },
  { src: "p_desk", en: "Persian cat · 25 × 25 cm", de: "Perserkatze · 25 × 25 cm" },
  { src: "p_pom", en: "Pomeranian · 20 × 20 cm", de: "Zwergspitz · 20 × 20 cm" },
];

const GALLERY = [
  { src: "g3b-34", en: "Rabbit · 25 × 25 cm", de: "Hase · 25 × 25 cm" },
  { src: "w_framedog-34", en: "Dog · 30 × 30 cm", de: "Hund · 30 × 30 cm" },
  { src: "w_ragdollfr-34", en: "Ragdoll · 30 × 30 cm", de: "Ragdoll · 30 × 30 cm" },
  { src: "w_twodogs-34", en: "Two dogs · 20 × 40 cm", de: "Zwei Hunde · 20 × 40 cm" },
  { src: "g5-34", en: "Two cats · 20 × 30 cm", de: "Zwei Katzen · 20 × 30 cm" },
  { src: "w_poodle-34", en: "Poodle · 25 × 25 cm", de: "Pudel · 25 × 25 cm" },
];

const BEFORE_AFTER = [
  { before: "pom-before-s", after: "pom-after-p", en: "Pomeranian · one pet", de: "Pomeranian · ein Tier" },
  { before: "golden-before", after: "golden-after-p", en: "Golden Retriever · one pet", de: "Golden Retriever · ein Tier" },
  { before: "duo-before-full", after: "duo-after-full", en: "Two dogs · 20 × 40 cm", de: "Zwei Hunde · 20 × 40 cm" },
];

export default function CollectionPage() {
  const [lang, setLang] = useLang();
  const t = TR[lang];
  const en = lang === "en";

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable} ${logoFont.variable}`}>
      <SiteNav t={t} lang={lang} onLangChange={setLang} current="collection" />

      <section className={`${rd.wrap} ${rd.center}`} style={{ paddingTop: 56, paddingBottom: 20 }}>
        <p className={rd.kicker}>{en ? "Collection" : "Kollektion"}</p>
        <h1 className={rd.h1}>{en ? "Choose who we get to paint." : "Wählen Sie, wen wir malen dürfen."}</h1>
        <p className={rd.lead} style={{ margin: "20px auto 0", maxWidth: "52ch" }}>
          {en
            ? "Every portrait is hand-painted on six layers of acrylic. Prices include shipping; a frame is optional for €20."
            : "Alle Porträts sind von Hand auf sechs Schichten Acryl gemalt. Preise inklusive Versand, Rahmen optional für 20 €."}
        </p>
      </section>

      <section id="single-pet" className={rd.sec} style={{ paddingTop: 48 }}>
        <div id="multi-pet" className={rd.wrap}>
          <PriceCards lang={lang} />
          <div className={rd.center} style={{ marginTop: 40 }}>
            <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              {en ? "Order your portrait" : "Porträt bestellen"}
            </Link>
          </div>
          <PayMarks lang={lang} />
        </div>
      </section>

      <section className={`${rd.sec} ${rd.white}`}>
        <div className={rd.wrap}>
          <h2 className={`${rd.h2} ${rd.center}`}>{en ? "Side by side with their portrait" : "Seite an Seite mit ihrem Porträt"}</h2>
          <p className={`${rd.small} ${rd.center}`} style={{ margin: "10px 0 40px" }}>
            {en ? "Our customers' pets, sitting beside their portraits." : "Die Tiere unserer Kunden, direkt neben ihrem Porträt."}
          </p>
          <div className={rd.grid4p}>
            {SIDE_BY_SIDE.map((p) => (
              <figure key={p.src}>
                <img src={`/images/rd/${p.src}.webp`} alt={en ? p.en : p.de} loading="lazy" />
                <figcaption className={rd.figcap}>{en ? p.en : p.de}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={rd.sec}>
        <div className={rd.wrap}>
          <h2 className={`${rd.h2} ${rd.center}`}>{en ? "Portraits we have painted" : "Porträts, die wir gemalt haben"}</h2>
          <p className={`${rd.small} ${rd.center}`} style={{ margin: "10px 0 40px" }}>
            {en ? "Real photos of our work, no renderings." : "Echte Fotos unserer Arbeiten, keine Renderings."}
          </p>
          <div className={rd.gallery}>
            {GALLERY.map((p) => (
              <figure key={p.src}>
                <img src={`/images/rd/${p.src}.webp`} alt={en ? p.en : p.de} loading="lazy" />
                <figcaption className={rd.figcap}>{en ? p.en : p.de}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`${rd.sec} ${rd.white}`}>
        <div className={rd.wrap}>
          <h2 className={`${rd.h2} ${rd.center}`} style={{ marginBottom: 40 }}>
            {en ? "From photo to portrait" : "Vom Foto zum Porträt"}
          </h2>
          <div className={rd.grid2}>
            {BEFORE_AFTER.slice(0, 2).map((b) => (
              <div key={b.before}>
                <BaSlider before={`/images/rd/${b.before}.webp`} after={`/images/rd/${b.after}.webp`} lang={lang} />
                <p className={rd.small} style={{ marginTop: 10 }}>{en ? b.en : b.de}</p>
              </div>
            ))}
          </div>
          {BEFORE_AFTER.slice(2).map((b) => (
            <div key={b.before} className={rd.wideOne}>
              <BaSlider before={`/images/rd/${b.before}.webp`} after={`/images/rd/${b.after}.webp`} lang={lang} wide />
              <p className={rd.small} style={{ marginTop: 10 }}>{en ? b.en : b.de}</p>
            </div>
          ))}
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
