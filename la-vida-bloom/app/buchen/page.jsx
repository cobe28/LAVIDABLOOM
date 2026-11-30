import Link from "next/link";
import Header from "../../components/Header";
import CalEmbed from "../../components/CalEmbed";
import { services } from "../../components/services";

export const metadata = { title: "Termin buchen – LA VIDA BLOOM" };

export default async function Buchen({ searchParams }) {
  const { service } = await searchParams;
  const current = services.find((s) => s.slug === service) ?? services[0];
  const user = process.env.NEXT_PUBLIC_CAL_USER ?? "la-vida-bloom";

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
          <CalEmbed calLink={`${user}/${current.calSlug}`} />
        </div>
      </main>
    </>
  );
}
