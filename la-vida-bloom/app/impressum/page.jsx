import Header from "../../components/Header";
import "../../components/Legal.css";

export const metadata = { title: "Impressum – LA VIDA BLOOM" };

// ======================================================================
// HIER trägst du deine Angaben ein. Alles in [eckigen Klammern] ist ein PLATZHALTER.
// Optionale Felder: leer lassen ("") = der Abschnitt wird nicht angezeigt.
// ======================================================================
const D = {
  name: "Tugba Coban",
  firma: "LA VIDA BLOOM",
  rechtsform: "Einzelunternehmen",
  vertreter: "",              // nur bei GmbH/UG/GbR: Name der vertretungsberechtigten Person
  strasse: "Münsterplatz 1",
  plzOrt: "88250 Weingarten",
  telefon: "+49 155 60881354",
  email: "info@lavidabloom.de",

  // Nur ausfüllen, wenn zutreffend:
  registergericht: "",        // z. B. "Amtsgericht Ulm"
  registernummer: "",         // z. B. "HRB 123456"
  ustId: "",                  // Umsatzsteuer-ID nach § 27a UStG, z. B. "DE123456789"
  aufsicht: "",               // zuständige Kammer / Aufsichtsbehörde, falls zutreffend
  streitbeilegung: "",        // Hinweis zur Verbraucherschlichtung (siehe Hinweis in der Antwort)
  bildnachweis: "",           // z. B. "Fotos: Pexels / Name der Fotografin"
};

const isPlaceholder = (v) => v.trim().startsWith("[");

export default function Impressum() {
  return (
    <>
      <Header />
      <main className="wrap legal">
        <div className="eyebrow">Rechtliches</div>
        <h2>Impressum</h2>

        <h3>Angaben gemäß § 5 DDG</h3>
        <address>
          {D.firma}<br />
          {D.name}<br />
          Rechtsform: {D.rechtsform}<br />
          {D.vertreter && <>Vertretungsberechtigt: {D.vertreter}<br /></>}
          {D.strasse}<br />
          {D.plzOrt}
        </address>

        <h3>Kontakt</h3>
        <p>
          Telefon: {D.telefon}<br />
          E-Mail: {isPlaceholder(D.email) ? D.email : <a href={`mailto:${D.email}`}>{D.email}</a>}
        </p>

        {(D.registergericht || D.registernummer) && (
          <>
            <h3>Registereintrag</h3>
            <p>
              {D.registergericht && <>Registergericht: {D.registergericht}<br /></>}
              {D.registernummer && <>Registernummer: {D.registernummer}</>}
            </p>
          </>
        )}

        {D.ustId && (
          <>
            <h3>Umsatzsteuer-ID</h3>
            <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {D.ustId}</p>
          </>
        )}

        {D.aufsicht && (
          <>
            <h3>Zuständige Aufsichtsbehörde / Kammer</h3>
            <p>{D.aufsicht}</p>
          </>
        )}

        {D.streitbeilegung && (
          <>
            <h3>Verbraucherstreitbeilegung</h3>
            <p>{D.streitbeilegung}</p>
          </>
        )}

        <h3>Haftung für Links</h3>
        <p>
          Diese Webseite enthält Links zu externen Webseiten Dritter (zum Beispiel Instagram, TikTok, Google, Calendly),
          auf deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte übernehmen wir keine Gewähr.
          Verantwortlich ist stets der jeweilige Anbieter oder Betreiber.
        </p>

        <h3>Urheberrecht</h3>
        <p>
          Die Inhalte und Werke auf dieser Webseite unterliegen dem deutschen Urheberrecht. Vervielfältigung,
          Bearbeitung und Verbreitung außerhalb der Grenzen des Urheberrechts bedürfen der Zustimmung der jeweiligen
          Urheberin bzw. des jeweiligen Urhebers.
        </p>

        {D.bildnachweis && (
          <>
            <h3>Bildnachweis</h3>
            <p>{D.bildnachweis}</p>
          </>
        )}
      </main>
    </>
  );
}
