import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SauleHeader, SauleFooter, SauleDemoBanner } from "./components";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-saule-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saule — Atelier de céramique. Le Vase N°01.",
  description:
    "Pièce signature, tournée à la main en Bourgogne. Édition limitée, terre locale, finitions naturelles.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${serif.variable} ${dmSans.variable}`}
    >
      <body className="saule-root">
        <SauleDemoBanner />
        <SauleHeader />
        <main>{children}</main>
        <SauleFooter />
      </body>
    </html>
  );
}
