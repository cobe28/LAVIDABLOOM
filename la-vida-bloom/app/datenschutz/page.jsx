import Header from "../../components/Header";
import "../../components/Legal.css";

export const metadata = { title: "Datenschutzerklärung – LA VIDA BLOOM" };

// ======================================================================
// ENTWURF – bitte prüfen lassen, bevor die Seite online geht.
// Alles in [eckigen Klammern] ist ein PLATZHALTER oder muss von dir geprüft werden.
// Die Angaben zum Verantwortlichen müssen mit dem Impressum übereinstimmen.
// ======================================================================
const V = {
  name: "LA VIDA BLOOM",
  strasse: "Münsterplatz 1",
  plzOrt: "88250 Weingarten",
  email: "info@lavidabloom.de",
  telefon: "+49 155 60881354",
};
const STAND = "Dezember 2026"; // bitte anpassen, wenn die Erklärung aktualisiert wird

export default function Datenschutz() {
  return (
    <>
      <Header />
      <main className="wrap legal">
        <div className="eyebrow">Rechtliches</div>
        <h2>Datenschutzerklärung</h2>
        <p>Stand: {STAND}</p>

        <h3>1. Verantwortlicher</h3>
        <address>
          {V.name}<br />
          {V.strasse}<br />
          {V.plzOrt}<br />
          E-Mail: {V.email}<br />
          Telefon: {V.telefon}
        </address>

        <h3>2. Allgemeines zur Datenverarbeitung</h3>
        <p>
          Wir verarbeiten personenbezogene Daten nur, soweit es zur Bereitstellung dieser Webseite, zur Terminvergabe
          und zur Kommunikation mit Ihnen erforderlich ist. Rechtsgrundlagen sind die Datenschutz-Grundverordnung
          (DSGVO), das Bundesdatenschutzgesetz (BDSG) und das Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG).
        </p>

        <h3>3. Hosting und Server-Logfiles (Vercel)</h3>
        <p>
          Diese Webseite wird bei Vercel Inc., c/o EDPO, Avenue Huart Hamoir 71, 1030 Brüssel, Belgien, gehostet. Beim Aufruf der Seite
          werden automatisch Daten in Server-Logfiles verarbeitet, insbesondere die IP-Adresse, Datum und Uhrzeit des Zugriffs,
          die aufgerufene Seite, die Browserkennung und das Betriebssystem.
        </p>
        <p>
          Zweck ist der sichere und stabile Betrieb der Webseite. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
          (berechtigtes Interesse an einem sicheren Betrieb). Die Daten werden nach 30 Tagen gelöscht.
        </p>
        <p>
          Für die Datenübermittlung in die USA stützt sich Vercel 
          auf den Angemessenheitsbeschluss der Europäischen Kommission zum EU-U.S. Data Privacy Framework (DPF) gemäß Art. 45 
          DSGVO, unter dem Vercel zertifiziert ist. Ergänzend und für den Fall, dass der Angemessenheitsbeschluss nicht greifen sollte, 
          haben wir mit Vercel einen Vertrag zur Auftragsverarbeitung (Data Processing Addendum) nach Art. 28 DSGVO einschließlich der 
          aktuellen EU-Standardvertragsklauseln (SCC) gemäß Art. 46 Abs. 2 lit. c DSGVO abgeschlossen, um ein angemessenes Datenschutzniveau vertraglich abzusichern.
        </p>

        <h3>4. Cookies und Speicherung im Endgerät</h3>
        <p>
          Diese Webseite setzt selbst keine Cookies zu Analyse- oder Werbezwecken und nutzt keine Tracking-Dienste.
          Beim Buchungskalender (siehe Ziffer 6) können durch den Anbieter Cookies oder vergleichbare Technologien
          eingesetzt werden. Dies geschieht nur nach Ihrer Einwilligung (§ 25 Abs. 1 TDDDG).
        </p>

        <h3>5. Kontaktaufnahme</h3>
        <p>
          Wenn Sie uns per E-Mail, Telefon oder Messenger kontaktieren, verarbeiten wir Ihre Angaben (zum Beispiel Name,
          Kontaktdaten und den Inhalt Ihrer Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist
          Art. 6 Abs. 1 lit. b DSGVO, soweit die Anfrage mit einem Vertrag oder einer Terminbuchung zusammenhängt, sonst
          Art. 6 Abs. 1 lit. f DSGVO. Wir löschen die Daten, sobald die Anfrage erledigt ist und keine gesetzlichen
          Aufbewahrungspflichten entgegenstehen.
        </p>

        <h3>6. Online-Terminbuchung über Calendly</h3>
        <p>
          Für die Online-Terminbuchung binden wir den Dienst Calendly der Calendly LLC, 115 E Main St, Ste A1B, Buford, GA 30518, USA,
          ein. Das Buchungsfenster wird erst geladen, wenn Sie auf der Buchungsseite ausdrücklich zustimmen
          (Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Erst dann wird eine Verbindung zu den
          Servern von Calendly hergestellt, dabei wird insbesondere Ihre IP-Adresse übermittelt, und es können Cookies gesetzt werden.
        </p>
        <p>
          Wenn Sie einen Termin buchen, verarbeitet Calendly die von Ihnen eingegebenen Daten (zum Beispiel Name, E-Mail-Adresse,
          gewählte Behandlung, Terminzeitpunkt und optionale Angaben), damit der Termin vereinbart und bestätigt werden kann.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen). Die Daten werden auch in
          unserem Kalender verarbeitet. Wir speichern Termindaten, solange sie für die Durchführung erforderlich sind und
          gesetzliche Aufbewahrungsfristen es verlangen.
        </p>
        <p>
          Eine Datenübermittlung in die USA stützt sich auf den Angemessenheitsbeschluss der Europäischen Kommission zum EU-U.S. 
          Data Privacy Framework (DPF) gemäß Art. 45 DSGVO, unter dem Calendly zertifiziert ist, sowie ergänzend auf die 
          Standardvertragsklauseln der Europäischen Kommission (Art. 46 Abs. 2 lit. c DSGVO). Mit Calendly besteht ein 
          Auftragsverarbeitungsvertrag (Data Processing Addendum) gemäß Art. 28 DSGVO. Weitere Informationen finden Sie in der 
          Datenschutzerklärung von Calendly unter: https://calendly.com/legal/privacy-notice.
        </p>

        <h3>7. Bewertungen (Google) und Kundenstimmen</h3>
        <p>
          Auf unserer Webseite verlinken wir auf unser Profil bei Google, damit Sie dort Bewertungen lesen oder abgeben
          können. Dabei werden erst beim Klick auf den Link Daten an Google übertragen; es gilt dann die Datenschutzerklärung
          von Google. Bewertungen, die Sie bei Google abgeben, werden von Google veröffentlicht und verantwortet.
        </p>
        <p>
          Auf unserer Bewertungsseite können Sie einen Text eingeben. Dieser Text wird nur in Ihre Zwischenablage kopiert und nicht an uns
          übertragen oder gespeichert. Zitate aus Bewertungen zeigen wir nur mit Einwilligung der jeweiligen Person
          (Art. 6 Abs. 1 lit. a DSGVO). Sie können diese Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.
        </p>

        <h3>8. Links zu Instagram und TikTok</h3>
        <p>
          Wir verlinken auf unsere Profile bei Instagram (Meta Platforms Ireland Limited) und TikTok (TikTok Technology Limited).
          Es werden keine Plug-ins eingebunden. Erst wenn Sie auf einen Link klicken, werden Daten an den jeweiligen Anbieter
          übertragen, und dessen Datenschutzerklärung gilt.
        </p>

        <h3>9. Schriftarten</h3>
        <p>
          Die auf dieser Webseite verwendeten Schriftarten werden von unserem eigenen Server bzw. Hosting-Anbieter ausgeliefert.
          Es wird keine Verbindung zu Servern von Google hergestellt.
        </p>

        <h3>10. Ihre Rechte</h3>
        <p>
          Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
          Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage von
          Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft
          widerrufen. Wenden Sie sich dazu an die oben genannte Kontaktadresse.
        </p>

        <h3>11. Beschwerderecht bei der Aufsichtsbehörde</h3>
        <p>
          Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig für uns ist:
        </p>
        <address>
          Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg<br />
          Lautenschlagerstraße 20, 70173 Stuttgart<br />
          Postfach 10 29 32, 70025 Stuttgart<br />
          E-Mail: poststelle@lfdi.bwl.de
        </address>

        <h3>12. Sicherheit</h3>
        <p>
          Diese Webseite nutzt eine verschlüsselte Übertragung (SSL/TLS). Sie erkennen sie an „https://“ in der Adresszeile
          Ihres Browsers.
        </p>

        <h3>13. Änderungen dieser Erklärung</h3>
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich unsere Dienste oder die Rechtslage ändern. Es gilt die jeweils
          hier veröffentlichte Fassung.
        </p>
      </main>
    </>
  );
}
