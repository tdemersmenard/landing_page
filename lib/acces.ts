import { SignJWT } from "jose";
import { APP_URL } from "@/lib/config";

/**
 * Lien « Accéder à la plateforme » (Method TDM). Serveur seulement (utilise le secret).
 * JWT HS256 signé avec ACCESS_TOKEN_SECRET (le MÊME secret que la plateforme), qui contient
 * le PaymentIntent (jamais le courriel), valable 24 h. La plateforme vérifie le jeton, puis
 * le paiement chez Stripe, et le lien ne sert qu'une fois.
 * Format partagé avec la plateforme : aud « methodtdm:acces », iss « landing_page ».
 */
const DUREE_SECONDES = 24 * 3600;

export async function lienAcces(paymentIntent: string): Promise<string | null> {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret || secret.length < 32 || !/^pi_[A-Za-z0-9]+$/.test(paymentIntent)) return null;
  const jeton = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(paymentIntent)
    .setAudience("methodtdm:acces")
    .setIssuer("landing_page")
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime(`${DUREE_SECONDES}s`)
    .sign(new TextEncoder().encode(secret));
  return `${APP_URL}/acces/${jeton}`;
}
