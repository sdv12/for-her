import type { ChoiceItem, Item, TrueFalseItem } from "@/lib/mediquest/types";

/** Pregunta rápida del robot: verdadero/falso o elección simple sacada de MediQuest. */
export type QuickQuestion = { id: string; prompt: string; options: Array<{ id: string; label: string; correct: boolean }>; why: string };

export const QUICK_PER_DAY = 3;
export const QUICK_XP = { ok: 10, fail: 3 } as const;

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function toQuick(it: Item): QuickQuestion | null {
  if (it.primitive === "vf") {
    const v = it as TrueFalseItem;
    return {
      id: v.id,
      prompt: v.statement,
      options: [
        { id: "v", label: "Verdadero", correct: v.answer },
        { id: "f", label: "Falso", correct: !v.answer },
      ],
      why: v.model || v.explanation,
    };
  }
  if (it.primitive === "eleccion") {
    const c = it as ChoiceItem;
    if (c.multiple || c.generateFirst || c.options.filter((o) => o.correct).length !== 1 || c.options.length > 5) return null;
    return { id: c.id, prompt: c.prompt, options: c.options.map((o) => ({ id: o.id, label: o.label, correct: o.correct })), why: c.explanation };
  }
  return null;
}

/** Todas las preguntas posibles, en el orden del día: siempre el mismo para una fecha, distinto entre días. */
export function quickPool(items: Item[], dateKey: string): QuickQuestion[] {
  const pool = items.map(toQuick).filter((q): q is QuickQuestion => q !== null && q.prompt.length < 240);
  return pool.sort((a, b) => hash(dateKey + a.id) - hash(dateKey + b.id));
}

/** Las preguntas del día (ronda 0) o de un reto extra (ronda 1, 2…): nunca se repiten dentro del mismo día. */
export function quickQuestions(items: Item[], dateKey: string, n = QUICK_PER_DAY, round = 0): QuickQuestion[] {
  return quickPool(items, dateKey).slice(round * n, (round + 1) * n);
}

export const quickRef = (dateKey: string, id: string) => `rapida:${dateKey}:${id}`;
