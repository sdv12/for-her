import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DUELOS } from "../duelo";
import { puntajeDuelo } from "../duelo/motor";
import { EXPEDIENTE, FUENTES } from "../expedientes";
import { SECCIONES } from "../secciones";
import { premarcar } from "../tribunal";
import { DETECTIVES } from "./index";
import { evaluar, evolucion, probabilidades } from "./motor";

const SECC = new Set(SECCIONES.map((s) => s.id));

describe("Detective", () => {
  for (const caso of DETECTIVES) {
    const claves = caso.pistas.filter((p) => p.relevancia === "clave").map((p) => p.id);
    const ids = new Set([...caso.candidatos, ...caso.desencadenantes].map((c) => c.id));

    it(`${caso.id}: contenido coherente`, () => {
      expect(EXPEDIENTE[caso.expediente]).toBeDefined();
      expect(caso.candidatos.map((c) => c.id)).toContain(caso.principal);
      for (const d of caso.desencadenante) expect(caso.desencadenantes.map((c) => c.id)).toContain(d);
      expect(new Set(caso.pistas.map((p) => p.id)).size).toBe(caso.pistas.length);
      for (const p of caso.pistas) {
        expect(p.por.length, p.id).toBeGreaterThan(30);
        for (const dx of Object.keys(p.pesos)) expect(ids.has(dx), `${p.id}: ${dx}`).toBe(true);
      }
      expect(caso.pistas.some((p) => p.confirma)).toBe(true);
      expect(claves.length).toBeLessThan(caso.limite);
      for (const t of caso.informe.temas) expect(SECC.has(t), t).toBe(true);
      for (const f of caso.informe.fuentes) expect(FUENTES[f], f).toBeDefined();
      for (const c of [...caso.candidatos, ...caso.desencadenantes]) expect(c.descarte.length, c.id).toBeGreaterThan(20);
    });

    it(`${caso.id}: pedir lo clave lleva al diagnóstico correcto y aprueba`, () => {
      const prob = probabilidades(caso, claves);
      const top = Object.entries(prob).sort((a, b) => b[1] - a[1])[0][0];
      expect(top).toBe(caso.principal);
      expect(prob[caso.principal]).toBeGreaterThan(0.9);
      const ev = evaluar(caso, claves, { principal: caso.principal, desencadenantes: caso.desencadenante });
      expect(ev.aprobado).toBe(true);
      expect(ev.clavesNoPedidas).toHaveLength(0);
      const curva = evolucion(caso, claves);
      expect(curva).toHaveLength(claves.length);
      expect(curva.at(-1)!.despues).toBeCloseTo(prob[caso.principal]);
    });

    it(`${caso.id}: sin datos la probabilidad es pareja; errar el diagnóstico o los desencadenantes no aprueba`, () => {
      const p0 = probabilidades(caso, []);
      for (const v of Object.values(p0)) expect(v).toBeCloseTo(1 / caso.candidatos.length);
      const otro = caso.candidatos.find((c) => c.id !== caso.principal)!.id;
      expect(evaluar(caso, claves, { principal: otro, desencadenantes: caso.desencadenante }).aprobado).toBe(false);
      expect(evaluar(caso, claves, { principal: caso.principal, desencadenantes: [] }).aprobado).toBe(false);
      expect(evaluar(caso, claves.slice(0, -2), { principal: caso.principal, desencadenantes: caso.desencadenante }).aprobado).toBe(false);
    });

    it(`${caso.id}: cuenta para la competencia diagnóstica`, () => {
      expect(EXPEDIENTE[caso.expediente].chequeos.diagnostico).toContain(caso.id);
    });
  }
});

describe("Duelo", () => {
  for (const d of DUELOS) {
    it(`${d.id}: contenido coherente y la respuesta modelo cubre todos sus puntos`, () => {
      expect(EXPEDIENTE[d.expediente].chequeos.diferencial).toContain(d.id);
      for (const f of d.fuentes) expect(FUENTES[f], f).toBeDefined();
      for (const r of d.rondas) {
        expect(SECC.has(r.tema), r.tema).toBe(true);
        expect(r.rasgos.length).toBeGreaterThanOrEqual(3);
        for (const x of r.rasgos) expect(x.por.length, x.texto).toBeGreaterThan(15);
        const m = premarcar(r.modelo, r.puntos);
        for (const p of r.puntos) expect(m[p.id], `${d.id} ${r.eje} ${p.id}`).toBe(true);
      }
    });

    it(`${d.id}: puntaje`, () => {
      const perfecto = d.rondas.map((r) => ({ lados: r.rasgos.map((x) => x.lado), puntos: Object.fromEntries(r.puntos.map((p) => [p.id, true])) }));
      const ok = puntajeDuelo(d, perfecto);
      expect(ok.aprobado && ok.completo).toBe(true);
      expect(ok.puntos).toBe(ok.maximo);
      const sinExplicar = puntajeDuelo(d, perfecto.map((j) => ({ ...j, puntos: {} })));
      expect(sinExplicar.aprobado).toBe(false);
      const premarcadoVacio = d.rondas.every((r) => Object.values(premarcar("no sé", r.puntos)).every((v) => !v));
      expect(premarcadoVacio).toBe(true);
    });
  }
});

it("sw: páginas del Detective y del Duelo", () => {
  const sw = readFileSync("public/sw.js", "utf8");
  for (const p of ["/rpg/detective", "/rpg/duelo"]) expect(sw).toContain(`"${p}"`);
  for (const c of DETECTIVES) expect(sw, c.id).toContain(`"/rpg/detective/${c.id}"`);
  for (const d of DUELOS) expect(sw, d.id).toContain(`"/rpg/duelo/${d.id}"`);
});
