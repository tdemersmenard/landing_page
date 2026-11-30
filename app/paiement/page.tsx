import { Footer } from "@/components/Footer";
import { Ancrage, Countdown, DuringOffer, Prix } from "@/components/offer";
import { PaiementForm } from "@/components/PaiementForm";
import { Temoignages } from "@/components/Temoignage";
import { BRAND, PRICE } from "@/lib/config";
import { included } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { t } from "@/lib/text";

export const metadata = pageMeta({
  title: `Paiement : ${BRAND}`,
  description: `Les 8 modules de ${BRAND} à ${PRICE} $ CAD.`,
  path: "/paiement",
  index: false,
});

// La garantie est rappelée juste au-dessus du bouton Payer, pas dans le récap.
const inclus = included.filter(([id]) => id !== "garantie");

const Terminee = () => (
  <div className="carte mx-auto max-w-xl p-8 text-center sm:p-12">
    <h1 className="titre">{"L'offre Black Friday est terminée"}</h1>
  </div>
);

/**
 * Mobile, de haut en bas : 1. titre + prix (compact)  2-3. infos, paiement, garantie, bouton  4. témoignages  5. récap.
 * Ordinateur : 1 et 5 à gauche, 2 à 4 à droite. Même contenu, placé par la grille (rien n'est dupliqué).
 */
export default function Paiement() {
  return (
    <>
      <div className="border-b border-trait bg-[#0f2418] px-4 py-2 text-center text-[0.95rem]">
        <Countdown />
      </div>
      <main className="keo-haut">
        <div className="wrap !max-w-5xl pt-4 pb-14 lg:pt-12 lg:pb-20">
          <DuringOffer after={<Terminee />}>
            <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-6">
              <header className="carte px-5 py-4 sm:p-7 lg:col-start-1 lg:row-start-1">
                <p className="etiquette-verte hidden lg:inline-flex">Ton achat</p>
                <div className="flex items-center justify-between gap-4 lg:block">
                  <h1 className="large text-xl leading-tight sm:text-2xl lg:mt-3 lg:text-3xl">
                    {t(`${BRAND}, les 8 modules`)}
                    <span className="sr-only lg:hidden">{t(` : ${PRICE} $ CAD`)}</span>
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

              <section aria-label="Paiement" className="carte p-5 sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <PaiementForm />
                <Temoignages ids={["vitres", "vente3000"]} className="mt-6 border-t border-trait pt-6" />
              </section>

              <aside aria-label="Récapitulatif" className="carte p-5 sm:p-7 lg:sticky lg:top-6 lg:col-start-1 lg:row-start-2">
                <p className="etiquette-verte">Ce qui est inclus</p>
                <ul className="mt-4 divide-y divide-trait border-y border-trait">
                  {inclus.map(([id, titre]) => (
                    <li key={id} className="flex items-center justify-between gap-3 py-2.5 text-[0.95rem] leading-snug font-semibold">
                      {titre}
                      <span className="inclus">Inclus</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-doux">Préenregistré, sans appels de coaching. Un seul paiement.</p>
                <div className="mt-4 text-sm">
                  <Countdown />
                </div>
              </aside>
            </div>
          </DuringOffer>
        </div>
      </main>
      <Footer className="pb-16" />
    </>
  );
}
