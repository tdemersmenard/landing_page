import { z } from "zod";
import { BRAND, CURRENCY } from "@/lib/config";
import { normalizePhone } from "@/lib/lead";
import { contact, invalidResponse, telephoneOptionnel } from "@/lib/leadSchema";
import { errorText } from "@/lib/make";
import { maintenant, montantCents } from "@/lib/offre";
import { refDuCookie } from "@/lib/partenaire";
import { type PaymentIntent, stripeApi } from "@/lib/stripe";

const court = (max: number) => z.string().catch("").transform((s) => s.trim().slice(0, max));

// bump : case « séance de lancement » cochée. Seul un vrai `true` compte.
const suivi = { reference: court(100), utm_content: court(450), bump: z.boolean().catch(false) };

// Formulaire : prénom et courriel obligatoires, téléphone facultatif (validé s'il est rempli).
const formulaire = z.object({ source: z.literal("form"), prenom: contact.prenom, email: contact.email, telephone: telephoneOptionnel, ...suivi });

// Apple Pay / Google Pay : le portefeuille fournit les infos. Un téléphone bizarre ne bloque pas la vente.
const portefeuille = z.object({
  source: z.literal("express"),
  prenom: court(100),
  email: contact.email,
  telephone: z.string().catch("").transform((s) => (normalizePhone(s).length === 10 ? normalizePhone(s) : "")),
  ...suivi,
});

const schema = z.discriminatedUnion("source", [formulaire, portefeuille]);

/**
 * Crée le PaymentIntent au moment du clic sur Payer, avec le montant final.
 * Le montant est calculé ICI avec l'heure du serveur (87 $ ou 197 $, + 47 $ si la séance est cochée), jamais pris du navigateur.
 */
export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return invalidResponse(parsed.error);

  const { prenom, email, telephone: tel, utm_content, bump } = parsed.data;
  const t = maintenant();
  const amount = montantCents(bump, t);
  // Lien d'un partenaire Method TDM : l'app calcule sa commission sur le programme seulement (sans la séance).
  const affiliate = refDuCookie(request.headers.get("cookie"));
  const partenaire = affiliate ? { affiliate, montant_programme_cents: String(montantCents(false, t)) } : {};
  const reference = parsed.data.reference || crypto.randomUUID();
  try {
    const pi = await stripeApi<PaymentIntent>("payment_intents", {
      amount,
      currency: CURRENCY,
      automatic_payment_methods: { enabled: true },
      // Pas d'Affirm ni de Klarna : ça sert à rien sur 87 $ et ça distrait. (Stripe refuse maintenant payment_method_types.)
      excluded_payment_method_types: ["affirm", "klarna"],
      description: `${BRAND}, les 8 modules${bump ? " + séance de lancement 1-on-1" : ""}`,
      receipt_email: email,
      metadata: { prenom, telephone: tel, email, reference, utm_content, order_bump: bump ? "oui" : "non", ...partenaire },
    });
    // Le montant revient au navigateur : s'il diffère de celui affiché (ex. fin de l'offre entre-temps), il n'est pas confirmé.
    return Response.json({ clientSecret: pi.client_secret, amount: pi.amount });
  } catch (e) {
    console.error(`[paiement] PaymentIntent pas créé (reference=${reference}) ${errorText(e)}`);
    return Response.json({ error: "Le paiement n'a pas pu démarrer. Réessaie dans un instant." }, { status: 502 });
  }
}
