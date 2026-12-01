"use client";

import { createContext, createElement, useContext, useSyncExternalStore } from "react";
import { END, maintenant, offreActive, prixA } from "@/lib/offre";

// Une seule horloge partagée par le compte à rebours, les prix et tous les boutons.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
function subscribe(cb: () => void) {
  listeners.add(cb);
  timer ??= setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(cb);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

/** Secondes restantes (0 = offre terminée), ou null pendant le rendu serveur. */
export function useRemaining(): number | null {
  return useSyncExternalStore<number | null>(
    subscribe,
    () => Math.max(0, Math.ceil((END - maintenant()) / 1000)),
    () => null,
  );
}

/** État de l'offre décidé par le serveur au moment du rendu (voir app/layout.tsx). Sert au premier affichage. */
const ServeurActif = createContext(true);
/** Prix de l'abonnement en cents (lu chez Stripe par le serveur), seulement si NEXT_PUBLIC_OFFRE=abonnement. */
const PrixMensuel = createContext<number | null>(null);
export const OffreProvider = ({
  actif,
  prixMensuel = null,
  children,
}: {
  actif: boolean;
  prixMensuel?: number | null;
  children: React.ReactNode;
}) =>
  createElement(
    ServeurActif.Provider,
    { value: actif },
    createElement(PrixMensuel.Provider, { value: prixMensuel }, children),
  );

/** Abonnement (NEXT_PUBLIC_OFFRE=abonnement) : prix mensuel en cents, ou null s'il n'est pas connu. */
export const usePrixMensuel = () => useContext(PrixMensuel);

/** L'offre est-elle en cours ? Même réponse que le serveur au premier affichage, puis suit l'horloge. */
export function useOffreActive(): boolean {
  const serveur = useContext(ServeurActif);
  return useSyncExternalStore(subscribe, () => offreActive(), () => serveur);
}

/** Prix affiché du programme : 87 $ pendant l'offre, 197 $ après. */
export function useOffre() {
  const actif = useOffreActive();
  return { actif, prix: prixA(actif) };
}
