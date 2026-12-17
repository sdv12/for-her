/*
 * Constructor de misiones de MediQuest: la misión se escribe en un solo archivo y en el orden en que se juega.
 * Cada desafío, debate y escalera se registra solo al usarlo en una escena, así no hay listas que mantener.
 *
 * Formatos de texto (separador "|"):
 *   rúbrica   "Texto del punto|clave1|clave2"      con "+" adelante es un punto deseable
 *   elección  "+Opción correcta|por qué"           "-Opción incorrecta|por qué|error-conceptual"
 *   decisión  "clave|Opción|por qué"               (clave, util, neutro, innecesario, riesgoso)
 *   trampa    "Eslabón falso|por qué|error-conceptual"
 *   diálogo   "vega: texto"
 *   dato      "sección|id|Etiqueta|texto|escalera"
 *   acción    "relevancia|id|Pregunta|respuesta|dato que revela"
 */

import { chain, choice, connect, decision, free, hints, order, pt, ref, rubric, tf } from "./build";
import type { Act, Assessment, Campaign, Concept, ContentCategory, ContentPack, DebateNode, DecisionOption, Fact, FactSection, HCAction, Item, Level, Line, Mission, Rubric, RubricPenalty, Scene, Source, SourceKind, SpeakerId, Truth, WhyLadder } from "./types";
import type { MateriaId } from "@/lib/programa/types";

type As = [concept: string, level: Level];
/** Cola común: cuatro pistas, explicación, fuentes (separadas por espacio) y extras. */
type Tail = { h: [string, string, string, string]; e: string; c: string; d?: 1 | 2 | 3 | 4; v?: string[] };

const cites = (s: string) => s.split(" ").map((x) => ref(x));
const parts = (s: string) => s.split("|").map((x) => x.trim());
const ids = (prefix: string, xs: string[]) => xs.map((label, i) => ({ id: `${prefix}${i + 1}`, label }));

/** "vega: texto" → línea de diálogo. */
const line = (s: string): Line => {
  const i = s.indexOf(": ");
  return { speaker: s.slice(0, i) as SpeakerId, text: s.slice(i + 2) };
};

const toRubric = (points: string[], penalize: RubricPenalty[] = []): Rubric => {
  const all = points.map((p, i) => {
    const nice = p.startsWith("+");
    const [text, ...keywords] = parts(nice ? p.slice(1) : p);
    return { nice, point: pt(`p${i + 1}`, text, ...keywords) };
  });
  return rubric(all.filter((x) => !x.nice).map((x) => x.point), all.filter((x) => x.nice).map((x) => x.point), penalize);
};

export const fuente = (id: string, title: string, author: string, kind: SourceKind, scope: string): Source => ({ id, title, author, kind, scope });

/** Conceptos de una campaña. `mis` es [id, lo que se cree, corrección]. */
export const conceptos =
  (matriz: string) =>
  (
    id: string,
    title: string,
    category: ContentCategory,
    materias: string,
    micro: string,
    c: string,
    x: { mis?: [string, string, string]; verify?: string[]; prereqs?: string[]; related?: Concept["related"]; why?: string; matriz?: string } = {},
  ): Concept => ({
    id,
    title,
    category,
    materias: materias.split(" ") as MateriaId[],
    matriz: x.matriz ?? matriz,
    micro,
    ...(x.why ? { why: x.why } : {}),
    prereqs: x.prereqs ?? [],
    related: x.related ?? [],
    misconceptions: x.mis ? [{ id: x.mis[0], text: x.mis[1], correction: x.mis[2] }] : [],
    citations: cites(c),
    ...(x.verify ? { verify: x.verify } : {}),
  });

