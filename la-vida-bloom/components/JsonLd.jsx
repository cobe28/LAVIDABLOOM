import { SITE_URL, SITE_NAME, BUSINESS as B } from "./seo";
import { signatures, more } from "./leistungen-daten";
import { reviewsUrl } from "./google";

// Strukturierte Daten (schema.org) für Google: Name, Adresse, Öffnungszeiten, Leistungen.
// Absichtlich KEINE Sternebewertung eingebaut: Selbst erstellte Bewertungs-Auszeichnung
// für das eigene Geschäft ist nach meinem Wissen nicht erlaubt bzw. wird von Google ignoriert.
export default function JsonLd() {
  const sameAs = [...B.sameAs, ...(reviewsUrl ? [reviewsUrl] : [])].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${B.image}`,
    ...(B.phone && { telephone: B.phone }),
    ...(B.email && { email: B.email }),
    ...(B.priceRange && { priceRange: B.priceRange }),
    ...(B.street && {
      address: {
        "@type": "PostalAddress",
        streetAddress: B.street,
        postalCode: B.postalCode,
        addressLocality: B.city,
        addressRegion: B.region,
        addressCountry: B.country,
      },
    }),
    ...(B.latitude && B.longitude && {
      geo: { "@type": "GeoCoordinates", latitude: B.latitude, longitude: B.longitude },
    }),
    ...(B.openingHours.length > 0 && {
      openingHoursSpecification: B.openingHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    areaServed: { "@type": "City", name: B.city },
    ...(sameAs.length > 0 && { sameAs }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Leistungen",
      itemListElement: [
        ...signatures.map((s) => ({
          "@type": "OfferCatalog",
          name: s.title,
          itemListElement: s.treatments.map((t) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: t.title, description: t.text },
          })),
        })),
        ...more.map((m) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: m.title, description: m.text },
        })),
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
