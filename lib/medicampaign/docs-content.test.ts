import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseImport } from "./briefing";
import { CONTEXT_PROMPT, WEEK_PROMPT, weekPrompt } from "./prompts";
import { facetsMastered } from "./challenge";
import { SEED, seedNode } from "./seed";
import { ALL_TRUNKS, type Facet } from "./types";

/* Contenido semanal incluido en la app (public/contenido/campaign/semana-N/*.json): se aplica solo al abrirla, así que tiene que entrar sin errores. */
const CONTENT = new URL("../../public/contenido/campaign/", import.meta.url);
const ROOT = new URL("../../docs/medicampaign/", import.meta.url);
const weeks = readdirSync(CONTENT).filter((d) => /^semana-\d+$/.test(d));

describe("public/contenido/campaign", () => {
  it("el índice está al día (si falla: node scripts/contenido.mjs)", async () => {
    const { indexText } = await import("../../scripts/contenido.mjs");
    expect(readFileSync(new URL("index.json", CONTENT), "utf8")).toBe(indexText());
  });
});

describe.each(weeks)("public/contenido/campaign/%s", (dir) => {
  const files = readdirSync(new URL(`${dir}/`, CONTENT)).filter((f) => f.toLowerCase().endsWith(".json")).sort();
  const parts = files.map((f) => {
    const r = parseImport(readFileSync(new URL(`${dir}/${f}`, CONTENT), "utf8"));
    return { f, r };
  });

  it.each(files)("%s cumple el contrato y es de esta semana", (f) => {
    const { r } = parts.find((p) => p.f === f)!;
    expect(r.ok ? [] : r.errors).toEqual([]);
    if (r.ok) expect(r.data.semana.numero).toBe(Number(dir.slice(7)));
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

/* Los prompts para la IA (docs/medicampaign/prompts-ia.md): el ejemplo tiene que cumplir el contrato y los troncos del prompt tienen que ser los de la app. */
describe("docs/medicampaign/prompts-ia.md", () => {
  const md = readFileSync(new URL("prompts-ia.md", ROOT), "utf8");
  it("el ejemplo mínimo entra por el Briefing", () => {
    const block = md.split("```json").at(-1)?.split("```")[0];
    expect(block).toBeTruthy();
    const r = parseImport(block!);
    expect(r.ok ? [] : r.errors).toEqual([]);
  });
  it("lista exactamente los troncos de la app", () => {
    const line = md.split("\n").find((l) => l.startsWith('"tronco" va escrito EXACTAMENTE'))!;
    const listed = line.split(":").slice(1).join(":").split("|").map((s) => s.trim());
    expect(listed.sort()).toEqual([...ALL_TRUNKS].sort());
  });
});

describe("prompts del Briefing", () => {
  const md = readFileSync(new URL("prompts-ia.md", ROOT), "utf8");
  it("son los mismos que muestra docs/medicampaign/prompts-ia.md", () => {
    const blocks = [...md.matchAll(/````text\n([\s\S]*?)\n````/g)].map((m) => m[1]);
    expect(blocks).toEqual([CONTEXT_PROMPT, WEEK_PROMPT]);
  });
  it("el de la semana sale con la parte y los datos adentro", () => {
    const p = weekPrompt("SEMANA 4 · datos", 2);
    expect(p.startsWith("PARTE 2 de 3")).toBe(true);
    expect(p).toContain("SEMANA 4 · datos");
    expect(p).not.toContain("[DATOS DE LA SEMANA]");
  });
});
