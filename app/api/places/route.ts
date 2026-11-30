import { placesRestantes } from "@/lib/cadeau";

/** Places restantes pour le cadeau. { restantes: null } = Stripe n'a pas répondu (on n'affiche pas de nombre). */
export async function GET() {
  const restantes = await placesRestantes();
  return Response.json(
    { restantes },
    { headers: { "Cache-Control": restantes === null ? "no-store" : "public, s-maxage=60, stale-while-revalidate=30" } },
  );
}
