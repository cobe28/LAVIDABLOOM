"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialLinks from "./SocialLinks";
import "./FloatingSocial.css";

// Schwebende Leiste: am Handy unten über die ganze Breite, am Desktop als kleine Säule rechts.
const SHOW_AFTER_PX = 240; // ab dieser Scrolltiefe wird die Leiste eingeblendet

export default function FloatingSocial() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > SHOW_AFTER_PX);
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
