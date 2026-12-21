// ======================================================================
// HIER trägst du die SEO-Grunddaten ein. Leere Felder ("") werden einfach weggelassen.
// ======================================================================

// Deine endgültige Adresse, mit https:// und OHNE Schrägstrich am Ende
export const SITE_URL = "https://DEINE-DOMAIN.de";
export const SITE_NAME = "LA VIDA BLOOM";

export const BUSINESS = {
  phone: "",            // z. B. "+49 751 123456"
  email: "",
  street: "Münsterplatz 1",           // z. B. "Musterstraße 1"
  postalCode: "88250",       // z. B. "88212"
  city: "Weingarten",
  region: "Baden-Württemberg",
  country: "DE",
  latitude: "",         // optional, z. B. "47.7819" (aus Google Maps: Rechtsklick auf den Standort)
  longitude: "",        // optional, z. B. "9.6117"
  image: "/Logo ohne Namen.jpg",     // Vorschaubild, Datei in den Ordner public legen (1200 x 630 px)
  priceRange: "",       // optional, z. B. "€€"
  // Profile, die zum Studio gehören (Instagram, TikTok …):
  sameAs: [
     "https://www.instagram.com/la_vida_bloom/",
     "https://www.tiktok.com/@tugbacooban",
  ],
  // Öffnungszeiten (englische Wochentage, 24-Stunden-Format). Leere Liste [] = weglassen.
  openingHours: [
    { days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "19:00" },
  ],
};
