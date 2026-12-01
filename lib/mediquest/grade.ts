/*
 * Corrección de los desafíos (blueprint 4.2 y 4.3).
 *
 * - Primitivas estructuradas (cadena, ordenar, clasificar, conectar, elección, detectar, marcar, decisión):
 *   corrección exacta y determinista.
 * - Respuestas escritas (libre, desarrollo, interpretar, justificaciones): corrección ASISTIDA.
 *   `premark` sugiere qué puntos de la rúbrica cubrió el texto por palabras clave; el jugador confirma o corrige
 *   (`marks`), y `categorize` asigna la categoría. La corrección con IA (paso 6) va a producir esos mismos `marks`.
 */

import type {
  Answer,
  Category,
  ChainItem,
  ClassifyItem,
  ConnectItem,
  DecisionItem,
  DetectItem,
  GradeResult,
  Item,
  MarkItem,
  OrderItem,
  Rubric,
} from "./types";

/* ------------------------------------------------------------------ */
/* Texto                                                               */
/* ------------------------------------------------------------------ */

/** Minúsculas y sin tildes, para comparar palabras clave sin depender de cómo escriba el jugador. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function matches(text: string, keywords: string[] | undefined): boolean {
  if (!keywords?.length) return false;
  const t = normalize(text);
  return keywords.some((k) => new RegExp(normalize(k)).test(t));
}

/** Sugerencia de puntos cubiertos (obligatorios, deseables y penalizaciones) a partir del texto. */
export function premark(text: string, rubric: Rubric): Record<string, boolean> {
  const marks: Record<string, boolean> = {};
  for (const p of [...rubric.must, ...rubric.nice]) marks[p.id] = matches(text, p.keywords);
  for (const p of rubric.penalize) marks[p.id] = matches(text, p.keywords);
  return marks;
}

/** Categoría a partir de los puntos marcados (por el jugador, la IA o la sugerencia). */
export function categorize(rubric: Rubric, marks: Record<string, boolean>): GradeResult {
  const mustHit = rubric.must.filter((p) => marks[p.id]);
  const niceHit = rubric.nice.filter((p) => marks[p.id]);
  const penalties = rubric.penalize.filter((p) => marks[p.id]);
  const risk = penalties.some((p) => p.risk);
  const misconceptions = penalties.flatMap((p) => (p.misconception ? [p.misconception] : []));
  const covered = [...mustHit, ...niceHit].map((p) => p.id);
  const missing = rubric.must.filter((p) => !marks[p.id]).map((p) => p.id);
  const total = rubric.must.length || 1;
  const score = Math.max(0, Math.min(1, (mustHit.length + niceHit.length * 0.25) / total - penalties.length * 0.25));

  let category: Category;
  if (risk) category = "riesgo-clinico";
  else if (misconceptions.length || penalties.length) category = "error-conceptual";
  else if (mustHit.length === rubric.must.length) category = "correcta-fundamentada";
  else if (mustHit.length === 0) category = "incompleta";
  else category = "parcial";

  return { category, score: category === "correcta-fundamentada" ? Math.max(score, 1) : score, misconceptions, covered, missing, feedback: feedbackFor(category, missing.length) };
}

function feedbackFor(category: Category, missing: number): string {
  switch (category) {
    case "correcta-fundamentada":
      return "Bien: cubriste todos los puntos clave.";
    case "correcta-sin-fundamento":
      return "Acertaste, pero sin fundamento. Para que cuente, tenés que poder explicar por qué.";
    case "parcial":
      return `Vas bien, pero te ${missing === 1 ? "falta 1 punto clave" : `faltan ${missing} puntos clave`}.`;
    case "incompleta":
      return "No aparecen los puntos clave. Mirá la respuesta modelo y volvé a intentarlo en el repaso.";
    case "incorrecta-razonada":
      return "La conclusión no es correcta, pero el razonamiento tiene partes válidas.";
    case "incorrecta":
      return "No es correcto. Mirá la explicación.";
    case "error-conceptual":
      return "Apareció un error conceptual: queda registrado y vuelve en otro formato hasta corregirlo.";
    case "riesgo-clinico":
      return "Eso pondría en riesgo a un paciente real. Es lo primero que hay que revisar.";
  }
}

/* ------------------------------------------------------------------ */
/* Primitivas estructuradas                                            */
/* ------------------------------------------------------------------ */

