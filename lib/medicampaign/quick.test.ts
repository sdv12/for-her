import { describe, expect, it } from "vitest";
import { ITEMS } from "@/lib/mediquest";
import { QUICK_PER_DAY, quickQuestions } from "./quick";

describe("preguntas rápidas del robot", () => {
  const items = Object.values(ITEMS);
  it("trae 3 por día, con una sola correcta, y son estables para la fecha", () => {
    const a = quickQuestions(items, "2026-12-06");
    expect(a).toHaveLength(QUICK_PER_DAY);
    for (const q of a) expect(q.options.filter((o) => o.correct)).toHaveLength(1);
    expect(quickQuestions(items, "2026-12-06").map((q) => q.id)).toEqual(a.map((q) => q.id));
  });
  it("cambian de un día a otro", () => {
    expect(quickQuestions(items, "2026-12-07").map((q) => q.id)).not.toEqual(quickQuestions(items, "2026-12-06").map((q) => q.id));
  });
});
