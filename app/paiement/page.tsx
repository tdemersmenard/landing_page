import { Cadeau } from "@/components/Cadeau";
import { Footer } from "@/components/Footer";
import { BandeauOffre, Prix } from "@/components/offer";
import { PaiementForm } from "@/components/PaiementForm";
import { redirect } from "next/navigation";
import { APP_URL, BRAND, OFFRE } from "@/lib/config";
import { lienRejoindre } from "@/lib/abonnement";
import { pageMeta } from "@/lib/meta";
import { offreActive, prixA } from "@/lib/offre";
import { t } from "@/lib/text";

export function generateMetadata() {
  return pageMeta({
    title: `Paiement : ${BRAND}`,
    description: `Les 8 modules de ${BRAND} à ${prixA(offreActive())} $ CAD.`,
    path: "/paiement",
    index: false,
  });
}

/**
 * Page simple : le titre + le prix, puis le formulaire (infos, paiement, garantie, séance, bouton).
 * La valeur et les témoignages sont déjà sur l'accueil et /ebook/merci, avant d'arriver ici.
 */
export default async function Paiement({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // Après le Black Friday (NEXT_PUBLIC_OFFRE=abonnement) : les vieux liens vers /paiement
  // mènent à l'abonnement, en gardant ?ref= et les UTM.
  if (OFFRE === "abonnement") {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(await searchParams)) if (typeof v === "string") p.set(k, v);
    redirect(lienRejoindre(APP_URL, { recherche: p.toString() }));
  }
  return (
    <>
      <BandeauOffre />
      <main className="keo-haut">
        {/* Après la date limite, la page reste ouverte : le prix passe à 197 $ (décidé par le serveur). */}
        <div className="wrap grid !max-w-xl gap-4 pt-4 pb-14 lg:pt-10 lg:pb-20">
          <header className="carte flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
            <h1 className="large text-xl leading-tight sm:text-2xl">
              {t(`${BRAND}, les 8 modules`)}
              <span className="sr-only">
                {" : "}
                <Prix /> CAD
              </span>
            </h1>
            <p aria-hidden="true" className="shrink-0 whitespace-nowrap">
              <Prix className="text-[2.75rem] sm:text-6xl" />
              <span className="large ml-1.5 text-base">CAD</span>
            </p>
          </header>

          <section aria-label="Paiement" className="carte p-5 sm:p-7">
            <PaiementForm />
          </section>
        </div>
      </main>
      <Footer className="pb-16" />
      <Cadeau complet />
    </>
  );
}
