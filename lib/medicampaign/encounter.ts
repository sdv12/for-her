/*
 * Encuentros: armado de la sesión y corrección de las preguntas cerradas (vf, opción múltiple, completar,
 * ordenar, asociar). Las orales y los diferenciales se autoevalúan (paso siguiente).
 */

import type { McQuestion, QuestionPayload, QuestionType } from "./types";

export const CLOSED: QuestionType[] = ["vf", "opcion_multiple", "completar", "ordenar", "asociar"];

/** Sin acentos, mayúsculas, signos ni espacios de más. */
export function loose(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9ñ]+/g, " ")
    .trim();
}

export function gradeCompletar(answer: string, accepted: string[]): boolean {
  const a = loose(answer);
  return a.length > 0 && accepted.some((x) => loose(x) === a);
}

/** `order`: índices de `pasos` en el orden que eligió. */
export function gradeOrdenar(order: number[]): boolean {
  return order.every((v, i) => v === i);
}

/** `picks[i]`: índice del lado derecho elegido para el par i. */
export function gradeAsociar(picks: Array<number | null>): boolean {
  return picks.every((v, i) => v === i);
}

/** Mezcla con semilla (la misma pregunta se ve igual si se re-renderiza). */
export function seededShuffle<T>(arr: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rand = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)), (h >>> 0) / 4294967296);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Si quedó igual al original (ordenar/asociar), rota uno para que no venga resuelto.
  if (a.length > 1 && a.every((x, i) => x === arr[i])) a.push(a.shift()!);
  return a;
}

/** Sesión de un nodo: de menor a mayor dificultad, primero las que nunca acertó. */
export function buildSession(questions: McQuestion[], solved: Set<string>, types: QuestionType[] = CLOSED): McQuestion[] {
  return questions
    .filter((q) => types.includes(q.payload.type))
    .sort((a, b) => Number(solved.has(a.ext_id)) - Number(solved.has(b.ext_id)) || a.difficulty - b.difficulty);
}

export type Payload<T extends QuestionType> = Extract<QuestionPayload, { type: T }>;
