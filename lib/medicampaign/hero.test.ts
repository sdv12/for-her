import { describe, expect, it } from "vitest";
import { buildGraph } from "./graph";
import { frameOf, heroRoute, heroScale, heroTarget, identity } from "./hero";
import { weekLayout } from "./layout";
import { loadTestWeek } from "./load-test";
import { onMastered } from "./srs";
import { emptyCampaign } from "./types";

const NOW = new Date(2026, 11, 2, 10, 0);

describe("personaje", () => {
  it("es Sergio por defecto, marco por rango y crece con el nivel", () => {
    expect(identity({ name: "", avatar: "a1" })).toMatchObject({ name: "Sergio", portrait: { id: "sergio", src: "/avatares/sergio.webp" } });
    expect(identity({ name: " Coni ", avatar: "camila" })).toMatchObject({ name: "Coni", portrait: { id: "camila" } });
    expect([1, 6, 11, 16, 21, 26].map((l) => frameOf(l).name)).toEqual(["Bronce", "Plata", "Oro", "Esmeralda", "Zafiro", "Legendario"]);
    expect([heroScale(1), heroScale(11), heroScale(99)]).toEqual([1, 1.12, 1.35]);
  });

  it("camina al último nodo tocado; sin progreso, arranca en el primer disponible", () => {
    const s = emptyCampaign();
    loadTestWeek(s, NOW);
    let l = weekLayout(s, 4, NOW);
    expect(heroTarget(l.nodes, buildGraph(s).progress)).toBe("anatomia-irrigacion-coronaria");
    const mk = (slug: string, t: Date) => ({ node_slug: slug, state: "abierto" as const, metal: null, facets_done: [], mastery: 0, opened_with: "punto" as const, step: 0 as const, due_at: null, last_review_at: null, read_at: null, opened_at: t.toISOString() });
    s.node_progress.push(mk("anatomia-sistema-conduccion", NOW), mk("anatomia-irrigacion-coronaria", new Date(NOW.getTime() - 60_000)));
    l = weekLayout(s, 4, NOW);
    expect(heroTarget(l.nodes, buildGraph(s).progress)).toBe("anatomia-sistema-conduccion");
    onMastered(s.node_progress[1], new Date(NOW.getTime() + 60_000));
    expect(heroTarget(l.nodes, buildGraph(s).progress)).toBe("anatomia-irrigacion-coronaria");
  });
});

describe("heroRoute", () => {
  const edges = [
    { source: "a", target: "b" },
    { source: "b", target: "c" },
    { source: "d", target: "c" },
  ];
  it("sigue las líneas en cualquier sentido", () => {
    expect(heroRoute("a", "d", edges)).toEqual(["a", "b", "c", "d"]);
    expect(heroRoute("d", "a", edges)).toEqual(["d", "c", "b", "a"]);
  });
  it("va directo si no hay camino y se queda si es el mismo nodo", () => {
    expect(heroRoute("a", "z", edges)).toEqual(["a", "z"]);
    expect(heroRoute("a", "a", edges)).toEqual(["a"]);
  });
});
