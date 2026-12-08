import { describe, expect, it } from "vitest";
import { climbLayout, START } from "./climb";
import { heroRoute } from "./hero";
import { weekLayout } from "./layout";
import { loadTestWeek } from "./load-test";
import { emptyCampaign } from "./types";

const NOW = new Date(2026, 11, 2, 10, 0);

describe("tablero de subida", () => {
  const s = emptyCampaign();
  loadTestWeek(s, NOW);
  const c = climbLayout(weekLayout(s, 4, NOW));
  const at = (slug: string) => c.nodes.find((n) => n.slug === slug)!;

  it("Bases abajo, patologías al medio, Farmacología arriba; el inicio abajo de todo y la meta arriba", () => {
    expect(at("anatomia-irrigacion-coronaria").y).toBeGreaterThan(at("e2-iam").y);
    expect(at("e2-iam").y).toBeGreaterThan(at("farmaco2-antiagregacion-sca").y);
    // Requisito dentro de Bases: la placa va más abajo que la necrosis.
    expect(at("patologia-placa-vulnerable").y).toBeGreaterThan(at("patologia-necrosis-miocardica").y);
    for (const n of c.nodes) {
      expect(n.y).toBeLessThan(c.start.y);
      expect(n.y).toBeGreaterThan(c.goal.y);
    }
    expect(c.rows.every((r) => r.y > 0 && r.y < c.height)).toBe(true);
  });

  it("no más de 4 por fila y nodos sin superponerse", () => {
    const byRow = new Map<number, number>();
    for (const n of c.nodes) byRow.set(n.y, (byRow.get(n.y) ?? 0) + 1);
    expect(Math.max(...byRow.values())).toBeLessThanOrEqual(4);
    expect(new Set(c.nodes.map((n) => `${n.x},${n.y}`)).size).toBe(c.nodes.length);
  });

  it("se puede caminar desde el inicio hasta cualquier nodo por los caminos dibujados", () => {
    for (const n of c.nodes) {
      const r = heroRoute(START, n.slug, c.paths);
      expect(r[0]).toBe(START);
      expect(r.at(-1)).toBe(n.slug);
      for (let i = 1; i < r.length; i++) expect(c.paths.some((p) => (p.source === r[i - 1] && p.target === r[i]) || (p.source === r[i] && p.target === r[i - 1]))).toBe(true);
    }
  });

  it("sin contenido: solo la fila de patologías", () => {
    const e = climbLayout(weekLayout(emptyCampaign(), 4, NOW));
    expect(new Set(e.nodes.map((n) => n.y)).size).toBe(2); // 5 patologías → 4 + 1
    expect(e.rows.map((r) => r.sector)).toEqual(["patologias", "patologias"]);
  });
});
