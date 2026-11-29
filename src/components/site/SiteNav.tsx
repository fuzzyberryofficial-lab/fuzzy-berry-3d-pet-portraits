"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./site.module.css";
import LangSwitch from "./LangSwitch";
import FitHeadings from "./FitHeadings";
import type { Lang, NavPage, NavTranslation } from "./navTypes";

interface SiteNavProps {
  t: NavTranslation;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  current: NavPage;
  hideCtaOnMobile?: boolean;
}

const LINKS: { key: NavPage; href: string; en: string; de: string }[] = [
  { key: "collection", href: "/collection", en: "Collection", de: "Kollektion" },
  { key: "gift", href: "/gift-card", en: "Gift voucher", de: "Gutschein" },
  { key: "about", href: "/about", en: "About", de: "Über uns" },
  { key: "faqs", href: "/faqs", en: "FAQs", de: "FAQs" },
  { key: "showroom", href: "/showroom", en: "Showroom", de: "Showroom" },
  { key: "contact", href: "/contact", en: "Contact", de: "Kontakt" },
];

const HOME = { key: "home" as NavPage, href: "/", en: "Home", de: "Startseite" };

export default function SiteNav({ lang, onLangChange, current }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <FitHeadings />
      <Link href="/" className={styles.brand}>
        <span className={styles.brandFuzzy}>Fuzzy</span> <span className={styles.brandBerry}>Berry</span>
      </Link>
      <button
        type="button"
        className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ""}`}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      <div className={styles.navLinks}>
        {LINKS.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            aria-current={link.key === current ? "page" : undefined}
            className={link.key === current ? styles.navLinkCurrent : ""}
          >
            {link[lang]}
          </Link>
        ))}
      </div>
      <LangSwitch lang={lang} onChange={onLangChange} />
      <Link
        href="/checkout"
        className={`${styles.btn} ${styles.btnPrimary} ${styles.navCtaHideMobile}`}
      >
        {lang === "de" ? "Bestellen" : "Order"}
      </Link>
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {[HOME, ...LINKS].map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={link.key === current ? "page" : undefined}
              className={link.key === current ? styles.mobileMenuLinkCurrent : styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
            >
              {link[lang]}
            </Link>
          ))}
          <Link href="/checkout" className={styles.mobileMenuLink} onClick={() => setMenuOpen(false)}>
            {lang === "de" ? "Porträt bestellen" : "Order your portrait"}
          </Link>
        </div>
      )}
    </nav>
  );
}
