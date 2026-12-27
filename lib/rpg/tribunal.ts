/*
 * Tribunal oral (defensa oral). Lógica pura; la pantalla está en components/features/rpg/Tribunal.tsx.
 * - Corrección asistida: las claves premarcan los puntos y el jugador confirma o corrige cada uno.
 * - Respuesta completa: el tribunal profundiza con la pregunta siguiente. Parcial: repregunta por cada punto que
 *   faltó. Incorrecta (ningún punto): explica y la vuelve a hacer al final de la sesión.
 * - Una pregunta se aprueba si al final quedaron cubiertos todos sus puntos; completa de entrada vale como
 *   "seguro", con repreguntas como "dudo" (repaso más cercano).
 */

import { normalize } from "@/lib/mediquest/grade";
import type { RpgState } from "./progreso";
import type { PreguntaOral, PuntoOral } from "./types";

export function premarcar(texto: string, puntos: Pick<PuntoOral, "id" | "claves">[]): Record<string, boolean> {
  const t = normalize(texto);
  return Object.fromEntries(puntos.map((p) => [p.id, p.claves.some((k) => new RegExp(normalize(k)).test(t))]));
}

export type Resultado = "completa" | "con-repregunta" | "incompleta";

export function resultado(puntos: PuntoOral[], deEntrada: Record<string, boolean>, recuperados: Record<string, boolean>): Resultado {
  if (puntos.every((p) => deEntrada[p.id])) return "completa";
  return puntos.every((p) => deEntrada[p.id] || recuperados[p.id]) ? "con-repregunta" : "incompleta";
}

/** Primero lo que venció o se falló, después lo nunca preguntado (de menor a mayor dificultad), después el resto. */
export function armarSesion(preguntas: PreguntaOral[], state: RpgState, n = 5, now: Date = new Date()): string[] {
  const peso = (p: PreguntaOral) => {
    const s = state.chequeos[p.id];
    if (!s) return 1;
    if (!s.ultimoOk || (s.due_at && new Date(s.due_at) <= now)) return 0;
    return 2;
  };
  return [...preguntas]
    .sort((a, b) => peso(a) - peso(b) || a.dificultad - b.dificultad)
    .slice(0, n)
    .map((p) => p.id);
}
