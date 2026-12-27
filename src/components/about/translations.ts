import type { Lang, NavTranslation } from "../site/navTypes";

export interface AboutTranslation extends NavTranslation {
  kicker: string;
  title: string;
  cocoAlt: string;
  lead: string;
  blocks: { title: string; text: string }[];
  signoff: string;
  privacy: string;
  returns: string;
}

export const TR: Record<Lang, AboutTranslation> = {
  en: {
    navHome: "Home",
    navCollection: "Collection",
    navAbout: "About Us",
    navFaqs: "FAQs",
    navContact: "Contact us",
    navShowroom: "Visit Us",
    navGift: "Gift Voucher",
    startPortrait: "Start Your Portrait",
    kicker: "Our Story",
    title: "The Story Behind Fuzzy Berry",
    cocoAlt: "Coco, the pet who started it all",
    lead: "Every pet leaves paw prints on our hearts.",
    blocks: [
      { title: "It all began with Coco", text: "Coco was by my side for 16 years. I wanted to keep his gentle look forever. So I started painting on clear acrylic." },
      { title: "How we paint today", text: "Every portrait starts with your photo. We look closely: the eyes, the fur, the tilt of the head. Then we paint, layer by layer." },
      { title: "A picture that stays", text: "Six layers later, it's not a print. It's a picture that almost breathes. Made to last a lifetime." },
    ],
    signoff: "With love, Luna",
    privacy: "Privacy Policy",
    returns: "Return Policy",
  },
  de: {
    navHome: "Startseite",
    navCollection: "Kollektion",
    navAbout: "Über uns",
    navFaqs: "FAQs",
    navContact: "Kontakt",
    navShowroom: "Showroom",
    navGift: "Gutschein",
    startPortrait: "Porträt bestellen",
    kicker: "Unsere Geschichte",
    title: "Die Geschichte von Fuzzy Berry",
    cocoAlt: "Coco, das Haustier, mit dem alles begann",
    lead: "Jedes Haustier hinterlässt Spuren im Herzen.",
    blocks: [
      { title: "Alles begann mit Coco", text: "Coco war 16 Jahre an meiner Seite. Ich wollte seinen sanften Blick für immer festhalten. So begann ich, auf klares Acryl zu malen." },
      { title: "So malen wir heute", text: "Jedes Porträt beginnt mit Ihrem Foto. Wir schauen genau hin: Augen, Fell, Kopfhaltung. Dann malen wir Schicht für Schicht." },
      { title: "Ein Bild, das bleibt", text: "Sechs Schichten später: kein Druck, sondern ein Bild, das fast lebt. Für ein ganzes Leben." },
    ],
    signoff: "Von Herzen, Luna",
    privacy: "Datenschutz",
    returns: "Rückgaberecht",
  },
};
