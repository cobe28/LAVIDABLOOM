import Link from "next/link";
import Header from "../components/Header";
import { services } from "../components/services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <div className="eyebrow">Kosmetik &amp; Wellness · Ravensburg</div>
            <h1>Strahlende Haut. <em>Leichter</em> Körper.</h1>
            <p className="lead">Individuelle Gesichtsbehandlungen und brasilianische Lymphdrainage in ruhiger Atmosphäre.</p>
            <div className="cta">
              <Link className="btn" href="/buchen">Online Termin buchen →</Link>
              <a className="btn ghost" href="#leistungen">Leistungen ansehen</a>
            </div>
          </div>
        </section>

        <section id="leistungen" className="band">
          <div className="wrap">
            <div className="eyebrow">Leistungen</div>
            <h2>Behandlungen, die wirken.</h2>
            <div className="grid">
              {services.map((s) => (
                <article className="card" key={s.slug}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="row">
                    <span>{s.duration}</span>
                    <Link href={`/buchen?service=${s.slug}`}>Buchen</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="kontakt">
          <div className="wrap">
            <div className="eyebrow">Kontakt</div>
            <h2>Wir freuen uns auf dich.</h2>
            <p className="lead">Musterstraße 1, 88212 Ravensburg<br />Di–Fr 9–18 Uhr · Sa nach Vereinbarung<br />
              <a href={`tel:${process.env.NEXT_PUBLIC_PHONE ?? ""}`}>{process.env.NEXT_PUBLIC_PHONE ?? "Telefon"}</a></p>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} LA VIDA BLOOM</span>
          <span><a href="#">Impressum</a> · <a href="#">Datenschutz</a></span>
        </div>
      </footer>
    </>
  );
}
