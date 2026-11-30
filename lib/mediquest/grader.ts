/*
 * Corrector intercambiable (blueprint 4.3): el juego funciona con la corrección asistida y, si se habilita,
 * con IA. Los dos devuelven el mismo GradeResult. Si la IA falla o no hay conexión, se cae a la asistida.
 */

import { grade } from "./grade";
import type { Answer, GradeResult, GraderKind, Item } from "./types";

export type Grader = { kind: GraderKind; grade: (item: Item, answer: Answer) => Promise<GradeResult> };

export const assistedGrader: Grader = {
  kind: "asistida",
  grade: async (item, answer) => grade(item, answer),
};

/**
 * Corrección con IA: se conecta en el paso 6 (función de Netlify que llama a Claude). La IA solo marca qué puntos de
 * la rúbrica cubrió la respuesta (`marks`); la categoría la sigue calculando `grade`, así el criterio médico queda en
 * el contenido validado y no en el modelo.
 */
export async function requestAiMarks(item: Item, text: string): Promise<Record<string, boolean>> {
  void item;
  void text;
  throw new Error("La corrección con IA todavía no está disponible.");
}

/** Usa la IA para las respuestas escritas y cae a la asistida si no está disponible. */
export const aiGrader: Grader = {
  kind: "ia",
  grade: async (item, answer) => {
    const text = "text" in answer ? answer.text : undefined;
    if (!text) return grade(item, answer);
    try {
      const marks = await requestAiMarks(item, text);
      return grade(item, { ...answer, marks } as Answer);
    } catch {
      return grade(item, answer);
    }
  },
};
