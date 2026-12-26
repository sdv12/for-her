import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PACKS } from "@/lib/mediquest/index";
import { FARMACOS, MANUALES } from "./content";
import { CHEQUEOS, EXPEDIENTE, EXPEDIENTES, FUENTES, ORALES } from "./expedientes";
import { armarSesion, premarcar, resultado } from "./tribunal";
import { competencias, dominado, EMPTY, nivelCompetencia, rango, responder, vencidos } from "./progreso";
import { SECCIONES } from "./secciones";

const manuales = Object.values(MANUALES);
const bloques = manuales.flatMap((m) => Object.entries(m.secciones).flatMap(([sec, s]) => s!.bloques.map((b) => ({ ...b, exp: m.id, sec }))));

describe("contenido de Medical RPG", () => {
  it("hay un expediente por campaña", () => {
    expect(EXPEDIENTES).toHaveLength(PACKS.length);
    expect(new Set(EXPEDIENTES.map((e) => e.id)).size).toBe(PACKS.length);
  });

  it("los manuales apuntan a campañas existentes y sus secciones son válidas", () => {
    const ids = new Set(SECCIONES.map((s) => s.id));
    for (const m of manuales) {
      expect(EXPEDIENTE[m.campaign], m.campaign).toBeTruthy();
      for (const sec of Object.keys(m.secciones)) expect(ids.has(sec as never), sec).toBe(true);
      for (const r of m.relacionados ?? []) expect(EXPEDIENTE[r], `relacionado ${r}`).toBeTruthy();
    }
  });

  it("todas las fuentes existen", () => {
    for (const m of manuales) for (const [sec, s] of Object.entries(m.secciones)) for (const f of s!.fuentes) expect(FUENTES[f], `${m.id}/${sec}: ${f}`).toBeTruthy();
    for (const f of Object.values(FARMACOS)) for (const src of f.fuentes) expect(FUENTES[src], `${f.id}: ${src}`).toBeTruthy();
  });

  it("las fichas de fármacos citadas existen y están completas", () => {
    for (const b of bloques) if (b.t === "farmaco") expect(FARMACOS[b.id], b.id).toBeTruthy();
    for (const f of Object.values(FARMACOS)) {
      expect(f.grupo.length, `${f.id}.grupo`).toBeGreaterThan(3);
      for (const k of ["diana", "mecanismo", "efectos", "indicaciones", "contraindicaciones", "adversos", "interacciones", "eleccion"] as const) expect(f[k].length, `${f.id}.${k}`).toBeGreaterThan(20);
    }
  });

  it("las comprobaciones son únicas, tienen una sola correcta y explican cada opción", () => {
    const qs = bloques.filter((b) => b.t === "chequeo");
    expect(new Set(qs.map((b) => b.t === "chequeo" && b.id)).size).toBe(qs.length);
    for (const b of qs) {
      if (b.t !== "chequeo") continue;
      expect(b.opciones.length, b.id).toBeGreaterThanOrEqual(3);
      expect(b.opciones.filter((o) => o.ok), b.id).toHaveLength(1);
      for (const o of b.opciones) expect(o.por?.length ?? 0, `${b.id}: ${o.texto}`).toBeGreaterThan(10);
      expect(b.explica.length, b.id).toBeGreaterThan(30);
      expect(CHEQUEOS[b.id].expediente).toBe(b.exp);
    }
  });

  it("cadenas y tablas están bien formadas", () => {
    for (const b of bloques) {
      if (b.t === "cadena") {
        expect(b.pasos.length, b.titulo).toBeGreaterThanOrEqual(3);
        for (const p of b.pasos) expect(p.etapa && p.titulo && p.explica, `${b.titulo}: ${p.titulo}`).toBeTruthy();
      }
      if (b.t === "tabla") for (const f of b.filas) expect(f, `${b.titulo}: ${f[0]}`).toHaveLength(b.columnas.length);
    }
  });

  it("diabetes está completo y tiene comprobaciones en las ocho competencias", () => {
    const dm = EXPEDIENTE.diabetes;
    expect(dm.estado).toBe("completo");
    for (const c of ["conocimiento", "fisiopatologia", "clinica", "diagnostico", "diferencial", "terapeutica", "integracion"] as const) expect(dm.chequeos[c].length, c).toBeGreaterThan(0);
    expect(dm.chequeos.defensa.length).toBeGreaterThanOrEqual(10);
  });

  it("las páginas están en el precache del service worker", () => {
    const sw = readFileSync("public/sw.js", "utf8");
    expect(sw).toContain('"/rpg"');
    expect(sw).toContain('"/rpg/biblioteca"');
    for (const e of EXPEDIENTES) expect(sw, e.id).toContain(`"/rpg/expediente/${e.id}"`);
    expect(sw).toContain('"/rpg/tribunal"');
    for (const e of EXPEDIENTES.filter((x) => x.oral.length)) expect(sw, `tribunal ${e.id}`).toContain(`"/rpg/tribunal/${e.id}"`);
  });
});

