// ======================================================================
// HIER trägst du deine Google-Daten ein. Leer / 0 = die zugehörigen Elemente werden ausgeblendet.
// ======================================================================

// Place ID deines Google-Eintrags (zu finden mit Googles "Place ID Finder")
export const GOOGLE_PLACE_ID = "ChIJv5Vb5E-vm0cRExv8cT7tPoI";

// Aktuelle Werte aus deinem Google-Eintrag, von dir von Hand eingetragen.
// Nur WAHRE, aktuelle Werte eintragen und regelmäßig prüfen. Beispiel: 4.9 und 32
export const GOOGLE_RATING = 5.0;
export const GOOGLE_REVIEW_COUNT = 14;

// Daraus entstehende Links (nicht ändern)
export const reviewsUrl = GOOGLE_PLACE_ID
  ? `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`
  : "";
export const writeReviewUrl = GOOGLE_PLACE_ID
  ? `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`
  : "";
