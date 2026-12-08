import { describe, expect, it } from "vitest";
import { applyImport, parseImport, previewImport } from "./briefing";
import { facetsMastered } from "./challenge";
import { buildGraph, missingFor } from "./graph";
import { weekLayout } from "./layout";
import { CONTEXT_PROMPT } from "./prompts";
import { seedWeek } from "./seed";
import { emptyCampaign, FACETS, type Facet } from "./types";

/*
 * Compatibilidad del prompt con la app: una semana completa en 3 partes, armada siguiendo las reglas
 * del Prompt 1 al pie de la letra (ids con la parte, facetas en las patologías, 1-2 patologías por
 * habilidad, slugs por materia), entra por el Briefing real y queda jugable.
 */

const WEEK = 4;
const pats = seedWeek(WEEK)!.patologias;
let n = 0;
const q = (slug: string, part: number, i: number, faceta: Facet | null, tipo: "oral" | "vf" = "vf") =>
  tipo === "oral"
    ? { id: `${slug}-p${part}-q${i}`, tipo, tronco: "Clínica médica", faceta, prioridad: "roja", dificultad: 2, explicacion: "Explicación.", enunciado: `¿Por qué ${++n}?`, respuesta_modelo: "Porque sí, con mecanismo.", puntos_clave: ["mecanismo"] }
    : { id: `${slug}-p${part}-q${i}`, tipo, tronco: "Clínica médica", faceta, prioridad: "amarilla", dificultad: 1, explicacion: "Explicación.", enunciado: `Afirmación ${++n}.`, correcta: true };
const ficha = { definicion: "Def.", cadena: ["Causa: a", "Mecanismo: b", "Consecuencia clínica: c"], puntos_clave: ["p"], perla_oral: "Perla.", error_frecuente: "", bibliografia: ["Libro: tema"] };
const habilidad = (slug: string, tronco: string, part: number, patologias: string[], requiere: string[] = []) => ({
  slug,
  tipo: "habilidad",
  titulo: slug,
  tronco,
  patologias,
  requiere,
  integra: [],
  ficha,
  preguntas: Array.from({ length: 6 }, (_, i) => q(slug, part, i + 1, null, i < 3 ? "oral" : "vf")),
});
const wrap = (part: number, bloque: string, nodos: object[]) => JSON.stringify({ version: 2, parte: { numero: part, total: 3, bloque }, semana: { numero: WEEK, eje: "E2", titulo: "Semana" }, nodos, faltan: [] });

// Parte 1 · Bases: cada habilidad sostiene 1 patología.
const part1 = wrap(1, "Bases", [habilidad("anatomia-irrigacion-coronaria", "Anatomía", 1, [pats[0]]), habilidad("fisiologia-consumo-o2", "Fisiología", 1, [pats[1]])]);
// Parte 2 · Clínica: DFDCT completo y 2 preguntas en 6 facetas de cada patología, más una habilidad clínica.
const six: Facet[] = ["definicion", "fisiopatologia", "diagnostico", "clinica", "tratamiento", "complicaciones"];
const part2 = wrap(2, "Clínica y Terapéutica", [
  ...pats.map((slug) => ({
    slug,
    tipo: "patologia",
    dfdct: Object.fromEntries(FACETS.map((f) => [f, { contenido: "…", pregunta_guia: "¿…?" }])),
    preguntas: six.flatMap((f, i) => [q(slug, 2, i * 2 + 1, f, "oral"), q(slug, 2, i * 2 + 2, f)]),
  })),
  habilidad("farmaco2-antiagregacion", "Farmacología II", 2, [pats[0]], ["anatomia-irrigacion-coronaria"]),
]);
// Parte 3 · Comunitaria: habilidad, caso breve y ronda roja SOBRE las mismas patologías (acá chocaban los ids).
const part3 = wrap(3, "Comunitaria e integración", [
  habilidad("comunitaria-prevencion-cardiovascular", "Salud Comunitaria I", 3, [pats[0]]),
  { slug: pats[0], tipo: "patologia", caso_breve: { enunciado: "Caso.", diferenciales_esperados: ["a", "b", "c"] }, preguntas: [q(pats[0], 3, 1, "prevencion", "oral"), q(pats[0], 3, 2, "integracion")] },
]);

describe("el JSON que pide el prompt es compatible con la app", () => {
  const state = emptyCampaign();
  const reports = [part1, part2, part3].map((raw) => {
    const r = parseImport(raw);
    if (!r.ok) throw new Error(r.errors.join("\n"));
    const preview = previewImport(state, r.data);
    applyImport(state, r.data, r.raw);
    return preview;
  });
  const g = buildGraph(state);

  it("las 3 partes entran sin preguntas descartadas ni avisos", () => {
    for (const p of reports) {
      expect(p.questionsSkipped).toBe(0);
      expect(p.warnings).toEqual([]);
    }
    const sent = [part1, part2, part3].reduce((a, raw) => a + (JSON.parse(raw) as { nodos: Array<{ preguntas: unknown[] }> }).nodos.reduce((b, x) => b + x.preguntas.length, 0), 0);
    expect(state.questions.length).toBe(sent);
  });

  it("cada patología se puede dominar con sus preguntas por faceta", () => {
    for (const slug of pats) {
      const facets = [...new Set(state.questions.filter((x) => x.node_slug === slug && x.facet).map((x) => x.facet!))];
      expect(facetsMastered(facets), slug).toBe(true);
    }
  });

  it("las habilidades aparecen en el árbol de la semana y la llave de Bases abre solo su patología", () => {
    const slugs = weekLayout(state, WEEK, new Date("2026-12-02T12:00:00"), g).nodes.map((x) => x.slug);
    for (const s of ["anatomia-irrigacion-coronaria", "fisiologia-consumo-o2", "farmaco2-antiagregacion", "comunitaria-prevencion-cardiovascular"]) expect(slugs, s).toContain(s);
    expect(missingFor(g, pats[0])).toEqual(["anatomia-irrigacion-coronaria"]);
    expect(missingFor(g, pats[1])).toEqual(["fisiologia-consumo-o2"]);
  });

  it("el prompt pide estas mismas reglas", () => {
    for (const rule of ['"-p" + número de parte + "-q"', 'SIEMPRE con "faceta"', "SOLO las 1 o 2 patologías", 'ni con "eje-"', '"fisiopatologia" y "tratamiento"']) expect(CONTEXT_PROMPT).toContain(rule);
  });
});
