import { Footer } from "@/components/Footer";
import { MerciButton, MerciOffer } from "@/components/MerciOffer";
import { DuringOffer } from "@/components/offer";
import { Proofs } from "@/components/Proofs";
import { Temoignages } from "@/components/Temoignage";
import { TrackView } from "@/components/TrackView";
import { offreGrille, Vsl } from "@/components/Vsl";
import { EBOOK_PDF, OFFER_END_TEXT } from "@/lib/config";
import { faq, faqMerci, modules } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { offreActive, prixA } from "@/lib/offre";
import { t } from "@/lib/text";

export const metadata = pageMeta({
  title: "Ton ebook s'en vient",
  description: "Merci. Ton ebook s'en va dans tes courriels.",
  path: "/ebook/merci",
  image: "/ebook/opengraph-image",
  index: false,
});

const Pdf = ({ className = "" }: { className?: string }) => (
  <a href={EBOOK_PDF} download className={`underline underline-offset-4 ${className}`}>
    Télécharger le PDF
  </a>
);

const Entete = ({ etiquette, titre }: { etiquette: string; titre: string }) => (
  <div className="text-center">
    <p className="etiquette-verte">{etiquette}</p>
    <h2 className="titre mx-auto mt-4 max-w-3xl">{t(titre)}</h2>
  </div>
);

export default function Merci() {
  const actif = offreActive();
  const prix = prixA(actif);
  return (
    <>
      <TrackView />
      <main>
        <section className="keo-haut">
          <div className="wrap pt-6 pb-12 lg:py-16">
            <p className="text-center">
              <span className="etiquette-verte">
                {"✓ Ton ebook s'en va dans tes courriels."}
                <Pdf />
              </span>
            </p>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-doux">
              {t("Tu le vois pas ? Check tes courriels indésirables (pourriel) et déplace-le dans ta boîte de réception pour recevoir la suite.")}
            </p>
            {/* Après la date limite : même offre, au prix courant, sans la mention de l'offre réservée. */}
            <>
              <h1 className="large mx-auto mt-5 max-w-3xl text-center text-[clamp(1.55rem,3.6vw,2.8rem)] leading-[1.12]">
                {t("Avant que tu partes : t'as choisi ton service ? Voici comment signer ton premier client.")}
              </h1>
              <DuringOffer>
                <p className="mx-auto mt-4 max-w-2xl rounded-2xl border border-accent/40 bg-[#0f2418] px-4 py-3 text-center text-[0.95rem] font-semibold leading-snug">
                  {t(`Offre réservée à ceux qui viennent de prendre l'ebook : les 8 modules à ${prix} $, jusqu'au ${OFFER_END_TEXT}.`)}
                </p>
              </DuringOffer>
              <div className={offreGrille}>
                <Vsl />
                <div className="carte p-5 sm:p-7">
                  <MerciOffer />
                </div>
              </div>
              <Temoignages ids={["vente3000", "vitres"]} grille="md:grid-cols-2" className="mx-auto mt-8 max-w-4xl" />
            </>
          </div>
        </section>

        <Proofs />

        <>
          <section className="section wrap !max-w-4xl">
            <Entete etiquette="Le programme" titre="Les 8 modules" />
            <ol className="carte mt-8 grid gap-x-10 px-5 py-2 sm:grid-cols-2 sm:px-7">
              {modules.map(([titre], i) => (
                <li key={titre} className="border-b border-trait py-3 font-semibold last:border-0 sm:[&:nth-last-child(2)]:border-0">
                  <span className="text-accent">{`${i + 1}. `}</span>
                  {titre}
                </li>
              ))}
            </ol>
          </section>
          <section className="section wrap !max-w-3xl text-center">
            <Entete etiquette="Garantie 30 jours" titre="Pas de client ? Je te rembourse." />
            <p className="mt-5 text-lg text-doux">
              {t(
                `« Fais les modules 1 à 5 et contacte au moins 100 clients potentiels dans les 30 jours. Si t'as pas signé ton premier client, je te rembourse tes ${prix} $ au complet. »`,
              )}
            </p>
            <a href="/remboursement" className="mt-3 inline-block underline underline-offset-4">
              Conditions
            </a>
          </section>
          <section className="section wrap !max-w-3xl">
            <Entete etiquette="Questions" titre="Tes questions" />
            <div className="mt-10 space-y-3">
              {[...faqMerci(prix), ...faq(actif, prix).filter(([q]) => q.startsWith("Ça me prend") || q.startsWith("Pourquoi juste"))].map(([q, a]) => (
                <details key={q} className="carte px-5 sm:px-6">
                  <summary className="flex items-center justify-between gap-4 py-5 font-bold">
                    {t(q)}
                    <span aria-hidden="true" className="plus text-2xl leading-none text-accent">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 text-doux">{t(a)}</p>
                </details>
              ))}
            </div>
            <MerciButton className="mx-auto mt-10 max-w-md text-center" />
          </section>
        </>
      </main>
      <Footer className="pb-16" />
    </>
  );
}
