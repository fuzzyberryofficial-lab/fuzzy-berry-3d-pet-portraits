"use client";

import { baloo, poppins } from "../site/fonts";
import siteStyles from "../site/site.module.css";
import styles from "./AboutPage.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import SiteImage from "../site/SiteImage";
import { useLang } from "../site/useLang";
import { TR } from "./translations";
import Link from "next/link";


export default function AboutPage() {
  const [lang, setLang] = useLang();
  const t = TR[lang];

  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <SiteNav t={t} lang={lang} onLangChange={setLang} current="about" />

      <section className={styles.hero}>
        <SiteImage src="/images/The Story Behind Fuzzy Berry.JPG" alt={t.cocoAlt} className={styles.photo} priority />
        <div lang={lang} className={styles.text}>
          <p className={siteStyles.kicker}>{t.kicker}</p>
          <h1 className={styles.title}>{t.title}</h1>
          <p className={styles.lead}>{t.lead}</p>
          {t.blocks.map((b) => (
            <div key={b.title} className={styles.block}>
              <h2 className={styles.blockTitle}>{b.title}</h2>
              <p className={styles.paragraph}>{b.text}</p>
            </div>
          ))}
          <p className={styles.signoff}>{t.signoff}</p>
          <Link href="/checkout" className={`${siteStyles.btn} ${siteStyles.btnPrimary} ${styles.cta}`}>
            {t.startPortrait} →
          </Link>
        </div>
      </section>

      <SiteFooter
        links={[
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
