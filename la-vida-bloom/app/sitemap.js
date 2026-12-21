import { SITE_URL } from "../components/seo";
import { seiten } from "../components/leistungs-seiten";

// Wird automatisch unter /sitemap.xml ausgeliefert.
// Die versteckte Bewertungsseite steht bewusst NICHT drin.
export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...seiten.map((s) => ({
      url: `${SITE_URL}/leistungen/${s.urlSlug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    { url: `${SITE_URL}/buchen`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
