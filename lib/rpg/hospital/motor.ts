/* Motor del Hospital: lógica pura, sin estado de React. */

import type { Caso, Clase, Ctx, Fase, Orden, Valores } from "./types";

export const CLASE_LABEL: Record<Clase, string> = {
  clave: "Clave",
  util: "Útil",
  neutro: "Neutra",
  innecesario: "Innecesaria",
  riesgoso: "Riesgosa",
};

const PUNTOS: Record<Clase, number> = { clave: 2, util: 1, neutro: 0, innecesario: -1, riesgoso: -3 };

export type Partida = {
  fase: number;
  flags: string[];
  conocidos: string[];
  /** Valores de la fase anterior, para mostrar tendencias. */
  previos: Valores | null;
  registro: Turno[];
};

export type Decision = { orden: string; label: string; clase: Clase; por: string };
export type Turno = {
  fase: string;
  tiempo: string;
  decisiones: Decision[];
  /** Claves que no se indicaron. */
  faltaron: Array<{ orden: string; label: string; por: string }>;
  eventos: Array<{ id: string; titulo: string; explica: string }>;
  /** Puntos posibles en este momento: todas las órdenes claves y útiles visibles. */
  maximo: number;
};

export function nuevaPartida(caso: Caso): Partida {
  return { fase: 0, flags: [], conocidos: [...caso.visibles], previos: null, registro: [] };
}

export function ctxDe(caso: Caso, p: Partida): Ctx {
  const flags = new Set(p.flags);
  return { flags, v: caso.fases[p.fase].valores(flags), conocidos: new Set(p.conocidos) };
}

const val = <T,>(x: T | ((c: Ctx) => T), c: Ctx): T => (typeof x === "function" ? (x as (c: Ctx) => T)(c) : x);

export function ordenesVisibles(fase: Fase, c: Ctx): Orden[] {
  return fase.ordenes.filter((o) => !o.visible || o.visible(c));
}

/** Aplica las órdenes elegidas en la fase actual y deja la partida lista para la fase siguiente. */
export function aplicar(caso: Caso, p: Partida, elegidas: string[]): { partida: Partida; turno: Turno } {
  const fase = caso.fases[p.fase];
  const c = ctxDe(caso, p);
  const visibles = ordenesVisibles(fase, c);
  const sel = new Set(elegidas);
  const flags = new Set(p.flags);
  const conocidos = new Set(p.conocidos);

  const decisiones: Decision[] = [];
  for (const o of visibles.filter((x) => sel.has(x.id))) {
    decisiones.push({ orden: o.id, label: o.label, clase: val(o.clase, c), por: val(o.por, c) });
    for (const f of o.flags ? val(o.flags, c) : []) flags.add(f);
    for (const r of o.revela ?? []) conocidos.add(r);
  }
  const claves = fase.claves(c);
  const faltaron = visibles.filter((o) => claves.includes(o.id) && !sel.has(o.id)).map((o) => ({ orden: o.id, label: o.label, por: val(o.por, c) }));

  const ctxConOrdenes: Ctx = { flags, v: c.v, conocidos };
  const eventos = (fase.eventos ?? []).filter((e) => e.si(ctxConOrdenes, sel));
  for (const e of eventos) for (const f of e.flags ?? []) flags.add(f);

  const maximo = visibles.reduce((n, o) => n + Math.max(0, PUNTOS[val(o.clase, c)]), 0);
  const turno: Turno = { fase: fase.id, tiempo: fase.tiempo, decisiones, faltaron, eventos: eventos.map(({ id, titulo, explica }) => ({ id, titulo, explica })), maximo };
  return {
    turno,
    partida: { fase: p.fase + 1, flags: [...flags], conocidos: [...conocidos], previos: c.v, registro: [...p.registro, turno] },
  };
}

export function terminada(caso: Caso, p: Partida) {
  return p.fase >= caso.fases.length;
}

export function puntaje(p: Partida): { puntos: number; maximo: number; riesgosas: number; faltaron: number; aprobado: boolean } {
  const ds = p.registro.flatMap((t) => t.decisiones);
  const puntos = ds.reduce((n, d) => n + PUNTOS[d.clase], 0);
  const riesgosas = ds.filter((d) => d.clase === "riesgoso").length;
  const faltaron = p.registro.reduce((n, t) => n + t.faltaron.length, 0);
  const maximo = p.registro.reduce((n, t) => n + t.maximo, 0);
  return { puntos, maximo, riesgosas, faltaron, aprobado: riesgosas === 0 && faltaron === 0 };
}

/** "alto", "bajo" o null según el rango normal del parámetro. */
export function bandera(caso: Caso, id: string, v: number | string): "alto" | "bajo" | null {
  const prm = caso.parametros.find((x) => x.id === id);
  if (!prm?.normal || typeof v !== "number") return null;
  return v > prm.normal[1] ? "alto" : v < prm.normal[0] ? "bajo" : null;
}
