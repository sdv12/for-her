/* Atajos para escribir el contenido de MediQuest de forma compacta. */

import type { Assessment, ChainItem, ChoiceItem, Citation, ConnectItem, DecisionItem, FreeItem, Hints, Line, OrderItem, Rubric, RubricPenalty, RubricPoint, SpeakerId, TrueFalseItem } from "./types";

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

/* ------------------------------------------------------------------ */
/* Constructores de desafíos (mismo formato, menos repetición).        */
/* ------------------------------------------------------------------ */


type Common = { id: string; prompt: string; assesses: Assessment[]; hints: Hints; explanation: string; difficulty: 1 | 2 | 3 | 4; citations: Citation[]; speaker?: SpeakerId; verify?: string[] };

/** Las cuatro pistas y la quinta fija ("mirá la respuesta modelo"). */
export const hints = (a: string, b: string, c: string, d: string): Hints => [a, b, c, d, "Resolución: mirá la respuesta modelo."];

export const free = (c: Common & { model: string; rubric: Rubric; long?: boolean }): FreeItem => {
  const { long, ...rest } = c;
  return { ...rest, primitive: long ? "desarrollo" : "libre-corta" };
};

export const tf = (c: Common & { statement: string; answer: boolean; model: string; rubric: Rubric }): TrueFalseItem => ({ ...c, primitive: "vf" });

export const choice = (c: Common & { multiple?: boolean; options: ChoiceItem["options"] }): ChoiceItem => ({ ...c, multiple: c.multiple ?? false, primitive: "eleccion" });

export const chain = (c: Common & { start: string; end: string; links: ChainItem["links"]; traps: ChainItem["traps"] }): ChainItem => ({ ...c, primitive: "cadena" });

export const order = (c: Common & { steps: OrderItem["steps"] }): OrderItem => ({ ...c, primitive: "ordenar" });

export const connect = (c: Common & { left: ConnectItem["left"]; right: ConnectItem["right"]; pairs: ConnectItem["pairs"] }): ConnectItem => ({ ...c, primitive: "conectar" });

export const decision = (c: Common & { options: DecisionItem["options"]; justify?: DecisionItem["justify"] }): DecisionItem => ({ ...c, primitive: "decision" });

/** Opción de elección: id, texto, correcta, por qué (y error conceptual opcional). */
export const opt = (id: string, label: string, correct: boolean, why: string, misconception?: string) => ({ id, label, correct, why, ...(misconception ? { misconception } : {}) });
