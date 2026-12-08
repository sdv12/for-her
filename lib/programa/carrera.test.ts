import { describe, expect, it } from "vitest";
import { CARRERA, estadoMateria, materiasQueRinde, normalizarCarrera } from "./carrera";
import { MATERIAS, OTRAS_MATERIAS } from "./materias";

describe("carrera", () => {
  it("lista todas las troncales y las otras, sin ids repetidos", () => {
    const ids = CARRERA.flatMap((y) => y.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBe(MATERIAS.length + Object.values(OTRAS_MATERIAS).flat().length);
  });

  it("normaliza: descarta desconocidas y lo que rinde no queda aprobado", () => {
    const c = normalizarCarrera(["anatomia", "fisiologia", "inventada"], ["fisiologia", "patologia", "patologia"]);
    expect(c).toEqual({ aprobadas: ["anatomia"], rinde: ["fisiologia", "patologia"] });
    expect(estadoMateria(c, "anatomia")).toBe("aprobada");
    expect(estadoMateria(c, "fisiologia")).toBe("rinde");
    expect(estadoMateria(c, "cirugia")).toBe("pendiente");
    expect(estadoMateria(undefined, "cirugia")).toBeNull();
    expect(materiasQueRinde(c).map((m) => m.id)).toEqual(["fisiologia", "patologia"]);
  });
});
