/*
 * Repaso espaciado del Plan Maestro: inmediato (24 h) → 7 días → 21 días → 30 días.
 * Cada repaso a tiempo y aprobado sube un metal (bronce → plata → oro → diamante). Un repaso flojo repite el
 * intervalo anterior, pero el metal nunca baja y el nodo nunca se vuelve a bloquear.
 */

import type { McAttempt, McNodeProgress, McQuestion, Metal } from "./types";

export const INTERVAL_DAYS = [1, 7, 21, 30] as const;
export const METALS: Metal[] = ["bronce", "plata", "oro", "diamante"];
const DAY_MS = 24 * 60 * 60 * 1000;

/** Al dominar un nodo: bronce y primer repaso en 24 h. */
export function onMastered(p: McNodeProgress, now: Date = new Date()): void {
  p.state = "dominado";
  p.metal = p.metal ?? "bronce";
  p.mastered_at = now.toISOString();
  p.step = 0;
  p.due_at = new Date(now.getTime() + INTERVAL_DAYS[0] * DAY_MS).toISOString();
}

/** ¿Le toca repaso? (vencido = "para repasar": se opaca pero no se bloquea). */
export function isDue(p: McNodeProgress, now: Date = new Date()): boolean {
  return p.state === "dominado" && !!p.due_at && new Date(p.due_at).getTime() <= now.getTime();
}

/**
 * Aplica un repaso.
 * - Aprobado a tiempo (dentro de las 48 h de vencido): sube metal y pasa al siguiente intervalo.
 * - Aprobado tarde: mantiene metal y repite el mismo intervalo.
 * - Flojo: vuelve al intervalo anterior; el metal queda.
 */
export function onReview(p: McNodeProgress, passed: boolean, now: Date = new Date()): void {
  const due = p.due_at ? new Date(p.due_at).getTime() : now.getTime();
  const onTime = now.getTime() <= due + 2 * DAY_MS;
  let step = p.step;
  if (passed && onTime) {
    const mi = METALS.indexOf(p.metal ?? "bronce");
    p.metal = METALS[Math.min(METALS.length - 1, mi + 1)];
    step = Math.min(3, step + 1) as McNodeProgress["step"];
  } else if (!passed) {
    step = Math.max(0, step - 1) as McNodeProgress["step"];
  }
  p.step = step;
  p.due_at = new Date(now.getTime() + INTERVAL_DAYS[step] * DAY_MS).toISOString();
  p.last_review_at = now.toISOString();
}

/** Dominio 0–100 que aporta el metal (para atributos y Temario). */
export const METAL_MASTERY: Record<Metal, number> = { bronce: 60, plata: 75, oro: 90, diamante: 100 };

/* ───────────── Sesión de repaso ───────────── */

export const REVIEW_SIZE = 3;
export const REVIEW_PASS = 2;

/** Nodos dominados con repaso vencido, los más atrasados primero. Solo lee node_progress (liviano para Hoy). */
export function dueNodes(state: { node_progress: McNodeProgress[] } | undefined, now: Date = new Date()): McNodeProgress[] {
  return (state?.node_progress ?? []).filter((p) => isDue(p, now)).sort((a, b) => a.due_at!.localeCompare(b.due_at!));
}

/** 3 preguntas del nodo: primero las que salieron flojas o erradas la última vez, después el resto. */
export function reviewQuestions(questions: McQuestion[], attempts: McAttempt[], rand: () => number = Math.random): McQuestion[] {
  const last = new Map<string, McAttempt>();
  for (const a of attempts) if (!last.has(a.question_id) || last.get(a.question_id)!.created_at <= a.created_at) last.set(a.question_id, a);
  const weak = (q: McQuestion) => ["fail", "flojo"].includes(last.get(q.ext_id)?.result ?? "");
  const shuffled = questions.map((q) => ({ q, r: rand() })).sort((a, b) => a.r - b.r).map((x) => x.q);
  return [...shuffled.filter(weak), ...shuffled.filter((q) => !weak(q))].slice(0, REVIEW_SIZE);
}

export const reviewPassed = (results: boolean[]) => results.length > 0 && results.filter(Boolean).length >= Math.min(REVIEW_PASS, results.length);
