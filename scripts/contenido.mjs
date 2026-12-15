// Arma public/contenido/campaign/index.json con todos los JSON de las carpetas semana-N.
// La app lee ese índice para aplicar el contenido sola (y el service worker, para guardarlo sin conexión).
// Corre antes de cada build (`pnpm build`); también se puede correr a mano: node scripts/contenido.mjs
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("../public/contenido/campaign/", import.meta.url));

/** Archivos ordenados por semana y nombre, con un hash corto del contenido para detectar cambios. */
export function buildIndex(root = ROOT) {
  const weeks = readdirSync(root)
    .filter((d) => /^semana-\d+$/.test(d))
    .sort((a, b) => Number(a.slice(7)) - Number(b.slice(7)));
  const files = [];
  for (const dir of weeks) {
    for (const f of readdirSync(root + dir).filter((x) => x.toLowerCase().endsWith(".json")).sort((a, b) => a.localeCompare(b, "es", { numeric: true }))) {
      const hash = createHash("sha1").update(readFileSync(`${root}${dir}/${f}`)).digest("hex").slice(0, 12);
      files.push({ path: `/contenido/campaign/${dir}/${f}`, week: Number(dir.slice(7)), hash });
    }
  }
  return { version: 1, files };
}

export const indexText = (root = ROOT) => JSON.stringify(buildIndex(root), null, 2) + "\n";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(ROOT + "index.json", indexText());
  console.log(`contenido: ${buildIndex().files.length} archivos en public/contenido/campaign/index.json`);
}
