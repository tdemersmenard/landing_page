import { stripeApi } from "@/lib/stripe";

/**
 * Prix de l'abonnement (cents), lu chez Stripe avec STRIPE_PRICE_MENSUEL : la MÊME variable
 * que la plateforme. Serveur seulement. null si la variable manque ou si Stripe ne répond pas
 * (on n'affiche alors aucun prix inventé).
 */
export async function prixMensuelCents(): Promise<number | null> {
  const id = process.env.STRIPE_PRICE_MENSUEL;
  if (!id || !/^price_[A-Za-z0-9]+$/.test(id)) return null;
  try {
    const p = await stripeApi<{ unit_amount: number | null; recurring: { interval: string } | null }>(
      `prices/${id}`,
    );
    return p.recurring?.interval === "month" ? p.unit_amount : null;
  } catch {
    return null;
  }
}
