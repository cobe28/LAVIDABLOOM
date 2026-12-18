"use client";
import { useState } from "react";
import { writeReviewUrl } from "./google";
import "./Reviews.css";

// Bewertung schreiben: Der Text wird kopiert, danach öffnet sich das Google-Bewertungsformular.
// (Google erlaubt Bewertungen nur direkt bei Google, nicht über fremde Webseiten.)
export default function ReviewCta() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  if (!writeReviewUrl) return null;

  function submit() {
    const t = text.trim();
    if (t && navigator.clipboard) {
      navigator.clipboard.writeText(t).then(() => setCopied(true)).catch(() => {});
    }
    window.open(writeReviewUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="rcta">
      <div className="eyebrow">Deine Meinung</div>
      <h3>Wie war dein Besuch?</h3>
      <p>Schreib uns hier deine Bewertung. Beim Klick kopieren wir deinen Text und öffnen Google. Dort fügst du ihn nur noch ein.</p>
      <label className="sr-only" htmlFor="review-text">Deine Bewertung</label>
      <textarea
        id="review-text"
        value={text}
        maxLength={1500}
        onChange={(e) => { setText(e.target.value); setCopied(false); }}
        placeholder="Das hat mir besonders gut gefallen …"
      />
      <button type="button" className="btn" onClick={submit}>
        {text.trim() ? "Text kopieren & bei Google bewerten →" : "Bei Google bewerten →"}
      </button>
      <p className="rcta-note" role="status">
        {copied
          ? "Dein Text ist kopiert. Füge ihn bei Google mit Strg+V (am Handy: gedrückt halten, Einfügen) ein."
          : "Du brauchst dafür ein Google-Konto. Die Sterne vergibst du direkt bei Google."}
      </p>
    </div>
  );
}
