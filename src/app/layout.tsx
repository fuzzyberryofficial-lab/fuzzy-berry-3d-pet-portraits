import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import FunnelPageView from "@/components/site/FunnelPageView";
import AnnouncementBar from "@/components/site/AnnouncementBar";
import MetaPixel from "@/components/site/MetaPixel";
import ConsentBanner from "@/components/site/ConsentBanner";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = localFont({
  src: "../fonts/geist-var.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "../fonts/geist-mono-var.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

const DESCRIPTION =
  "Handgemalte 3D-Haustierporträts auf mehreren Acrylschichten, nach Ihrem Foto gemalt. Ab €179, kostenloser Versand. Hand-painted 3D pet portraits.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FuzzyBerry – Handgemalte 3D-Haustierporträts | 3D Pet Portraits",
    template: "%s – FuzzyBerry",
  },
  description: DESCRIPTION,
  applicationName: "FuzzyBerry",
  openGraph: {
    type: "website",
    siteName: "FuzzyBerry",
    locale: "de_DE",
    alternateLocale: ["en_GB"],
    title: "FuzzyBerry – Handgemalte 3D-Haustierporträts",
    description: DESCRIPTION,
    // Preview picture when the site is shared (WhatsApp, Facebook, IG DMs).
    images: [{ url: "/images/home-hero.jpg", alt: "Hand-painted 3D pet portrait on layered acrylic by FuzzyBerry" }],
  },
};

// Tells Google the brand name ("FuzzyBerry", also written "Fuzzy Berry"),
// the website and the official social accounts.
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FuzzyBerry",
  alternateName: ["Fuzzy Berry", "fuzzyberry.de"],
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.ico`,
  sameAs: [
    "https://www.instagram.com/fuzzyberry.official/",
    "https://www.facebook.com/profile.php?id=61584210684045",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <MetaPixel />
        <AnnouncementBar />
        {children}
        <Analytics />
        <FunnelPageView />
        <ConsentBanner />
      </body>
    </html>
  );
}
