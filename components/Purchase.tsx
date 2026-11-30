"use client";

import { useEffect } from "react";
import { track } from "@/lib/pixel";

/** Purchase, une seule fois par paiement (même si la page est rechargée). eventID = PaymentIntent. value = montant vraiment payé. */
export function Purchase({ id, value }: { id: string; value: number }) {
  useEffect(() => {
    const key = `achat:${id}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {}
    track("Purchase", { value, currency: "CAD" }, { eventID: id });
  }, [id, value]);
  return null;
}
