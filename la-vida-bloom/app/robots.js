import { SITE_URL } from "../components/seo";

// Wird automatisch unter /robots.txt ausgeliefert.
// Die Bewertungsseite wird NICHT hier gesperrt, sondern per noindex in der Seite selbst,
// damit ihr Pfad nicht öffentlich in der robots.txt steht.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
