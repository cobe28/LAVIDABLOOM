import Link from "next/link";
import Reveal from "./Reveal";
import { signatures, more } from "./leistungen-daten";
import "./Leistungen.css";
import { seitenUrl } from "./leistungs-seiten";

export default function Leistungen() {
  return (
    <section id="leistungen">
      <Reveal className="wrap">
        <div className="eyebrow">Leistungen</div>
        <h2>Behandlungen, die wirken.</h2>
        <p className="lead">Unsere drei Signature-Behandlungen – mit passenden Anwendungen für dein Anliegen.</p>

        <div className="sig-list">
          {signatures.map((s, i) => (
            <article className="sig" key={s.slug}>
              <div className="sig-intro">
                <Link className="sig-more" href={seitenUrl(s.slug)}>Mehr erfahren →</Link>
                <span className="sig-no">0{i + 1}</span>
                <div className="eyebrow">Signature</div>
                <h3>{s.title}</h3>
                <p className="sig-tag">{s.tagline}</p>
                <p>{s.text}</p>
              </div>

              <ul className="treatments">
                {s.treatments.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/buchen?service=${t.slug}`} className="trow">
                      <span className="tmain">
                        <b>{t.title}</b>
                        <small>{t.text}</small>
                      </span>
                      <span className="tmeta">
                        {t.duration}
                        {t.price ? ` · ${t.price}` : ""}
                      </span>
                      <span className="tgo" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {more.length > 0 && (
          <>
            <h3 className="more-title">Weitere Leistungen</h3>
            <div className="grid">
              {more.map((m) => (
                <article className="card" key={m.slug}>
                  <div className="ic">{m.icon}</div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <div className="row">
                    <span>
                      {m.duration}
                      {m.price ? ` · ${m.price}` : ""}
                    </span>
                    <Link href={`/buchen?service=${m.slug}`}>Buchen</Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </Reveal>
    </section>
  );
}
