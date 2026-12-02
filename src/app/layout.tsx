import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://top14-atlas.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Atlas du TOP 14 — Clubs, joueurs, légendes & palmarès 2026-2027",
    template: "%s · Atlas du TOP 14",
  },
  description:
    "L'encyclopédie de luxe du TOP 14 : les 14 clubs de la saison 2026-2027, effectifs, anciens joueurs, statistiques, budgets, sponsors, hall of fame et histoire de chaque club.",
  keywords: ["Top 14", "rugby", "2026-2027", "clubs", "joueurs", "palmarès", "Bouclier de Brennus", "budget", "hall of fame"],
  authors: [{ name: "14SD006 Bruno", url: "mailto:bruno312design@gmail.com" }],
  creator: "14SD006 Bruno",
  openGraph: {
    title: "Atlas du TOP 14 · Saison 2026-2027",
    description: "Clubs, joueurs, légendes, budgets, sponsors et palmarès du TOP 14.",
    type: "website",
    locale: "fr_FR",
    siteName: "Atlas du TOP 14",
  },
};

export const viewport: Viewport = {
  themeColor: "#050c08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${oswald.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
