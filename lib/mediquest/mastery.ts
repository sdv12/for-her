/*
 * Dominio por concepto y nivel, y repasos (blueprint 2.2, 2.3 y 3.4).
 *
 * La unidad es el par concepto + nivel. Cada intento corregido actualiza ese par con el SM-2 de lib/srs.ts.
 * Reglas:
 * - Un nivel se LOGRA con "correcta con fundamento". En los niveles 1 y 2 (reconoce, recuerda) también cuenta
 *   "correcta sin fundamento"; desde el 3 hace falta fundamentar.
 * - Acertar marcando "adivino" no logra el nivel. Equivocarse marcando "seguro" deja el error como prioritario.
 * - Con 4 o más pistas el ítem no logra el nivel; con la resolución (5) cuenta como fallado.
 * - Un concepto está DOMINADO con el nivel 4 o 5 logrado y al menos un repaso exitoso de ese nivel.
 * - La experiencia sale solo de logros nuevos y repasos a tiempo: repetir lo ya dominado no suma.
 */

import { schedule, type Rating, type SrsState } from "@/lib/srs";
import type { Assessment, Category, Confidence, Level } from "./types";
import { LEVELS } from "./types";

export type LevelState = SrsState & {
  achieved: boolean;
  due_at: string | null;
  attempts: number;
  /** Repasos exitosos después de logrado. */
  reviews: number;
  last: Category | null;
  /** Último desafío usado, para no repetirlo en el próximo repaso. */
  lastItem: string | null;
  updated_at: string | null;
};

export type ConceptMastery = {
  levels: Partial<Record<Level, LevelState>>;
  /** Errores conceptuales registrados en este concepto, con cuántas veces aparecieron. */
  misconceptions: Record<string, number>;
  /** Errores con seguridad alta ("seguro" y equivocado): prioridad máxima en el repaso. */
  overconfident: number;
};

export type MasteryState = Record<string, ConceptMastery>;

export type Attempt = {
  item: string;
  assesses: Assessment[];
  category: Category;
  misconceptions: string[];
  confidence?: Confidence;
  hints: number;
  at: Date;
};

export type AttemptOutcome = {
  /** Pares concepto-nivel logrados por primera vez en este intento. */
  newlyAchieved: Assessment[];
  /** Experiencia ganada (0 si no hubo logros nuevos ni repasos a tiempo). */
  xp: number;
};

const SUCCESS: Category[] = ["correcta-fundamentada"];
const SUCCESS_LOW: Category[] = ["correcta-fundamentada", "correcta-sin-fundamento"];
const NEAR: Category[] = ["parcial", "correcta-sin-fundamento", "incorrecta-razonada"];

const emptyLevel = (): LevelState => ({
  ease: 2.5,
  interval_days: 0,
  reps: 0,
  achieved: false,
  due_at: null,
  attempts: 0,
  reviews: 0,
  last: null,
  lastItem: null,
  updated_at: null,
});

export const emptyConcept = (): ConceptMastery => ({ levels: {}, misconceptions: {}, overconfident: 0 });

/** ¿Este intento cuenta como logro del nivel? */
export function counts(level: Level, category: Category, confidence: Confidence | undefined, hints: number): boolean {
  if (hints >= 4) return false;
  if (confidence === "adivino") return false;
  return (level <= 2 ? SUCCESS_LOW : SUCCESS).includes(category);
}

/** Traducción del resultado a la calificación del SM-2. */
export function ratingFor(level: Level, category: Category, confidence: Confidence | undefined, hints: number): Rating {
  if (hints >= 5) return "again";
  if (category === "riesgo-clinico" || category === "error-conceptual" || category === "incorrecta" || category === "incompleta") return "again";
  if (counts(level, category, confidence, hints)) return hints > 0 || confidence === "dudo" ? "good" : "easy";
  if (NEAR.includes(category) || confidence === "adivino" || hints >= 4) return "hard";
  return "again";
}

/** Aplica un intento corregido al estado. Devuelve el estado nuevo (no muta el anterior) y lo ganado. */
export function applyAttempt(state: MasteryState, attempt: Attempt): { state: MasteryState; outcome: AttemptOutcome } {
  const next: MasteryState = { ...state };
  const newlyAchieved: Assessment[] = [];
  let xp = 0;

  for (const { concept, level } of attempt.assesses) {
    const prev = next[concept] ?? emptyConcept();
    const cm: ConceptMastery = { levels: { ...prev.levels }, misconceptions: { ...prev.misconceptions }, overconfident: prev.overconfident };
    const ls = { ...(cm.levels[level] ?? emptyLevel()) };

    const wasDue = ls.achieved && ls.due_at !== null && new Date(ls.due_at) <= attempt.at;
    const rating = ratingFor(level, attempt.category, attempt.confidence, attempt.hints);
    const sched = schedule(ls, rating, attempt.at);
    const ok = counts(level, attempt.category, attempt.confidence, attempt.hints);

    ls.ease = sched.ease;
    ls.interval_days = sched.interval_days;
    ls.reps = sched.reps;
    ls.due_at = sched.due_at.toISOString();
    ls.attempts += 1;
    ls.last = attempt.category;
    ls.lastItem = attempt.item;
    ls.updated_at = attempt.at.toISOString();

    if (ok && !ls.achieved) {
      ls.achieved = true;
      newlyAchieved.push({ concept, level });
      xp += level * 10;
    } else if (ok && wasDue) {
      ls.reviews += 1;
      xp += 2;
    }

    for (const m of attempt.misconceptions) cm.misconceptions[m] = (cm.misconceptions[m] ?? 0) + 1;
    if (!ok && attempt.confidence === "seguro" && rating === "again") cm.overconfident += 1;

    cm.levels[level] = ls;
    next[concept] = cm;
  }
  return { state: next, outcome: { newlyAchieved, xp } };
}

