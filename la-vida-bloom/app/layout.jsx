import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import FloatingSocial from "../components/FloatingSocial";

const serif = Fraunces({ subsets: ["latin"], variable: "--serif" });
const sans = Inter({ subsets: ["latin"], variable: "--sans" });


export const metadata = {

  title: "LA VIDA BLOOM – Kosmetik & Lymphdrainage in Ravensburg",
  description:
    "Gesichtsbehandlungen und brasilianische Lymphdrainage in Ravensburg. Jetzt online Termin buchen.",
};
export const viewport = { viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}
        <FloatingSocial />
      </body>
    </html>
  );
}
