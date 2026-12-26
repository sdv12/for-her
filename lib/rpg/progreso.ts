/*
 * Progreso de Medical RPG (lógica pura; el guardado está en store.ts).
 * Reglas:
 * - La experiencia sale solo de comprobaciones: la primera vez que se aprueba una y cada repaso aprobado a tiempo.
 *   Marcar una sección como estudiada no da experiencia (no se premia cantidad).
 * - Acertar marcando "adivino" no aprueba. Fallar vuelve a pedir la comprobación en 10 minutos.
 * - Una competencia está aprobada cuando todas sus comprobaciones del expediente están aprobadas y la última
 *   respuesta de cada una fue correcta; consolidada, cuando además cada una se aprobó en un repaso posterior.
 * - Un expediente está dominado con las 8 competencias aprobadas (la defensa oral sale del tribunal).
 */

import { schedule, type Rating } from "@/lib/srs";
import type { Chequeo, Competencia } from "./types";

export type Confianza = "seguro" | "dudo" | "adivino";

export type EstadoChequeo = {
  ease: number;
  interval_days: number;
  reps: number;
  due_at: string | null;
  /** Se aprobó alguna vez. */
  aprobado: boolean;
  /** La última respuesta aprobó. */
  ultimoOk: boolean;
  intentos: number;
};

export type RpgState = {
  v: 1;
  xp: number;
  /** "expediente:sección" → fecha en que se marcó estudiada. */
  leidas: Record<string, string>;
  chequeos: Record<string, EstadoChequeo>;
  /** Último expediente abierto, para retomarlo desde el panel. */
  ultimo: string | null;
};

export const EMPTY: RpgState = { v: 1, xp: 0, leidas: {}, chequeos: {}, ultimo: null };

const NUEVO: EstadoChequeo = { ease: 2.5, interval_days: 0, reps: 0, due_at: null, aprobado: false, ultimoOk: false, intentos: 0 };

export function responder(
  state: RpgState,
  chequeo: Pick<Chequeo, "id" | "dificultad">,
  ok: boolean,
  confianza: Confianza,
  now: Date = new Date(),
): { state: RpgState; xp: number; aprobo: boolean } {
  const prev = state.chequeos[chequeo.id] ?? NUEVO;
  const aprobo = ok && confianza !== "adivino";
  const rating: Rating = !aprobo ? "again" : confianza === "seguro" ? "good" : "hard";
  const next = schedule(prev, rating, now);
  const aTiempo = prev.aprobado && prev.due_at !== null && new Date(prev.due_at) <= now;
  const xp = !aprobo ? 0 : !prev.aprobado ? 10 * chequeo.dificultad : aTiempo ? 5 * chequeo.dificultad : 0;
  const estado: EstadoChequeo = {
    ease: next.ease,
    interval_days: next.interval_days,
    reps: next.reps,
    due_at: next.due_at.toISOString(),
    aprobado: prev.aprobado || aprobo,
    ultimoOk: aprobo,
    intentos: prev.intentos + 1,
  };
  return { state: { ...state, xp: state.xp + xp, chequeos: { ...state.chequeos, [chequeo.id]: estado } }, xp, aprobo };
}

export type NivelCompetencia = "sin-evaluacion" | "pendiente" | "en-curso" | "aprobada" | "consolidada";

export function nivelCompetencia(ids: string[], state: RpgState): NivelCompetencia {
  if (!ids.length) return "sin-evaluacion";
  const st = ids.map((id) => state.chequeos[id]);
  if (st.every((s) => !s?.aprobado)) return "pendiente";
  if (!st.every((s) => s?.aprobado && s.ultimoOk)) return "en-curso";
  return st.every((s) => s!.reps >= 2) ? "consolidada" : "aprobada";
}

export const APROBADA: NivelCompetencia[] = ["aprobada", "consolidada"];

export function competencias(porCompetencia: Record<Competencia, string[]>, state: RpgState): Record<Competencia, NivelCompetencia> {
  return Object.fromEntries(Object.entries(porCompetencia).map(([c, ids]) => [c, nivelCompetencia(ids, state)])) as Record<Competencia, NivelCompetencia>;
}

export function dominado(niveles: Record<Competencia, NivelCompetencia>): boolean {
  return Object.values(niveles).every((n) => APROBADA.includes(n));
}

/** Comprobaciones ya respondidas que vencieron (repaso espaciado), las falladas primero. */
export function vencidos(state: RpgState, now: Date = new Date()): string[] {
  return Object.entries(state.chequeos)
    .filter(([, s]) => s.due_at && new Date(s.due_at) <= now)
    .sort(([, a], [, b]) => Number(a.ultimoOk) - Number(b.ultimoOk) || a.due_at!.localeCompare(b.due_at!))
    .map(([id]) => id);
}

export const RANGOS = [
  { nombre: "Interno", desde: 0 },
  { nombre: "Residente de 1.er año", desde: 150 },
  { nombre: "Residente de 2.º año", desde: 400 },
  { nombre: "Residente de 3.er año", desde: 800 },
  { nombre: "Residente de 4.º año", desde: 1400 },
  { nombre: "Jefe de residentes", desde: 2200 },
];

export function rango(xp: number): { nombre: string; desde: number; hasta: number | null; n: number } {
  let n = 0;
  for (let i = 0; i < RANGOS.length; i++) if (xp >= RANGOS[i].desde) n = i;
  return { ...RANGOS[n], hasta: RANGOS[n + 1]?.desde ?? null, n };
}
