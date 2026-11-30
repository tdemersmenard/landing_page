import { Cadeau } from "@/components/Cadeau";
import { Footer } from "@/components/Footer";
import { Ancrage, BandeauOffre, Prix } from "@/components/offer";
import { PaiementForm } from "@/components/PaiementForm";
import { Temoignages } from "@/components/Temoignage";
import { BRAND } from "@/lib/config";
import { included } from "@/lib/content";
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
 * Mobile, de haut en bas : 1. titre + prix (compact)  2. ce qui est inclus  3. témoignages  4. infos + paiement + bouton.
 * On voit la valeur et la preuve avant le formulaire. Les blocs apparaissent en douceur au défilement.
 * Ordinateur : 1 à 3 à gauche, le paiement à droite. Même contenu, placé par la grille (rien n'est dupliqué).
 */
export default function Paiement() {
  // La garantie est rappelée juste au-dessus du bouton Payer, pas dans la liste.
  const inclus = included(prixA(offreActive())).filter(([id]) => id !== "garantie");
  return (
    <>
      <BandeauOffre />
      <main className="keo-haut">
        <div className="wrap !max-w-5xl pt-4 pb-14 lg:pt-12 lg:pb-20">
          {/* Après la date limite, la page reste ouverte : le prix passe à 197 $ (décidé par le serveur). */}
          <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_auto_1fr] lg:gap-6">
            <header className="carte px-5 py-4 sm:p-7 lg:col-start-1 lg:row-start-1">
              <p className="etiquette-verte hidden lg:inline-flex">Ton achat</p>
              <div className="flex items-center justify-between gap-4 lg:block">
                <h1 className="large text-xl leading-tight sm:text-2xl lg:mt-3 lg:text-3xl">
                  {t(`${BRAND}, les 8 modules`)}
                  <span className="sr-only lg:hidden">
                    {" : "}
                    <Prix /> CAD
                  </span>
                </h1>
                <p aria-hidden="true" className="shrink-0 whitespace-nowrap lg:hidden">
                  <Prix className="text-[2.75rem]" />
                  <span className="large ml-1.5 text-base">CAD</span>
                </p>
              </div>
              <div className="mt-5 hidden border-t border-trait pt-5 lg:block">
                <Ancrage etiquette devise taille="text-[min(24vw,6.5rem)]" />
              </div>
            </header>

            <section aria-label="Ce qui est inclus" className="apparait px-1 lg:col-start-1 lg:row-start-2 lg:px-0">
              <ul className="grid gap-2.5">
                {inclus.map(([id, titre]) => (
                  <li key={id} className="flex items-center gap-3 leading-snug font-semibold">
                    <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[#2b7549] text-sm text-white">
                      ✓
                    </span>
                    {titre}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-doux">Préenregistré, sans appels de coaching. Accès tout de suite après le paiement.</p>
            </section>

            <section aria-label="Témoignages" className="apparait lg:col-start-1 lg:row-start-3">
              <Temoignages ids={["vitres", "vente3000"]} entete />
            </section>

            <section aria-label="Paiement" className="apparait carte p-5 sm:p-7 lg:col-start-2 lg:row-span-3 lg:row-start-1">
              <PaiementForm />
            </section>
          </div>
        </div>
      </main>
      <Footer className="pb-16" />
      <Cadeau complet />
    </>
  );
}
