import { Cadeau } from "@/components/Cadeau";
import { Footer } from "@/components/Footer";
import { MerciButton, MerciOffer } from "@/components/MerciOffer";
import { Proofs } from "@/components/Proofs";
import { Temoignages } from "@/components/Temoignage";
import { TrackView } from "@/components/TrackView";
import { Vsl } from "@/components/Vsl";
import { BRAND, EBOOK_PDF } from "@/lib/config";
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

            {/* 1. Le gros titre  2. La vidéo  3. Le prix et le bouton vers /paiement. Après la date limite : même chose au prix courant. */}
            <h1 className="large mx-auto mt-7 max-w-3xl text-center text-[clamp(1.9rem,5.5vw,3.4rem)] leading-[1.08]">
              {t("Tu viens de récupérer l'ebook. C'est déjà une étape importante pour lancer ta business.")}
              <span className="mt-3 block text-accent">{t("Mais il te manque un élément clé.")}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-snug text-doux">
              {t(`Le plan pour signer ton premier client : les 8 modules de ${BRAND}, à ${prix} $. Regarde la vidéo.`)}
            </p>

            <div className="mt-8">
              <Vsl />
            </div>

            <div className="carte mx-auto mt-8 max-w-md p-5 text-left sm:p-7">
              <MerciOffer />
            </div>

            <Temoignages ids={["vente3000", "vitres"]} grille="md:grid-cols-2" entete className="mx-auto mt-12 max-w-4xl" />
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
      <Cadeau />
    </>
  );
}
