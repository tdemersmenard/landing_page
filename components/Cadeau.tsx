"use client";

import { useEffect, useState } from "react";
import { Minuterie } from "@/components/offer";
import { useOffreActive } from "@/lib/clock";
import { CADEAU } from "@/lib/config";
import { t } from "@/lib/text";

// Une seule requête par page.
let requete: Promise<number | null> | null = null;
function lirePlaces(): Promise<number | null> {
  return (requete ??= fetch("/api/places")
    .then((r) => r.json())
    .then((b) => (typeof b?.restantes === "number" ? b.restantes : null))
    .catch(() => null));
}

const FERME = "cadeau_ferme";
const DELAI_MS = 4000;

/**
 * Pop-up du cadeau qui glisse dans le bas de l'écran après quelques secondes sur la page.
 * Vrai : places comptées sur les ventes Stripe, date de fin réelle. Rien après la date limite ou à 0 place.
 * Une fois fermé, il ne revient pas de la session (même sur une autre page).
 * `complet` : texte au long + nombre de places (pour /paiement). `className` : position (ex. au-dessus d'une barre collante).
 */
export function Cadeau({ complet = false, className = "bottom-4" }: { complet?: boolean; className?: string }) {
  const actif = useOffreActive();
  const [places, setPlaces] = useState<number | null | undefined>(undefined); // undefined = pas encore reçu
  const [visible, setVisible] = useState(false);
  const [ferme, setFerme] = useState(true); // Fermé tant qu'on n'a pas lu la session.

  useEffect(() => {
    try {
      if (sessionStorage.getItem(FERME)) return;
    } catch {}
    setFerme(false);
    let vivant = true;
    void lirePlaces().then((p) => vivant && setPlaces(p));
    const minuterie = setTimeout(() => vivant && setVisible(true), DELAI_MS);
    return () => {
      vivant = false;
      clearTimeout(minuterie);
    };
  }, []);

  function fermer() {
    setVisible(false);
    try {
      sessionStorage.setItem(FERME, "1");
    } catch {}
    setTimeout(() => setFerme(true), 500);
  }

  if (ferme || !actif || places === undefined || places === 0) return null;

  return (
    <aside
      aria-label="Cadeau"
      inert={!visible}
      className={`fixed inset-x-3 z-50 mx-auto max-w-sm rounded-2xl border-2 border-[#e0b84f]/80 bg-[#17150c] p-4 pr-11 text-left text-sm leading-snug text-clair shadow-[0_10px_40px_rgb(0_0_0/0.6)] transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none sm:inset-x-auto sm:right-6 sm:bottom-6 ${className} ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[130%] opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={fermer}
        aria-label="Fermer"
        className="absolute top-2 right-2 grid size-8 place-items-center rounded-full text-xl leading-none text-doux hover:text-clair"
      >
        ×
      </button>
      <p className="text-xs font-bold tracking-wide text-[#f3d27a] uppercase">{`🎁 Cadeau pour les ${CADEAU.places} premiers`}</p>
      <p className="mt-1 font-bold">{CADEAU.titre}</p>
      <p className="mt-1 text-doux">{complet ? t(`${CADEAU.texte} ${CADEAU.limite}`) : t(CADEAU.limite)}</p>
      <p className="mt-2">
        {"Finit dans "}
        <Minuterie />
      </p>
      {complet && (
        <p className="mt-1 font-bold text-[#f3d27a]">
          {places === null ? `Limité aux ${CADEAU.places} premiers` : `Plus que ${places} place${places > 1 ? "s" : ""} sur ${CADEAU.places}`}
        </p>
      )}
    </aside>
  );
}
