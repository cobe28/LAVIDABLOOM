// ======================================================================
// Inhalte der Leistungsseiten (eine Seite pro Signature-Leistung).
// ENTWURF: Alle Texte bitte vom Studio auf Richtigkeit prüfen und an die
// tatsächliche Arbeitsweise anpassen. Keine Heilversprechen verwenden
// (keine Aussagen wie "heilt", "entgiftet", "reduziert Cellulite").
//
// signature  = muss zum "slug" in leistungen-daten.js passen
// urlSlug    = Teil der Adresse: /leistungen/<urlSlug>
// image      = optional, z. B. "/leistungen/lymphdrainage.jpg" (Datei in public/leistungen/ ablegen)
// metaTitle  = Meta-Title für Google, max. 60 Zeichen
// metaDescription = Meta-Description für Google, max. 160 Zeichen  
//======================================================================

export const seiten = [
  {
    urlSlug: "k-facial-ravensburg",
    signature: "korean-skincare",
    metaTitle: "K-Facial in Ravensburg Weingarten Korean Skincare LA VIDA BLOOM",
    metaDescription:
      "K-Facial in Ravensburg, Weingarten, Oberschwaben, Bodensee: sanfte Gesichtsbehandlung nach koreanischer Methode für ruhige, gepflegte Haut.",
    eyebrow: "Korean Skincare",
    h1: "K-Facial & Glassskin",
    lead:
      "Das K-Facial verbindet sanfte Reinigung, mehrstufige Pflege und Massage zu einem Ritual für gut durchfeuchtete, ruhige Haut – inspiriert von der koreanischen Hautpflege und dem Ideal der „Glass Skin“.",
    image: "/public/leistungen/692fce78a3791da9e2acd3bac5b46296.jpg",
    imageAlt: "K-Facial Behandlung bei LA VIDA BLOOM in Weingarten",
    steps: [
      { title: "Hautanalyse & Beratung", text: "Wir sprechen über deine Haut und deine Wünsche und wählen passende Produkte aus." },
      { title: "Doppelte Reinigung", text: "Ein milder Reinigungsschritt in zwei Stufen entfernt Make-up, Sonnenschutz und Hautunreinheiten schonend." },
      { title: "Essenzen, Seren & Maske", text: "Mehrere leichte Pflegeschichten und eine Maske versorgen die Haut mit Feuchtigkeit." },
      { title: "Massage & Abschluss", text: "Eine sanfte Gesichtsmassage, Abschlusspflege und Sonnenschutz runden das Ritual ab." },
    ],
    benefits: [
      { title: "Frische & Feuchtigkeit", text: "Die Haut fühlt sich nach der Behandlung weich und frisch an." },
      { title: "Sanft zur Haut", text: "Schonende Produkte und Techniken, abgestimmt auf deinen Hauttyp." },
      { title: "Pflege-Tipps für zu Hause", text: "Du erfährst, wie du die Wirkung mit einer einfachen Routine verlängerst." },
      { title: "Zeit für dich", text: "Eine ruhige Auszeit mit Massage und Entspannung." },
    ],
    forWhom: {
      title: "Für wen ist das K-Facial geeignet?",
      text: "Für alle, die ihre Haut schonend und gründlich pflegen möchten – nach vorheriger Beratung für verschiedene Hauttypen.",
      points: [
        "Trockene, müde oder gestresste Haut",
        "Wunsch nach sanfter, aber gründlicher Pflege",
        "Vorbereitung auf besondere Anlässe",
        "Einstieg in eine koreanische Pflegeroutine",
      ],
    },
    note:
      "Bitte sag uns vorab Bescheid bei akuten Hauterkrankungen, offenen Stellen oder bekannten Allergien. Das K-Facial ist eine kosmetische Anwendung und ersetzt keine ärztliche Behandlung. Das Ergebnis ist individuell verschieden.",
    faq: [
      { q: "Wie lange dauert ein K-Facial?", a: "Je nach Variante etwa 45 bis 60 Minuten. Die genaue Dauer siehst du bei der jeweiligen Behandlung." },
      { q: "Wie oft sollte ich kommen?", a: "Viele Kundinnen kommen alle vier bis sechs Wochen. Wir beraten dich gern, was zu deiner Haut passt." },
      { q: "Muss ich etwas mitbringen?", a: "Nein. Du kannst geschminkt kommen, wir entfernen Make-up als Teil der Behandlung." },
    ],
  },
  {
    urlSlug: "brasilianische-lymphdrainage-ravensburg",
    signature: "lymphdrainage",
    metaTitle: "Brasilianische Lymphdrainage in Ravensburg | LA VIDA BLOOM",
    metaDescription:
      "Brasilianische Lymphdrainage in Ravensburg: fließende, rhythmische Wellness-Massage für ein leichteres Körpergefühl. Jetzt online Termin buchen.",
    eyebrow: "Signature-Behandlung",
    h1: "Brasilianische Lymphdrainage in Ravensburg",
    lead:
      "Eine fließende, rhythmische Massage mit sanftem, gleichmäßigem Druck. Sie wirkt tief entspannend und schenkt vielen ein spürbar leichteres Körpergefühl.",
    image: "",
    imageAlt: "Brasilianische Lymphdrainage bei LA VIDA BLOOM in Ravensburg",
    steps: [
      { title: "Gespräch", text: "Wir klären, welche Bereiche du behandelt haben möchtest und worauf wir achten sollen." },
      { title: "Ankommen", text: "Du liegst bequem und warm. Mit Öl bereiten wir die Haut für die Massage vor." },
      { title: "Die Massage", text: "Lange, fließende Bewegungen in gleichmäßigem Rhythmus, je nach Behandlung für Körper oder Gesicht." },
      { title: "Ausklang", text: "Zum Schluss ruhst du kurz nach. Du bekommst Tipps für den Rest des Tages, zum Beispiel ausreichend zu trinken." },
    ],
    benefits: [
      { title: "Tiefe Entspannung", text: "Der gleichmäßige Rhythmus beruhigt und hilft beim Abschalten." },
      { title: "Leichteres Körpergefühl", text: "Viele empfinden Beine und Körper danach als leichter und frischer." },
      { title: "Wohltat nach langen Tagen", text: "Gut für alle, die viel sitzen oder stehen." },
      { title: "Körper und Gesicht", text: "Je nach Wunsch als Ganzkörper- oder gezielte Behandlung buchbar." },
    ],
    forWhom: {
      title: "Für wen ist die Lymphdrainage geeignet?",
      text: "Für alle, die sich etwas Gutes tun und Körper und Geist entspannen möchten.",
      points: [
        "Menschen mit viel Sitzen oder Stehen im Alltag",
        "Wunsch nach einer ruhigen Wellness-Auszeit",
        "Zur Regeneration nach stressigen Wochen",
        "Als regelmäßige Selbstfürsorge",
      ],
    },
    note:
      "Dies ist eine kosmetische Wellness-Anwendung, keine ärztliche manuelle Lymphdrainage und kein Ersatz für eine medizinische Behandlung. Bei Erkrankungen (zum Beispiel akuten Entzündungen, Thrombose, Herz- oder Krebserkrankungen), bei Schwangerschaft oder im Zweifel hole bitte vorab ärztlichen Rat ein. Das Empfinden ist individuell verschieden.",
    faq: [
      { q: "Wie fühlt sich die Behandlung an?", a: "Sanft bis mittel kräftig, fließend und rhythmisch. Sie soll angenehm sein und nicht schmerzen." },
      { q: "Wie lange dauert eine Behandlung?", a: "Je nach Variante 30 bis 90 Minuten. Die genaue Dauer siehst du bei der jeweiligen Behandlung." },
      { q: "Wann sollte ich vorher ärztlichen Rat einholen?", a: "Bei Erkrankungen, Schwangerschaft oder Unsicherheit. Sprich uns im Zweifel vor dem Termin an." },
    ],
  },
  {
    urlSlug: "maderotherapie-ravensburg",
    signature: "maderotherapie",
    metaTitle: "Maderotherapie in Ravensburg | Körper & Gesicht | LA VIDA BLOOM",
    metaDescription:
      "Maderotherapie in Ravensburg: formende Massage mit Holzwerkzeugen für Körper und Gesicht. Jetzt online Termin buchen.",
    eyebrow: "Signature-Behandlung",
    h1: "Maderotherapie in Ravensburg",
    lead:
      "Bei der Maderotherapie arbeiten wir mit speziell geformten Holzwerkzeugen. Rollen, Gleiten und Kneten sorgen für eine kräftige, formende Massage von Körper oder Gesicht.",
    image: "",
    imageAlt: "Maderotherapie mit Holzwerkzeugen bei LA VIDA BLOOM in Ravensburg",
    steps: [
      { title: "Gespräch & Zielbereiche", text: "Wir besprechen deine Wünsche und legen die Bereiche fest, die wir behandeln." },
      { title: "Aufwärmen", text: "Mit Öl und den Händen bereiten wir Haut und Gewebe auf die Behandlung vor." },
      { title: "Arbeit mit Holzwerkzeugen", text: "Verschiedene Holzformen kommen zum Einsatz, mit Rollen, Gleiten und Kneten im kräftigen Druck." },
      { title: "Abschluss", text: "Sanfte Streichungen zum Ausklang und Tipps für die Zeit danach." },
    ],
    benefits: [
      { title: "Kräftige Massage", text: "Die Holzwerkzeuge erlauben eine gezielte, intensive Arbeit am Gewebe." },
      { title: "Durchblutung anregen", text: "Rollen und Kneten können die Durchblutung anregen und die Haut wärmen." },
      { title: "Straffes Körpergefühl", text: "Viele empfinden ihre Silhouette danach als gestraffter und das Hautbild als glatter." },
      { title: "Körper und Gesicht", text: "Als Körperbehandlung oder als sanfte Gesichtsmassage buchbar." },
    ],
    forWhom: {
      title: "Für wen ist die Maderotherapie geeignet?",
      text: "Für alle, die eine intensivere, formende Massage mögen und etwas für ihr Körpergefühl tun möchten.",
      points: [
        "Wunsch nach einer kräftigen Massage",
        "Interesse an formenden Körperbehandlungen",
        "Regelmäßige Behandlungsserien",
        "Gesichtsmassage mit Holzwerkzeugen",
      ],
    },
    note:
      "Nach der Behandlung sind Rötungen und leichte Druckempfindlichkeit möglich. Bei Krampfadern, Thrombose-Neigung, Schwangerschaft, Hauterkrankungen oder der Einnahme von Blutverdünnern bitte vorab ärztlich abklären. Dies ist eine kosmetische Anwendung und kein Ersatz für eine medizinische Behandlung. Ergebnisse sind individuell verschieden.",
    faq: [
      { q: "Tut die Behandlung weh?", a: "Der Druck ist kräftig, soll aber angenehm bleiben. Du sagst uns jederzeit, wenn es zu viel ist." },
      { q: "Wie oft sollte ich kommen?", a: "Viele buchen eine Serie von mehreren Terminen. Wir besprechen vorab, was für dich passt." },
      { q: "Was sollte ich nach der Behandlung beachten?", a: "Trinke ausreichend und gönne dir etwas Ruhe. Hinweise für den Tag bekommst du direkt im Studio." },
    ],
  },
];

export function findSeite(urlSlug) {
  return seiten.find((s) => s.urlSlug === urlSlug);
}

// Adresse der Leistungsseite zu einer Signature-Leistung (für "Mehr erfahren"-Links)
export function seitenUrl(signatureSlug) {
  const s = seiten.find((x) => x.signature === signatureSlug);
  return s ? `/leistungen/${s.urlSlug}` : "#";
}
