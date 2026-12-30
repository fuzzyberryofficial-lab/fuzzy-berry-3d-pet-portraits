"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { baloo, poppins } from "../site/fonts";
import siteStyles from "../site/site.module.css";
import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";
import { useLang } from "../site/useLang";
import { TR } from "../collection/translations";

// Frame for the German-only guide pages: same nav and footer as the rest of the
// site. The EN switch goes to the English home page.
export default function RatgeberShell({ children }: { children: ReactNode }) {
  const [, setLang] = useLang();
  const router = useRouter();
  const onLangChange = (next: "en" | "de") => {
    setLang(next);
    if (next === "en") router.push("/");
  };
  return (
    <div className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <SiteNav t={TR.de} lang="de" onLangChange={onLangChange} current="home" />
      {children}
      <SiteFooter
        links={[
          { href: "/about", label: TR.de.navAbout },
          { href: "/faqs", label: TR.de.navFaqs },
          { href: "/contact", label: TR.de.navContact },
          { href: "/gift-card", label: TR.de.navGift },
          { href: "/policies#privacy", label: TR.de.privacy },
          { href: "/policies#returns", label: TR.de.returns },
        ]}
      />
    </div>
  );
}
