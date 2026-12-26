import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FUENTES } from "../expedientes";
import { SECCIONES } from "../secciones";
import { CASOS, CASO } from "./index";
import { aplicar, ctxDe, nuevaPartida, ordenesVisibles, puntaje, terminada, type Partida } from "./motor";
import type { Caso } from "./types";

const OPTIMO = [
  ["glucemia", "gases", "iono", "ecg", "sf", "cetonas", "renal", "monitor", "vias"],
  ["kcl", "sf2", "control", "desencadenante"],
  ["insulina3", "kcl3", "control3"],
  ["dextrosa4", "kcl4"],
  ["basal", "educacion", "control5"],
];

const CAMINOS: Record<string, string[][]> = {
  optimo: OPTIMO,
  "insulina al ingreso": [["glucemia", "sf", "insulina-bolo"], ["iono-tarde", "gases-tarde", "kcl", "sf2", "control"], ["suspender-ins3", "kcl3"], ["iniciar4", "kcl4"], ["seguir5", "educacion"]],
  "insulina con potasio bajo": [["glucemia", "gases", "iono", "ecg", "sf"], ["insulina", "sf2", "control"], ["suspender-ins3", "kcl3"], ["iniciar4", "kcl4"], ["seguir5", "educacion"]],
  "sin líquidos": [["glucemia", "gases", "iono", "ecg", "bicarb"], ["kcl", "control"], ["insulina3", "kcl3", "kcl-bolo"], ["suspender4", "kcl4"], ["seguir5", "educacion"]],
  "nada": [[], [], [], [], []],
};

function jugar(caso: Caso, camino: string[][], cada?: (p: Partida) => void) {
  let p = nuevaPartida(caso);
  for (const sel of camino) {
    cada?.(p);
    p = aplicar(caso, p, sel).partida;
  }
  return p;
}

describe("Hospital", () => {
  it("cada caso apunta a un expediente, temas y fuentes válidos", () => {
    const secciones = new Set(SECCIONES.map((s) => s.id));
    for (const c of CASOS) {
      expect(c.informe.temas.every((t) => secciones.has(t)), c.id).toBe(true);
      for (const f of c.informe.fuentes) expect(FUENTES[f], `${c.id}: ${f}`).toBeTruthy();
      for (const f of c.fases) expect(new Set(f.ordenes.map((o) => o.id)).size, f.id).toBe(f.ordenes.length);
    }
  });

  it.each(Object.keys(CAMINOS))("camino «%s»: las claves existen, todo tiene porqué y los valores son completos", (nombre) => {
    const caso = CASO["cad-lucia"];
    const p = jugar(caso, CAMINOS[nombre], (pp) => {
      const fase = caso.fases[pp.fase];
      const c = ctxDe(caso, pp);
      const vis = ordenesVisibles(fase, c);
      const ids = new Set(vis.map((o) => o.id));
      for (const k of fase.claves(c)) expect(ids.has(k), `${fase.id}: clave ${k} no visible`).toBe(true);
      for (const o of vis) {
        const por = typeof o.por === "function" ? o.por(c) : o.por;
        expect(por.length, `${fase.id}/${o.id}`).toBeGreaterThan(20);
      }
      for (const prm of caso.parametros) expect(c.v[prm.id], `${fase.id}: ${prm.id}`).toBeDefined();
      expect(fase.relato(c).length).toBeGreaterThan(30);
    });
    expect(terminada(caso, p)).toBe(true);
  });

  it("las páginas están en el precache del service worker", () => {
    const sw = readFileSync("public/sw.js", "utf8");
    expect(sw).toContain('"/rpg/hospital"');
    for (const c of CASOS) expect(sw, c.id).toContain(`"/rpg/hospital/${c.id}"`);
  });

  it("el camino óptimo aprueba sin riesgos ni omisiones", () => {
    const p = jugar(CASO["cad-lucia"], OPTIMO);
    const r = puntaje(p);
    expect(r.riesgosas).toBe(0);
    expect(r.faltaron).toBe(0);
    expect(r.aprobado).toBe(true);
    expect(r.puntos).toBeLessThanOrEqual(r.maximo);
    expect(p.flags).not.toContain("arritmia");
  });

  it("la insulina con potasio bajo produce la arritmia y no aprueba", () => {
    const p = jugar(CASO["cad-lucia"], CAMINOS["insulina con potasio bajo"]);
    expect(p.registro[1].eventos.map((e) => e.id)).toContain("ev-insulina-k-bajo");
    expect(p.registro[1].decisiones.find((d) => d.orden === "insulina")?.clase).toBe("riesgoso");
    expect(puntaje(p).aprobado).toBe(false);
  });

  it("la insulina antes de conocer el potasio es riesgosa desde el ingreso", () => {
    const p = jugar(CASO["cad-lucia"], CAMINOS["insulina al ingreso"]);
    expect(p.registro[0].eventos.map((e) => e.id)).toContain("ev-insulina-temprana");
    expect(p.registro[0].faltaron.map((f) => f.orden)).toEqual(expect.arrayContaining(["gases", "iono", "ecg"]));
  });

  it("cortar la insulina antes de tiempo reabre la cetosis", () => {
    const p = jugar(CASO["cad-lucia"], CAMINOS["sin líquidos"]);
    expect(p.registro[3].eventos.map((e) => e.id)).toContain("ev-rebote");
    expect(p.registro[2].eventos.map((e) => e.id)).toContain("ev-kcl-bolo");
  });

  it("no hacer nada deja todas las claves como omitidas", () => {
    const p = jugar(CASO["cad-lucia"], CAMINOS["nada"]);
    expect(puntaje(p).faltaron).toBeGreaterThanOrEqual(10);
  });
});
