import { describe, expect, it } from "vitest";
import { buildGraph } from "./graph";
import { weekLayout } from "./layout";
import { loadTestWeek } from "./load-test";
import { onMastered } from "./srs";
import { emptyCampaign } from "./types";

const NOW = new Date(2026, 11, 2, 10, 0);

describe("layout del árbol de la semana", () => {
  it("sin contenido importado muestra solo las patologías de la semana", () => {
    const l = weekLayout(emptyCampaign(), 4, NOW);
    expect(l.empty).toBe(true);
    expect(l.nodes.map((n) => n.slug)).toEqual(["e2-iam", "e2-angina", "e2-arritmias", "e2-valvulopatias", "e2-shock"]);
    expect(l.labels.map((x) => x.text)).toEqual(["Patologías"]);
  });

  it("con la Semana 4: Bases a la izquierda, patologías al medio, Farmacología a la derecha", () => {
    const s = emptyCampaign();
    loadTestWeek(s, NOW);
    const l = weekLayout(s, 4, NOW);
    expect(l.empty).toBe(false);
    expect(l.labels.filter((x) => x.kind === "sector").map((x) => x.text)).toEqual(["Bases", "Patologías", "Clínica y Terapéutica"]);
    expect(l.labels.filter((x) => x.kind === "trunk").map((x) => x.text)).toEqual(["Anatomía", "Fisiología", "Patología", "Farmacología II"]);
    const x = (slug: string) => l.nodes.find((n) => n.slug === slug)!.x;
    expect(x("anatomia-irrigacion-coronaria")).toBeLessThan(x("e2-iam"));
    expect(x("e2-iam")).toBeLessThan(x("farmaco2-antiagregacion-sca"));
    // En la columna de Patología, la placa (requisito) va arriba de la necrosis.
    const y = (slug: string) => l.nodes.find((n) => n.slug === slug)!.y;
    expect(y("patologia-placa-vulnerable")).toBeLessThan(y("patologia-necrosis-miocardica"));
    // Nodos únicos y sin fantasmas: todo lo de la prueba es de la semana 4.
    expect(new Set(l.nodes.map((n) => n.slug)).size).toBe(l.nodes.length);
    expect(l.nodes.some((n) => n.role === "ghost")).toBe(false);
  });

  it("aristas: Bases → patología → Clínica, y se encienden al dominar el requisito", () => {
    const s = emptyCampaign();
    loadTestWeek(s, NOW);
    let l = weekLayout(s, 4, NOW);
    const edge = (a: string, b: string) => l.edges.find((e) => e.source === a && e.target === b);
    expect(edge("anatomia-irrigacion-coronaria", "e2-iam")).toMatchObject({ kind: "requiere", lit: false });
    expect(edge("e2-iam", "farmaco2-antiagregacion-sca")).toBeDefined();
    expect(edge("anatomia-irrigacion-coronaria", "patologia-placa-vulnerable")).toBeDefined();
    expect(l.edges.some((e) => e.kind === "integra")).toBe(true);
    s.node_progress.push({ node_slug: "anatomia-irrigacion-coronaria", state: "abierto", metal: null, facets_done: [], mastery: 0, opened_with: "punto", step: 0, due_at: null, last_review_at: null, read_at: null, opened_at: NOW.toISOString() });
    onMastered(s.node_progress[0], NOW);
    l = weekLayout(s, 4, NOW, buildGraph(s));
    expect(edge("anatomia-irrigacion-coronaria", "e2-iam")?.lit).toBe(true);
  });

  it("un nodo de otra semana conectado aparece como fantasma", () => {
    const s = emptyCampaign();
    loadTestWeek(s, NOW);
    s.edges.push({ from_slug: "e2-iam", to_slug: "e3-sepsis", kind: "integra", pending: false });
    const l = weekLayout(s, 4, NOW);
    expect(l.nodes.find((n) => n.slug === "e3-sepsis")).toMatchObject({ role: "ghost" });
    expect(l.labels.at(-1)?.text).toBe("Otras semanas");
  });
});
