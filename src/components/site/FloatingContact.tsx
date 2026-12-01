"use client";

import Link from "@/components/site/LocalLink";
import { useEffect, useState } from "react";
import { useLang } from "./useLang";
import styles from "./FloatingContact.module.css";

const WHATSAPP = "https://wa.me/4368864706201";

// Phones: a bottom bar with "Order" + a WhatsApp button, shown once the
// visitor has scrolled past the first screen (so it never covers a headline).
// Desktop: only a small round WhatsApp button bottom-right; "Order" already
// sits in the top menu. Not used on the checkout page, which stays minimal.
export default function FloatingContact({ showOrder = true }: { showOrder?: boolean }) {
  const [lang] = useLang();
  const en = lang === "en";
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waLabel = en ? "Ask us on WhatsApp" : "Per WhatsApp fragen";

  return (
    <>
      <div className={`${styles.bar} ${shown ? styles.shown : ""}`}>
        {showOrder && (
          <Link href="/checkout" className={styles.order}>
            {en ? "Start your portrait · from €179" : "Porträt bestellen · ab 179 €"}
          </Link>
        )}
        <a href={WHATSAPP} target="_blank" rel="noopener" className={styles.wa} aria-label={waLabel} title={waLabel}>
          <WaIcon />
        </a>
      </div>
      <div className={styles.spacer} />
    </>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c2 1.1 4.2 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.8-1.6l-.4-.2-3.9 1.2 1.2-3.7-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.3 16 26.3zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.4c.2.2 2.3 3.5 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z"
      />
    </svg>
  );
}
