import { BUMP, OFFER_END, OFFRE, PRICE, PRICE_APRES } from "@/lib/config";

/**
 * L'heure qui décide du prix, au serveur comme dans le navigateur.
 * Pour tester en local : PRICE_DATE_OVERRIDE=2026-12-07T10:00:00-05:00 dans .env.local (ignoré sur Vercel, voir next.config.ts).
 * L'horloge part de cette date au démarrage et avance normalement.
 */
const OVERRIDE = process.env.NEXT_PUBLIC_PRICE_DATE_OVERRIDE ?? "";
const decalage = OVERRIDE && !Number.isNaN(Date.parse(OVERRIDE)) ? Date.parse(OVERRIDE) - Date.now() : 0;
export const maintenant = () => Date.now() + decalage;

export const END = new Date(OFFER_END).getTime();

/** Vrai tant que l'offre Black Friday n'est pas finie. */
export const offreActive = (t = maintenant()) => OFFRE !== "abonnement" && t < END;

/** Prix du programme (en dollars) à ce moment-là. */
export const prixA = (actif: boolean) => (actif ? PRICE : PRICE_APRES);

/** Montant facturé, en cents. Serveur seulement pour la facturation : prix courant + séance si cochée. */
export const montantCents = (bump: boolean, t = maintenant()) => (prixA(offreActive(t)) + (bump ? BUMP.prix : 0)) * 100;
