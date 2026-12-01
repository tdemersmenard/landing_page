import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Tests de bout en bout seulement (deux serveurs locaux en parallèle). Jamais défini sur Vercel.
  ...(process.env.NEXT_DIST_DIR && !process.env.VERCEL ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  turbopack: { root: path.resolve(".") },
  env: {
    // Test du prix après la date limite, en local seulement : jamais pris en compte sur Vercel.
    NEXT_PUBLIC_PRICE_DATE_OVERRIDE: process.env.VERCEL ? "" : (process.env.PRICE_DATE_OVERRIDE ?? ""),
  },
};
export default config;
