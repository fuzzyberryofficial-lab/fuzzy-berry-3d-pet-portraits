"use client";

import { useState } from "react";
import Link from "@/components/site/LocalLink";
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

const LINKS: { key: NavPage; href: string; label: keyof NavTranslation }[] = [
  { key: "collection", href: "/collection", label: "navCollection" },
  { key: "gift", href: "/gift-card", label: "navGift" },
  { key: "about", href: "/about", label: "navAbout" },
  { key: "faqs", href: "/faqs", label: "navFaqs" },
  { key: "contact", href: "/contact", label: "navContact" },
  // Showroom hidden since 2026-12-30 (Frankfurt display ended). Page code kept; add
  // { key: "showroom", href: "/showroom", label: "navShowroom" } back to show it again.
];

export default function SiteNav({ t, lang, onLangChange, current, hideCtaOnMobile }: SiteNavProps) {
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
            {t[link.label]}
          </Link>
        ))}
      </div>
      <LangSwitch lang={lang} onChange={onLangChange} />
      <Link
        href="/checkout"
        className={`${styles.btn} ${styles.btnPrimary} ${hideCtaOnMobile ? styles.navCtaHideMobile : ""}`}
      >
        {t.startPortrait}
      </Link>
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={link.key === current ? "page" : undefined}
              className={link.key === current ? styles.mobileMenuLinkCurrent : styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
            >
              {t[link.label]}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
