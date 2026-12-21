import Link from "next/link";

// Sobald das Logo da ist: Datei als public/logo.svg ablegen und USE_IMAGE auf true setzen.
const USE_IMAGE = false;

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="LA VIDA BLOOM – Startseite">
      {USE_IMAGE ? <img src="/logo.svg" alt="LA VIDA BLOOM" /> : "LA VIDA BLOOM - skin&body"}
    </Link>
  );
}
