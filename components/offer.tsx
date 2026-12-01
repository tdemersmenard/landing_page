"use client";

import { useEffect, useState } from "react";
import { useOffre, useOffreActive, usePrixMensuel, useRemaining } from "@/lib/clock";
import { APP_URL, OFFER_LABEL, OFFRE, PRICE_COACHING_TXT } from "@/lib/config";
import { lienRejoindre, prixMensuelTexte } from "@/lib/abonnement";
import { readAttribution } from "@/lib/attribution";
import { REF_COOKIE } from "@/lib/partenaire";
import { money, t } from "@/lib/text";

const ABONNEMENT = OFFRE === "abonnement";

/** Code partenaire gardé dans le cookie tdm_ref (lib/partenaire.ts). */
function refDuCookie(): string | null {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${REF_COOKIE}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : null;
}

const coaching = t(PRICE_COACHING_TXT);

/** « 06 j 21 h 47 min 02 s » (ou « -- » avant que le navigateur prenne le relais). */
export function Minuterie() {
  const s = useRemaining();
  const parts: [string, number | null][] = [
    ["j", s && Math.floor(s / 86400)],
    ["h", s && Math.floor(s / 3600) % 24],
    ["min", s && Math.floor(s / 60) % 60],
    ["s", s && s % 60],
  ];
  return (
    <span role="timer" className="inline-block font-extrabold whitespace-nowrap tabular-nums">
      {parts.map(([unit, v]) => `${v === null ? "--" : String(v).padStart(2, "0")} ${unit}`).join(" ")}
    </span>
  );
}

/** Compte à rebours de l'offre. Disparaît (avec la mention Black Friday) une fois l'offre finie. */
export function Countdown() {
  if (!useOffreActive()) return null;
  return (
    <p className="font-semibold">
      {`${OFFER_LABEL} : finit dans `}
      <Minuterie />
    </p>
  );
}

/** Bandeau du haut avec le compte à rebours. Rien après la fin de l'offre. */
export function BandeauOffre() {
  if (!useOffreActive()) return null;
  return (
    <div className="border-b border-trait bg-[#0f2418] px-4 py-2 text-center text-[0.95rem]">
      <Countdown />
    </div>
  );
}

/** Affiche son contenu seulement pendant l'offre. */
export function DuringOffer({ children, after = null }: { children: React.ReactNode; after?: React.ReactNode }) {
  return useOffreActive() ? children : after;
}

/** Le prix courant du programme : 87 $ pendant l'offre, 197 $ après. */
export function Prix({ className = "" }: { className?: string }) {
  const { prix } = useOffre();
  const mensuel = prixMensuelTexte(usePrixMensuel());
  if (ABONNEMENT) {
    // Prix de Stripe seulement ; s'il n'est pas connu, on n'en invente pas.
    return mensuel ? (
      <span role="img" aria-label={mensuel.replace("$/mois", "dollars par mois")} className={`chiffre inline-block ${className}`}>
        {mensuel}
      </span>
    ) : null;
  }
  return (
    <span role="img" aria-label={`${prix} dollars canadiens`} className={`chiffre inline-block ${className}`}>
      {money(prix)}
    </span>
  );
}

/** Texte du bouton d'achat : « J'embarque à 87 $ ». */
export function CtaTexte() {
  const { prix } = useOffre();
  const mensuel = prixMensuelTexte(usePrixMensuel());
  if (ABONNEMENT) return <>{mensuel ? `J'embarque à ${mensuel}` : "J'embarque"}</>;
  return <>{`J'embarque à ${money(prix)}`}</>;
}

/** Le prix barré ne sort jamais sans « avec coaching 1-on-1 ». */
const Barre = () => (
  <>
    avec coaching 1-on-1 :{" "}
    <s className="whitespace-nowrap">{coaching}</s>
  </>
);

