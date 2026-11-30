import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Tracking } from "@/components/Tracking";
import { OffreProvider } from "@/lib/clock";
import { offreActive } from "@/lib/offre";
import { BRAND, SITE_URL } from "@/lib/config";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-archivo" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: BRAND };

/** Les pages sont refaites au moins chaque minute : après la date limite, le HTML affiche le nouveau prix. */
export const revalidate = 60;

export const viewport: Viewport = { themeColor: "#090d0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <OffreProvider actif={offreActive()}>{children}</OffreProvider>
        <Tracking />
      </body>
    </html>
  );
}
