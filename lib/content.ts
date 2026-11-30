import { OFFER_END_TEXT, OFFER_LABEL, PRICE_COACHING_TXT } from "@/lib/config";

export const modules = [
  ["Choisis ton service", "Une grille selon ton coin, ton budget et la demande, avec une calculatrice de rentabilité."],
  ["Pars avec presque rien", "Quoi acheter, où le trouver usagé et comment le payer avec ton premier client."],
  ["Règle le légal sans stress", "NEQ, assurance responsabilité et taxes (pas de TPS/TVQ avant 30 000 $ de revenus)."],
  ["Fixe tes prix", "Le calculateur de prix avec les vraies grilles."],
  ["Trouve tes clients en 7 jours", "Porte-à-porte, Marketplace, groupes Facebook, flyers et références."],
  ["Vends sans être gêné", "Des scripts pour la porte, le téléphone et les textos, plus les réponses aux objections."],
  ["Gère la paperasse", "Soumissions, contrats, factures et automatisations."],
  ["Grossis", "Les pubs locales et ton premier employé."],
];

/** Image (public/inclus), titre, texte. Images d'ambiance, pas des captures. `prix` = prix courant (87 $ ou 197 $). */
export const included = (prix: number) => [
  ["modules", "Les 8 modules vidéo", "De « je sais pas quoi lancer » jusqu'à ton premier employé."],
  ["kit", "Le Kit Copier-Coller", "Soumission, contrat, facture, flyer et annonce Marketplace."],
  ["scripts", "Les 25 scripts qui signent", "Quoi dire à la porte, au téléphone et par texto."],
  ["ia", "Les automatisations IA", "Prêtes à installer, pour perdre moins de temps."],
  ["skool", "La communauté Skool", "Du monde qui veut lancer sa business, comme toi."],
  ["garantie", "La garantie 30 jours", `Fais les modules 1 à 5 et contacte au moins 100 clients potentiels en 30 jours. Pas de client signé ? Je te rembourse tes ${prix} $ au complet.`],
];

/** `actif` = offre Black Friday en cours. Après, la question « Pourquoi juste 87 $ ? » disparaît. */
export const faq = (actif: boolean, prix: number) => [
  [
    "Qu'est-ce qui est inclus ?",
    "Les 8 modules vidéo, le Kit Copier-Coller, les 25 scripts, les automatisations IA et la communauté Skool. C'est préenregistré : y'a pas d'appels de coaching.",
  ],
  [
    "Ça me prend combien d'argent pour partir ?",
    "Ça dépend du service que tu choisis. Le module 1 t'aide à choisir selon ton budget, et le module 2 te montre quoi acheter, où le trouver usagé et comment le payer avec ton premier client. L'ebook gratuit te présente 7 services que tu peux lancer avec un petit budget de départ.",
  ],
  [
    "Est-ce que ça marche si je suis aux études ?",
    "Oui. Les modules sont préenregistrés, donc tu les écoutes quand ton horaire le permet. Par contre, va falloir que tu te gardes du temps pour contacter des clients et faire les jobs.",
  ],
  [
    "Est-ce que c'est garanti que je vais faire de l'argent ?",
    `Non. Personne peut te garantir ça. Ça dépend de ton travail, de ton coin, de ton service et de la demande. Ce que je garantis, c'est le remboursement de tes ${prix} $ si tu remplis les conditions de la garantie sans signer ton premier client.`,
  ],
  ...(actif
    ? [
        [
          `Pourquoi juste ${prix} $ ?`,
          `C'est le prix du ${OFFER_LABEL}, pour un programme préenregistré, sans appels de coaching. L'offre finit le ${OFFER_END_TEXT}.`,
        ],
      ]
    : []),
];

/**
 * Vrais messages reçus par Thomas sur Instagram. Copiés EXACTEMENT (fautes et emoji compris) : ne pas corriger.
 * `montant` = le message parle d'argent : la mention « résultats non typiques » doit suivre.
 */
export const temoignages = {
  vente5000: { texte: "Merci Thomas j'ai déjà vendu pour 5000$ de service la première semaine de service ;)", montant: true },
  vente3000: { texte: "deja 3000$ de fait, merci !", montant: true },
  vitres: {
    texte:
      "yoo merci bro tu m'as aidé à comprendre comment faire pour aller chercher des clients pour ma business de lavage de vitre, en plus avec les automatisations Ai que tu m'as montré je répond beaucoup plus vite aux clients",
    montant: false,
  },
} as const;
export type TemoignageId = keyof typeof temoignages;
export const TEMOIGNAGE_SOURCE = "Message reçu par Thomas sur Instagram";
/** Obligatoire sous tout témoignage avec un montant. Ne pas enlever. */
export const RESULTATS_NON_TYPIQUES = "Ces résultats ne sont pas typiques. Ton résultat dépend de ton travail, de ton coin et de ton service.";

/** Question de plus sur /ebook/merci. */
export const faqMerci = (prix: number) => [
  [
    "Est-ce que le coaching est inclus ?",
    `Non. À ${prix} $, t'as les 8 modules préenregistrés, sans appels de coaching. Le programme avec coaching 1-on-1 est une offre séparée, à ${PRICE_COACHING_TXT}.`,
  ],
];
