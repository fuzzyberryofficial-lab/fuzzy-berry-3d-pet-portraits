"use client";

import { useState } from "react";
import Link from "next/link";
import s from "./rd.module.css";
import type { Lang } from "../site/navTypes";

export const WHATSAPP = "https://wa.me/4368864706201";

export function BaSlider({
  before,
  after,
  lang,
  wide,
}: {
  before: string;
  after: string;
  lang: Lang;
  /** landscape box (6:5) for wide photos such as two pets side by side */
  wide?: boolean;
}) {
  const [pos, setPos] = useState(50);
  const en = lang === "en";
  return (
    <div className={`${s.ba} ${wide ? s.baWide : ""}`}>
      <img src={after} alt={en ? "Finished portrait" : "Fertiges Porträt"} loading="lazy" />
      <img
        src={before}
        alt={en ? "Original photo" : "Originalfoto"}
        loading="lazy"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className={s.pill} style={{ left: 14 }}>{en ? "Your photo" : "Ihr Foto"}</span>
      <span className={s.pill} style={{ right: 14 }}>{en ? "Our portrait" : "Unser Porträt"}</span>
      <div className={s.knob} style={{ left: `${pos}%` }}>
        <span>⇆</span>
      </div>
      <input
        className={s.baRange}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={en ? "Compare photo and portrait" : "Foto und Porträt vergleichen"}
      />
    </div>
  );
}

const TRUST_ICONS = [
  // photo
  <svg key="p" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2" /><circle cx="12" cy="13" r="3.5" /><path d="M8.5 6l1.5-2h4l1.5 2" /></svg>,
  // refund
  <svg key="r" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4h4" /><path d="M15 9.2a3.4 3.4 0 1 0 0 5.6M8.6 11.2h4.4M8.6 12.9h4.4" /></svg>,
  // location
  <svg key="l" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></svg>,
  // chat
  <svg key="c" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z" /></svg>,
];

export function TrustStrip({ lang }: { lang: Lang }) {
  const items =
    lang === "en"
      ? [
          ["Photo before shipping", "You see your finished portrait first."],
          ["Full refund", "until we start painting."],
          ["See them in person", "in Frankfurt and Munich."],
          ["Real people answer", "Luna and Max, on WhatsApp."],
        ]
      : [
          ["Foto vor dem Versand", "Sie sehen Ihr Porträt zuerst."],
          ["Volle Rückerstattung", "bis wir mit dem Malen beginnen."],
          ["Live ansehen", "in Frankfurt und München."],
          ["Persönlich erreichbar", "Luna und Max, per WhatsApp."],
        ];
  return (
    <section className={s.trustBand}>
      <div className={`${s.wrap} ${s.trust}`}>
        {items.map(([a, b], i) => (
          <div key={a} className={s.trustItem}>
            <span className={s.trustIcon}>{TRUST_ICONS[i]}</span>
            <div>
              <strong>{a}</strong>
              <span>{b}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type Row = { label: string; price: number; popular?: boolean };

export function PriceCards({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const popular = en ? "Most popular" : "Am beliebtesten";
  const two = en ? "Two pets" : "Zwei Tiere";
  const three = en ? "Three pets" : "Drei Tiere";
  const cards: { img: string; alt: string; title: string; href: string; rows: Row[] }[] = [
    {
      img: "/images/rd/g4c.webp",
      alt: en ? "Portrait of a Bichon" : "Einzelporträt eines Bichons",
      title: en ? "One pet · head" : "Ein Tier · Kopf",
      href: "/checkout",
      rows: [
        { label: "20 × 20 cm", price: 179 },
        { label: "25 × 25 cm", price: 199, popular: true },
        { label: "30 × 30 cm", price: 209 },
      ],
    },
    {
      img: "/images/rd/body-z.webp",
      alt: en ? "Full-body cat portrait on a stand" : "Porträt einer ganzen Katze auf dem Aufsteller",
      title: en ? "One pet · full body" : "Ein Tier · ganzer Körper",
      href: "/checkout",
      rows: [
        { label: "25 × 25 cm", price: 209 },
        { label: "20 × 30 cm", price: 229, popular: true },
        { label: "30 × 30 cm", price: 229 },
      ],
    },
    {
      img: "/images/rd/multi-3cats.webp",
      alt: en ? "Three cats in one portrait" : "Drei Katzen in einem Porträt",
      title: en ? "Two or three pets" : "Zwei oder drei Tiere",
      href: "/checkout",
      rows: [
        { label: `${two} · 20 × 30 cm`, price: 279 },
        { label: `${two} · 20 × 40 cm`, price: 279 },
        { label: `${three} · 20 × 40 cm`, price: 329 },
      ],
    },
  ];
  return (
    <div className={s.grid3}>
      {cards.map((c) => (
        <Link key={c.title} href={c.href} className={s.card}>
          <img src={c.img} alt={c.alt} loading="lazy" />
          <div className={s.cardIn}>
            <h3 className={s.h3} style={{ marginBottom: 10 }}>{c.title}</h3>
            {c.rows.map((r) => (
              <div key={r.label} className={s.row}>
                <span>
                  {r.label}
                  {r.popular && <span className={s.badge}>{popular}</span>}
                </span>
                <b>{en ? `€${r.price}` : `${r.price} €`}</b>
              </div>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}

export function PayMarks({ lang }: { lang: Lang }) {
  return (
    <div className={s.pay}>
      {lang === "en" ? "Secure payment:" : "Sicher bezahlen:"}
      {["Visa", "Mastercard", "Apple Pay", "Klarna"].map((m) => (
        <span key={m} className={s.payMark}>{m}</span>
      ))}
    </div>
  );
}

export function PhotoGuide({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const items: { src: string; ok: boolean; title: string; text: string }[] = en
    ? [
        { src: "ph-good", ok: true, title: "✓ Like this", text: "Sharp, daylight, eyes clearly visible" },
        { src: "ph-blur", ok: false, title: "✗ Blurry", text: "Fur and eyes can't be painted" },
        { src: "ph-dark", ok: false, title: "✗ Too dark", text: "Colours get lost" },
        { src: "ph-far", ok: false, title: "✗ Too far away", text: "Your pet is too small in the picture" },
      ]
    : [
        { src: "ph-good", ok: true, title: "✓ So ist es ideal", text: "Scharf, Tageslicht, Augen gut sichtbar" },
        { src: "ph-blur", ok: false, title: "✗ Unscharf", text: "Fell und Augen lassen sich nicht malen" },
        { src: "ph-dark", ok: false, title: "✗ Zu dunkel", text: "Farben gehen verloren" },
        { src: "ph-far", ok: false, title: "✗ Zu weit weg", text: "Ihr Tier ist zu klein im Bild" },
      ];
  return (
    <div className={s.phguide}>
      {items.map((i) => (
        <figure key={i.src} className={i.ok ? s.ok : s.no}>
          <img src={`/images/rd/${i.src}.webp`} alt={i.title} loading="lazy" />
          <figcaption>
            <b>{i.title}</b>
            {i.text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Faq({ q, children, open }: { q: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className={s.faq} open={open}>
      <summary>{q}</summary>
      <div className={s.answer}>{children}</div>
    </details>
  );
}
