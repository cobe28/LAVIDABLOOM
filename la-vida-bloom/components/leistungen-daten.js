// ======================================================================
// HIER pflegst du ALLE Leistungen. Texte, Dauer und Namen sind PLATZHALTER.
//
// Aufbau:
//   signatures  = die 3 großen Leistungen, jede mit einer Liste "treatments"
//   more        = weitere, einzelne Leistungen (kleine Karten)
//
// Jede buchbare Leistung braucht:
//   slug     = eindeutiger Name (nur Kleinbuchstaben und Bindestriche)
//   calSlug  = Name des Termintyps in Calendly (…calendly.com/DEINNAME/<calSlug>)
//   title    = Überschrift     text = Kurzbeschreibung
//   duration = Dauer, z. B. "60 Min."     price = optional, z. B. "ab 79 €" (leer = nicht anzeigen)
// ======================================================================

// Hier kommen die Leistungen rein, die auf der Startseite als große Karten angezeigt werden. Jede dieser Leistungen hat eine Liste von Treatments, die einzeln gebucht werden können.
export const signatures = [
  {
    slug: "korean-skincare",
    icon: "✨",
    title: "K-Facial & Glass Skin",
    tagline: "Das Glass-Skin-Ritual für ruhige, strahlende Haut",
    text: "Mehrstufige Pflege nach koreanischer Methode – sanft, feuchtigkeitsspendend und auf deinen Hauttyp abgestimmt.",
    treatments: [
      { slug: "glass-skin-facial", calSlug: "glass-skin-facial", title: "Glass Skin Facial",
        text: "Intensive Reinigung, Essenzen und Maske für einen glatten Glow.", duration: "60 Min.", price: "" },
      { slug: "hydra-glow-facial", calSlug: "hydra-glow-facial", title: "Hydra Glow Facial",
        text: "Feuchtigkeitskur für müde, trockene Haut.", duration: "50 Min.", price: "" },
      { slug: "skin-reset", calSlug: "skin-reset", title: "Skin Reset",
        text: "Beruhigende Behandlung für empfindliche, gereizte Haut.", duration: "45 Min.", price: "" },
    ],
  },
  {
    slug: "lymphdrainage",
    icon: "🌸",
    title: "Brasilianische Lymphdrainage",
    tagline: "Für ein spürbar leichteres Körpergefühl",
    text: "Sanfte, rhythmische Techniken regen den Lymphfluss an, entlasten das Gewebe und entspannen tief.",
    treatments: [
      { slug: "lymph-ganzkoerper", calSlug: "brasilianische-lymphdreinage-ganzkorper", title: "Ganzkörper",
        text: "Die komplette Behandlung für Körper und Wohlbefinden.", duration: "90 Min.", price: "" },
      { slug: "lymph-oberkorper", calSlug: "brasilianische-lymphdreinage-oberkorper", title: "Oberkörper",
        text: "Gezielt für schwere Beine und ein entlastetes Bauchgefühl.", duration: "60 Min.", price: "" },
      { slug: "face-lifting", calSlug: "face-lifting", title: "Gesicht (Face Lifting)",
        text: "Sanfte Gesichtsdrainage für einen frischen, klaren Teint.", duration: "30 Min.", price: "" },
      {/* Falls eine neue Anwendung hinzukommt, einfach hier einfügen. Beispiel:}*/}
    ],
  },
  {
    slug: "maderotherapie",
    icon: "🌿",
    title: "Maderotherapie",
    tagline: "Formende Körper- und Gesichtsbehandlung mit Holzwerkzeugen",
    text: "Die Massage mit Holzwerkzeugen aktiviert das Gewebe, glättet und modelliert die Silhouette.",
    treatments: [
      { slug: "mado-ganzkoerper", calSlug: "new-meeting", title: "Ganzkörper",
        text: "Ganzheitliche Anwendung für Beine, Bauch, Po und Rücken.", duration: "60 Min.", price: "" },
      { slug: "mado-gesicht", calSlug: "maderotherapie-gesicht", title: "Gesicht",
        text: "Sanftes Modellieren und Straffen der Gesichtskonturen.", duration: "45 Min.", price: "" },
      { slug: "mado-1-2-zonen", calSlug: "maderotherapie-korper-1-2-zonen", title: "Körper (1–2 Zonen)",
        text: "Auswahl aus Zonen für Beine, Bauch, Po und Rücken.", duration: "30 Min.", price: "" },
      { slug: "mado-2-3-zonen", calSlug: "maderotherapie-2-3-zonen", title: "Körper (2–3 Zonen)",
        text: "Auswahl aus Zonen für Beine, Bauch, Po und Rücken.", duration: "30 Min.", price: "" },  
    ],
  },
];

// Weitere Leistungen (einzelne kleine Karten). Leer lassen ([]) blendet den Bereich aus.
export const more = [
  { slug: "schropfen", calSlug: "schropfen", icon: "👁️", title: "Trockenschröpfen",
    text: "Das Trockenschröpfen ist eine bewährte, sanfte Methode, um das Gewebe gezielt zu stimulieren und neue Leichtigkeit in Ihren Alltag zu bringen.", duration: "15 Min.", price: "" },
];

// NICHT ändern: Die Buchungsseite (/buchen) bekommt daraus eine flache Liste aller Leistungen.
export const services = [...signatures.flatMap((s) => s.treatments), ...more];
