import { lireOffre } from "@/lib/abonnement";
/** Toutes les valeurs du site. Rien de ça ne s'écrit en dur dans les pages. */

/**
 * Fin de l'offre (prolongée) : dimanche 6 décembre 2026, 23 h 59 min 59 s, heure de l'Est (America/Toronto, UTC−5).
 * Après : le prix passe à PRICE_APRES, les mentions Black Friday et le cadeau disparaissent. Décidé côté serveur (lib/offre.ts).
 */
export const OFFER_END = "2026-12-06T23:59:59-05:00";
export const OFFER_END_TEXT = "dimanche 6 décembre 2026 à 23 h 59, heure de l'Est";
/** Nom de l'offre affiché sur le site. */
export const OFFER_LABEL = "Black Friday prolongé";

export const BRAND = "Système TDM"; // NOM_MARQUE
export const CONTACT_EMAIL = "academytouchgrass@gmail.com"; // COURRIEL_CONTACT
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://landingpage-gilt-phi.vercel.app";

/** Prix pendant l'offre. */
export const PRICE = 87;
/** Prix après la fin de l'offre. */
export const PRICE_APRES = 197;
/** Montant envoyé à Stripe : calculé par le serveur (lib/offre.ts), jamais pris du navigateur. */
export const CURRENCY = "cad";
/** Programme avec appels 1-on-1. Doit être un prix réellement demandé. */
export const PRICE_COACHING = 1500; // PRIX_COACHING
export const PRICE_COACHING_TXT = `${String(PRICE_COACHING).replace(/(\d)(?=\d{3}$)/, "$1 ")} $`;

export const SKOOL_COURSE = "SYSTÈME TDM";
/** Membres affichés publiquement sur Skool : 133 le 24 novembre 2026. À garder vrai. */
export const SKOOL_MEMBERS = "Plus de 130";

/** Le PDF de l'ebook, dans public/. */
export const EBOOK_PDF = "/ebook-7-services.pdf";
export const EBOOK_TITLE = "Les 7 services qui peuvent te rapporter jusqu'à 900 $ par semaine cet été";

/** Infos légales. Vide = la ligne n'apparaît pas. À remplir avant de lancer les pubs. */
export const LEGAL = {
  nom: "", // NOM_LEGAL
  neq: "", // NEQ
  adresse: "", // ADRESSE
  telephone: "", // TELEPHONE_ENTREPRISE
  responsable: "Thomas, fondateur", // RESPONSABLE_RENSEIGNEMENTS
  outilMessages: "Make et Gmail", // OUTIL_COURRIELS_TEXTOS
  conservation: "3 ans après le dernier contact, ou jusqu'à ta demande de suppression si elle arrive avant", // CONSERVATION_DONNEES
};

export const GARANTIE = {
  debut: "le jour de l'achat",
  preuveModules: "une capture d'écran de ta progression Skool montrant les modules 1 à 5 complétés",
  preuveContacts:
    "un tableau de 100 contacts avec la date, le moyen (porte, message, appel) et le quartier. Pas de nom ni de numéro de client",
  delaiDemande: "14 jours après la fin des 30 jours",
  delaiTraitement: "10 jours ouvrables",
};

/** Plateforme Method TDM : accès des acheteurs (bouton de /merci-achat) et abonnement. */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.methodtdm.com").replace(/\/+$/, "");
/** Offre de la page de vente : « programme_87 » (défaut) ou « abonnement » (voir lib/abonnement.ts). */
export const OFFRE = lireOffre(process.env.NEXT_PUBLIC_OFFRE);

/** Appel « Plan de match » de 20 minutes, offert après l'achat. */
export const PLAN_DE_MATCH_URL = "https://calendly.com/tdemersmenard-agencetdm/coaching";

/** Vidéo de vente : public/video.mp4 par défaut (NEXT_PUBLIC_HERO_VIDEO_URL pour la remplacer). */
export const VIDEO_URL = process.env.NEXT_PUBLIC_HERO_VIDEO_URL || "/video.mp4";

/** Crédit appliqué à la main si la personne passe au coaching. */
export const CREDIT_JOURS = 14;

/** Order bump sur /paiement : séance de lancement 1-on-1, payée en plus du programme. */
export const BUMP = {
  prix: 47,
  titre: "Oui, ajoute ma séance de lancement 1-on-1",
  texte:
    "45 minutes en vidéo avec moi pour bâtir ton offre, fixer tes prix et faire la liste de tes 30 premiers clients potentiels. Une séance de travail, pas un appel de vente.",
};
/** Lien de réservation de la séance (Calendly 45 min). Vide = « Je t'écris d'ici 24 h ». */
export const BUMP_BOOKING_URL = process.env.NEXT_PUBLIC_BUMP_BOOKING_URL || "";

/**
 * Cadeau réservé aux 20 premiers acheteurs avant OFFER_END. Les places restantes viennent des VRAIES ventes Stripe
 * (PaymentIntents réussis depuis `depuis`, d'au moins `montantMinCents`). Voir lib/cadeau.ts.
 */
export const CADEAU = {
  places: 20,
  depuis: "2026-11-30T05:00:00Z",
  montantMinCents: 8700,
  titre: "Audit vidéo perso de ton plan de lancement",
  texte: "je t'enregistre une vidéo de 5 minutes avec mes conseils sur ton service, ta ville et tes prix.",
  limite: "Réservé aux 20 premiers acheteurs avant le dimanche 6 décembre, 23 h 59 (heure de l'Est).",
  rappel: "Ton audit vidéo : réponds au courriel d'accès avec ton service, ta ville et ton objectif. Je t'envoie ta vidéo dans les 72 h.",
};
