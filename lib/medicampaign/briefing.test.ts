import { describe, expect, it } from "vitest";
import { applyImport, chatgptData, parseImport, previewImport, repairJson } from "./briefing";
import week4 from "./seed/semana-4.json";
import { emptyCampaign } from "./types";

const NOW = new Date(2026, 11, 2, 10, 0);
const text = JSON.stringify(week4);
const parsed = () => {
  const r = parseImport(text);
  if (!r.ok) throw new Error(r.errors.join("\n"));
  return r;
};

describe("briefing e import", () => {
  it("datos para ChatGPT con la forma de la plantilla", () => {
    const d = chatgptData(emptyCampaign(), 4);
    expect(d.split("\n")[0]).toBe("SEMANA 4 · 30 nov–04 dic 2026 · FASE 1 · Eje E2 · SCA / Arritmias / Valvulopatías · P1");
    expect(d).toContain("🔴 Reperfusión: angioplastia vs fibrinólisis, ventanas");
    expect(d).toContain("e2-iam: Infarto agudo de miocardio (SCACEST/SCASEST)");
    expect(d).toContain("MATERIAS ACTIVAS: Clínica médica · Farmacología I · Farmacología II · Cirugía");
    expect(d).toMatch(/NODOS EXISTENTES \(slug: título\):\n(.|\n)*e2-hta: Hipertensión arterial/);
  });

  it("repara fences, texto alrededor, comillas tipográficas y comas finales", () => {
    expect(JSON.parse(repairJson('Acá va:\n```json\n{ "a": [1, 2,], “b”: 3, }\n```\nListo.'))).toEqual({ a: [1, 2], b: 3 });
  });

  it("errores exactos con el slug del nodo y la posición", () => {
    const bad = structuredClone(week4) as typeof week4;
    (bad.nodos[1].preguntas[1] as { opciones?: unknown[] }).opciones!.pop();
    const r = parseImport(JSON.stringify(bad));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0]).toBe('nodos › "anatomia-sistema-conduccion" › preguntas › [2] › opciones: Tienen que ser exactamente 4 opciones.');
    const broken = parseImport("{ nope");
    expect(!broken.ok && broken.errors[0]).toMatch(/^No es un JSON válido/);
  });

  it("vista previa, fusión, +3 puntos una vez y reimport idempotente", () => {
    const s = emptyCampaign();
    const { data, raw } = parsed();
    const pv = previewImport(s, data);
    expect(pv).toMatchObject({ week: 4, nodesNew: expect.arrayContaining(["anatomia-irrigacion-coronaria"]), nodesMerged: ["e2-iam"], questionsNew: 39, questionsSkipped: 0, unknownPatologias: [] });
    expect(pv.byTrunk["Anatomía"]).toBe(7);
    expect(applyImport(s, data, raw, {}, NOW).briefingPoints).toBe(true);
    expect(s.player.skill_points).toBe(6);
    expect(s.imports).toHaveLength(1);
    const again = applyImport(s, data, raw, {}, NOW);
    expect(again.briefingPoints).toBe(false);
    expect(again.report).toMatchObject({ nodesNew: [], questionsNew: 0, questionsSkipped: 39 });
    expect(s.questions).toHaveLength(39);
    expect(s.nodes.find((n) => n.slug === "e2-iam")?.dfdct?.tratamiento?.contenido).toMatch(/reperfusión/);
  });

  it("pendientes que se resuelven, ciclos cortados, patología desconocida solo si se confirma y ficha solo si se pide", () => {
    const s = emptyCampaign();
    const mk = (nodos: unknown[]) => {
      const r = parseImport(JSON.stringify({ version: 2, semana: { numero: 4, eje: "E2" }, nodos }));
      if (!r.ok) throw new Error(r.errors.join());
      return r;
    };
    const ficha = (d: string) => ({ definicion: d, cadena: ["a"], puntos_clave: ["b"], perla_oral: "c" });
    const h = (slug: string, req: string[], d = "x") => ({ slug, tipo: "habilidad", titulo: slug, tronco: "Anatomía", requiere: req, ficha: ficha(d) });

    let r = mk([h("anatomia-a", ["anatomia-b"])]);
    expect(previewImport(s, r.data).warnings[0]).toMatch(/queda pendiente/);
    applyImport(s, r.data, r.raw, {}, NOW);
    expect(s.edges[0].pending).toBe(true);

    r = mk([h("anatomia-b", ["anatomia-a"]), { slug: "e2-inventada", tipo: "patologia" }]);
    const pv = previewImport(s, r.data);
    expect(pv.unknownPatologias).toEqual(["e2-inventada"]);
    expect(pv.warnings.some((w) => w.startsWith("Ciclo"))).toBe(true);
    applyImport(s, r.data, r.raw, {}, NOW);
    expect(s.edges.filter((e) => e.kind === "requiere")).toHaveLength(1);
    expect(s.edges.every((e) => !e.pending)).toBe(true);
    expect(s.nodes.some((n) => n.slug === "e2-inventada")).toBe(false);
    applyImport(s, r.data, r.raw, { createUnknown: true }, NOW);
    expect(s.nodes.find((n) => n.slug === "e2-inventada")).toMatchObject({ level: 3, created_by_import: true });

    r = mk([h("anatomia-a", [], "nueva")]);
    expect(previewImport(s, r.data).fichasChanged).toEqual(["anatomia-a"]);
    applyImport(s, r.data, r.raw, {}, NOW);
    expect(s.nodes.find((n) => n.slug === "anatomia-a")?.ficha?.definicion).toBe("x");
    applyImport(s, r.data, r.raw, { updateFichas: true }, NOW);
    expect(s.nodes.find((n) => n.slug === "anatomia-a")?.ficha?.definicion).toBe("nueva");
  });
});
