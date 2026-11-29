"use client";

import { useEffect, useRef, useState } from "react";
import { baloo, poppins, logoFont } from "../site/fonts";
import Link from "next/link";
import siteStyles from "../site/site.module.css";
import styles from "./HomePage.module.css";
import rd from "../rd/rd.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import LazyVideo from "./LazyVideo";
import { useLang } from "../site/useLang";
import ChristmasCountdown from "../site/ChristmasCountdown";
import { BaSlider, Faq, PayMarks, PriceCards, TrustStrip, WHATSAPP } from "../rd/parts";
import { TR } from "./translations";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function HomePage({ instagramPosts }: { instagramPosts: string[] }) {
  const [lang, setLang] = useLang();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  // Sticky "order" bar on phones: only once the hero buttons have scrolled away,
  // so it never sits on top of the headline.
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = heroCtaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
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
  const en = lang === "en";

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable} ${logoFont.variable}`}>
      <SiteNav t={t} lang={lang} onLangChange={setLang} current="home" hideCtaOnMobile />

      <section className={`${rd.wrap} ${rd.split}`} style={{ paddingTop: 28, paddingBottom: 72 }}>
        <div>
          <p className={rd.kicker}>{en ? "Hand-painted · 6 layers of acrylic" : "Handgemalt · 6 Schichten Acryl"}</p>
          <h1 className={rd.h1} data-nofit>
            {en
              ? "Your pet, hand\u2011painted on six layers of acrylic."
              : "Ihr Haustier, von Hand gemalt auf sechs Schichten Acryl."}
          </h1>
          <p className={rd.lead} style={{ marginTop: 22, maxWidth: "46ch" }}>
            {en
              ? "Each layer is painted on its own, then the layers are stacked. That gives the portrait real depth. All we need from you is one photo."
              : "Jede Schicht wird einzeln bemalt und dann hintereinander gesetzt. So bekommt das Porträt echte Tiefe. Von Ihnen brauchen wir nur ein Foto."}
          </p>
          <ChristmasCountdown lang={lang} />
          <ol className={rd.steps}>
            {(en
              ? ["Send a photo", "We paint it by hand", "Free shipping to you"]
              : ["Foto schicken", "Wir malen von Hand", "Kostenlos zu Ihnen"]
            ).map((step, i) => (
              <li key={step}>
                <span className={rd.num}>{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className={rd.btnRow} ref={heroCtaRef}>
            <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              {en ? "Order your portrait" : "Porträt bestellen"}
            </Link>
            <a href={WHATSAPP} target="_blank" rel="noopener" className={`${siteStyles.btn} ${siteStyles.btnOutline}`}>
              {en ? "Ask on WhatsApp first" : "Foto erst per WhatsApp zeigen"}
            </a>
          </div>
        </div>
        <div className={rd.heroArt}>
          <div className={rd.stack}>
            <video
              ref={heroVideoRef}
              src="/video/pet-layers-720.mp4"
              poster="/video/pet-layers-poster.jpg?v=2"
              className={rd.heroVideo}
              autoPlay
              loop
              muted
              playsInline
              webkit-playsinline="true"
              preload="auto"
              disableRemotePlayback
              aria-label={en ? "A pet portrait built up layer by layer on acrylic" : "Ein Tierporträt, Schicht für Schicht auf Acryl"}
            />
          </div>
        </div>
      </section>

      <TrustStrip lang={lang} />

      <section className={rd.sec}>
        <div className={`${rd.wrap} ${rd.split}`} style={{ maxWidth: 1160 }}>
          <div>
            <BaSlider before="/images/rd/golden-before.webp" after="/images/rd/golden-after-p.webp" lang={lang} />
          </div>
          <div>
            <h2 className={rd.h2} style={{ marginBottom: 16 }}>
              {en ? "An ordinary phone photo is enough." : "Ein ganz normales Handyfoto reicht."}
            </h2>
            <p className={rd.body}>
              {en
                ? "Drag the slider across the picture: on the left the photo we were sent, on the right the finished portrait."
                : "Ziehen Sie den Regler über das Bild: links das Foto, das uns geschickt wurde, rechts das fertige Porträt."}
            </p>
          </div>
        </div>
      </section>

      <section className={`${rd.sec} ${rd.white}`}>
        <div className={`${rd.wrap} ${rd.split}`} style={{ maxWidth: 1100 }}>
          <div className={rd.craftCol}>
            <LazyVideo
              src="/video/art-you-can-feel-720.mp4"
              poster="/video/art-you-can-feel-poster.jpg"
              controls
              className={rd.craftVideo}
            />
          </div>
          <div>
            <p className={rd.kicker}>{en ? "In the studio" : "Im Atelier"}</p>
            <h2 className={rd.h2} style={{ marginBottom: 18 }}>{en ? "Painted, not printed." : "Gemalt, nicht gedruckt."}</h2>
            <p className={rd.body}>
              {en
                ? "Your photo sits next to the easel. Fur, eyes and nose are painted stroke by stroke with a brush, layer by layer."
                : "Ihr Foto liegt neben der Staffelei. Fell, Augen und Schnauze entstehen Strich für Strich mit dem Pinsel, Schicht für Schicht."}
            </p>
            <ol className={`${rd.steps} ${rd.stepsCol}`}>
              {(en
                ? ["Real acrylic paint. No print, no AI", "About three weeks of handwork", "You see a photo before we ship"]
                : ["Echte Acrylfarbe, kein Druck, keine KI", "Etwa drei Wochen Handarbeit", "Sie sehen ein Foto, bevor wir versenden"]
              ).map((step, i) => (
                <li key={step}>
                  <span className={rd.num}>{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={rd.sec}>
        <div className={rd.wrap}>
          <h2 className={`${rd.h2} ${rd.center}`}>{en ? "Prices" : "Preise"}</h2>
          <p className={`${rd.small} ${rd.center}`} style={{ margin: "10px 0 44px" }}>
            {en ? "All prices include shipping." : "Alle Preise inklusive Versand."}
          </p>
          <PriceCards lang={lang} />
          <div className={rd.center} style={{ marginTop: 40 }}>
            <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              {en ? "Order your portrait" : "Porträt bestellen"}
            </Link>
          </div>
          <PayMarks lang={lang} />
        </div>
      </section>

      <section className={`${rd.sec} ${rd.tint}`}>
        <div className={`${rd.wrap} ${rd.split}`} style={{ maxWidth: 1100 }}>
          <div>
            <img
              src="/images/rd/unboxing.webp"
              alt={en ? "Wrapped portrait with a card" : "Verpacktes Porträt mit Karte"}
              className={rd.unbox}
              loading="lazy"
            />
          </div>
          <div>
            <h2 className={rd.h2} style={{ marginBottom: 16 }}>{en ? "Too close to Christmas?" : "Zu knapp vor Weihnachten?"}</h2>
            <p className={rd.lead} style={{ marginBottom: 28 }}>
              {en
                ? "Give a gift voucher. It arrives by email, right away or on a day you choose, and is valid for three years."
                : "Verschenken Sie einen Gutschein. Er kommt per E-Mail, sofort oder an einem Wunschtag, und ist drei Jahre gültig."}
            </p>
            <Link href="/gift-card" className={`${siteStyles.btn} ${siteStyles.btnPrimary}`}>
              {en ? "Give a gift voucher" : "Gutschein verschenken"}
            </Link>
          </div>
        </div>
      </section>

      <section className={rd.sec}>
        <div className={rd.narrow}>
          <h2 className={`${rd.h2} ${rd.center}`} style={{ marginBottom: 30 }}>{en ? "Questions" : "Häufige Fragen"}</h2>
          <Faq q={en ? "Which photo works best?" : "Welches Foto eignet sich?"} open>
            {en
              ? "A sharp photo in daylight where the eyes are clearly visible. Not sure? Send it to us on WhatsApp first. "
              : "Ein scharfes Foto bei Tageslicht, auf dem die Augen gut zu sehen sind. Wenn Sie unsicher sind, schicken Sie es uns vorher per WhatsApp. "}
            <Link href="/faqs#photo" className={rd.link}>{en ? "See photo examples →" : "Fotobeispiele ansehen →"}</Link>
          </Faq>
          <Faq q={en ? "How long does it take?" : "Wie lange dauert es?"}>
            {en
              ? "About three weeks of handwork. Before we ship, you get a photo of your finished portrait. Need it by a certain date? Write to us before you order."
              : "Etwa drei Wochen Handarbeit. Vor dem Versand bekommen Sie ein Foto Ihres fertigen Porträts. Brauchen Sie es zu einem bestimmten Termin? Schreiben Sie uns vor der Bestellung."}
          </Faq>
          <Faq q={en ? "Can I still cancel?" : "Kann ich noch stornieren?"}>
            {en
              ? "Yes, with a full refund, as long as we haven't started painting. Once the painting has begun, we can't refund it, because every portrait is one of a kind."
              : "Ja, mit voller Rückerstattung, solange wir noch nicht mit dem Malen begonnen haben. Danach ist keine Rückerstattung mehr möglich, weil jedes Porträt ein Einzelstück ist."}
          </Faq>
          <div className={rd.faq} />
          <p className={`${rd.body} ${rd.center}`} style={{ marginTop: 30 }}>
            <Link href="/faqs" className={rd.link}>{en ? "See all questions →" : "Alle Fragen ansehen →"}</Link>
          </p>
        </div>
      </section>

      <div className={styles.stickyCta} style={showSticky ? undefined : { transform: "translateY(110%)" }}>
        <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary} ${styles.stickyCtaBtn}`}>
          {en ? "Order your portrait · from €179" : "Porträt bestellen · ab 179 €"}
        </Link>
      </div>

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
      <div className={styles.stickyCtaSpacer} />
    </div>
  );
}
