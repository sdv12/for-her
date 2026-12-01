/*
 * Reproductor de misiones (blueprint 3.1, 5 y 17).
 *
 * Una misión es una lista de actos con escenas. El estado guarda en qué escena está el jugador, qué datos de la
 * historia clínica descubrió, qué desafíos resolvió y cómo le fue en los debates. Todo es puro: cada función
 * recibe el estado y devuelve uno nuevo, así se puede guardar y retomar en cualquier escena.
 */

import { categorize, premark } from "./grade";
import type { DebateNode, Fact, GradeResult, HCAction, Line, Mission, Scene, Stance, WhyLadder } from "./types";

export type DebateRecord = { round: number; stance: Stance; result: GradeResult; resolved: boolean };

export type MissionState = {
  mission: string;
  /** Índice de acto y de escena actuales. */
  act: number;
  scene: number;
  /** Escenas completadas (ids). */
  done: string[];
  /** Acciones de historia clínica elegidas (ids). */
  asked: string[];
  /** Datos revelados en la historia clínica (ids de Fact). */
  facts: string[];
  /** Resultado de cada desafío resuelto. */
  results: Record<string, GradeResult>;
  /** Pistas usadas por desafío. */
  hints: Record<string, number>;
  debates: Record<string, DebateRecord>;
  /** Hipótesis iniciales del jugador, para la calibración del cierre. */
  hypotheses: Array<{ text: string; confidence: "seguro" | "dudo" | "adivino" }>;
  startedAt: string;
  /** Id de la escena actual: si se agregan escenas o actos antes, la posición se recupera por id. */
  sceneId?: string;
};

export function startMission(mission: Mission, now: Date = new Date()): MissionState {
  if (!mission.acts.length || !mission.acts[0].scenes.length) throw new Error(`La misión ${mission.id} no tiene escenas.`);
  return {
    mission: mission.id,
    act: 0,
    scene: 0,
    done: [],
    asked: [],
    facts: mission.facts.filter((f) => f.section === "motivo").map((f) => f.id),
    results: {},
    hints: {},
    debates: {},
    hypotheses: [],
    startedAt: now.toISOString(),
  };
}

export function currentScene(mission: Mission, st: MissionState): Scene {
  return mission.acts[st.act]?.scenes[st.scene] ?? mission.acts[0].scenes[0];
}

/**
 * Repara un estado guardado si el contenido cambió (se agregaron o quitaron escenas): si la posición ya no existe,
 * lo lleva a la primera escena pendiente.
 */
export function normalizeState(mission: Mission, st: MissionState): MissionState {
  const here = mission.acts[st.act]?.scenes[st.scene];
  const all = flatScenes(mission);
  if (st.sceneId && here?.id !== st.sceneId) {
    const byId = all.find((s) => s.data.id === st.sceneId);
    if (byId) return { ...st, act: byId.act, scene: byId.scene };
  }
  if (here) return st;
  const first = all.find((s) => !st.done.includes(s.data.id)) ?? all[all.length - 1];
  return { ...st, act: first.act, scene: first.scene };
}

/** Datos que se suman a la historia clínica al llegar a una escena (resultados que llegan en un giro). */
function arrive(mission: Mission, st: MissionState): MissionState {
  const scene = currentScene(mission, st);
  if (scene.kind !== "giro" || !scene.reveals?.length) return st;
  const add = scene.reveals.filter((f) => !st.facts.includes(f));
  return add.length ? { ...st, facts: [...st.facts, ...add] } : st;
}

/** Todas las escenas en orden, con su posición. */
export function flatScenes(mission: Mission): Array<{ act: number; scene: number; data: Scene }> {
  return mission.acts.flatMap((a, ai) => a.scenes.map((s, si) => ({ act: ai, scene: si, data: s })));
}

/* ------------------------------------------------------------------ */
/* Requisitos para avanzar                                             */
/* ------------------------------------------------------------------ */

/** Desafíos obligatorios de una escena (incluye los escalones obligatorios de sus escaleras). */
export function mandatoryItems(scene: Scene, ladders: Record<string, WhyLadder>): string[] {
  if (scene.kind === "desafio") return scene.mandatory;
  if (scene.kind === "ronda") return scene.items;
  if (scene.kind === "porque") return scene.ladders.flatMap((id) => ladders[id]?.rungs.filter((r) => r.mandatory).map((r) => r.item) ?? []);
  return [];
}

