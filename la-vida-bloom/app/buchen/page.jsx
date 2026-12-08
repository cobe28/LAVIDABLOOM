import Link from "next/link";
import Header from "../../components/Header";
import CalendlyEmbed from "../../components/CalendlyEmbed";
import { services } from "../../components/services";

export const metadata = { title: "Termin buchen – LA VIDA BLOOM" };

export default async function Buchen({ searchParams }) {
  const { service } = await searchParams;
  const current = services.find((s) => s.slug === service) ?? services[0];
  const user = process.env.NEXT_PUBLIC_CALENDLY_USER;;

  return (
    <>
      <Header />
      <main className="wrap" style={{ padding: "60px 22px 80px" }}>
        <div className="eyebrow">Online-Buchung</div>
        <h2>Wähle deine Behandlung.</h2>
        <div className="pills">
          {services.map((s) => (
            <Link key={s.slug} href={`/buchen?service=${s.slug}`} className={s.slug === current.slug ? "on" : ""}>
              {s.title}
            </Link>
          ))}
        </div>
        <div className="booking">
          {user ? (<CalendlyEmbed url={`https://calendly.com/${user}/${current.calSlug}`} />
          ) : (<p style={{ padding: 24 }}>Die Online-Buchung ist gerade nicht verfügbar.</p> )}
        </div>
      </main>
    </>
  );
}
