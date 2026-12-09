import Link from "next/link";
import Header from "../../components/Header";
import CalendlyEmbed from "../../components/CalendlyEmbed";
import { signatures, more, services } from "../../components/leistungen-daten";
import "./buchen.css";

export const metadata = { title: "Termin buchen – LA VIDA BLOOM" };

export default async function Buchen({ searchParams }) {
  const { service } = await searchParams;

  // Gewählte Leistung (aus der Adresse ?service=...), sonst die erste der Liste
  const current = services.find((s) => s.slug === service) ?? services[0];
  const user = process.env.NEXT_PUBLIC_CALENDLY_USER;

  // Zu welcher Signature-Leistung gehört die Auswahl? (für die Überschrift im Termin-Block)
  const parent = signatures.find((g) => g.treatments.some((t) => t.slug === current.slug));

  // Gruppen für Schritt 1: jede Signature-Leistung + "Weitere Leistungen"
  const groups = [
    ...signatures.map((g) => ({ key: g.slug, icon: g.icon, title: g.title, items: g.treatments })),
    ...(more.length ? [{ key: "weitere", icon: "✦", title: "Weitere Leistungen", items: more }] : []),
  ];

  return (
    <>
      <Header />
      <main className="wrap bk">
        <div className="eyebrow">Online-Buchung</div>
        <h2>Termin buchen</h2>
        <p className="lead">Wähle zuerst deine Behandlung und danach deinen Wunschtermin.</p>

        {/* Schritt 1: Behandlung wählen */}
        <div className="bk-step"><span className="bk-num">1</span><h3>Behandlung wählen</h3></div>
        <div className="bk-groups">
          {groups.map((g) => (
            <section className="bk-group" key={g.key}>
              <h3><span className="bk-ic">{g.icon}</span>{g.title}</h3>
              <div className="bk-chips">
                {g.items.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/buchen?service=${t.slug}#termin`}
                    className={`bk-chip${t.slug === current.slug ? " on" : ""}`}
                    aria-current={t.slug === current.slug ? "true" : undefined}
                  >
                    {t.title} <small>{t.duration}</small>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Schritt 2: Termin wählen */}
        <div className="bk-step" id="termin"><span className="bk-num">2</span><h3>Termin wählen</h3></div>
        <div className="bk-summary">
          <div>
            <small>{parent ? parent.title : "Weitere Leistungen"}</small>
            <b>{current.title}</b>
          </div>
          <span className="bk-meta">
            {current.duration}
            {current.price ? ` · ${current.price}` : ""}
          </span>
        </div>

        <div className="booking">
          {user ? (
            <CalendlyEmbed url={`https://calendly.com/${user}/${current.calSlug}`} />
          ) : (
            <p style={{ padding: 24 }}>Die Online-Buchung ist gerade nicht verfügbar.</p>
          )}
        </div>
      </main>
    </>
  );
}
