import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Reveal from "../../../components/Reveal";
import { signatures } from "../../../components/leistungen-daten";
import { seiten, findSeite } from "../../../components/leistungs-seiten";
import "../../../components/Leistungen.css"; // nutzt die Zeilen-Optik (.trow) der Leistungs-Sektion
import "./leistung.css";

// Nur die in leistungs-seiten.js definierten Adressen existieren, alles andere = 404
export const dynamicParams = false;
export function generateStaticParams() {
  return seiten.map((s) => ({ slug: s.urlSlug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = findSeite(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/leistungen/${s.urlSlug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, type: "website", locale: "de_DE" },
  };
}

export default async function Leistung({ params }) {
  const { slug } = await params;
  const s = findSeite(slug);
  if (!s) notFound();

  const sig = signatures.find((g) => g.slug === s.signature);
  if (!sig) notFound();

  const first = sig.treatments[0];
  const mins = sig.treatments.map((t) => parseInt(t.duration, 10)).filter(Boolean);
  const dauer = mins.length
    ? Math.min(...mins) === Math.max(...mins)
      ? `${mins[0]} Min.`
      : `${Math.min(...mins)}–${Math.max(...mins)} Min.`
    : "";
  const others = seiten.filter((o) => o.urlSlug !== s.urlSlug);

  return (
    <>
      <Header />
      <main>
        {/* Hero: mit Bild = Text links, Bild rechts bis zum Bildschirmrand */}
        <section
          className={`lhero${s.image ? " has-media" : ""}`}
          style={s.image ? { "--media-pos": s.imagePosition || "center" } : undefined}
        >
          <div className={s.image ? "lhero-text" : "wrap lhero-text"}>
            <nav className="lcrumb" aria-label="Breadcrumb">
              <Link href="/">Start</Link> / <Link href="/#leistungen">Leistungen</Link> / {sig.title}
            </nav>
            <div className="eyebrow">{s.eyebrow}</div>
            <h1>{s.h1}</h1>
            <p className="lead">{s.lead}</p>
            <div className="lchips">
              {dauer && <span className="lchip">⏱ {dauer}</span>}
              <span className="lchip">📍 Ravensburg</span>
              <span className="lchip">Online buchbar</span>
            </div>
            <div className="cta">
              <Link className="btn" href={`/buchen?service=${first.slug}#termin`}>Termin buchen →</Link>
              <a className="btn ghost" href="#behandlungen">Behandlungen ansehen</a>
            </div>
          </div>
          {s.image && (
            <div className="lmedia">
              <Image
                src={s.image}
                alt={s.imageAlt}
                fill
                priority
                sizes="(max-width: 820px) 100vw, 45vw"
                style={{ objectFit: "cover", objectPosition: "var(--media-pos, center)" }}
              />
            </div>
          )}
        </section>

        {/* Ablauf */}
        <section className="lsec band">
          <Reveal className="wrap">
            <div className="eyebrow">Ablauf</div>
            <h2>Was dich erwartet.</h2>
            <div className="steps">
              {s.steps.map((st) => (
                <div className="step" key={st.title}>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Vorteile */}
        <section className="lsec">
          <Reveal className="wrap">
            <div className="eyebrow">Das erwartet dich</div>
            <h2>Darum lieben es unsere Kundinnen.</h2>
            <div className="grid">
              {s.benefits.map((b) => (
                <article className="card" key={b.title}>
                  <div className="ic">✦</div>
                  <h3>{b.title}</h3>
                  <p style={{ margin: 0 }}>{b.text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Für wen */}
        <section className="lsec" style={{ paddingTop: 0 }}>
          <Reveal className="wrap">
            <div className="feature">
              <div>
                <h3>{s.forWhom.title}</h3>
                <p className="lead" style={{ margin: 0 }}>{s.forWhom.text}</p>
              </div>
              <ul>
                {s.forWhom.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* Behandlungen zum Buchen */}
        <section className="lsec band" id="behandlungen">
          <Reveal className="wrap">
            <div className="eyebrow">Behandlungen</div>
            <h2>Wähle deine Behandlung.</h2>
            <ul className="treatments ltreat-list">
              {sig.treatments.map((t) => (
                <li key={t.slug}>
                  <Link href={`/buchen?service=${t.slug}#termin`} className="trow">
                    <span className="tmain">
                      <b>{t.title}</b>
                      <small>{t.text}</small>
                    </span>
                    <span className="tmeta">{t.duration}{t.price ? ` · ${t.price}` : ""}</span>
                    <span className="tgo" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Hinweis + FAQ */}
        <section className="lsec">
          <Reveal className="wrap">
            <div style={{ maxWidth: 760 }}>
              <div className="lnote"><b>Gut zu wissen:</b> {s.note}</div>
              <div className="eyebrow" style={{ marginTop: 56 }}>FAQ</div>
              <h2>Häufige Fragen.</h2>
              {s.faq.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Abschluss-CTA */}
        <section className="lsec" style={{ paddingTop: 0 }}>
          <Reveal className="wrap">
            <div className="lcta">
              <h2>Bereit für deinen Termin?</h2>
              <p className="lead" style={{ margin: "0 auto 24px" }}>Wähle online deine Wunschzeit. Die Bestätigung bekommst du per E-Mail.</p>
              <Link className="btn" href={`/buchen?service=${first.slug}#termin`}>Jetzt Termin buchen →</Link>
              <div className="lmore">
                <span>Weitere Signature-Leistungen:</span>
                {others.map((o) => (
                  <Link key={o.urlSlug} href={`/leistungen/${o.urlSlug}`}>{o.h1.replace(" in Ravensburg", "")}</Link>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