/* ------------------------------------------------------------------ */
/* Lectura del estado                                                  */
/* ------------------------------------------------------------------ */

/** Nivel más alto logrado (0 si ninguno). */
export function conceptLevel(cm: ConceptMastery | undefined): 0 | Level {
  if (!cm) return 0;
  let best: 0 | Level = 0;
  for (const l of LEVELS) if (cm.levels[l]?.achieved) best = l;
  return best;
}

/** Dominado: nivel 4 o 5 logrado y al menos un repaso exitoso de ese nivel. */
export function isMastered(cm: ConceptMastery | undefined): boolean {
  if (!cm) return false;
  return ([4, 5] as Level[]).some((l) => cm.levels[l]?.achieved && (cm.levels[l]?.reviews ?? 0) >= 1);
}

export type ConceptStatus = "nuevo" | "en-aprendizaje" | "reconoce" | "recuerda" | "explica" | "aplica" | "integra" | "consolidado" | "olvidado";

export function conceptStatus(cm: ConceptMastery | undefined, now: Date = new Date()): ConceptStatus {
  if (!cm || Object.keys(cm.levels).length === 0) return "nuevo";
  const lvl = conceptLevel(cm);
  // Olvidado: un nivel logrado venció y el último intento falló.
  const forgotten = LEVELS.some((l) => {
    const s = cm.levels[l];
    return s?.achieved && s.last !== null && !SUCCESS_LOW.includes(s.last) && s.due_at !== null && new Date(s.due_at) <= now;
  });
  if (forgotten) return "olvidado";
  if (isMastered(cm)) return "consolidado";
  if (lvl === 0) return "en-aprendizaje";
  return (["reconoce", "recuerda", "explica", "aplica", "integra"] as const)[lvl - 1];
}

/** Para una barra: proporción de conceptos dominados ("aplica" o más, como en el blueprint). */
export function masteryRatio(state: MasteryState, concepts: string[]): number {
  if (!concepts.length) return 0;
  return concepts.filter((c) => conceptLevel(state[c]) >= 4).length / concepts.length;
}

/** ¿Se cumplen los prerrequisitos (concepto en ese nivel o más)? */
export function meets(state: MasteryState, prereqs: Assessment[]): { ok: boolean; missing: Assessment[] } {
  const missing = prereqs.filter((p) => conceptLevel(state[p.concept]) < p.level);
  return { ok: missing.length === 0, missing };
}

/* ------------------------------------------------------------------ */
/* Repasos                                                             */
/* ------------------------------------------------------------------ */

export type ReviewTask = { concept: string; level: Level; reason: "error" | "vencido" | "afianzar"; due_at: string; lastItem: string | null };

/**
 * Cola de repaso del día, con tope (blueprint 2.3). Prioridad:
 * 1) conceptos con errores conceptuales o exceso de seguridad, 2) vencidos, de lo más atrasado a lo menos,
 * 3) niveles intentados y no logrados (para afianzar).
 */
export function reviewQueue(state: MasteryState, now: Date = new Date(), limit = 20): ReviewTask[] {
  const tasks: Array<ReviewTask & { prio: number }> = [];
  for (const [concept, cm] of Object.entries(state)) {
    const errorWeight = Object.values(cm.misconceptions).reduce((a, b) => a + b, 0) + cm.overconfident * 2;
    for (const l of LEVELS) {
      const s = cm.levels[l];
      if (!s?.due_at || new Date(s.due_at) > now) continue;
      const reason: ReviewTask["reason"] = errorWeight > 0 && s.last !== null && !SUCCESS_LOW.includes(s.last) ? "error" : s.achieved ? "vencido" : "afianzar";
      const prio = reason === "error" ? 0 : reason === "vencido" ? 1 : 2;
      tasks.push({ concept, level: l, reason, due_at: s.due_at, lastItem: s.lastItem, prio });
    }
  }
  return tasks
    .sort((a, b) => a.prio - b.prio || a.due_at.localeCompare(b.due_at) || a.level - b.level)
    .slice(0, limit)
    .map((t) => ({ concept: t.concept, level: t.level, reason: t.reason, due_at: t.due_at, lastItem: t.lastItem }));
}

/**
 * Elige el desafío para repasar un concepto en un nivel: otro distinto del último que se usó, para no memorizar
 * la pregunta. Si no hay otro, repite. Si no hay ninguno del nivel exacto, usa uno de un nivel vecino.
 */
export function pickReviewItem<T extends { id: string; assesses: Assessment[] }>(items: T[], task: Pick<ReviewTask, "concept" | "level" | "lastItem">): T | null {
  const exact = items.filter((i) => i.assesses.some((a) => a.concept === task.concept && a.level === task.level));
  const pool = exact.length ? exact : items.filter((i) => i.assesses.some((a) => a.concept === task.concept && Math.abs(a.level - task.level) === 1));
  if (!pool.length) return null;
  return pool.find((i) => i.id !== task.lastItem) ?? pool[0];
}
