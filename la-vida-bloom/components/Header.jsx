import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <Logo />
        <nav>
          <Link className="hide-m" href="/#leistungen">Leistungen</Link>
          <Link className="hide-m" href="/#ablauf">Ablauf</Link>
          <Link className="hide-m" href="/#faq">FAQ</Link>
          <Link className="hide-m" href="/#kontakt">Kontakt</Link>
          <Link className="btn" href="/buchen">Termin buchen</Link>
        </nav>
      </div>
    </header>
  );
}
