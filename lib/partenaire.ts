/**
 * Programme partenaire de Method TDM (géré dans l'app : app.methodtdm.com).
 * Le lien d'un partenaire (app.methodtdm.com/r/CODE) arrive ici avec ?ref=CODE.
 * On garde le code 30 jours dans un cookie (le dernier lien cliqué gagne), puis le serveur
 * l'ajoute au paiement Stripe (metadata.affiliate). L'app calcule la commission par son webhook.
 */
export const REF_COOKIE = "tdm_ref";
const REF_REGEX = /^[A-Za-z0-9_]{3,20}$/;
const TRENTE_JOURS = 60 * 60 * 24 * 30;

/** Navigateur : à appeler au chargement de chaque page. Un ?ref valide remplace l'ancien. */
export function captureRef() {
  const ref = new URLSearchParams(window.location.search).get("ref")?.trim();
  if (!ref || !REF_REGEX.test(ref)) return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${REF_COOKIE}=${ref}; Max-Age=${TRENTE_JOURS}; Path=/; SameSite=Lax${secure}`;
}

/** Serveur : code partenaire valide lu dans l'en-tête Cookie, sinon "". */
export function refDuCookie(cookieHeader: string | null): string {
  for (const part of (cookieHeader ?? "").split(";")) {
    const [nom, ...reste] = part.trim().split("=");
    if (nom === REF_COOKIE) {
      // Un cookie mal formé ne doit JAMAIS bloquer un paiement.
      let v = "";
      try {
        v = decodeURIComponent(reste.join("=")).trim();
      } catch {
        return "";
      }
      return REF_REGEX.test(v) ? v : "";
    }
  }
  return "";
}
