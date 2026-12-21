import "./SocialLinks.css";
import { reviewsUrl } from "./google";

// ======================================================================
// HIER trägst du deine Profil-Adressen ein. Leer lassen ("") = Icon wird ausgeblendet.
// ======================================================================
const INSTAGRAM_URL = "https://www.instagram.com/la_vida_bloom/";
const TIKTOK_URL = "https://www.tiktok.com/@tugbacooban";

const links = [
  {
    name: "Instagram",
    href: INSTAGRAM_URL,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: TIKTOK_URL,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    name: "Google-Bewertungen",
    href: reviewsUrl,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.66 6.34A8 8 0 1 0 20 12H12" />
      </svg>
    ),
  },
];

export default function SocialLinks({ className = "" }) {
  const items = links.filter((l) => l.href);
  if (items.length === 0) return null;

  return (
    <ul className={`social ${className}`} aria-label="Soziale Netzwerke">
      {items.map((l) => (
        <li key={l.name}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.name} (öffnet in neuem Tab)`} title={l.name}>
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
