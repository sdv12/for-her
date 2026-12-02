import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MAESTRO_WEEKS } from "@/lib/plan-maestro";
import { importSchema } from "../contract";
import { ALL_TRUNKS, FACETS, QUESTION_TYPES } from "../types";
import { SEED, seedNode } from ".";
import { parsePlanMaestro, patologiaSlug } from "./parse";
import week4 from "./semana-4.json";

const md = readFileSync(new URL("../../../docs/plan-maestro.md", import.meta.url), "utf8");
const parsed = parsePlanMaestro(md);
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("parser del Plan Maestro", () => {
  it("resuelve todo sin avisos", () => {
    expect(parsed.warnings).toEqual([]);
  });

  it("el JSON generado está al día con docs/plan-maestro.md (si falla: node --import ./scripts/ts-resolve.mjs scripts/seed-plan-maestro.mts)", () => {
    const seed: Partial<typeof parsed> = { ...parsed };
    delete seed.warnings;
    expect(JSON.parse(JSON.stringify(seed))).toEqual(SEED);
  });

  it("4 fases que cubren las 24 semanas", () => {
    expect(SEED.phases.map((p) => [p.num, p.week_from, p.week_to])).toEqual([
      [1, 1, 4],
      [2, 5, 14],
      [3, 15, 20],
      [4, 21, 24],
    ]);
    for (const w of SEED.weeks) {
      const p = SEED.phases.find((x) => w.num >= x.week_from && w.num <= x.week_to)!;
      expect(w.phase_num).toBe(p.num);
    }
  });

  it("24 semanas de lunes a viernes, con las mismas fechas que el cronograma de la app y la pausa de fin de año", () => {
    expect(SEED.weeks.map((w) => w.num)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
    for (const w of SEED.weeks) {
      expect(new Date(w.date_from + "T12:00:00Z").getUTCDay()).toBe(1);
      expect(new Date(w.date_to + "T12:00:00Z").getUTCDay()).toBe(5);
      expect(w.date_from).toBe(MAESTRO_WEEKS.find((m) => m.num === w.num)!.monday);
    }
    expect(SEED.weeks[3]).toMatchObject({ num: 4, date_from: "2026-11-30", eje_codes: ["E2"], title: "SCA / Arritmias / Valvulopatías" });
    expect(SEED.weeks[5].date_to).toBe("2026-12-18");
    expect(SEED.weeks[6].date_from).toBe("2027-01-04");
  });

  it("cada semana tiene troncales con prioridad, patologías existentes, materias que son troncos, DFDCT y tip", () => {
    for (const w of SEED.weeks) {
      expect(w.troncales.length).toBeGreaterThan(0);
      expect(w.patologias.length).toBeGreaterThan(0);
      for (const s of w.patologias) expect(seedNode(s), `${w.num}: ${s}`).toBeDefined();
      for (const t of w.materias_activas) expect(ALL_TRUNKS).toContain(t);
      expect(w.dfdct_example.length).toBeGreaterThan(10);
      expect(w.tip.length).toBeGreaterThan(10);
    }
    expect(SEED.weeks[3].patologias).toEqual(["e2-iam", "e2-angina", "e2-arritmias", "e2-valvulopatias", "e2-shock"]);
    expect(SEED.weeks[3].troncales.map((t) => t.prioridad)).toEqual(["roja", "roja", "amarilla", "verde", "verde"]);
  });

  it("10 ejes con su conexión, materias y patologías nivel 1", () => {
    expect(SEED.ejes.map((e) => e.code)).toEqual(["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"]);
    for (const e of SEED.ejes) {
      expect(e.conexion).toContain("→");
      expect(e.nivel1.length).toBeGreaterThan(3);
      for (const s of e.nivel1) expect(seedNode(s)?.kind).toBe("patologia");
      for (const t of e.materias_clave) expect(ALL_TRUNKS).toContain(t);
      expect(seedNode(`eje-${e.code.toLowerCase()}`)?.kind).toBe("eje");
    }
    expect(SEED.ejes.filter((e) => e.priority === "P2").map((e) => e.code)).toEqual(["E9", "E10"]);
  });

  it("mapa de patologías: niveles 1/2/3, slugs únicos y válidos, bloques marcados", () => {
    const pats = SEED.nodes.filter((n) => n.kind === "patologia" && n.level);
    expect(pats.filter((n) => n.level === 1).length).toBeGreaterThan(70);
    expect(pats.filter((n) => n.level === 2).length).toBeGreaterThan(35);
    expect(pats.filter((n) => n.level === 3).length).toBeGreaterThan(10);
    const slugs = SEED.nodes.map((n) => n.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(SLUG);
    expect(seedNode("e2-iam")).toMatchObject({ level: 1, eje_code: "E2", week_num: 4, priority: "roja", is_block: false });
    expect(seedNode("e3-gonorrea-chlamydia-eip-hpv")?.is_block).toBe(true);
  });

  it("20 núcleos integradores que marcan patologías", () => {
    expect(SEED.nucleos).toHaveLength(20);
    for (const n of SEED.nucleos) {
      expect(n.slugs.length, n.title).toBeGreaterThan(0);
      for (const s of n.slugs) expect(seedNode(s)?.is_nucleo).toBe(true);
    }
    expect(SEED.nucleos[4].slugs).toEqual(["e3-sepsis"]);
  });

  it("distribución diaria, plantilla DFDCT y criterios para avanzar", () => {
    expect(SEED.daily.map((d) => d.day)).toEqual(["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]);
    expect(SEED.daily[3].noche).toBe("Caso clínico integrador");
    expect(Object.keys(SEED.dfdct_guide)).toEqual([...FACETS]);
    expect(SEED.criterios).toHaveLength(5);
    expect(SEED.criterios[1]).toMatch(/3 diagnósticos diferenciales/);
  });

  it("slug de patología: e{n} + palabras significativas, sin paréntesis", () => {
    expect(patologiaSlug("E2", "Pericarditis y derrame pericárdico")).toBe("e2-pericarditis-derrame-pericardico");
    expect(patologiaSlug("E8", "SDRA (criterios de Berlín)")).toBe("e8-sdra");
  });
});

describe("contenido de prueba · Semana 4", () => {
  const data = importSchema.parse(week4);
  const habilidades = data.nodos.filter((n) => n.tipo === "habilidad");
  const preguntas = data.nodos.flatMap((n) => n.preguntas);
  const local = new Set(data.nodos.map((n) => n.slug));

  it("cumple el contrato: 8 habilidades en 4 troncos, ~30 preguntas de los 7 tipos", () => {
    expect(data.semana).toMatchObject({ numero: 4, eje: "E2" });
    expect(habilidades).toHaveLength(8);
    expect(new Set(habilidades.map((h) => h.tronco))).toEqual(new Set(["Anatomía", "Fisiología", "Patología", "Farmacología II"]));
    expect(preguntas.length).toBeGreaterThanOrEqual(30);
    expect(new Set(preguntas.map((p) => p.tipo))).toEqual(new Set(QUESTION_TYPES));
    expect(new Set(preguntas.map((p) => p.id)).size).toBe(preguntas.length);
  });

  it("referencias válidas: patologías del seed y requiere/integra dentro del contenido", () => {
    for (const h of habilidades) {
      expect(ALL_TRUNKS).toContain(h.tronco);
      for (const p of h.patologias) expect(seedNode(p)?.kind).toBe("patologia");
      for (const s of [...h.requiere, ...h.integra]) expect(local.has(s), `${h.slug} → ${s}`).toBe(true);
    }
    for (const p of preguntas) expect(ALL_TRUNKS).toContain(p.tronco);
  });

  it("IAM: las 8 facetas DFDCT, una oral por faceta, diferenciales y caso breve", () => {
    const iam = data.nodos.find((n) => n.slug === "e2-iam");
    expect(iam?.tipo).toBe("patologia");
    if (iam?.tipo !== "patologia") return;
    expect(Object.keys(iam.dfdct).sort()).toEqual([...FACETS].sort());
    const orales = iam.preguntas.filter((p) => p.tipo === "oral");
    expect(new Set(orales.map((p) => p.faceta))).toEqual(new Set(FACETS));
    expect(iam.preguntas.some((p) => p.tipo === "diferenciales")).toBe(true);
    expect(iam.caso_breve?.diferenciales_esperados).toHaveLength(3);
  });

  it("cada habilidad tiene al menos una oral y su ficha completa", () => {
    for (const h of habilidades) {
      expect(h.preguntas.some((p) => p.tipo === "oral"), h.slug).toBe(true);
      expect(h.ficha.cadena).toHaveLength(3);
      expect(h.ficha.puntos_clave.length).toBeGreaterThanOrEqual(3);
    }
  });
});
