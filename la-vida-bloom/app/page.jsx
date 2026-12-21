import Link from "next/link";
import Header from "../components/Header";
import Reveal from "../components/Reveal";
import { testimonials, faqs } from "../components/services";
import Leistungen from "../components/Leistungen";
import SocialLinks from "../components/SocialLinks";
import GoogleRating from "../components/GoogleRating";
import ReviewCta from "../components/ReviewCta";
import Testimonials from "../components/Testimonials";

export const metadata = { alternates: { canonical: "/" } };
const phone = process.env.NEXT_PUBLIC_PHONE ?? "01735681824";

export default function Home() {
 // const [signature, ...others] = services;

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
  
    {/*<video autoPlay muted loop playsInline preload="metadata" poster="/hero.jpg">
      <source src="/davinci_person_l_uft_auf_einem_dschungelpfad_in_richtung_e.mp4" type="video/mp4" />
    </video> */}

  </div>
          <div className="wrap">
            
            <h1><em>Strahlende</em> Haut. <em>Leichter</em> Körper.</h1>
            <p className="lead">Individuelle Gesichtsbehandlungen und brasilianische Lymphdrainage in ruhiger Atmosphäre – abgestimmt auf dich und deine Haut.</p>
            <div className="cta">
              <Link className="btn" href="/buchen">Online Termin buchen →</Link>
              <a className="btn ghost" href="#leistungen">Leistungen ansehen</a>
            </div>
            <div className="trust">
              <div><b>60 Min.</b>Zeit nur für dich</div>
              <div><b>1:1</b>persönliche Beratung</div>
              <div><b>Online</b>Termin in Minuten</div>
            </div>
          </div>
        </section>
<Leistungen />
       {/*Alte Version (09.12.2026)
        <section id="leistungen">
         <Reveal className="wrap">
            <div className="skincare">Leistungen</div>
            <h2>Behandlungen, die wirken.</h2>
            <p className="lead">Von klassischer Gesichtspflege bis zur Körperbehandlung – jede Anwendung beginnt mit einem Gespräch.</p>

            <div className="feature">
              <div>
                <div className="skincare">Signature-Behandlung</div>
                <h3>{signature.title}</h3>
                <p className="lead" style={{ margin: 0 }}>{signature.text}</p>
                <Link className="btn" href={`/buchen?service=${signature.slug}`}>Jetzt buchen →</Link>
              </div>
              <ul>
                <li>Fördert Entschlackung &amp; Entwässerung</li>
                <li>Entspannt tief und beruhigt</li>
                <li>Für Körper oder Gesicht buchbar</li>
              </ul>
            </div>

            <div className="grid">
              {others.map((s) => (
                <article className="card" key={s.slug}>
                  <div className="ic">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="row">
                    <span>{s.duration}</span>
                    <Link href={`/buchen?service=${s.slug}`}>Buchen</Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section> */}

        <section id="ablauf" className="band">
          <Reveal className="wrap">
            <div className="skincare">Ablauf</div>
            <h2>In drei Schritten zu deinem Termin.</h2>
            <div className="steps">
              <div className="step"><h3>Termin wählen</h3><p>Such dir online Behandlung, Tag und Uhrzeit aus.</p></div>
              <div className="step"><h3>Bestätigung erhalten</h3><p>Du bekommst sofort eine E-Mail mit allen Details.</p></div>
              <div className="step"><h3>Entspannen</h3><p>Komm vorbei, lehn dich zurück und genieße deine Behandlung.</p></div>
            </div>
          </Reveal>
        </section>

        <section>
          <Reveal className="wrap">
            <div className="skincare">Stimmen</div>
            <h2>Das sagen meine Kundinnen.</h2>
            {/*<div className="grid">
              {testimonials.map((t, i) => (
                <div className="quote" key={i}>
                  <div className="stars">★★★★★</div>
                  <p>{t.text}</p>
                  <small>{t.name}</small>
                </div>
                
              ))}
            </div>*/}
            <Testimonials />
            <GoogleRating />
            {/* <ReviewCta /> */}
          </Reveal>
        </section>

        <section id="faq" style={{ paddingTop: 0 }}>
          <Reveal className="wrap" >
            <div style={{ maxWidth: 760 }}>
              <div className="skincare">FAQ</div>
              <h2>Häufige Fragen.</h2>
              {faqs.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="kontakt" className="band">
          <Reveal className="wrap contact">
            <div className="info">
              <div className="skincare">Kontakt</div>
              <h2>Wir freuen uns auf dich.</h2>
              <p className="lead">Fragen vor dem Termin? Ruf uns gerne an.</p>
              <p><b>Adresse</b>Münsterplatz 1, 88250 Weingarten</p>
              <p><b>Telefon</b><a href={`tel:${phone}`}>{phone || "Telefon"}</a></p>
              <p><b>Öffnungszeiten</b>Mo - Sa nach Vereinbarung</p>
              <p><GoogleRating /></p>
              <p><b>Folge uns</b></p>
              <SocialLinks />
            </div>
            <div className="cta-card">
              <h3>Dein Termin in wenigen Klicks</h3>
              <p>Wähle deine Behandlung und deinen Wunschtermin direkt online.</p>
              <Link className="btn" href="/buchen">Online Termin buchen →</Link>
            </div>
          </Reveal>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} LA VIDA BLOOM · Ravensburg</span>
          <SocialLinks />
          <GoogleRating />
          <span><Link href="/impressum">Impressum</Link> · <Link href="/datenschutz">Datenschutz</Link></span>
        </div>
      </footer>
    </>
  );
}
