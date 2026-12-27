"use client";

import { useEffect, useRef } from "react";
import { baloo, poppins } from "../site/fonts";
import Link from "@/components/site/LocalLink";
import siteStyles from "../site/site.module.css";
import styles from "./HomePage.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import TrustStrip from "../site/TrustStrip";
import Reveal from "../site/Reveal";
import SiteImage from "../site/SiteImage";
import InstagramEmbedGrid from "./InstagramEmbedGrid";
import ExternalGate from "../site/ExternalGate";
import LazyVideo from "./LazyVideo";
import BeforeAfter from "./BeforeAfter";
import { useLang } from "../site/useLang";
import ChristmasCountdown from "../site/ChristmasCountdown";
import AskFirst from "../site/AskFirst";
import { TR } from "./translations";

const LIFE_PHOTOS = [
  { src: "p_cats", en: "Two cats next to their portrait", de: "Zwei Katzen neben ihrem Porträt" },
  { src: "p_desk", en: "Persian cat next to its portrait", de: "Perserkatze neben ihrem Porträt" },
  { src: "p_orange", en: "Ginger cat next to its portrait", de: "Rote Katze neben ihrem Porträt" },
  { src: "p_pom", en: "Pomeranian next to its portrait", de: "Zwergspitz neben seinem Porträt" },
];


