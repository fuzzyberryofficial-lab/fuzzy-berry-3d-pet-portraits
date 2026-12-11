import type { CollectionKey, FrameColorKey, TypeKey } from "./catalog";

export type Lang = "en" | "de";
export type Step = "style" | "upload" | "shipping" | "payment" | "done";

export interface Translation {
  backToSite: string;
  chooseCollection: string;
  chooseCollectionSub: string;
  fromLabel: string;
  typeLabel: string;
  sizeLabel: string;
  frameLabel: string;
  frameColorLabel: string;
  frameGuideLink: string;
  frameGuideTitle: string;
  frameGuideClose: string;
  yes: string;
  no: string;
  continueUpload: string;
  uploadTitle: string;
  uploadSub: string;
  uploadPh1: string;
  uploadPh2: string;
  uploadPh3: string;
  uploadHint: string;
  photoTipsNote: string;
  photoOptionalNote: string;
  notesLabel: string;
  back: string;
  continueShipping: string;
  shippingTitle: string;
  shippingSub: string;
  fullName: string;
  email: string;
  address: string;
  city: string;
  postal: string;
  country: string;
  selectCountry: string;
  continuePayment: string;
  paymentTitle: string;
  stripeNote: string;
  payAssurances: string[];
  payWithStripe: string;
  redirectingToPay: string;
  verifyingPayment: string;
  paymentCancelledMsg: string;
  paymentFailedMsg: string;
  paymentVerifyErrorMsg: string;
  orderSummary: string;
  portrait: string;
  frameLine: string;
  shippingLine: string;
  discountLine: string;
  total: string;
  promoLabel: string;
  promoPlaceholder: string;
  promoAppliedMsg: string;
  promoNeedsFrameMsg: string;
  promoInvalidMsg: string;
  promoPercentAppliedMsg: string;
  promoAmountAppliedMsg: string;
  promoBannerMsg: string;
  orderConfirmed: string;
  thankYou: string;
  backToFuzzy: string;
  doneBody: string;
  confirmationSent: string;
  single: { kicker: string; title: string; body: string };
  multi: { kicker: string; title: string; body: string };
  types: Record<TypeKey, string>;
  frameColors: Record<FrameColorKey, string>;
  steps: Record<Step, string>;
}