describe("tribunal oral", () => {
  const orales = Object.values(ORALES);

  it("ids únicos, sin chocar con las comprobaciones", () => {
    for (const o of orales) expect(CHEQUEOS[o.id], o.id).toBeUndefined();
    expect(new Set(orales.flatMap((o) => o.puntos.map((p) => p.id))).size).toBe(orales.reduce((n, o) => n + o.puntos.length, 0));
  });

  it("cada pregunta está bien armada y su modelo cubre todos sus puntos", () => {
    const secciones = new Set(SECCIONES.map((s) => s.id));
    for (const o of orales) {
      expect(secciones.has(o.tema), o.id).toBe(true);
      expect(o.puntos.length, o.id).toBeGreaterThanOrEqual(3);
      if (o.profundiza) expect(ORALES[o.profundiza]?.expediente, `${o.id} → ${o.profundiza}`).toBe(o.expediente);
      const marcas = premarcar(o.modelo, o.puntos);
      for (const p of o.puntos) {
        expect(marcas[p.id], `${p.id}: el modelo no cubre «${p.texto}»`).toBe(true);
        expect(p.repregunta.length, p.id).toBeGreaterThan(10);
        expect(p.explica.length, p.id).toBeGreaterThan(30);
      }
    }
  });

  it("una respuesta vacía no cubre ningún punto", () => {
    for (const o of orales) expect(Object.values(premarcar("no sé", o.puntos)).some(Boolean), o.id).toBe(false);
  });

  it("clasifica completa, con repregunta e incompleta", () => {
    const pts = ORALES["dm-or-cad-dm2"].puntos;
    const all = Object.fromEntries(pts.map((p) => [p.id, true]));
    const none = Object.fromEntries(pts.map((p) => [p.id, false]));
    expect(resultado(pts, all, {})).toBe("completa");
    expect(resultado(pts, { ...none, [pts[0].id]: true }, Object.fromEntries(pts.slice(1).map((p) => [p.id, true])))).toBe("con-repregunta");
    expect(resultado(pts, { ...none, [pts[0].id]: true }, {})).toBe("incompleta");
  });

  it("la sesión prioriza lo fallado y no repite", () => {
    const dm = EXPEDIENTE.diabetes.oral;
    const st = responder(EMPTY, { id: dm[5].id, dificultad: 2 }, false, "seguro").state;
    const ses = armarSesion(dm, st, 5);
    expect(ses[0]).toBe(dm[5].id);
    expect(new Set(ses).size).toBe(5);
  });
});

describe("progreso de Medical RPG", () => {
  const ch = { id: "x", dificultad: 2 as const };
  const now = new Date("2027-01-01T10:00:00Z");

  it("la primera aprobación da experiencia; repetir antes de tiempo no", () => {
    const a = responder(EMPTY, ch, true, "seguro", now);
    expect(a.xp).toBe(20);
    const b = responder(a.state, ch, true, "seguro", now);
    expect(b.xp).toBe(0);
  });

  it("acertar adivinando no aprueba ni suma", () => {
    const a = responder(EMPTY, ch, true, "adivino", now);
    expect(a.aprobo).toBe(false);
    expect(a.xp).toBe(0);
    expect(a.state.chequeos.x.aprobado).toBe(false);
  });

  it("el repaso a tiempo suma la mitad y consolida", () => {
    const a = responder(EMPTY, ch, true, "seguro", now);
    const later = new Date(a.state.chequeos.x.due_at!);
    expect(vencidos(a.state, later)).toEqual(["x"]);
    const b = responder(a.state, ch, true, "seguro", later);
    expect(b.xp).toBe(10);
    expect(nivelCompetencia(["x"], b.state)).toBe("consolidada");
  });

  it("fallar después de aprobar deja la competencia en curso", () => {
    const a = responder(EMPTY, ch, true, "seguro", now);
    expect(nivelCompetencia(["x"], a.state)).toBe("aprobada");
    const b = responder(a.state, ch, false, "seguro", now);
    expect(nivelCompetencia(["x"], b.state)).toBe("en-curso");
  });

  it("no hay dominio sin la defensa oral", () => {
    let st = EMPTY;
    for (const id of Object.keys(CHEQUEOS).filter((id) => CHEQUEOS[id].expediente === "diabetes")) st = responder(st, { id, dificultad: 1 }, true, "seguro", now).state;
    const niv = competencias(EXPEDIENTE.diabetes.chequeos, st);
    expect(niv.conocimiento).toBe("aprobada");
    expect(niv.defensa).toBe("pendiente");
    expect(dominado(niv)).toBe(false);
    for (const id of Object.values(EXPEDIENTE.diabetes.chequeos).flat()) st = responder(st, { id, dificultad: 2 }, true, "seguro", now).state;
    expect(dominado(competencias(EXPEDIENTE.diabetes.chequeos, st))).toBe(true);
  });

  it("los rangos suben con la experiencia", () => {
    expect(rango(0).nombre).toBe("Interno");
    expect(rango(150).nombre).toBe("Residente de 1.er año");
    expect(rango(9999).hasta).toBeNull();
  });
});
