import type { Lang, NavTranslation } from "../site/navTypes";

export interface AboutTranslation extends NavTranslation {
  kicker: string;
  title: string;
  cocoAlt: string;
  p1: string;
  p2: string;
  p3: string;
  p4: string;
  p5: string;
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
    p1: "Every pet leaves an indelible mark on our hearts.",
    p2: "Fuzzy Berry began with Coco, my 16-year-old companion. Wanting to freeze time and preserve his gentle gaze, I began experimenting with multi-layered hand-painting on clear acrylic.",
    p3: "What started as a personal homage soon became our studio's core passion: transforming cherished pet memories into 3D fine art.",
    p4: "Every portrait still begins the exact same way: a quiet look at a photograph, and the question of how to hold onto that one expression forever. Before a single layer is painted, we spend hours studying the depth in their eyes, the direction of their fur, and the gentle tilt of their head.",
    p5: "Six acrylic layers later, what comes off the easel isn't a print. It's a small, living memory built by hand, crafted to last a lifetime. That's the promise we make with every portrait we package.",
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
    p1: "Jedes Haustier hinterlässt Spuren in unserem Herzen, die nie verblassen.",
    p2: "Fuzzy Berry begann mit Coco, meinem 16 Jahre alten Begleiter. Ich wollte die gemeinsame Zeit festhalten und seinen sanften Blick bewahren. So fing ich an, mit mehrschichtiger Handmalerei auf klarem Acryl zu experimentieren.",
    p3: "Was als Erinnerung an Coco begann, ist heute unsere Arbeit: Wir malen geliebte Tiere so, dass sie fast lebendig wirken.",
    p4: "Bis heute fängt jedes Porträt gleich an: Wir schauen uns das Foto lange und in Ruhe an. Die Augen, die Richtung des Fells, wie das Tier den Kopf hält. Erst dann malen wir die erste Schicht.",
    p5: "Nach sechs Schichten Acryl ist es kein Druck, sondern ein Bild, das fast lebt. Von Hand gemalt und so gemacht, dass es ein Leben lang hält.",
    privacy: "Datenschutz",
    returns: "Rückgaberecht",
  },
};
