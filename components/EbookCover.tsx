import localFont from "next/font/local";
import { BRAND, EBOOK_TITLE } from "@/lib/config";
import { t } from "@/lib/text";

// Même police que la couverture du PDF (scripts/ebook-template.html).
const bebas = localFont({ src: "../assets/bebas-neue-400.woff", weight: "400", display: "swap" });

/**
 * Couverture de l'ebook en HTML/CSS (plus d'image à refaire quand le titre change).
 * Les tailles sont en cqw : la couverture garde ses proportions, qu'elle fasse 88 px ou 208 px de large.
 */
export function EbookCover({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Couverture de l'ebook : ${EBOOK_TITLE}`}
      className={`@container flex aspect-[306/396] flex-col overflow-hidden bg-black text-white ${className}`}
    >
      <div className="flex h-full flex-col p-[9cqw]">
        <p className="w-fit bg-white px-[3cqw] py-[1.2cqw] text-[4cqw] leading-none font-bold text-black">Ebook gratuit</p>
        <p className={`${bebas.className} mt-[4cqw] text-[62cqw] leading-[0.78]`}>7</p>
        <p className={`${bebas.className} mt-auto text-[9.4cqw] leading-[0.95] uppercase`}>{t(EBOOK_TITLE)}</p>
        <p className="mt-[3cqw] text-[3.4cqw] leading-tight font-semibold">Le guide gratuit pour choisir ta business de service</p>
        <p className="mt-[7cqw] text-[3cqw] font-bold">{BRAND}</p>
      </div>
    </div>
  );
}
