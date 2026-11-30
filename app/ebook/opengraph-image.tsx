import { ImageResponse } from "next/og";
import { BRAND, EBOOK_TITLE } from "@/lib/config";
import { t } from "@/lib/text";
import { archivo, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `Ebook gratuit : ${EBOOK_TITLE}`;

/** La couverture, dessinée ici (comme components/EbookCover.tsx) : elle suit toujours EBOOK_TITLE. */
const Couverture = () => (
  <div style={{ width: 371, height: 480, display: "flex", flexDirection: "column", padding: 33, background: "#000", color: "#fff", borderRadius: 12 }}>
    <div style={{ display: "flex", alignSelf: "flex-start", background: "#fff", color: "#000", padding: "5px 11px", fontSize: 15 }}>Ebook gratuit</div>
    <div style={{ display: "flex", fontFamily: "Bebas", fontSize: 230, lineHeight: 0.78, marginTop: 15 }}>7</div>
    <div style={{ display: "flex", fontFamily: "Bebas", fontSize: 35, lineHeight: 0.95, marginTop: "auto", textTransform: "uppercase" }}>{t(EBOOK_TITLE)}</div>
    <div style={{ display: "flex", fontSize: 13, marginTop: 11 }}>Le guide gratuit pour choisir ta business de service</div>
    <div style={{ display: "flex", fontSize: 11, marginTop: 26 }}>{BRAND}</div>
  </div>
);

export default async function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 70, backgroundColor: "#090d0b", backgroundImage: "radial-gradient(circle at 50% 0%, #1f5a37, #090d0b 70%)", color: "#f6f8f3", fontFamily: "Archivo" }}>
      <Couverture />
      <div style={{ display: "flex", flexDirection: "column", marginLeft: 70, flex: 1, alignItems: "flex-start" }}>
        <div style={{ display: "flex", background: "#2b7549", color: "#fff", padding: "8px 28px", borderRadius: 999, fontSize: 48 }}>Gratuit</div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 56, lineHeight: 1.12 }}>{t(EBOOK_TITLE)}</div>
      </div>
    </div>,
    { ...size, fonts: await archivo() },
  );
}
