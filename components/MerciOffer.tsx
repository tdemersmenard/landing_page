"use client";

import { Cadeau } from "@/components/Cadeau";
import { Ancrage, BuyButton, Countdown } from "@/components/offer";
import { useSavedLead } from "@/lib/savedLead";

/** Lien vers /paiement, avec le prénom et le courriel donnés sur /ebook pour préremplir. */
export function MerciButton({ className = "" }: { className?: string }) {
  const lead = useSavedLead();
  const params = new URLSearchParams({ utm_source: "merci" });
  if (lead) {
    params.set("prenom", lead.prenom);
    params.set("email", lead.email);
  }
  return (
    <div className={className}>
      <BuyButton href={`/paiement?${params}`} className="w-full" />
    </div>
  );
}

/** Prix (87 $ pendant l'offre, 197 $ après), compte à rebours et cadeau pendant l'offre seulement. */
export function MerciOffer() {
  return (
    <div>
      <Ancrage etiquette note taille="text-[min(26vw,8rem)]" />
      <div className="mt-3 text-sm">
        <Countdown />
      </div>
      <Cadeau className="mt-3" />
      <MerciButton className="mt-3" />
    </div>
  );
}
