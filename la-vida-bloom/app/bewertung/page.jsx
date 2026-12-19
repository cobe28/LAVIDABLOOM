import Header from "../../components/Header";
import ReviewCta from "../../components/ReviewCta";
import { writeReviewUrl } from "../../components/google";


// Versteckte Seite: nirgends verlinkt, für Suchmaschinen gesperrt (noindex).
// Das Studio schickt den Link nach der Behandlung: https://DEINE-DOMAIN/bewertung
export const metadata = {
  title: "Deine Bewertung – LA VIDA BLOOM",
  robots: { index: false, follow: false },
};

export default function Bewertung() {
  return (
    <>
      <Header />
      <main className="wrap" style={{ padding: "64px 22px 90px", maxWidth: 760 }}>
        <div className="eyebrow">Danke für deinen Besuch</div>
        <h2>Danke, dass du bei uns warst.</h2>
        <p className="lead">
          Wir freuen uns über ehrliche Worte. Sie helfen uns, besser zu werden, und anderen bei der Entscheidung.
        </p>

        {writeReviewUrl ? (
          <ReviewCta />
        ) : (
          <p className="lead" style={{ marginTop: 32 }}>Der Bewertungslink wird gerade eingerichtet.</p>
        )}
      </main>
    </>
  );
}
