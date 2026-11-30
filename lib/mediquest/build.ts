/* Atajos para escribir el contenido de MediQuest de forma compacta. */

import type { Citation, Line, Rubric, RubricPenalty, RubricPoint, SpeakerId } from "./types";

/** Punto de rúbrica: id, texto y palabras clave (expresiones sin barras, se comparan sin tildes). */
export const pt = (id: string, text: string, ...keywords: string[]): RubricPoint => ({ id, text, keywords });

/** Penalización. `misconception` registra un error conceptual; `risk` la vuelve riesgo clínico. */
export const pen = (id: string, text: string, opts: { keywords?: string[]; misconception?: string; risk?: boolean } = {}): RubricPenalty => ({
  id,
  text,
  ...opts,
});

export const rubric = (must: RubricPoint[], nice: RubricPoint[] = [], penalize: RubricPenalty[] = []): Rubric => ({ must, nice, penalize });

export const say = (speaker: SpeakerId, text: string): Line => ({ speaker, text });

/** Cita como referencia general (obra adecuada, sección sin verificar). */
export const ref = (source: string, section?: string): Citation => ({ source, section, status: "referencia-general" });
