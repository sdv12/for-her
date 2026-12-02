import { describe, expect, it } from "vitest";
import { buildSession, gradeAsociar, gradeCompletar, gradeOrdenar, loose, seededShuffle } from "./encounter";
import { loadTestWeek } from "./load-test";
import { emptyCampaign } from "./types";

describe("encuentros", () => {
  it("completar: sin acentos ni mayúsculas, con sinónimos", () => {
    expect(loose("  Descendente   Anterior! ")).toBe("descendente anterior");
    expect(gradeCompletar("descendente ánterior", ["descendente anterior", "DA"])).toBe(true);
    expect(gradeCompletar("da", ["descendente anterior", "DA"])).toBe(true);
    expect(gradeCompletar("circunfleja", ["descendente anterior"])).toBe(false);
    expect(gradeCompletar("", ["x"])).toBe(false);
  });

  it("ordenar y asociar: todo en su lugar", () => {
    expect(gradeOrdenar([0, 1, 2])).toBe(true);
    expect(gradeOrdenar([1, 0, 2])).toBe(false);
    expect(gradeAsociar([0, 1, 2])).toBe(true);
    expect(gradeAsociar([0, null, 2])).toBe(false);
  });

  it("mezcla estable por semilla y nunca resuelta", () => {
    const a = [0, 1, 2, 3];
    expect(seededShuffle(a, "q1")).toEqual(seededShuffle(a, "q1"));
    expect(seededShuffle(a, "q1")).not.toEqual(a);
    expect(seededShuffle([0, 1], "x")).toEqual([1, 0]);
  });

  it("sesión: solo cerradas, primero las no resueltas y de menor a mayor dificultad", () => {
    const s = emptyCampaign();
    loadTestWeek(s);
    const qs = s.questions.filter((q) => q.node_slug === "fisiologia-potencial-accion-cardiaco");
    const ses = buildSession(qs, new Set(["fisiologia-potencial-accion-cardiaco-q2"]));
    expect(ses.map((q) => q.payload.type)).not.toContain("oral");
    expect(ses.at(-1)?.ext_id).toBe("fisiologia-potencial-accion-cardiaco-q2");
    expect(ses.slice(0, -1).map((q) => q.difficulty)).toEqual([...ses.slice(0, -1).map((q) => q.difficulty)].sort());
  });
});
