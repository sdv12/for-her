import { describe, expect, it } from "vitest";
import { CARRERA } from "@/lib/programa/carrera";
import raw from "./seed/plan-maestro.json";
import type { McSeed } from "./types";
import { namesFor, weeksFor } from "./weeks-general";

const WEEKS = (raw as unknown as McSeed).weeks;
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

describe("semanas del modo general", () => {
  it("toda materia del Plan Maestro corresponde a una materia de la carrera", () => {
    const known = new Set(CARRERA.flatMap((y) => y.items).flatMap((i) => namesFor(i.id)));
    const missing = [...new Set(WEEKS.flatMap((w) => w.materias_activas))].filter((m) => !known.has(fold(m)));
    expect(missing).toEqual([]);
  });

  it("elige las semanas de lo que rinde, correlativas desde el lunes de inicio", () => {
    const w = weeksFor(WEEKS, { rinde: ["pediatria"], desde: "2027-03-10" }, "2000-01-01");
    expect(w.map((x) => x.num)).toEqual([12, 21, 23, 24]);
    expect(w[0].date_from).toBe("2027-03-08");
    expect(w[0].date_to).toBe("2027-03-12");
    const two = weeksFor(WEEKS, { rinde: ["traumatologia", "otra-clinica-neurologica"], desde: "2027-03-08" }, "2000-01-01");
    expect(two.map((x) => x.num)).toEqual([2, 7, 13, 17, 21, 23, 24]);
    expect(two[1].date_from).toBe("2027-03-15");
  });

  it("sin coincidencias (o sin elegir) van todas", () => {
    expect(weeksFor(WEEKS, { rinde: ["otra-informatica-medica"] }, "2027-03-08")).toHaveLength(WEEKS.length);
    expect(weeksFor(WEEKS, undefined, "2027-03-08")).toHaveLength(WEEKS.length);
  });
});
