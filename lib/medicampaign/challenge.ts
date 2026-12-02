/*
 * Desafío del nodo, dominio por facetas, Jefe de semana y conquistas.
 */

import { ADVANCE_WEEK_COST, nextAdvanceable } from "./calendar";
import { grant, granted, REWARDS, spend } from "./progression";
import { SEED } from "./seed";
import { onMastered } from "./srs";
import { FACETS, type Facet, type McQuestion, type MedicampaignState } from "./types";

export const CHALLENGE_SIZE = 5;
export const CHALLENGE_PASS = 4;
/** Facetas que siempre tienen que estar para dominar una patología. */
export const REQUIRED_FACETS: Facet[] = ["fisiopatologia", "tratamiento"];
export const FACETS_TO_MASTER = 6;
export const BOSS_PHASES = 5;
export const BOSS_PASS = 4;

/** Mezcla determinística (para que los tests no dependan del azar). */
function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Arma un desafío de 5: al menos 2 orales y 1 roja si existen; el resto, mezclado.
 * Si se pasa `facet`, solo usa preguntas de esa faceta (desafío por faceta de las patologías).
 * Ordenado de menor a mayor dificultad.
 */
export function pickChallenge(questions: McQuestion[], opts: { facet?: Facet; rand?: () => number } = {}): McQuestion[] {
  const rand = opts.rand ?? Math.random;
  const pool = shuffle(
    questions.filter((q) => !opts.facet || q.facet === opts.facet),
    rand,
  );
  const picked: McQuestion[] = [];
  const take = (q: McQuestion | undefined) => {
    if (q && !picked.includes(q) && picked.length < CHALLENGE_SIZE) picked.push(q);
  };
  pool.filter((q) => q.payload.type === "oral").slice(0, 2).forEach(take);
  if (!picked.some((q) => q.priority === "roja")) take(pool.find((q) => q.priority === "roja"));
  for (const q of pool) take(q);
  return picked.sort((a, b) => a.difficulty - b.difficulty);
}

/** Aprobó si acertó 4 de 5. Si el nodo tiene menos preguntas, alcanza con errar una como máximo. */
export function challengePassed(results: boolean[]): boolean {
  if (!results.length) return false;
  const need = results.length >= CHALLENGE_SIZE ? CHALLENGE_PASS : Math.max(1, results.length - 1);
  return results.filter(Boolean).length >= need;
}

/** Una patología se domina con 6 de 8 facetas, siempre con Fisiopatología y Tratamiento. */
export function facetsMastered(done: Facet[]): boolean {
  const set = new Set(done);
  return set.size >= FACETS_TO_MASTER && REQUIRED_FACETS.every((f) => set.has(f));
}

export type ChallengeOutcome = { mastered: boolean; xp: number };

/** Aplica un desafío aprobado sobre un nodo abierto (habilidad) o una faceta (patología). */
export function applyChallenge(state: MedicampaignState, slug: string, passed: boolean, facet: Facet | null = null, now: Date = new Date()): ChallengeOutcome {
  const p = state.node_progress.find((x) => x.node_slug === slug);
  if (!p || !passed) return { mastered: false, xp: 0 };
  if (facet) {
    if (!p.facets_done.includes(facet)) p.facets_done = FACETS.filter((f) => f === facet || p.facets_done.includes(f));
    if (p.state === "dominado" || !facetsMastered(p.facets_done)) return { mastered: false, xp: 0 };
  } else if (p.state === "dominado") return { mastered: false, xp: 0 };
  onMastered(p, now);
  p.mastery = 60;
  grant(state, "desafio", slug, REWARDS.desafio, 0, now);
  return { mastered: true, xp: REWARDS.desafio };
}

/* ───────────── Semanas ───────────── */

function weekProgress(state: MedicampaignState, num: number) {
  let w = state.week_progress.find((x) => x.week_num === num);
  if (!w) {
    w = { week_num: num, revealed_at: null, advanced: false, briefing_at: null, boss_attempts: 0, conquered_at: null };
    state.week_progress.push(w);
  }
  return w;
}

/** Briefing del lunes hecho: +3 puntos, una vez por semana. */
export function completeBriefing(state: MedicampaignState, num: number, now: Date = new Date()): boolean {
  const w = weekProgress(state, num);
  if (!w.revealed_at) w.revealed_at = now.toISOString();
  if (granted(state, "briefing", String(num))) return false;
  w.briefing_at = now.toISOString();
  grant(state, "briefing", String(num), 0, REWARDS.puntosBriefing, now);
  return true;
}

/** Adelantar la siguiente semana por 3 puntos. */
export function advanceWeek(state: MedicampaignState, now: Date = new Date()): number | null {
  const n = nextAdvanceable(state, now);
  if (n === null || !spend(state, ADVANCE_WEEK_COST, `adelantar:${n}`, now)) return null;
  const w = weekProgress(state, n);
  w.advanced = true;
  w.revealed_at = now.toISOString();
  return n;
}

export type BossGrade = "flojo" | "aceptable" | "solido";

/** Jefe de semana: 5 fases; se conquista con 4 en Aceptable o Sólido. No aprobar no cuesta nada. */
export function applyBoss(state: MedicampaignState, num: number, phases: BossGrade[], now: Date = new Date()): { conquered: boolean; weak: number[] } {
  const w = weekProgress(state, num);
  w.boss_attempts++;
  const weak = phases.map((g, i) => (g === "flojo" ? i : -1)).filter((i) => i >= 0);
  const passed = phases.length === BOSS_PHASES && phases.filter((g) => g !== "flojo").length >= BOSS_PASS;
  if (!passed) return { conquered: false, weak };
  if (!w.conquered_at) {
    w.conquered_at = now.toISOString();
    grant(state, "conquista", `semana:${num}`, REWARDS.conquistaSemana, REWARDS.puntosConquista, now);
  }
  return { conquered: true, weak };
}

/** Un eje se conquista con todas sus semanas conquistadas y sus patologías nivel 1 dominadas. */
export function ejeConquered(state: MedicampaignState, code: string): boolean {
  const eje = SEED.ejes.find((e) => e.code === code);
  if (!eje) return false;
  const weeks = SEED.weeks.filter((w) => w.eje_codes.includes(eje.code));
  const weeksOk = weeks.length > 0 && weeks.every((w) => state.week_progress.some((p) => p.week_num === w.num && p.conquered_at));
  const patsOk = eje.nivel1.every((s) => state.node_progress.some((p) => p.node_slug === s && p.state === "dominado"));
  return weeksOk && patsOk;
}

/* ───────────── Grimorio ───────────── */

export type GrimorioEntry = { slug: string; title: string; trunk: string | null; perla: string; at: string };

/** Perlas para el oral desbloqueadas: una por habilidad dominada (no se guarda, sale del progreso). */
export function grimorio(state: MedicampaignState): GrimorioEntry[] {
  return state.node_progress
    .filter((p) => p.state === "dominado")
    .map((p) => {
      const n = state.nodes.find((x) => x.slug === p.node_slug);
      return n?.ficha?.perla_oral ? { slug: n.slug, title: n.title, trunk: n.trunk, perla: n.ficha.perla_oral, at: p.last_review_at ?? p.opened_at } : null;
    })
    .filter((x): x is GrimorioEntry => !!x);
}
