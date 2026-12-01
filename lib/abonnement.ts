/**
 * Offre de la page de vente (NEXT_PUBLIC_OFFRE) :
 *  - « programme_87 » (par défaut) : rien ne change, les boutons mènent à /paiement ;
 *  - « abonnement » : les boutons « J'embarque » mènent à la page Rejoindre de la plateforme,
 *    en gardant ?ref= (partenaire) et les UTM. Le prix vient de STRIPE_PRICE_MENSUEL, la même
 *    variable que la plateforme.
 * Fonctions pures (testées avec node --test).
 */
export type Offre = "programme_87" | "abonnement";

export function lireOffre(valeur: string | undefined): Offre {
  return valeur === "abonnement" ? "abonnement" : "programme_87";
}

const SUIVI = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const;
const REF = /^[A-Za-z0-9_]{3,20}$/;

/**
 * https://app.methodtdm.com/rejoindre?ref=…&utm_…
 * Priorité : ce qui est dans l'adresse actuelle, sinon ce qui a été gardé (cookie ref, UTM de session).
 */
export function lienRejoindre(
  appUrl: string,
  o: { recherche?: string; ref?: string | null; utm?: Partial<Record<(typeof SUIVI)[number], string>> },
): string {
  const ici = new URLSearchParams(o.recherche ?? "");
  const u = new URL("/rejoindre", appUrl.replace(/\/+$/, "") + "/");
  const ref = ici.get("ref")?.trim() || o.ref?.trim();
  if (ref && REF.test(ref)) u.searchParams.set("ref", ref);
  for (const k of SUIVI) {
    const v = ici.get(k) || o.utm?.[k];
    if (v) u.searchParams.set(k, v.slice(0, 200));
  }
  return u.toString();
}

/** « 49 $/mois » à partir d'un prix Stripe (cents) ; null si Stripe ne répond pas. */
export function prixMensuelTexte(cents: number | null): string | null {
  if (cents === null || !Number.isFinite(cents)) return null;
  const d = cents / 100;
  return `${Number.isInteger(d) ? d : d.toFixed(2).replace(".", ",")} $/mois`;
}
