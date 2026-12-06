import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseImport } from "./briefing";
import { facetsMastered } from "./challenge";
import { SEED, seedNode } from "./seed";
import { ALL_TRUNKS, type Facet } from "./types";

/* Contenido semanal guardado en docs/medicampaign/semana-N/*.json: tiene que entrar por el Briefing sin errores. */
const ROOT = new URL("../../docs/medicampaign/", import.meta.url);
const weeks = readdirSync(ROOT).filter((d) => /^semana-\d+$/.test(d));

describe.each(weeks)("docs/medicampaign/%s", (dir) => {
  const files = readdirSync(new URL(`${dir}/`, ROOT)).filter((f) => f.endsWith(".json")).sort();
  const parts = files.map((f) => {
    const r = parseImport(readFileSync(new URL(`${dir}/${f}`, ROOT), "utf8"));
    return { f, r };
  });

  it.each(files)("%s cumple el contrato", (f) => {
    const { r } = parts.find((p) => p.f === f)!;
    expect(r.ok ? [] : r.errors).toEqual([]);
  });

  it("patologías del plan, troncos válidos e ids únicos", () => {
    const ids = new Set<string>();
    for (const { r } of parts) {
      if (!r.ok) continue;
      expect(SEED.weeks.some((w) => w.num === r.data.semana.numero)).toBe(true);
      for (const n of r.data.nodos) {
        if (n.tipo === "patologia") expect(seedNode(n.slug)?.kind, n.slug).toBe("patologia");
        else expect(ALL_TRUNKS, n.slug).toContain(n.tronco);
        for (const q of n.preguntas) {
          expect(ids.has(q.id), q.id).toBe(false);
          ids.add(q.id);
        }
      }
    }
  });

  it("cada patología se puede dominar (6 de 8 facetas con preguntas, con Fisiopatología y Tratamiento)", () => {
    const facets = new Map<string, Set<Facet>>();
    for (const { r } of parts) {
      if (!r.ok) continue;
      for (const n of r.data.nodos) {
        if (n.tipo !== "patologia") continue;
        const s = facets.get(n.slug) ?? new Set<Facet>();
        for (const q of n.preguntas) if (q.faceta) s.add(q.faceta);
        facets.set(n.slug, s);
      }
    }
    for (const [slug, s] of facets) expect(facetsMastered([...s]), `${slug}: ${[...s].join(", ")}`).toBe(true);
  });
});
