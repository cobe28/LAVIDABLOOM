/*"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialLinks from "./SocialLinks";
import "./FloatingSocial.css";

// Schwebende Leiste: am Handy unten über die ganze Breite, am Desktop als kleine Säule rechts.
const SHOW_AFTER_PX = 240; // ab dieser Scrolltiefe wird die Leiste eingeblendet
const SHOW_UNTIL_PX = 2000; // bis zu dieser Scrolltiefe wird die Leiste eingeblendet (nur am Desktop)
export default function FloatingSocial() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setShow(scrollY > SHOW_AFTER_PX && scrollY < SHOW_UNTIL_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auf der Buchungsseite ausblenden, damit sie den Kalender nicht überdeckt
  if (pathname.startsWith("/buchen")) return null;

  return (
    <>
      <div className={`fs${show ? "" : " hide"}`}>
        <SocialLinks />
        <Link href="/buchen" className="btn fs-cta">Termin buchen</Link>
      </div>
      <div className="fs-spacer" aria-hidden="true" />
    </>
  );
}
*/

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialLinks from "./SocialLinks";
import "./FloatingSocial.css";
import App from "next/app";

// Schwebende Leiste: Desktop = vertikal am rechten Rand (Mitte), Handy = unten über die ganze Breite.
const SHOW_AFTER_PX = 240; // ab dieser Scrolltiefe wird die Leiste eingeblendet
const SHOW_UNTIL_PX = 3500; // bis zu dieser Scrolltiefe wird die Leiste eingeblendet (nur am Desktop)

export default function FloatingSocial() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > SHOW_AFTER_PX && window.scrollY < SHOW_UNTIL_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auf der Buchungsseite ausblenden, damit sie den Kalender nicht überdeckt
  //if (pathname.startsWith("/buchen")) return null;
  if (pathname.startsWith("/buchen") || pathname.startsWith("/bewertung")) return null;

  return (
    <>
      <div className={`fs${show ? "" : " hide"}`}>
        {/* Kalender-Icon = Termin buchen */}
        <Link href="/buchen" className="fs-book" aria-label="Termin buchen" title="Termin buchen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
        </Link>
        <SocialLinks />
        {/* <GoogleRating /> */}
      </div>
      <div className="fs-spacer" aria-hidden="true" />
    </>
  );
}
