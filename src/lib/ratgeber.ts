// German guide articles (Ratgeber), written by the SEO department and approved
// by Luna on 2026-12-30. Keep the wording as it is; ask SEO before changing it.

export interface RatgeberSection {
  heading: string;
  text: string;
}

export interface RatgeberLink {
  label: string;
  href: string;
}

export interface RatgeberArticle {
  slug: string;
  metaTitle: string;
  description: string;
  title: string;
  intro: string[];
  sections: RatgeberSection[];
  outro?: string[];
  links: RatgeberLink[];
  // Real photos only, never cropped. The first one sits under the intro.
  photos: { src: string; alt: string; caption?: string }[];
}

export const RATGEBER: RatgeberArticle[] = [
  {
    slug: "andenken-verstorbener-hund",
    metaTitle: "Andenken an den verstorbenen Hund: 6 liebevolle Ideen",
    description:
      "Ideen für ein Andenken an Ihren Hund: vom Pfotenabdruck bis zum handgemalten Porträt. Kleine Dinge, die bleiben.",
    title: "Andenken an den verstorbenen Hund: 6 liebevolle Ideen",
    intro: [
      "Wenn ein Hund geht, wird es still im Haus. Viele wünschen sich dann etwas, das bleibt. Hier sind ein paar Ideen.",
    ],
    sections: [
      {
        heading: "1. Der Pfotenabdruck",
        text: "Mit Gips oder Ton lässt sich ein Abdruck seiner Pfote machen. Klein, aber sehr persönlich.",
      },
      {
        heading: "2. Eine Strähne Fell",
        text: "In einem kleinen Glas oder in einem Medaillon. Viele bewahren sie in einer Erinnerungsbox auf.",
      },
      {
        heading: "3. Die Erinnerungsbox",
        text: "Halsband, Lieblingsspielzeug, ein paar Fotos. Eine Box, die man öffnen kann, wenn man möchte.",
      },
      {
        heading: "4. Ein Baum im Garten",
        text: "An seinem Lieblingsplatz gepflanzt. So wächst jedes Jahr ein Stück Erinnerung weiter.",
      },
      {
        heading: "5. Eine Spende in seinem Namen",
        text: "Für ein Tierheim, damit ein anderer Hund ein Zuhause findet.",
      },
      {
        heading: "6. Ein handgemaltes Porträt",
        text: "Ein Bild, das Sie jeden Tag sehen. Wir malen Hunde nach Ihrem Lieblingsfoto von Hand, Schicht für Schicht auf klares Acryl. So wirkt das Porträt räumlich und fast lebendig.",
      },
    ],
    outro: ["Es gibt kein richtiges oder falsches Andenken. Nehmen Sie sich Zeit."],
    links: [{ label: "Mehr über unsere Andenken", href: "/de/andenken" }],
    photos: [
      { src: "/images/rd/p_pom.webp", alt: "Zwergspitz sitzt neben seinem handgemalten Porträt", caption: "Seite an Seite mit seinem Porträt" },
      { src: "/images/Single Pet Collection-20x20cm.jpg", alt: "Weißer Hund neben seinem Porträt auf Acryl", caption: "Ein Bild, das jeden Tag da ist" },
    ],
  },
  {
    slug: "geschenke-fuer-hundebesitzer",
    metaTitle: "Geschenke für Hundebesitzer, die von Herzen kommen",
    description:
      "Persönliche Geschenkideen für Hundemenschen: ein gemeinsamer Ausflug, ein Fotobuch oder ein handgemaltes Porträt des eigenen Hundes.",
    title: "Geschenke für Hundebesitzer, die von Herzen kommen",
    intro: [
      "Hundemenschen haben oft schon alles: Leine, Napf, Spielzeug. Was sie sich wirklich wünschen, hat meistens mit ihrem Hund zu tun.",
    ],
    sections: [
      {
        heading: "Zeit zusammen",
        text: "Ein Ausflug an einen neuen Lieblingsort. Ein Wochenende, an dem der Hund mitdarf.",
      },
      {
        heading: "Ein Fotobuch",
        text: "Die schönsten Bilder des Jahres, mit kleinen Notizen dazu. Einfach und sehr persönlich.",
      },
      {
        heading: "Etwas fürs Zuhause",
        text: "Ein Porträt ihres Hundes. Wir malen es nach einem Foto von Hand auf mehrere Schichten Acryl. Das Bild steht auf einem kleinen Aufsteller und passt in jedes Regal.",
      },
      {
        heading: "Wenn Sie kein Foto haben",
        text: "Mit unserem Geschenkgutschein sucht die beschenkte Person das Foto selbst aus. Der Gutschein ist sofort nach der Zahlung bereit.",
      },
    ],
    links: [
      { label: "Porträt ansehen", href: "/de/collection" },
      { label: "Geschenkgutschein", href: "/de/gift-card" },
    ],
    photos: [
      { src: "/images/rd/duo-after-w.webp", alt: "Handgemaltes Porträt von zwei Hunden auf Acryl", caption: "Zwei Hunde auf einem Bild" },
      { src: "/images/rd/g4c.webp", alt: "Handgemaltes Hundeporträt auf klarem Acryl" },
      { src: "/images/before-after/pom-after-straight.webp", alt: "Handgemaltes Porträt eines Zwergspitz auf Acryl" },
    ],
  },
  {
    slug: "geschenke-fuer-katzenliebhaber",
    metaTitle: "Geschenke für Katzenliebhaber: persönliche Ideen",
    description:
      "Geschenkideen für Katzenmenschen, die wirklich etwas bedeuten. Vom Kratzbaum bis zum handgemalten Porträt der eigenen Katze.",
    title: "Geschenke für Katzenliebhaber: persönliche Ideen",
    intro: [
      "Katzenmenschen erkennt man sofort. Ihre Katze ist das Wichtigste im Haus. Ein gutes Geschenk zeigt: Ich weiß, wie viel sie dir bedeutet.",
    ],
    sections: [
      {
        heading: "Für die Katze",
        text: "Ein neuer Kratzbaum oder ein Fensterplatz zum Sonnen. Fragen Sie vorher kurz, was schon da ist.",
      },
      {
        heading: "Ein gutes Foto",
        text: "Ein schön gerahmtes Bild ihrer Katze, mit Datum und einem kleinen Satz.",
      },
      {
        heading: "Ein Porträt, das fast lebt",
        text: "Wir malen Katzen nach einem Foto von Hand, Schicht für Schicht auf klares Acryl. Fell, Augen, Schnurrhaare: alles in mehreren Ebenen. Von vorne sieht es aus, als würde die Katze gleich blinzeln.",
      },
      {
        heading: "Für mehrere Katzen",
        text: "Zwei oder drei Katzen passen gemeinsam auf ein Bild.",
      },
    ],
    links: [
      { label: "Unsere Porträts", href: "/de/collection" },
      { label: "Geschenkgutschein", href: "/de/gift-card" },
    ],
    photos: [
      { src: "/images/rd/p_desk.webp", alt: "Perserkatze sitzt neben ihrem handgemalten Porträt", caption: "Seite an Seite mit ihrem Porträt" },
      { src: "/images/Multi Pet Collection-20x30cm-1.jpg", alt: "Gerahmtes Porträt von zwei Katzen" },
      { src: "/images/rd/multi-3cats.webp", alt: "Porträt von drei Katzen auf Acryl", caption: "Drei Katzen auf einem Bild" },
    ],
  },
  {
    slug: "foto-fuer-tierportraet",
    metaTitle: "Welches Foto eignet sich für ein Tierporträt?",
    description:
      "So finden Sie das richtige Foto für ein gemaltes Porträt Ihres Hundes oder Ihrer Katze. Drei einfache Tipps.",
    title: "Welches Foto eignet sich für ein Tierporträt?",
    intro: [
      "Sie brauchen kein Profifoto. Ein Handyfoto reicht oft völlig. Diese drei Dinge helfen am meisten:",
    ],
    sections: [
      {
        heading: "1. Das Gesicht gut erkennbar",
        text: "Die Augen sind das Wichtigste. Sie sollten scharf und gut zu sehen sein.",
      },
      {
        heading: "2. Natürliches Licht",
        text: "Ein Foto am Fenster oder draußen. Ohne Blitz, damit die Fellfarbe stimmt.",
      },
      {
        heading: "3. Auf Augenhöhe",
        text: "Gehen Sie in die Hocke. So wirkt Ihr Tier natürlich und das Porträt bekommt mehr Tiefe.",
      },
      {
        heading: "Nicht sicher?",
        text: "Schicken Sie uns zwei oder drei Fotos per WhatsApp. Wir sagen Ihnen ehrlich, welches am besten passt.",
      },
      {
        heading: "Ein älteres Foto?",
        text: "Auch das geht oft. Gerade bei einem Andenken ist das Lieblingsfoto wichtiger als die perfekte Qualität.",
      },
    ],
    links: [{ label: "Porträt bestellen", href: "/de/collection" }],
    photos: [
      { src: "/images/rd/golden-before-w.webp", alt: "Handyfoto eines Golden Retrievers bei Tageslicht", caption: "Das Foto" },
      { src: "/images/rd/golden-after-w.webp", alt: "Das fertige Porträt des Golden Retrievers auf Acryl", caption: "Das fertige Porträt" },
      { src: "/images/rd/ph-good.webp", alt: "Beispiel für ein gutes Foto: scharf, hell, auf Augenhöhe", caption: "Scharf, hell, auf Augenhöhe" },
    ],
  },
  {
    slug: "gemalt-oder-gedruckt",
    metaTitle: "Tierporträt: gemalt oder gedruckt? Der Unterschied",
    description:
      "Viele Tierporträts sind Drucke. Woran Sie ein echtes handgemaltes Porträt erkennen und warum es sich lohnt.",
    title: "Tierporträt: gemalt oder gedruckt?",
    intro: [
      "Wer online nach einem Tierporträt sucht, findet viele Angebote. Viele davon sind Drucke: Ein Foto wird digital bearbeitet und auf Papier oder Leinwand gedruckt. Das ist günstig und schnell.",
      "Ein gemaltes Porträt ist etwas anderes.",
    ],
    sections: [
      {
        heading: "Handarbeit",
        text: "Jeder Pinselstrich wird von Hand gesetzt. Kein Bild ist wie das andere.",
      },
      {
        heading: "Zeit",
        text: "Ein handgemaltes Porträt braucht Zeit. Bei uns sind es etwa drei Wochen, weil jede Schicht trocknen muss.",
      },
      {
        heading: "Tiefe",
        text: "Wir malen auf mehrere Schichten aus klarem Acryl. Hintereinander gestellt entsteht ein räumliches Bild. Das kann ein Druck nicht.",
      },
      {
        heading: "Woran Sie es erkennen",
        text: "Fragen Sie nach Fotos vom Malprozess. Wer wirklich malt, zeigt Ihnen gern, wie das Bild entsteht.",
      },
    ],
    links: [{ label: "So entstehen unsere Porträts", href: "/de/faqs" }],
    photos: [
      { src: "/images/home-hero.jpg", alt: "Seitenansicht: die einzelnen Acrylschichten eines Katzenporträts", caption: "Die Schichten von der Seite" },
      { src: "/video/art-you-can-feel-poster.jpg", alt: "Ein Porträt entsteht: Farben und Pinsel neben der Acrylschicht", caption: "Mitten im Malen" },
    ],
  },
];

export function findRatgeber(slug: string) {
  return RATGEBER.find((a) => a.slug === slug);
}
