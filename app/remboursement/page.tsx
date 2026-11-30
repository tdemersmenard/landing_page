// Faire valider par un avocat.
import { LegalPage } from "@/components/LegalPage";
import { BRAND, BUMP, CONTACT_EMAIL, GARANTIE, PRICE, PRICE_APRES } from "@/lib/config";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: `Politique de remboursement : ${BRAND}`,
  description: "Les conditions de la garantie et comment demander ton remboursement.",
  path: "/remboursement",
});

export default function Remboursement() {
  return (
    <LegalPage
      titre="Politique de remboursement"
      sections={[
        [
          "La garantie",
          `« Fais les modules 1 à 5 et contacte au moins 100 clients potentiels dans les 30 jours. Si t'as pas signé ton premier client, je te rembourse tes ${PRICE} $ au complet. »`,
          `Si t'as acheté après la fin de l'offre, au prix de ${PRICE_APRES} $, la garantie te rembourse tes ${PRICE_APRES} $ au complet.`,
          `Les 30 jours commencent ${GARANTIE.debut}.`,
        ],
        [
          "Comment demander ton remboursement",
          `Écris à ${CONTACT_EMAIL} avec :`,
          [
            "ton nom et le courriel utilisé pour ton achat ;",
            `${GARANTIE.preuveModules} ;`,
            `${GARANTIE.preuveContacts}.`,
          ],
          `Tu dois envoyer ta demande au plus tard ${GARANTIE.delaiDemande}.`,
        ],
        [
          "Le montant et le délai",
          `Si les conditions sont remplies, tu es remboursé au complet, sur le mode de paiement utilisé pour l'achat. Le paiement passe par Stripe, en dollars canadiens : on te rembourse le prix payé pour le programme (${PRICE} $ CAD, ou ${PRICE_APRES} $ CAD après la fin de l'offre). [À décider : la séance de lancement 1-on-1 (${BUMP.prix} $), si tu l'as prise, est-elle remboursée elle aussi ?] Délai de traitement : ${GARANTIE.delaiTraitement}.`,
        ],
        [
          "Tes droits",
          "Cette garantie s'ajoute à tes droits. Elle n'enlève rien à ceux que te donne la Loi sur la protection du consommateur du Québec, y compris tes droits d'annulation d'un contrat conclu à distance. Pour les connaître : Office de la protection du consommateur, opc.gouv.qc.ca.",
        ],
      ]}
    />
  );
}
