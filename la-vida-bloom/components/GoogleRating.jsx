import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, reviewsUrl } from "./google";
import "./Reviews.css";

// Sternanzeige mit Link zu den Google-Bewertungen (für Footer, Kontakt, Stimmen).
export default function GoogleRating({ className = "" }) {
  if (!reviewsUrl || !GOOGLE_RATING || !GOOGLE_REVIEW_COUNT) return null;

  const text = GOOGLE_RATING.toFixed(1).replace(".", ",");
  const percent = Math.min(100, Math.max(0, (GOOGLE_RATING / 5) * 100));

  return (
    <a
      className={`grating ${className}`}
      href={reviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${text} von 5 Sternen bei Google, ${GOOGLE_REVIEW_COUNT} Bewertungen`}
    >
      <span className="gstars" aria-hidden="true">
        ★★★★★
        <span className="gstars-fg" style={{ width: `${percent}%` }}>★★★★★</span>
      </span>
      <span><b>{text}</b> · {GOOGLE_REVIEW_COUNT} Bewertungen auf Google</span>
    </a>
  );
}
