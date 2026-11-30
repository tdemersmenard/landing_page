import { readFile } from "node:fs/promises";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

const police = (fichier: string) => readFile(path.join(process.cwd(), "assets", fichier));

export const archivo = async () => [
  { name: "Archivo", data: await police("archivo-900.woff"), weight: 900 as const },
  // Police du titre de la couverture de l'ebook (comme le PDF et la page /ebook).
  { name: "Bebas", data: await police("bebas-neue-400.woff"), weight: 400 as const },
];
