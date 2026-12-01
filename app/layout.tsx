import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Tracking } from "@/components/Tracking";
import { OffreProvider } from "@/lib/clock";
import { offreActive } from "@/lib/offre";
import { BRAND, OFFRE, SITE_URL } from "@/lib/config";
import { prixMensuelCents } from "@/lib/abonnement-serveur";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-archivo" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: BRAND };

/** Les pages sont refaites au moins chaque minute : après la date limite, le HTML affiche le nouveau prix. */
export const revalidate = 60;

export const viewport: Viewport = { themeColor: "#090d0b" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Abonnement : le prix vient de Stripe (STRIPE_PRICE_MENSUEL, comme la plateforme).
  const prixMensuel = OFFRE === "abonnement" ? await prixMensuelCents() : null;
  return (
    <html lang="fr-CA" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <OffreProvider actif={offreActive()} prixMensuel={prixMensuel}>
          {children}
        </OffreProvider>
        <Tracking />
      </body>
    </html>
  );
}