function byScore(score: number, misconceptions: string[], feedback: string): GradeResult {
  let category: Category;
  if (misconceptions.length) category = "error-conceptual";
  else if (score >= 1) category = "correcta-fundamentada";
  else if (score >= 0.5) category = "parcial";
  else category = "incorrecta";
  return { category, score, misconceptions, feedback };
}

export function gradeChain(item: ChainItem, chain: string[]): GradeResult {
  const trapsUsed = item.traps.filter((t) => chain.includes(t.id));
  const misconceptions = trapsUsed.flatMap((t) => (t.misconception ? [t.misconception] : []));
  const inPlace = item.links.filter((l, i) => chain[i] === l.id).length;
  const score = trapsUsed.length ? Math.max(0, inPlace / item.links.length - 0.5) : inPlace / item.links.length;
  if (trapsUsed.length && !misconceptions.length) {
    return { category: "incorrecta", score, misconceptions, feedback: "Usaste eslabones que no corresponden." };
  }
  const extra = chain.length - item.links.length;
  const fb = trapsUsed.length
    ? "Usaste " + (trapsUsed.length === 1 ? "una trampa" : `${trapsUsed.length} trampas`) + "."
    : extra > 0
      ? "Sobran eslabones."
      : inPlace === item.links.length
        ? "Cadena completa y en orden."
        : chain.length < item.links.length
          ? "Faltan eslabones."
          : "Hay eslabones fuera de orden.";
  return byScore(extra > 0 ? Math.min(score, 0.99) : score, misconceptions, fb);
}

export function gradeOrder(item: OrderItem, order: string[]): GradeResult {
  const inPlace = item.steps.filter((s, i) => order[i] === s.id).length;
  return byScore(inPlace / item.steps.length, [], inPlace === item.steps.length ? "Orden correcto." : `${inPlace} de ${item.steps.length} en su lugar.`);
}

export function gradeClassify(item: ClassifyItem, placement: Record<string, string>): GradeResult {
  const right = item.cards.filter((c) => placement[c.id] === c.category);
  const misconceptions = item.cards.filter((c) => placement[c.id] && placement[c.id] !== c.category && c.misconception).map((c) => c.misconception!);
  return byScore(right.length / item.cards.length, misconceptions, `${right.length} de ${item.cards.length} bien ubicadas.`);
}

export function gradeConnect(item: ConnectItem, pairs: Array<[string, string]>): GradeResult {
  const key = new Set(item.pairs.map(([a, b]) => `${a}|${b}`));
  const right = pairs.filter(([a, b]) => key.has(`${a}|${b}`)).length;
  const wrong = pairs.length - right;
  const score = Math.max(0, (right - wrong * 0.5) / item.pairs.length);
  return byScore(score, [], `${right} de ${item.pairs.length} uniones correctas.`);
}

export function gradeDetect(item: DetectItem, flagged: string[]): GradeResult {
  const wrongOnes = item.sentences.filter((s) => s.wrong);
  const hits = wrongOnes.filter((s) => flagged.includes(s.id)).length;
  const falseAlarms = item.sentences.filter((s) => !s.wrong && flagged.includes(s.id));
  const score = Math.max(0, (hits - falseAlarms.length * 0.5) / wrongOnes.length);
  const misconceptions = falseAlarms.flatMap((s) => (s.misconception ? [s.misconception] : []));
  return byScore(score, misconceptions, `Encontraste ${hits} de ${wrongOnes.length} errores${falseAlarms.length ? ` y marcaste ${falseAlarms.length} frase correcta como error` : ""}.`);
}

export function gradeMark(item: MarkItem, marked: string[]): GradeResult {
  const hits = item.targets.filter((t) => marked.includes(t)).length;
  const extra = marked.filter((m) => !item.targets.includes(m)).length;
  return byScore(Math.max(0, (hits - extra * 0.5) / item.targets.length), [], `${hits} de ${item.targets.length} estructuras.`);
}

