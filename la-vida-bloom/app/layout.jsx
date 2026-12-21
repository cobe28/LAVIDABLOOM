import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import FloatingSocial from "../components/FloatingSocial";
import JsonLd from "../components/JsonLd";
import { SITE_URL } from "../components/seo";

const serif = Fraunces({ subsets: ["latin"], variable: "--serif" });
const sans = Inter({ subsets: ["latin"], variable: "--sans" });


export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kosmetikstudio Weingarten | Lymphdrainage & Korean Skincare",
  description:
    "LA VIDA BLOOM Weingarten: Korean Skincare, K-Facial, Glass Skin, Hautanalyse, Skin Reset, brasilianische Lymphdrainage und Maderotherapie. Jetzt online Termin buchen.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "LA VIDA BLOOM",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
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

