import Link from "@/components/site/LocalLink";
import styles from "./site.module.css";
import SocialIcons from "./SocialIcons";
import CookieSettingsButton from "./CookieSettingsButton";
import FloatingContact from "./FloatingContact";
import AndenkenFooterLink from "./AndenkenFooterLink";

interface FooterLink {
  href: string;
  label: string;
}

interface SiteFooterProps {
  links: FooterLink[];
  social?: boolean;
  /** Floating WhatsApp (+ "Order" bar on phones). */
  floating?: boolean;
}

export default function SiteFooter({ links, social, floating = true }: SiteFooterProps) {
  return (
    <>
    <footer className={styles.footer}>
      <span className={styles.footerBrand}>© 2026 Fuzzy Berry</span>
      <div className={styles.footerLinks}>
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <AndenkenFooterLink />
        <CookieSettingsButton />
      </div>
      {social && <SocialIcons className={styles.footerSocial} />}
    </footer>
    {floating && <FloatingContact />}
    </>
  );
}