export function gradeDecision(item: DecisionItem, selected: string[], marks?: Record<string, boolean>): GradeResult {
  const chosen = item.options.filter((o) => selected.includes(o.id));
  const risky = chosen.filter((o) => o.relevance === "riesgoso");
  const key = item.options.filter((o) => o.relevance === "clave");
  const keyHit = key.filter((o) => selected.includes(o.id)).length;
  const wasted = chosen.filter((o) => o.relevance === "innecesario").length;
  if (risky.length) {
    return { category: "riesgo-clinico", score: 0, misconceptions: [], feedback: `Elegiste algo riesgoso: ${risky.map((r) => r.label).join("; ")}.` };
  }
  const score = Math.max(0, (keyHit - wasted * 0.5) / (key.length || 1));
  const base = byScore(score, [], `${keyHit} de ${key.length} decisiones clave${wasted ? `, ${wasted} ${wasted === 1 ? "innecesaria" : "innecesarias"}` : ""}.`);
  if (!item.justify || !marks) return base;
  // Con justificación: acertar sin fundamentar no alcanza.
  const just = categorize(item.justify.rubric, marks);
  if (base.category === "correcta-fundamentada" && just.category !== "correcta-fundamentada") {
    return { ...base, category: just.category === "error-conceptual" ? "error-conceptual" : "correcta-sin-fundamento", misconceptions: just.misconceptions, missing: just.missing, feedback: just.feedback };
  }
  return base;
}

/* ------------------------------------------------------------------ */
/* Entrada única                                                       */
/* ------------------------------------------------------------------ */

/** Corrige cualquier desafío. Para respuestas escritas sin `marks`, usa la sugerencia por palabras clave. */
export function grade(item: Item, answer: Answer): GradeResult {
  if (item.primitive !== answer.primitive) {
    throw new Error(`La respuesta es de tipo ${answer.primitive} y el desafío ${item.id} es ${item.primitive}.`);
  }
  switch (item.primitive) {
    case "libre-corta":
    case "desarrollo":
    case "interpretar": {
      const a = answer as Extract<Answer, { primitive: "libre-corta" | "desarrollo" | "interpretar" }>;
      return categorize(item.rubric, a.marks ?? premark(a.text, item.rubric));
    }
    case "vf": {
      const a = answer as Extract<Answer, { primitive: "vf" }>;
      const just = categorize(item.rubric, a.marks ?? premark(a.text, item.rubric));
      const right = a.value === item.answer;
      if (just.category === "riesgo-clinico" || just.category === "error-conceptual") return just;
      if (right) {
        return just.category === "correcta-fundamentada"
          ? just
          : { ...just, category: "correcta-sin-fundamento", feedback: "Acertaste verdadero o falso, pero la justificación no cubre lo clave." };
      }
      return { ...just, category: just.covered?.length ? "incorrecta-razonada" : "incorrecta", score: just.score * 0.5, feedback: "La afirmación es " + (item.answer ? "verdadera" : "falsa") + "." };
    }
    case "eleccion": {
      const a = answer as Extract<Answer, { primitive: "eleccion" }>;
      const correct = item.options.filter((o) => o.correct).map((o) => o.id);
      const wrong = a.selected.filter((id) => !correct.includes(id));
      const hits = a.selected.filter((id) => correct.includes(id)).length;
      const misconceptions = item.options.filter((o) => wrong.includes(o.id) && o.misconception).map((o) => o.misconception!);
      let score = Math.max(0, (hits - wrong.length * 0.5) / correct.length);
      // Elegir sin haber escrito antes vale menos (blueprint 2.4).
      if (item.generateFirst && !a.wroteFirst) score *= 0.6;
      const r = byScore(score, misconceptions, hits === correct.length && !wrong.length ? "Correcto." : "Revisá las opciones.");
      // Reconocer no es explicar: en elección, lo correcto queda "sin fundamento".
      return r.category === "correcta-fundamentada" ? { ...r, category: "correcta-sin-fundamento", feedback: "Correcto. Ahora tenés que poder explicarlo." } : r;
    }
    case "clasificar":
      return gradeClassify(item, (answer as Extract<Answer, { primitive: "clasificar" }>).placement);
    case "ordenar":
      return gradeOrder(item, (answer as Extract<Answer, { primitive: "ordenar" }>).order);
    case "conectar":
      return gradeConnect(item, (answer as Extract<Answer, { primitive: "conectar" }>).pairs);
    case "cadena":
      return gradeChain(item, (answer as Extract<Answer, { primitive: "cadena" }>).chain);
    case "marcar":
      return gradeMark(item, (answer as Extract<Answer, { primitive: "marcar" }>).marked);
    case "detectar-error":
      return gradeDetect(item, (answer as Extract<Answer, { primitive: "detectar-error" }>).flagged);
    case "decision": {
      const a = answer as Extract<Answer, { primitive: "decision" }>;
      const marks = item.justify ? (a.marks ?? (a.text ? premark(a.text, item.justify.rubric) : undefined)) : undefined;
      return gradeDecision(item, a.selected, marks);
    }
  }
}