export function kit(prefix: string) {
  const items: Item[] = [];
  const debates: DebateNode[] = [];
  const ladders: WhyLadder[] = [];

  const add = (item: Item): string => {
    items.push(item);
    return item.id;
  };
  const base = (id: string, as: As, t: Tail, speaker?: SpeakerId) => ({
    id: `${prefix}-${id}`,
    ...(speaker ? { speaker } : {}),
    assesses: [{ concept: as[0], level: as[1] }] as Assessment[],
    hints: hints(...t.h),
    explanation: t.e,
    difficulty: t.d ?? 2,
    citations: cites(t.c),
    ...(t.v ? { verify: t.v } : {}),
  });

  return {
    /* ---------------- Desafíos (devuelven el id) ---------------- */
    libre: (id: string, sp: SpeakerId, prompt: string, as: As, model: string, points: string[], t: Tail) => add(free({ ...base(id, as, t, sp), prompt, model, rubric: toRubric(points) })),
    vf: (id: string, sp: SpeakerId, statement: string, answer: boolean, as: As, model: string, points: string[], t: Tail) =>
      add(tf({ ...base(id, as, t, sp), prompt: "Verdadero o falso, y justificá.", statement, answer, model, rubric: toRubric(points) })),
    unir: (id: string, sp: SpeakerId, prompt: string, as: As, pairs: Array<[string, string]>, t: Tail) =>
      add(connect({ ...base(id, as, t, sp), prompt, left: ids("a", pairs.map((p) => p[0])), right: ids("b", pairs.map((p) => p[1])), pairs: pairs.map((_, i) => [`a${i + 1}`, `b${i + 1}`]) })),
    elegir: (id: string, sp: SpeakerId, prompt: string, as: As, options: string[], t: Tail) =>
      add(
        choice({
          ...base(id, as, t, sp),
          prompt,
          multiple: options.filter((o) => o.startsWith("+")).length > 1,
          options: options.map((o, i) => {
            const [label, why, misconception] = parts(o.slice(1));
            return { id: `o${i + 1}`, label, correct: o.startsWith("+"), why, ...(misconception ? { misconception } : {}) };
          }),
        }),
      ),
    ordenar: (id: string, sp: SpeakerId, prompt: string, as: As, steps: string[], t: Tail) => add(order({ ...base(id, as, t, sp), prompt, steps: ids("s", steps) })),
    decidir: (id: string, sp: SpeakerId, prompt: string, as: As, options: string[], t: Tail) =>
      add(
        decision({
          ...base(id, as, t, sp),
          prompt,
          options: options.map((o, i) => {
            const [relevance, label, why] = parts(o);
            return { id: `o${i + 1}`, label, relevance: relevance as DecisionOption["relevance"], why };
          }),
        }),
      ),
    cadena: (id: string, prompt: string, as: As, start: string, end: string, links: string[], traps: string[], t: Tail) =>
      add(
        chain({
          ...base(id, as, t),
          prompt,
          start,
          end,
          links: ids("l", links),
          traps: traps.map((x, i) => {
            const [label, why, misconception] = parts(x);
            return { id: `t${i + 1}`, label, why, ...(misconception ? { misconception } : {}) };
          }),
        }),
      ),
    /** Pregunta de la mesa (oral, sin pistas). */
    mesa: (id: string, prompt: string, concept: string, model: string, points: string[], c: string) =>
      add(
        free({
          ...base(id, [concept, 5], { h: ["Ordená la respuesta.", "Definición primero.", "Después el mecanismo.", "Cerrá con la conducta."], e: "Respuesta de oral: definición, mecanismo, consecuencia y conducta.", c, d: 4 }, "vega"),
          long: true,
          prompt,
          model,
          rubric: toRubric(points),
        }),
      ),

    /* ---------------- Escenas ---------------- */
    relato: (id: string, title: string, ...lines: string[]): Scene => ({ id, kind: "relato", title, lines: lines.map(line) }),
    hipotesis: (id: string, prompt: string): Scene => ({ id, kind: "hipotesis", title: "Hipótesis iniciales", prompt, max: 3 }),
    historia: (id: string, title: string, prompt: string, actions: string[], nudge?: { after: number; ifMissing: string; line: string }): Scene => ({
      id,
      kind: "historia",
      title,
      prompt,
      actions: actions.map((a) => {
        const [relevance, aid, label, result, reveals] = parts(a);
        return { id: aid, label, relevance: relevance as HCAction["relevance"], result, ...(reveals ? { reveals } : {}) };
      }),
      ...(nudge ? { nudges: [{ after: nudge.after, ifMissing: nudge.ifMissing, line: line(nudge.line) }] } : {}),
    }),
    giro: (id: string, title: string, reveals: string[], ...lines: string[]): Scene => ({ id, kind: "giro", title, lines: lines.map(line), reveals }),
    desafio: (id: string, title: string, ...its: string[]): Scene => ({ id, kind: "desafio", title, items: its, mandatory: its }),
    ronda: (id: string, title: string, speaker: SpeakerId, intro: string, ...its: string[]): Scene => ({ id, kind: "ronda", title, speaker, intro, items: its }),
    oral: (id: string, intro: string, ...its: string[]): Scene => ({ id, kind: "ronda", title: "Oral con el Dr. Vega", speaker: "vega", intro, exam: true, items: its }),
    cierre: (id: string, title: string): Scene => ({ id, kind: "cierre", title }),
    porque: (id: string, title: string, ladder: { id: string; fact: string; question: string }, item: string): Scene => {
      ladders.push({ ...ladder, rungs: [{ item, mandatory: true }] });
      return { id, kind: "porque", title, ladders: [ladder.id] };
    },
    debate: (
      id: string,
      title: string,
      d: { id: string; sp: SpeakerId; claim: string; truth?: Truth; as: string; points: string[]; /** [texto, palabra clave, error conceptual] */ pen: [string, string, string]; concede: string[]; askWhy: string; challenge: string; explain: string; c: string },
    ): Scene => {
      const did = `${prefix}-${d.id}`;
      debates.push({
        id: did,
        speaker: d.sp,
        claim: d.claim,
        truth: d.truth ?? "falsa",
        assesses: [{ concept: d.as, level: 5 }],
        rubric: toRubric(d.points, [{ id: "pen", text: d.pen[0], keywords: [d.pen[1]], misconception: d.pen[2] }]),
        replies: { concede: d.concede.map(line), askWhy: [line(d.askWhy)], challenge: [line(d.challenge)], explain: [line(`vega: ${d.explain}`)] },
        citations: cites(d.c),
      });
      return { id, kind: "debate", title, debate: did };
    },
    acto: (n: number, title: string, ...scenes: Scene[]): Act => ({ id: `acto-${n}`, n, title, scenes }),

    /* ---------------- Cierre del paquete ---------------- */
    pack: (campaign: Omit<Campaign, "missions">, mission: Omit<Mission, "campaign" | "status" | "prereqs" | "pendingActs" | "facts"> & { facts: string[] }, concepts: Concept[], sources: Source[]): ContentPack => {
      const facts: Fact[] = mission.facts.map((f) => {
        const [section, id, label, text, ladder] = parts(f);
        return { id, section: section as FactSection, label, text, ...(ladder ? { ladder } : {}) };
      });
      const m: Mission = { ...mission, facts, campaign: campaign.id, status: "completa", prereqs: [], pendingActs: [] };
      return { campaign: { ...campaign, missions: [m.id] }, missions: [m], concepts, items, debates, ladders, sources };
    },
  };
}
