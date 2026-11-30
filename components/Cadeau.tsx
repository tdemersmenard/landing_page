"use client";

import { useEffect, useState } from "react";
import { Minuterie } from "@/components/offer";
import { useOffreActive } from "@/lib/clock";
import { CADEAU } from "@/lib/config";
import { t } from "@/lib/text";

// Une seule requête par page, même avec plusieurs encadrés.
let requete: Promise<number | null> | null = null;
function lirePlaces(): Promise<number | null> {
  return (requete ??= fetch("/api/places")
    .then((r) => r.json())
    .then((b) => (typeof b?.restantes === "number" ? b.restantes : null))
    .catch(() => null));
}

/**
 * Encadré du cadeau (vrai : places comptées sur les ventes Stripe, date de fin réelle).
 * Disparaît après la date limite ou quand il ne reste plus de place.
 * `complet` : texte au long + nombre de places (pour /paiement). Sinon, version courte.
 */
export function Cadeau({ complet = false, className = "" }: { complet?: boolean; className?: string }) {
  const actif = useOffreActive();
  const [places, setPlaces] = useState<number | null | undefined>(undefined); // undefined = pas encore reçu
  useEffect(() => {
    let vivant = true;
    void lirePlaces().then((p) => vivant && setPlaces(p));
    return () => {
      vivant = false;
    };
  }, []);

  if (!actif || places === undefined || places === 0) return null;

  return (
    <div className={`rounded-2xl border-2 border-[#e0b84f]/70 bg-[#e0b84f]/10 px-4 py-3 text-left text-sm leading-snug sm:text-[0.95rem] ${className}`}>
      <p>
        <strong>{t(`🎁 ${CADEAU.titre}${complet ? " :" : "."}`)}</strong>{" "}
        {complet ? t(`${CADEAU.texte} ${CADEAU.limite}`) : t(CADEAU.limite)}
      </p>
      <p className="mt-2 text-sm">
        {"Finit dans "}
        <Minuterie />
      </p>
      {complet && (
        <p className="mt-1 text-sm font-bold text-[#f3d27a]">
          {places === null ? `Limité aux ${CADEAU.places} premiers` : `Plus que ${places} place${places > 1 ? "s" : ""} sur ${CADEAU.places}`}
        </p>
      )}
    </div>
  );
}