export const TR: Record<Lang, Translation> = {
  en: {
    backToSite: "← Back to site",
    chooseCollection: "Choose Your Collection",
    chooseCollectionSub: "Pick a collection, then the portrait type and size.",
    fromLabel: "from",
    typeLabel: "Type",
    sizeLabel: "Size",
    frameLabel: "Add a frame, €20",
    frameColorLabel: "Frame color",
    frameGuideLink: "View Frame Color Guide",
    frameGuideTitle: "Frame Color Guide",
    frameGuideClose: "Close",
    yes: "Yes",
    no: "No",
    continueUpload: "Continue to Photo Upload",
    uploadTitle: "Upload Your Pet's Photo",
    uploadSub: "One clear photo is enough.",
    uploadPh1: "Add your pet's photo",
    uploadPh2: "+ Add another photo (optional)",
    uploadPh3: "+ Add a third photo (optional)",
    uploadHint: "Tap or drag a photo here",
    photoTipsNote: "🐾 Tip: your favourite pic of your furry friend: sharp, with that cute face clearly visible 💛",
    photoOptionalNote: "* No photo yet? Email it to us after ordering.",
    notesLabel: "Notes for our artist",
    back: "Back",
    continueShipping: "Continue to Shipping",
    shippingTitle: "Shipping Details",
    shippingSub: "Free shipping within the EU, carefully packed.",
    fullName: "Full name",
    email: "Email",
    address: "Address",
    city: "City",
    postal: "Postal code",
    country: "Country",
    selectCountry: "Select country",
    continuePayment: "Continue to Payment",
    paymentTitle: "Payment",
    stripeNote: "You'll be redirected to Stripe to complete payment securely.",
    payAssurances: ["Full refund until painting begins", "Free shipping within the EU", "Pay in instalments with Klarna"],
    payWithStripe: "Continue to Checkout",
    redirectingToPay: "Opening secure payment…",
    verifyingPayment: "Verifying your payment…",
    paymentCancelledMsg: "Checkout was cancelled. You can try again whenever you're ready.",
    paymentFailedMsg: "Payment wasn't completed. Please try again.",
    paymentVerifyErrorMsg: "Couldn't verify your payment. Please try again.",
    orderSummary: "Order Summary",
    portrait: "Portrait",
    frameLine: "Frame",
    shippingLine: "Shipping",
    discountLine: "Promo discount",
    total: "Total",
    promoLabel: "Promo code",
    promoPlaceholder: "Enter code",
    promoAppliedMsg: "🎉 Free frame applied!",
    promoNeedsFrameMsg: "Select \"Add a frame\" above to redeem this code.",
    promoInvalidMsg: "That code isn't valid.",
    promoPercentAppliedMsg: "🎉 {n}% off applied!",
    promoAmountAppliedMsg: "🎉 €{n} off applied!",
    promoBannerMsg: "🎉 Free frame code applied! Select \"Add a frame\" below to redeem it.",
    orderConfirmed: "Order Confirmed",
    thankYou: "Thank you,",
    backToFuzzy: "Back to Fuzzy Berry",
    doneBody:
      "We'll personally reach out to confirm your pet's photo before our artist begins. Your piece takes 2 to 3 weeks to hand-paint, plus shipping. We can't wait to help you celebrate the one who means so much to you.",
    confirmationSent: "Confirmation sent to",
    single: { kicker: "Single Pet", title: "Single Pet Portrait", body: "One companion, front and center." },
    multi: { kicker: "Multi Pet", title: "Multi Pet Portrait", body: "The whole crew together." },
    types: { head: "Head Portrait", body: "Half / Full Body", double: "Double Pets", triple: "Triple Pets" },
    frameColors: {
      purpleGold: "Purple Gold",
      lightGold: "Light Gold",
      titaniumGold: "Titanium Gold",
      matteBlack: "Matte Black",
      matteSilver: "Matte Silver",
      blackWalnut: "Black Walnut",
      naturalWood: "Natural Wood",
    },
    steps: { style: "1. Collection", upload: "2. Photos", shipping: "3. Shipping & Pay", payment: "3. Payment", done: "Confirmed" },
  },
  de: {
    backToSite: "← Zurück zur Website",
    chooseCollection: "Wählen Sie Ihre Kollektion",
    chooseCollectionSub: "Kollektion, dann Porträttyp und Größe wählen.",
    fromLabel: "ab",
    typeLabel: "Typ",
    sizeLabel: "Größe",
    frameLabel: "Rahmen hinzufügen, 20 €",
    frameColorLabel: "Rahmenfarbe",
    frameGuideLink: "Rahmenfarben ansehen",
    frameGuideTitle: "Rahmenfarben im Überblick",
    frameGuideClose: "Schließen",
    yes: "Ja",
    no: "Nein",
    continueUpload: "Weiter zum Foto-Upload",
    uploadTitle: "Laden Sie das Foto Ihres Haustiers hoch",
    uploadSub: "Ein gutes Foto reicht.",
    uploadPh1: "Foto Ihres Haustiers hinzufügen",
    uploadPh2: "+ Weiteres Foto (optional)",
    uploadPh3: "+ Drittes Foto (optional)",
    uploadHint: "Antippen oder Foto hierher ziehen",
    photoTipsNote: "🐾 Tipp: Ihr Lieblingsfoto von Ihrem Fellfreund: scharf und mit gut sichtbarem Schnäuzchen 💛",
    photoOptionalNote: "Noch kein Foto zur Hand? Schicken Sie es uns einfach nach der Bestellung per E-Mail.",
    notesLabel: "Hinweise für unsere Künstler",
    back: "Zurück",
    continueShipping: "Weiter zum Versand",
    shippingTitle: "Versanddetails",
    shippingSub: "Kostenloser Versand innerhalb der EU, gut geschützt verpackt.",
    fullName: "Vor- und Nachname",
    email: "E-Mail",
    address: "Straße und Hausnummer",
    city: "Stadt",
    postal: "Postleitzahl",
    country: "Land",
    selectCountry: "Land auswählen",
    continuePayment: "Weiter zur Zahlung",
    paymentTitle: "Zahlung",
    stripeNote: "Sie werden zu Stripe weitergeleitet, um sicher zu bezahlen.",
    payAssurances: ["Volle Rückerstattung bis Malbeginn", "Kostenloser Versand in der EU", "Ratenzahlung mit Klarna"],
    payWithStripe: "Weiter zur Kasse",
    redirectingToPay: "Sichere Zahlung wird geöffnet…",
    verifyingPayment: "Zahlung wird überprüft …",
    paymentCancelledMsg: "Der Bezahlvorgang wurde abgebrochen. Sie können es jederzeit erneut versuchen.",
    paymentFailedMsg: "Die Zahlung wurde nicht abgeschlossen. Bitte versuchen Sie es erneut.",
    paymentVerifyErrorMsg: "Zahlung konnte nicht überprüft werden. Bitte versuchen Sie es erneut.",
    orderSummary: "Bestellübersicht",
    portrait: "Porträt",
    frameLine: "Rahmen",
    shippingLine: "Versand",
    discountLine: "Rabattcode",
    total: "Gesamt",
    promoLabel: "Rabattcode",
    promoPlaceholder: "Code eingeben",
    promoAppliedMsg: "🎉 Kostenloser Rahmen aktiviert!",
    promoNeedsFrameMsg: "Wählen Sie oben „Rahmen hinzufügen“, um diesen Code einzulösen.",
    promoInvalidMsg: "Dieser Code ist ungültig.",
    promoPercentAppliedMsg: "🎉 {n} % Rabatt aktiviert!",
    promoAmountAppliedMsg: "🎉 {n} € Rabatt aktiviert!",
    promoBannerMsg: "🎉 Code für den kostenlosen Rahmen aktiviert! Wählen Sie unten „Rahmen hinzufügen“, um ihn einzulösen.",
    orderConfirmed: "Bestellung bestätigt",
    thankYou: "Danke,",
    backToFuzzy: "Zurück zu Fuzzy Berry",
    doneBody:
      "Wir melden uns persönlich, um das Foto mit Ihnen abzustimmen, bevor unser Künstler beginnt. Die Handmalerei dauert 2 bis 3 Wochen, dazu kommt der Versand. Wir freuen uns schon sehr darauf, gemeinsam mit Ihnen das Tier zu feiern, das Ihnen so viel bedeutet.",
    confirmationSent: "Bestätigung gesendet an",
    single: { kicker: "Einzeltier", title: "Einzeltier-Porträt", body: "Ein Begleiter ganz im Mittelpunkt." },
    multi: { kicker: "Mehrere Tiere", title: "Mehrtier-Porträt", body: "Ihre ganze Bande, gemeinsam auf einem Bild." },
    types: { head: "Kopfporträt", body: "Halb- / Ganzkörper", double: "Zwei Tiere", triple: "Drei Tiere" },
    frameColors: {
      purpleGold: "Violettgold",
      lightGold: "Hellgold",
      titaniumGold: "Titangold",
      matteBlack: "Mattschwarz",
      matteSilver: "Mattsilber",
      blackWalnut: "Schwarznuss",
      naturalWood: "Naturholz",
    },
    steps: { style: "1. Kollektion", upload: "2. Fotos", shipping: "3. Versand & Zahlung", payment: "3. Zahlung", done: "Bestätigt" },
  },
};

export const COLLECTION_KEYS: CollectionKey[] = ["single", "multi"];
