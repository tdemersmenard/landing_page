import { Footer } from "@/components/Footer";
import { Purchase } from "@/components/Purchase";
import { aDroitAuCadeau } from "@/lib/cadeau";
import { lienAcces } from "@/lib/acces";
import { BRAND, BUMP_BOOKING_URL, CADEAU, PLAN_DE_MATCH_URL } from "@/lib/config";
import { pageMeta } from "@/lib/meta";
import { type PaymentIntent, stripeApi } from "@/lib/stripe";
import { t } from "@/lib/text";

export const metadata = pageMeta({
  title: `Bienvenue dans ${BRAND}`,
  description: "Ton accès est en route.",
  path: "/merci-achat",
  index: false,
});

type Params = Promise<Record<string, string | string[] | undefined>>;

/** Le PaymentIntent de l'URL, seulement si le client_secret correspond (personne ne devine un paiement). */
async function paiement(params: Awaited<Params>): Promise<PaymentIntent | null> {
  const id = params.payment_intent;
  const secret = params.payment_intent_client_secret;
  if (typeof id !== "string" || typeof secret !== "string" || !/^pi_[A-Za-z0-9]+$/.test(id)) return null;
  try {
    const pi = await stripeApi<PaymentIntent>(`payment_intents/${id}`);
    return pi.client_secret === secret ? pi : null;
  } catch {
    return null;
  }
}

export default async function MerciAchat({ searchParams }: { searchParams: Params }) {
  const pi = await paiement(await searchParams);
  const reussi = pi?.status === "succeeded" || pi?.status === "processing";
  const prenom = pi?.metadata.prenom;
  const bump = pi?.metadata.order_bump === "oui";
  // Cadeau : achat avant la date limite ET parmi les 20 premiers (vraies ventes Stripe). Rien si Stripe ne répond pas.
  const cadeau = reussi && pi ? (await aDroitAuCadeau(pi)) === true : false;
  // Accès à vie à la plateforme : lien signé (24 h, une seule fois, sans le courriel).
  // Seulement pour un paiement réussi ; rien si le secret n'est pas configuré.
  const acces = pi?.status === "succeeded" ? await lienAcces(pi.id) : null;

  return (
    <>
      <main className="keo-haut">
        <div className="wrap !max-w-2xl py-16 text-center lg:py-24">
          {reussi ? (
            <>
              <p className="etiquette-verte">✓ Paiement reçu</p>
              <h1 className="titre mt-5">{t(prenom ? `Bienvenue dans ${BRAND}, ${prenom} !` : `Bienvenue dans ${BRAND} !`)}</h1>
              <p className="mt-4 text-lg text-doux">{t("Regarde tes courriels : ton accès est en route.")}</p>
              {acces && (
                <div className="carte mt-10 border-accent/50 p-6 sm:p-8">
                  <p className="sous text-lg">{t("Ton accès à vie à la plateforme Method TDM")}</p>
                  <p className="mt-2 text-doux">{t("Crée ton compte et active ton accès. Le lien est valide 24 h et sert une seule fois.")}</p>
                  <a href={acces} className="btn mt-5 w-full" rel="noreferrer">
                    Accéder à la plateforme
                  </a>
                </div>
              )}
              {bump && (
                <div className="carte mt-10 border-accent/50 p-6 sm:p-8">
                  <p className="sous text-lg">Ta séance de lancement 1-on-1 (45 min)</p>
                  {BUMP_BOOKING_URL ? (
                    <a href={BUMP_BOOKING_URL} className="btn mt-5 w-full">
                      Réserver ma séance de lancement (45 min)
                    </a>
                  ) : (
                    <p className="mt-3 text-lg">{t("Je t'écris d'ici 24 h pour fixer ta séance.")}</p>
                  )}
                </div>
              )}
              {cadeau && (
                <p className="mt-6 rounded-2xl border-2 border-[#e0b84f]/70 bg-[#e0b84f]/10 px-4 py-3 text-left leading-snug">
                  {t(`🎁 ${CADEAU.rappel}`)}
                </p>
              )}
              <div className="carte mt-10 p-6 sm:p-8">
                <p className="sous text-lg">Prochaine étape</p>
                <a href={PLAN_DE_MATCH_URL} className="btn mt-5 w-full">
                  Réserve ton appel Plan de match gratuit de 20 min
                </a>
              </div>
              {pi?.status === "succeeded" && <Purchase id={pi.id} value={pi.amount_received / 100} />}
            </>
          ) : (
            <>
              <h1 className="titre">{"On trouve pas ton paiement"}</h1>
              <p className="mt-4 text-lg text-doux">
                {t("S'il n'a pas passé, aucun montant n'a été prélevé. Tu peux réessayer.")}
              </p>
              <a href="/paiement" className="btn mt-8">
                Retour au paiement
              </a>
            </>
          )}
        </div>
      </main>
      <Footer className="pb-16" />
    </>
  );
}