/** Lo que falta para poder avanzar desde la escena actual. Vacío si se puede avanzar. */
export function blockers(mission: Mission, st: MissionState, ladders: Record<string, WhyLadder>): string[] {
  const scene = currentScene(mission, st);
  const pending = mandatoryItems(scene, ladders).filter((id) => !st.results[id]);
  if (scene.kind === "debate" && !st.debates[scene.debate]?.resolved) pending.push(scene.debate);
  if (scene.kind === "hipotesis" && !st.hypotheses.some((h) => h.text.trim())) pending.push("hipotesis");
  return pending;
}

export function canAdvance(mission: Mission, st: MissionState, ladders: Record<string, WhyLadder>): boolean {
  return blockers(mission, st, ladders).length === 0;
}

/** Avanza a la escena siguiente si no hay bloqueos. En la última escena, queda donde está y la marca hecha. */
export function advance(mission: Mission, st: MissionState, ladders: Record<string, WhyLadder>): MissionState {
  if (!canAdvance(mission, st, ladders)) return st;
  const scene = currentScene(mission, st);
  const done = st.done.includes(scene.id) ? st.done : [...st.done, scene.id];
  const acts = mission.acts;
  if (st.scene + 1 < acts[st.act].scenes.length) return arrive(mission, { ...st, done, scene: st.scene + 1 });
  if (st.act + 1 < acts.length) return arrive(mission, { ...st, done, act: st.act + 1, scene: 0 });
  return { ...st, done };
}

/** Saltar a una escena ya visitada o a la siguiente pendiente (no se puede saltear hacia adelante). */
export function jumpTo(mission: Mission, st: MissionState, sceneId: string): MissionState {
  const all = flatScenes(mission);
  const target = all.findIndex((s) => s.data.id === sceneId);
  if (target < 0) return st;
  const firstPending = all.findIndex((s) => !st.done.includes(s.data.id));
  const limit = firstPending < 0 ? all.length - 1 : firstPending;
  if (target > limit) return st;
  return { ...st, act: all[target].act, scene: all[target].scene };
}

export function isFinished(mission: Mission, st: MissionState): boolean {
  return flatScenes(mission).every((s) => st.done.includes(s.data.id));
}

export function progress(mission: Mission, st: MissionState): { done: number; total: number } {
  const total = flatScenes(mission).length + mission.pendingActs.length;
  return { done: st.done.length, total };
}

/* ------------------------------------------------------------------ */
/* Historia clínica                                                    */
/* ------------------------------------------------------------------ */

/** Elegir una pregunta o maniobra: suma su dato a la historia clínica. */
export function ask(st: MissionState, action: HCAction): MissionState {
  if (st.asked.includes(action.id)) return st;
  const facts = action.reveals && !st.facts.includes(action.reveals) ? [...st.facts, action.reveals] : st.facts;
  return { ...st, asked: [...st.asked, action.id], facts };
}

/** Datos visibles en la historia clínica, en el orden en que se descubrieron. */
export function visibleFacts(mission: Mission, st: MissionState): Fact[] {
  const byId = new Map(mission.facts.map((f) => [f.id, f]));
  return st.facts.map((id) => byId.get(id)).filter((f): f is Fact => !!f);
}

/** Intervenciones de los compañeros si faltan preguntas clave después de cierta cantidad. */
export function nudges(scene: Scene, st: MissionState): Line[] {
  if (scene.kind !== "historia" || !scene.nudges) return [];
  return scene.nudges.filter((n) => st.asked.length >= n.after && !st.asked.includes(n.ifMissing)).map((n) => n.line);
}

/** Guarda las hipótesis iniciales (hasta `max`), sin corregirlas. */
export function setHypotheses(st: MissionState, hypotheses: MissionState["hypotheses"], max = 3): MissionState {
  return { ...st, hypotheses: hypotheses.slice(0, max) };
}

/* ------------------------------------------------------------------ */
/* Desafíos                                                            */
/* ------------------------------------------------------------------ */

