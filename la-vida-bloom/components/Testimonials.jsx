"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { stimmen, STIMMEN_HINWEIS } from "./stimmen-daten";
import { reviewsUrl } from "./google";
import "./Testimonials.css";

const GAP = 18; // Abstand zwischen den Karten in px, muss zu "gap" in Testimonials.css passen

// Karussell: 3 Stimmen nebeneinander (Handy: 1), mit Pfeilen und Wischen/Scrollen.
// Zeigt nur Einträge mit Einverständnis (consent: true) und Text.
export default function Testimonials() {
  const items = stimmen.filter((s) => s.consent === true && s.text?.trim());
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setCanPrev(t.scrollLeft > 4);
    setCanNext(t.scrollLeft + t.clientWidth < t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    update();
    t.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(t);
    return () => {
      t.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update, items.length]);

  // Pfeil-Klick: um so viele Karten weiterscrollen, wie gerade sichtbar sind
  function go(dir) {
    const t = trackRef.current;
    const card = t?.querySelector(".tquote");
    if (!t || !card) return;
    const step = card.offsetWidth + GAP;
    const visible = Math.max(1, Math.round(t.clientWidth / step));
    t.scrollBy({ left: dir * step * visible, behavior: "smooth" });
  }

  if (items.length === 0) return null;

  return (
    <>
      <div className="tslider" role="region" aria-roledescription="Karussell" aria-label="Kundenstimmen">
        <div className="ttrack" ref={trackRef} tabIndex={0}>
          {items.map((s, i) => (
            <figure className="quote tquote" key={i}>
              {Number.isInteger(s.stars) && s.stars >= 1 && s.stars <= 5 && (
                <div className="stars" aria-label={`${s.stars} von 5 Sternen`}>
                  {"★".repeat(s.stars)}{"☆".repeat(5 - s.stars)}
                </div>
              )}
              <blockquote><p>„{s.text}“</p></blockquote>
              <figcaption>
                <small>{s.name}{s.date ? ` · ${s.date}` : ""} · Google-Bewertung</small>
              </figcaption>
            </figure>
          ))}
        </div>

        {(canPrev || canNext) && (
          <div className="tnav">
            <button type="button" className="tbtn" aria-label="Vorherige Stimmen" disabled={!canPrev} onClick={() => go(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="tbtn" aria-label="Nächste Stimmen" disabled={!canNext} onClick={() => go(1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        )}
      </div>

      <p className="stimmen-note">
        {STIMMEN_HINWEIS}
        {reviewsUrl && (
          <> <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">Alle Bewertungen auf Google ansehen</a></>
        )}
      </p>
    </>
  );
}
