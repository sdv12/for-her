/*
 * Genera lib/medicampaign/seed/plan-maestro.json desde docs/plan-maestro.md.
 * Uso: node --import ./scripts/ts-resolve.mjs scripts/seed-plan-maestro.mts   (Node 24, sin dependencias)
 * El test del parser falla si el JSON quedó desactualizado respecto del documento.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { parsePlanMaestro } from "../lib/medicampaign/seed/parse";

const md = readFileSync(new URL("../docs/plan-maestro.md", import.meta.url), "utf8");
const { warnings, ...seed } = parsePlanMaestro(md);
for (const w of warnings) console.warn("⚠ " + w);
writeFileSync(new URL("../lib/medicampaign/seed/plan-maestro.json", import.meta.url), JSON.stringify(seed, null, 1) + "\n");
console.log(`${seed.weeks.length} semanas · ${seed.ejes.length} ejes · ${seed.nodes.filter((n) => n.kind === "patologia").length} patologías · ${seed.nucleos.length} núcleos · ${warnings.length} avisos`);
