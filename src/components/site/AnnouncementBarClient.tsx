"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import localFont from "next/font/local";
import { useLang } from "./useLang";
import type { AnnouncementSettings } from "@/lib/adminData";
import styles from "./AnnouncementBar.module.css";

const baloo = localFont({ src: "../../fonts/fraunces-var.woff2", weight: "500 800", variable: "--font-baloo-announce" });

const DISMISS_KEY = "fb_announcement_dismissed";

export default function AnnouncementBarClient({ settings }: { settings: AnnouncementSettings }) {
  const pathname = usePathname();
  const [lang] = useLang();
  const [visible, setVisible] = useState(true);

  // A fingerprint of the current announcement's content. Dismissal is
  // recorded against this exact fingerprint (not just "1"), so editing the
  // announcement in the admin panel — new text, new colors — automatically
  // un-dismisses it for everyone, instead of it staying hidden forever for
  // anyone who closed a previous (possibly unrelated) announcement.
  const fingerprint = `${settings.textEn}|${settings.textDe}|${settings.bgColor}|${settings.textColor}`;

  useEffect(() => {
    // One-time correction after hydration: localStorage isn't available on
    // the server, so a previous dismissal can only be applied client-side.
    const dismissed = window.localStorage.getItem(DISMISS_KEY);
    if (dismissed === fingerprint) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
    }
  }, [fingerprint]);

  const dismiss = () => {
    try {
      window.localStorage.setItem(DISMISS_KEY, fingerprint);
    } catch {}
    setVisible(false);
  };

  if (!settings.enabled || !visible || pathname?.startsWith("/admin")) return null;

  const text = lang === "de" ? settings.textDe : settings.textEn;
  if (!text) return null;

  return (
    <div
      className={`${styles.bar} ${baloo.variable}`}
      style={{ background: settings.bgColor, color: settings.textColor }}
    >
      <p className={styles.text}>{text}</p>
      <button type="button" className={styles.close} aria-label="Dismiss announcement" onClick={dismiss}>
        ×
      </button>
    </div>
  );
}
