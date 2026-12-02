import { describe, expect, it } from "vitest";
import { importSchema } from "./contract";
import { ALL_TRUNKS, emptyCampaign, FACETS, treeOfTrunk } from "./types";

const q = (n: number, extra: Record<string, unknown>) => ({ id: `x-q${n}`, tronco: "Anatomía", faceta: null, prioridad: "roja", dificultad: 1, explicacion: "Porque sí.", ...extra });

const sample = {
  version: 2,
  parte: { numero: 1, total: 3, bloque: "Bases" },
  semana: { numero: 4, eje: "E2", titulo: "SCA, arritmias y valvulopatías" },
  nodos: [
    {
      slug: "anatomia-coronarias-conduccion",
      tipo: "habilidad",
      titulo: "Coronarias y sistema de conducción",
      tronco: "Anatomía",
      patologias: ["e2-iam"],
      requiere: [],
      integra: ["fisiologia-potencial-accion-cardiaco"],
      ficha: {
        definicion: "Irrigación del corazón.",
        cadena: ["Causa: oclusión", "Mecanismo: isquemia", "Consecuencia clínica: necrosis"],
        puntos_clave: ["Descendente anterior"],
        perla_oral: "La DA irriga la cara anterior.",
        error_frecuente: "Confundir dominancia.",
        bibliografia: ["Latarjet-Ruiz Liard"],
      },
      preguntas: [
        q(1, { tipo: "oral", enunciado: "Explicame…", respuesta_modelo: "…", puntos_clave: ["DA"], repregunta: "¿Y la CD?" }),
        q(2, {
          tipo: "opcion_multiple",
          enunciado: "¿Cuál?",
          opciones: [
            { texto: "A", correcta: true, explicacion: "" },
            { texto: "B", correcta: false, explicacion: "" },
            { texto: "C", correcta: false, explicacion: "" },
            { texto: "D", correcta: false, explicacion: "" },
          ],
        }),
        q(3, { tipo: "vf", enunciado: "La DA…", correcta: true }),
        q(4, { tipo: "completar", enunciado: "La ____ irriga…", respuestas_aceptadas: ["DA", "descendente anterior"] }),
        q(5, { tipo: "ordenar", enunciado: "Ordená", pasos: ["a", "b", "c"] }),
        q(6, { tipo: "asociar", enunciado: "Uní", pares: [["DII", "inferior"], ["V1-V4", "anterior"]] }),
      ],
    },
    {
      slug: "e2-iam",
      tipo: "patologia",
      dfdct: { fisiopatologia: { contenido: "Rotura de placa.", pregunta_guia: "¿Por qué?" } },
      caso_breve: { enunciado: "Varón de 58…", diferenciales_esperados: ["IAM", "TEP", "Disección"] },
      preguntas: [q(7, { tipo: "diferenciales", faceta: "diagnostico", enunciado: "Dolor torácico…", esperados: ["IAM", "TEP", "Disección"] })],
    },
  ],
};

describe("contrato del JSON semanal", () => {
  it("acepta la forma de la plantilla, con los 7 tipos de pregunta", () => {
    const r = importSchema.safeParse(sample);
    expect(r.success).toBe(true);
    if (!r.success) return;
    const types = r.data.nodos.flatMap((n) => n.preguntas.map((p) => p.tipo));
    expect(new Set(types).size).toBe(7);
  });

  it("completa los opcionales con sus valores por defecto", () => {
    const r = importSchema.parse({ version: 2, semana: { numero: 4, eje: "E2" }, nodos: [{ slug: "e2-iam", tipo: "patologia" }] });
    expect(r.parte).toEqual({ numero: 1, total: 1, bloque: "" });
    const n = r.nodos[0];
    expect(n.tipo === "patologia" && n.dfdct).toEqual({});
  });

  it("rechaza slugs con acentos o mayúsculas", () => {
    const bad = structuredClone(sample);
    bad.nodos[0].slug = "Anatomía-coronarias";
    expect(importSchema.safeParse(bad).success).toBe(false);
  });

  it("exige 4 opciones con exactamente 1 correcta", () => {
    const bad = structuredClone(sample);
    const mc = bad.nodos[0].preguntas![1] as unknown as { opciones: Array<{ correcta: boolean }> };
    mc.opciones[1].correcta = true;
    const r = importSchema.safeParse(bad);
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toMatch(/exactamente 1/);
  });

  it("rechaza otra versión y ejes fuera de rango", () => {
    expect(importSchema.safeParse({ ...sample, version: 1 }).success).toBe(false);
    expect(importSchema.safeParse({ ...sample, semana: { numero: 4, eje: "E11" } }).success).toBe(false);
  });
});

describe("vocabulario", () => {
  it("cada tronco está en un solo árbol y las facetas son 8", () => {
    expect(new Set(ALL_TRUNKS).size).toBe(ALL_TRUNKS.length);
    expect(treeOfTrunk("Anatomía")).toBe("bases");
    expect(treeOfTrunk("Farmacología II")).toBe("clinica");
    expect(treeOfTrunk("Salud Comunitaria III")).toBe("comunitaria");
    expect(FACETS).toHaveLength(8);
  });

  it("el estado vacío arranca en nivel 1 con 3 puntos", () => {
    const c = emptyCampaign();
    expect(c.player.level).toBe(1);
    expect(c.player.skill_points).toBe(3);
    expect(c.nodes).toEqual([]);
  });
});