export function recordResult(st: MissionState, itemId: string, result: GradeResult): MissionState {
  return { ...st, results: { ...st.results, [itemId]: result } };
}

export function takeHint(st: MissionState, itemId: string): { state: MissionState; level: number } {
  const level = Math.min(5, (st.hints[itemId] ?? 0) + 1);
  return { state: { ...st, hints: { ...st.hints, [itemId]: level } }, level };
}

/* ------------------------------------------------------------------ */
/* Escalera del porqué                                                 */
/* ------------------------------------------------------------------ */

export type RungView = { item: string; mandatory: boolean; status: "resuelto" | "actual" | "bloqueado" };

/** Escalones de una escalera: se resuelven en orden, cada uno se abre al resolver el anterior. */
export function ladderView(ladder: WhyLadder, st: MissionState): RungView[] {
  let open = true;
  return ladder.rungs.map((r) => {
    if (st.results[r.item]) return { ...r, status: "resuelto" as const };
    if (open) {
      open = false;
      return { ...r, status: "actual" as const };
    }
    return { ...r, status: "bloqueado" as const };
  });
}

/* ------------------------------------------------------------------ */
/* Debates (blueprint 5)                                               */
/* ------------------------------------------------------------------ */

/** Posturas aceptables según el estado de verdad de la afirmación. */
export function acceptableStances(truth: DebateNode["truth"]): Stance[] {
  switch (truth) {
    case "correcta":
      return ["acuerdo"];
    case "falsa":
      return ["desacuerdo"];
    case "incompleta":
      return ["desacuerdo", "depende"];
    case "discutible":
      return ["depende"];
  }
}

export type DebateTurn = { lines: Line[]; record: DebateRecord };

/**
 * Evalúa un turno del debate. El argumento se corrige con la rúbrica (asistida por palabras clave si no vienen
 * `marks`). Se resuelve cuando la postura es aceptable y el argumento cubre todos los puntos clave, o cuando en
 * la segunda ronda el tutor explica.
 */
export function debateTurn(node: DebateNode, st: MissionState, stance: Stance, argument: string, marks?: Record<string, boolean>): DebateTurn {
  const prev = st.debates[node.id];
  const round = (prev?.round ?? 0) + 1;
  const result = categorize(node.rubric, marks ?? premark(argument, node.rubric));
  const stanceOk = acceptableStances(node.truth).includes(stance);
  const keyCovered = result.category === "correcta-fundamentada";

  if (stanceOk && keyCovered) return { lines: node.replies.concede, record: { round, stance, result, resolved: true } };
  if (stanceOk) {
    const r: GradeResult = { ...result, category: result.category === "error-conceptual" ? result.category : "correcta-sin-fundamento" };
    if (round >= 2) return { lines: [...node.replies.askWhy, ...node.replies.explain], record: { round, stance, result: r, resolved: true } };
    return { lines: node.replies.askWhy, record: { round, stance, result: r, resolved: false } };
  }
  const wrong: GradeResult = { ...result, category: result.covered?.length ? "incorrecta-razonada" : "incorrecta" };
  if (round >= 2) return { lines: node.replies.explain, record: { round, stance, result: wrong, resolved: true } };
  return { lines: node.replies.challenge, record: { round, stance, result: wrong, resolved: false } };
}

export function recordDebate(st: MissionState, nodeId: string, record: DebateRecord): MissionState {
  return { ...st, debates: { ...st.debates, [nodeId]: record } };
}

/* ------------------------------------------------------------------ */
/* Cierre: calibración                                                 */
/* ------------------------------------------------------------------ */

/**
 * Compara las hipótesis iniciales con el diagnóstico (por expresión). Devuelve si estaba entre las hipótesis y con
 * qué seguridad, para el bonus y la devolución de calibración.
 */
export function calibration(st: MissionState, diagnosisPattern: RegExp): { hit: boolean; confidence: "seguro" | "dudo" | "adivino" | null; count: number } {
  const hit = st.hypotheses.find((h) => diagnosisPattern.test(h.text));
  return { hit: !!hit, confidence: hit?.confidence ?? null, count: st.hypotheses.filter((h) => h.text.trim()).length };
}
