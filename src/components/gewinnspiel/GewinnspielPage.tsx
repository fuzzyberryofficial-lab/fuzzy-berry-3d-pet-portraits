import { baloo, poppins } from "../site/fonts";
import Link from "@/components/site/LocalLink";
import siteStyles from "../site/site.module.css";
import styles from "../policies/PoliciesPage.module.css";

// Teilnahmebedingungen for the New Year / 1,000 followers Instagram giveaway
// (01.01.2027 to 10.01.2027). Linked from the IG bio. German only: the rules
// are written for DE/AT entrants.
const RULES: { title: string; text: string }[] = [
  {
    title: "Veranstalter",
    text: "FuzzyBerry, Wien. Kontakt: fuzzyberry.official@gmail.com.",
  },
  {
    title: "Zeitraum",
    text: "01.01.2027, 19:00 Uhr bis 10.01.2027, 23:59 Uhr (MEZ).",
  },
  {
    title: "Teilnahme",
    text: "Teilnahmeberechtigt sind Personen ab 18 Jahren mit Wohnsitz in der EU. Die Teilnahme ist kostenlos und unabhängig von einem Kauf.",
  },
  {
    title: "So nimmst du teil",
    text: "Folge @fuzzyberry.official, kommentiere unter dem Gewinnspiel-Beitrag mit einem Foto deines Haustiers (falls deine App noch keine Foto-Kommentare anbietet, genügt der Name deines Haustiers) und teile den Beitrag in deiner Story mit Markierung @fuzzyberry.official. Jede Person kann einmal gewinnen.",
  },
  {
    title: "Gewinne",
    text: "3 Gutscheine à 100 € und 5 Gutscheine à 50 € für ein handgemaltes 3D-Portrait auf www.fuzzyberry.de. Der Gutschein wird auf den Preis des Portraits angerechnet (Portraits ab 179 €); den Restbetrag zahlt der Gewinner selbst. Gutscheine sind einmal einlösbar, bis 30.06.2027 gültig und nicht in bar auszahlbar. Versand innerhalb der EU kostenlos.",
  },
  {
    title: "Ermittlung",
    text: "Die Gewinner werden am 11.01.2027 per Zufall unter allen gültigen Kommentaren ausgelost und per Instagram-Direktnachricht benachrichtigt. Meldet sich ein Gewinner nicht innerhalb von 7 Tagen, wird neu ausgelost. Wir fragen nie nach Zahlungsdaten oder Passwörtern.",
  },
  {
    title: "Veröffentlichung",
    text: "Wir nennen Gewinner in unserer Story nur mit Vornamen und Stadt.",
  },
  {
    title: "Datenschutz",
    text: "Wir verwenden die Daten der Gewinner nur zur Benachrichtigung und Zustellung des Gewinns und löschen sie danach. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Du kannst Auskunft, Berichtigung oder Löschung verlangen und dich bei der zuständigen Datenschutzbehörde beschweren.",
  },
  {
    title: "Instagram",
    text: "Dieses Gewinnspiel steht in keiner Verbindung zu Instagram und wird von Instagram weder gesponsert, unterstützt noch organisiert. Instagram ist von jeglicher Haftung freigestellt.",
  },
  {
    title: "Ausschluss",
    text: "Wir behalten uns vor, Teilnehmer bei Manipulation (z. B. Fake-Accounts) auszuschließen.",
  },
];

export default function GewinnspielPage() {
  return (
    <div lang="de" className={`${siteStyles.page} ${baloo.variable} ${poppins.variable}`}>
      <nav className={siteStyles.navStatic}>
        <Link href="/de" className={siteStyles.brand} style={{ fontSize: 32 }}>
          <span className={siteStyles.brandFuzzy}>Fuzzy</span> <span className={siteStyles.brandBerry}>Berry</span>
        </Link>
        <Link href="/de" className={siteStyles.backLink} style={{ marginLeft: "auto" }}>
          Zur Startseite
        </Link>
      </nav>

      <div className={styles.wrap}>
        <section className={styles.section}>
          <p className={styles.legal}>Gewinnspiel</p>
          <h1 data-nofit className={styles.title} style={{ fontSize: "clamp(22px, 6vw, 32px)", overflowWrap: "anywhere", hyphens: "auto" }}>Teilnahmebedingungen „1.000 Follower &amp; Neujahr“</h1>
          <ol style={{ paddingLeft: 20, margin: 0 }}>
            {RULES.map((r) => (
              <li key={r.title} className={styles.paragraph} style={{ marginBottom: 14 }}>
                <strong>{r.title}:</strong> {r.text}
              </li>
            ))}
          </ol>
          <p className={styles.paragraph} style={{ marginTop: 24 }}>
            Zum Gewinnspiel-Beitrag:{" "}
            <a href="https://www.instagram.com/fuzzyberry.official/" className={styles.link}>
              @fuzzyberry.official
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
