import type { Metadata } from "next";
import GewinnspielPage from "@/components/gewinnspiel/GewinnspielPage";

export const metadata: Metadata = {
  title: "Gewinnspiel Teilnahmebedingungen",
  description: "Teilnahmebedingungen für das FuzzyBerry Instagram-Gewinnspiel zu Neujahr 2027: 3 Gutscheine à 100 € und 5 Gutscheine à 50 €.",
  // A short-lived page: keep it out of search results.
  robots: { index: false, follow: true },
};

export default function Page() {
  return <GewinnspielPage />;
}
