import { CADEAU } from "@/lib/config";
import { errorText } from "@/lib/make";
import { END, offreActive } from "@/lib/offre";
import { stripeApi } from "@/lib/stripe";

/** Serveur seulement. Les places du cadeau sont comptées à partir des VRAIES ventes Stripe. */

type Vente = { id: string; created: number };
type Liste = { data: { id: string; status: string; amount: number; created: number }[]; has_more: boolean };

const DEPUIS = Math.floor(Date.parse(CADEAU.depuis) / 1000);
const CACHE_MS = 60_000;
let cache: { at: number; ventes: Vente[] } | null = null;

/** PaymentIntents réussis, d'au moins 87 $, créés entre CADEAU.depuis et la fin de l'offre. Du plus ancien au plus récent. */
async function ventesCadeau(frais = false): Promise<Vente[]> {
  if (!frais && cache && Date.now() - cache.at < CACHE_MS) return cache.ventes;
  const ventes: Vente[] = [];
  let apres = "";
  for (let page = 0; page < 50; page++) {
    const q = new URLSearchParams({ limit: "100", "created[gte]": String(DEPUIS), "created[lte]": String(Math.floor(END / 1000)) });
    if (apres) q.set("starting_after", apres);
    const liste = await stripeApi<Liste>(`payment_intents?${q}`);
    for (const pi of liste.data)
      if (pi.status === "succeeded" && pi.amount >= CADEAU.montantMinCents) ventes.push({ id: pi.id, created: pi.created });
    if (!liste.has_more || !liste.data.length) break;
    apres = liste.data[liste.data.length - 1].id;
  }
  ventes.sort((a, b) => a.created - b.created);
  cache = { at: Date.now(), ventes };
  return ventes;
}

/** Places restantes (0 à 20), ou null si Stripe n'a pas répondu : dans ce cas, on n'affiche aucun nombre. */
export async function placesRestantes(): Promise<number | null> {
  try {
    return Math.max(0, CADEAU.places - (await ventesCadeau()).length);
  } catch (e) {
    console.error(`[cadeau] ventes pas comptées ${errorText(e)}`);
    return null;
  }
}

/** Cet achat fait-il partie des 20 premiers, avant la date limite ? null si Stripe n'a pas répondu. */
export async function aDroitAuCadeau(pi: { id: string; created: number; amount: number }): Promise<boolean | null> {
  if (!offreActive() || pi.created * 1000 >= END || pi.amount < CADEAU.montantMinCents) return false;
  try {
    const avant = (await ventesCadeau(true)).filter((v) => v.id !== pi.id && v.created <= pi.created).length;
    return avant < CADEAU.places;
  } catch (e) {
    console.error(`[cadeau] rang pas vérifié (pi=${pi.id}) ${errorText(e)}`);
    return null;
  }
}
