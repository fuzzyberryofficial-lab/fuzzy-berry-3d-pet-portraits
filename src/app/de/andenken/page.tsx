import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import AndenkenPage from "@/components/andenken/AndenkenPage";

export const metadata: Metadata = {
  title: { absolute: "Andenken an Ihr Haustier: handgemaltes 3D-Portrait vom Foto" },
  description:
    "Ein liebevolles Andenken an Ihren Hund oder Ihre Katze. Wir malen Ihr Haustier nach Ihrem Lieblingsfoto von Hand, Schicht für Schicht auf klares Acryl. Ab 179 €.",
  // German only for now, so no hreflang pair.
  alternates: { canonical: `${SITE_URL}/de/andenken` },
};

export default function Page() {
  return <AndenkenPage />;
}