export default function HomePage({ instagramPosts }: { instagramPosts: string[] }) {
  const [lang, setLang] = useLang();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    // Belt-and-suspenders autoplay. The muted/autoPlay attributes alone can
    // still miss the browser's autoplay window (React hydration timing, the
    // file not yet having enough buffered data the instant this runs, or a
    // device-level restriction like iOS Low Power Mode that blocks anything
    // not triggered by a real tap). None of that should ever leave a visible
    // "tap to play" button on what's meant to be ambient page decoration, so
    // this retries on every signal that could unblock it: once metadata/data
    // is ready, and on the very first tap/click anywhere on the page (a
    // genuine user gesture always satisfies autoplay policies, even Low
    // Power Mode).
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    // Force a clean reload of the media pipeline: on some WebKit builds a
    // <video> adopted from server-rendered HTML doesn't re-evaluate the
    // muted/autoplay exemption correctly unless the element is reloaded.
    video.load();

    const tryPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };
    tryPlay();

    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    document.addEventListener("pointerdown", tryPlay, { once: true });
    // Covers bfcache restores (Safari back/forward) and tabs that were
    // backgrounded before the video ever got a chance to start.
    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("pageshow", tryPlay);

    // Belt-and-suspenders: keep retrying for a few seconds in case none of
    // the above events land in the exact window WebKit expects. Stops as
    // soon as playback actually starts.
    const interval = window.setInterval(() => {
      if (!video.paused) {
        window.clearInterval(interval);
        return;
      }
      tryPlay();
    }, 300);
    const stopRetrying = window.setTimeout(() => window.clearInterval(interval), 6000);

    return () => {
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("pointerdown", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("pageshow", tryPlay);
      window.clearInterval(interval);
      window.clearTimeout(stopRetrying);
    };
  }, []);

  const t = TR[lang];
  const isEn = lang === "en";

  const styleCards = [
    {
      key: "single",
      kicker: isEn ? "Single Pet" : "Einzeltier",
      title: isEn ? "Single Pet" : "Einzeltier",
      body: isEn ? "One companion, in focus." : "Ein Begleiter ganz im Mittelpunkt.",
      cta: isEn ? "View collection" : "Zur Kollektion",
      href: "/collection#single-pet",
      alt: isEn ? "Single pet portrait example" : "Beispiel eines Einzeltier-Porträts",
      src: "/images/Choose Your Style-single pet.png",
      accent: "var(--berry)",
      shadowColor: "var(--berry)",
      rotate: -1,
    },
    {
      key: "multi",
      kicker: isEn ? "Multi Pet" : "Mehrere Tiere",
      title: isEn ? "Multi Pet" : "Mehrere Tiere",
      body: isEn ? "Your whole crew together." : "Ihre ganze Bande, gemeinsam auf einem Bild.",
      cta: isEn ? "View collection" : "Zur Kollektion",
      href: "/collection#multi-pet",
      alt: isEn ? "Multi pet portrait example" : "Beispiel eines Mehrtier-Porträts",
      src: "/images/Choose Your Style-multi pet.jpg",
      accent: "var(--plum)",
      shadowColor: "var(--plum)",
      rotate: 1,
    },
  ];

  const boxItems = isEn
    ? [
        {
          n: "1",
          title: "Custom 3D Acrylic Portrait",
          text: "Hand-painted in 6 distinct layers for vivid depth and detail.",
          color: "var(--plum)",
          numColor: "#fff",
        },
        {
          n: "2",
          title: "Premium Display Stand",
          text: "A wooden or acrylic easel designed for instant display.",
          color: "var(--plum-badge)",
          numColor: "#fff",
        },
        {
          n: "3",
          title: "Thank-You Card & Gift Packaging",
          text: "Warm Fuzzy Berry card carefully packed in gift-ready protection.",
          color: "var(--berry)",
          numColor: "#fff",
        },
      ]
    : [
        {
          n: "1",
          title: "Individuelles 3D-Acrylporträt",
          text: "In 6 einzelnen Schichten von Hand gemalt, für lebendige Tiefe und viele Details.",
          color: "var(--plum)",
          numColor: "#fff",
        },
        {
          n: "2",
          title: "Hochwertiger Aufsteller",
          text: "Ein Aufsteller aus Holz oder Acryl.",
          color: "var(--plum-badge)",
          numColor: "#fff",
        },
        {
          n: "3",
          title: "Dankeskarte & Geschenkverpackung",
          text: "Eine persönliche Karte von Fuzzy Berry, sicher und geschenkfertig verpackt.",
          color: "var(--berry)",
          numColor: "#fff",
        },
      ];

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <SiteNav t={t} lang={lang} onLangChange={setLang} current="home" hideCtaOnMobile />

      <section className={styles.heroGrid}>
        <div className={styles.heroText}>
          <p className={siteStyles.kicker}>{t.heroKicker}</p>
          <h1 className={styles.heroTitle} data-nofit>
            {t.heroTitleA} <span style={{ color: "var(--berry)" }}>{t.heroTitleB}</span>
          </h1>
          <p className={styles.heroPriceLine}>{t.heroPriceLine}</p>
          <ChristmasCountdown lang={lang} />
          <p className={styles.heroBody}>{t.heroBody}</p>
          <div className={styles.heroActions}>
            <Link
              href="/checkout"
              className={`${siteStyles.btn} ${siteStyles.btnPrimary} ${styles.heroCta}`}
            >
              {t.startPortrait} →
            </Link>
          </div>
          <AskFirst lang={lang} />
        </div>

        <div className={styles.heroVideoCol}>
          <video
            ref={heroVideoRef}
            src="/video/pet-layers-720.mp4"
              poster="/video/pet-layers-poster.jpg?v=2"
            className={styles.heroVideoLarge}
            autoPlay
            loop
            muted
            playsInline
            webkit-playsinline="true"
            preload="auto"
            disableRemotePlayback
            aria-label={isEn ? "A pet portrait brought to life on acrylic" : "Ein Tierporträt, auf Acryl zum Leben erweckt"}
          />
        </div>
      </section>


      <TrustStrip lang={lang} />

      {/* Real photos: each pet right next to its finished portrait. */}
      <section className={`${styles.section} ${styles.lifeSection}`}>
        <h2 className={`${styles.sectionTitle} ${styles.sectionCentered}`}>{t.lifeTitle}</h2>
        <div className={styles.lifeRow}>
          {LIFE_PHOTOS.map((p) => (
            <img key={p.src} src={`/images/rd/${p.src}.webp`} alt={isEn ? p.en : p.de} loading="lazy" className={styles.lifePhoto} />
          ))}
        </div>
      </section>


      <section className={`${styles.section} ${styles.baSection}`}>
        <p className={siteStyles.kicker} style={{ textAlign: "center", display: "block" }}>
          {t.baKicker}
        </p>
        <h2 className={`${styles.sectionTitle} ${styles.sectionCentered}`}>{t.baTitle}</h2>
        <p className={`${styles.sectionSub} ${styles.sectionCentered}`}>{t.baSub}</p>
        <BeforeAfter isEn={isEn} photoLabel={t.baPhoto} paintedLabel={t.baPainted} />
      </section>


      <Reveal>
        <section className={`${styles.section} ${styles.mintSection}`}>
          <div className={styles.splitGrid}>
            <div className={styles.craftMedia}>
              <LazyVideo src="/video/art-you-can-feel-720.mp4" poster="/video/art-you-can-feel-poster.jpg" controls className={styles.craftVideo} />
            </div>
            <div>
              <p className={siteStyles.kicker}>{t.craftKicker}</p>
              <h2 className={styles.craftTitle}>{t.craftTitle}</h2>
              <p className={styles.craftBody}>{t.craftBody}</p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.section}>
          <p className={siteStyles.kicker} style={{ textAlign: "center", display: "block" }}>
            {t.styleKicker}
          </p>
          <h2 className={`${styles.sectionTitle} ${styles.sectionCentered}`}>{t.styleTitle}</h2>
          <p className={`${styles.sectionSub} ${styles.sectionCentered}`}>{t.styleSub}</p>
          <div className={styles.styleGrid}>
            {styleCards.map((card) => (
              <div
                key={card.key}
                className={siteStyles.card}
                style={{
                  boxShadow: `0 6px 18px color-mix(in srgb, ${card.shadowColor} 30%, transparent)`,
                  transform: `rotate(${card.rotate}deg)`,
                }}
              >
                <SiteImage src={card.src} alt={card.alt} className={styles.cardImage} style={{ borderWidth: 2.5 }} />
                <h3 className={styles.cardTitle} style={{ marginTop: 16 }}>
                  {card.title}
                </h3>
                <p className={styles.cardBody}>{card.body}</p>
                <Link href={card.href} className={`${siteStyles.btn} ${siteStyles.btnOutline} ${styles.cardCta}`}>
                  {card.cta} →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </Reveal>


      <Reveal>
        <section className={styles.section}>
          <div className={styles.splitGrid}>
            <div>
              <p className={siteStyles.kicker}>{t.boxKicker}</p>
              <h2 className={styles.boxTitle}>{t.boxTitle}</h2>
              <p className={styles.boxSub}>{t.boxSub}</p>
              <div className={styles.boxItems}>
                {boxItems.map((item) => (
                  <div key={item.n} className={styles.boxItem}>
                    <span
                      className={styles.boxItemNumber}
                      style={{ background: item.color, color: item.numColor ?? "var(--ink)" }}
                    >
                      {item.n}
                    </span>
                    <div>
                      <p className={styles.boxItemTitle}>{item.title}</p>
                      <p className={styles.boxItemText}>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <SiteImage
              src="/images/Unboxing-v2.png"
              alt={isEn ? "Unboxing a Fuzzy Berry portrait" : "Auspacken eines Fuzzy-Berry-Porträts"}
              className={styles.unboxImage}
              objectPosition="50% 61%"
              imageStyle={{ transform: "scale(1.02)" }}
            />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.giftSection}>
          <p className={siteStyles.kicker} style={{ textAlign: "center", display: "block" }}>
            {t.giftKicker}
          </p>
          <h2 className={`${styles.sectionTitle} ${styles.sectionCentered}`}>{t.giftTitle}</h2>
          <p className={`${styles.sectionSub} ${styles.sectionCentered}`}>{t.giftSub}</p>
          <div className={styles.giftActions}>
            <Link href="/gift-card" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              {t.giftCta} →
            </Link>
          </div>
        </section>
      </Reveal>

      {instagramPosts.length > 0 && (
        <>

          <Reveal>
            <section className={styles.section}>
              <p className={siteStyles.kicker} style={{ textAlign: "center", display: "block" }}>
                {t.igKicker}
              </p>
              <h2 className={`${styles.sectionTitle} ${styles.sectionCentered}`}>{t.igTitle}</h2>
              <p className={`${styles.sectionSub} ${styles.sectionCentered}`}>{t.igSub}</p>
              <ExternalGate kind="instagram" href="https://www.instagram.com/fuzzyberry.official/" showLink={false}>
                <InstagramEmbedGrid posts={instagramPosts} />
              </ExternalGate>
              <div className={styles.igFollowWrap}>
                <a
                  href="https://www.instagram.com/fuzzyberry.official/"
                  target="_blank"
                  rel="noopener"
                  className={`${siteStyles.btn} ${siteStyles.btnOutline}`}
                >
                  {t.igFollowCta} →
                </a>
              </div>
            </section>
          </Reveal>
        </>
      )}

      <SiteFooter
        social
        links={[
          { href: "/about", label: t.navAbout },
          { href: "/faqs", label: t.navFaqs },
          { href: "/contact", label: t.navContact },
          { href: "/gift-card", label: t.giftFooter },
          { href: "/policies#privacy", label: t.privacy },
          { href: "/policies#returns", label: t.returns },
        ]}
      />
    </div>
  );
}
