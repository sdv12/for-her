/*
 * Preguntas reales del banco de For her ("La tomaron"): sugerencia de vínculo con nodos y conversión a oral.
 * El vínculo se sugiere solo y se confirma en la vista previa del import. Valen XP doble.
 */

import type { ExamQuestion } from "@/lib/data/types";
import { loose } from "./encounter";
import type { McQuestion, Priority } from "./types";

const STOP = new Set(["agudo", "aguda", "cronico", "cronica", "sindrome", "enfermedad", "tipo", "para", "como", "desde", "entre", "sobre", "complicada"]);

/** Palabras que identifican un nodo: las de 5+ letras del título y las siglas entre paréntesis. */
export function keywords(title: string): string[] {
  const words = loose(title).split(" ").filter((w) => w.length >= 5 && !STOP.has(w));
  const acr = [...title.matchAll(/\b[A-ZÁÉÍÓÚ]{2,6}\b/g)].map((m) => loose(m[0]));
  return [...new Set([...words, ...acr])];
}

export type BankMatch = { bankId: string; text: string; node: string; score: number };

/** Hasta 3 preguntas del banco por nodo, con al menos 2 palabras clave (o una sigla) en el enunciado. */
export function suggestBankMatches(bank: ExamQuestion[], nodes: Array<{ slug: string; title: string }>, linked: Set<string> = new Set()): BankMatch[] {
  const out: BankMatch[] = [];
  for (const n of nodes) {
    const keys = keywords(n.title);
    const acr = new Set([...n.title.matchAll(/\b[A-ZÁÉÍÓÚ]{2,6}\b/g)].map((m) => loose(m[0])));
    const scored = bank
      .filter((q) => !linked.has(q.id))
      .map((q) => {
        const words = new Set(loose(q.text).split(" "));
        const hits = keys.filter((k) => words.has(k));
        return { q, score: hits.length + (hits.some((h) => acr.has(h)) ? 1 : 0) };
      })
      .filter((x) => x.score >= 2)
      .sort((a, b) => b.score - a.score || b.q.times_asked - a.q.times_asked)
      .slice(0, 3);
    for (const { q, score } of scored) out.push({ bankId: q.id, text: q.text, node: n.slug, score });
  }
  return out;
}

const PRIO: Record<1 | 2 | 3, Priority> = { 1: "roja", 2: "amarilla", 3: "verde" };

/** Pregunta del banco → oral del nodo (los puntos clave salen de la respuesta modelo, si hay). */
export function bankToOral(q: ExamQuestion, node: string, trunk: string | null): McQuestion {
  const model = q.model_answer?.trim() ?? "";
  const points = model
    .split(/(?<=[.;])\s+|\n+/)
    .map((s) => s.replace(/^[-•*]\s*/, "").trim())
    .filter((s) => s.length > 3)
    .slice(0, 6);
  return {
    ext_id: `banco-${q.id}`,
    node_slug: node,
    trunk: trunk ?? "Clínica médica",
    facet: null,
    priority: PRIO[q.priority] ?? "amarilla",
    difficulty: 2,
    explicacion: q.source ? `La tomaron: ${q.source}${q.times_asked > 1 ? ` (${q.times_asked} veces)` : ""}.` : "Pregunta real del banco.",
    source: "banco",
    bank_question_id: q.id,
    payload: { type: "oral", enunciado: q.text, respuesta_modelo: model || "El banco no tiene respuesta modelo: armala con la ficha del nodo.", puntos_clave: points, ...(q.follow_up ? { repregunta: q.follow_up } : {}) },
  };
}