export function Ancrage({
  taille,
  etiquette = false,
  note = false,
  devise = false,
}: {
  taille: string;
  etiquette?: boolean;
  note?: boolean;
  devise?: boolean;
}) {
  const { actif, prix } = useOffre();
  if (ABONNEMENT) {
    return (
      <div>
        <p className="font-bold">{t("Accès complet à la plateforme Method TDM :")}</p>
        <p className="mt-3">
          <Prix className={taille} />
          {devise && <span className="large ml-3 text-3xl">CAD</span>}
        </p>
        {note && (
          <p className="mt-4 text-sm leading-snug text-doux">
            {t("Abonnement mensuel, sans engagement : tu annules quand tu veux.")}
          </p>
        )}
      </div>
    );
  }
  return (
    <div>
      {etiquette && actif && <p className="etiquette">{OFFER_LABEL}</p>}
      <p className="text-doux">
        Le programme <Barre />
      </p>
      <p className="font-bold">Les 8 modules seuls :</p>
      <p className="mt-3">
        <Prix className={taille} />
        {devise && <span className="large ml-3 text-3xl">CAD</span>}
      </p>
      {note && (
        <p className="mt-4 text-sm leading-snug text-doux">
          {t(`Préenregistré, sans appels de coaching. Un seul paiement : ${prix} $ CAD.`)}
        </p>
      )}
    </div>
  );
}

/** Lien vers /paiement. Le texte par défaut suit le prix courant. */
export function BuyButton({
  children,
  className = "",
  href = "/paiement",
}: {
  children?: React.ReactNode;
  className?: string;
  href?: string;
}) {
  // Abonnement : vers la page Rejoindre de la plateforme, avec ?ref= et les UTM (calculés dans
  // le navigateur après l'affichage ; sans JavaScript, le lien mène quand même à Rejoindre).
  const [cible, setCible] = useState(ABONNEMENT ? `${APP_URL}/rejoindre` : href);
  useEffect(() => {
    if (!ABONNEMENT) return;
    setCible(
      lienRejoindre(APP_URL, { recherche: location.search, ref: refDuCookie(), utm: readAttribution() }),
    );
  }, []);
  return (
    <a href={ABONNEMENT ? cible : href} className={`btn ${className}`}>
      {children ?? <CtaTexte />}
    </a>
  );
}

/** Compte à rebours compact pour la barre collante : « 02j 05h 12min » ou « 05h 12min 30s ». */
function Compact({ s }: { s: number }) {
  const d = Math.floor(s / 86400);
  const parts: [number, string][] = d
    ? [[d, "j"], [Math.floor(s / 3600) % 24, "h"], [Math.floor(s / 60) % 60, "min"]]
    : [[Math.floor(s / 3600), "h"], [Math.floor(s / 60) % 60, "min"], [s % 60, "s"]];
  return <span className="font-bold tabular-nums whitespace-nowrap">{parts.map(([v, u]) => `${String(v).padStart(2, "0")} ${u}`).join(" ")}</span>;
}

/** Barre collée en bas sur mobile (< 768 px), visible une fois le premier bouton d'achat dépassé. */
export function StickyBar({ heroId }: { heroId: string }) {
  const [show, setShow] = useState(false);
  const s = useRemaining();
  const { actif } = useOffre();
  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.bottom <= 0));
    io.observe(hero);
    return () => io.disconnect();
  }, [heroId]);

  if (s === null) return null; // Pas encore calculé.

  return (
    <div
      hidden={!show}
      role="region"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-trait bg-nuit pb-[env(safe-area-inset-bottom)] text-clair md:hidden"
      aria-label={actif ? `Offre ${OFFER_LABEL}` : "Rejoindre le programme"}
    >
      <div className="wrap flex items-center justify-between gap-3 py-2.5">
        <p className="flex min-w-0 items-baseline gap-2 leading-none">
          <Prix className="text-3xl" />
          {actif && s > 0 && (
            <span className="truncate text-xs text-doux">
              {"· finit dans "}
              <Compact s={s} />
            </span>
          )}
        </p>
        <BuyButton className="shrink-0 !px-5 !py-3 !text-base">J&apos;embarque</BuyButton>
      </div>
    </div>
  );
}
