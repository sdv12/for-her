/*
 * XP, niveles, rangos, puntos de habilidad y racha. Todo pasa por el libro xp_events (auditable y recalculable).
 * Nada culposo: no se pierde XP ni nivel; la racha tiene comodín automático los domingos y uno extra por semana.
 */

import { addDays, differenceInCalendarDays, parseISO, startOfWeek } from "date-fns";
import { isoDay } from "./calendar";
import type { AttemptResult, McPlayer, MedicampaignState, QuestionType, XpSource } from "./types";

/* ───────────── Curva ───────────── */

/** XP necesaria para pasar del nivel n al n+1. */
export function xpForLevel(n: number): number {
  return Math.round(120 * Math.pow(n, 1.5));
}

/** Nivel y avance dentro del nivel para una XP total. */
export function levelOf(xp: number): { level: number; into: number; need: number } {
  let level = 1;
  let rest = Math.max(0, xp);
  while (rest >= xpForLevel(level)) {
    rest -= xpForLevel(level);
    level++;
  }
  return { level, into: rest, need: xpForLevel(level) };
}

/** Rangos cada 5 niveles. MediQuest usa los primeros nombres de esta misma escala. */
export const RANKS = ["Estudiante", "Interno", "Residente", "Jefe de residentes", "Médico de planta", "Profesor"] as const;

export function rankOf(level: number): (typeof RANKS)[number] {
  return RANKS[Math.min(RANKS.length - 1, Math.floor((level - 1) / 5))];
}

/* ───────────── Recompensas ───────────── */

export const XP_BY_TYPE: Record<Exclude<QuestionType, "oral">, number> = {
  vf: 3,
  opcion_multiple: 5,
  completar: 5,
  ordenar: 8,
  asociar: 8,
  diferenciales: 10,
};

export const XP_ORAL: Record<"flojo" | "aceptable" | "solido", number> = { flojo: 8, aceptable: 15, solido: 20 };

export const REWARDS = {
  lectura: 5,
  desafio: 50,
  conquistaSemana: 250,
  puntosPorNivel: 1,
  puntosBriefing: 3,
  puntosConquista: 2,
} as const;

/**
 * XP de una respuesta. El esfuerzo siempre suma: una cerrada errada da la mitad (redondeada hacia arriba)
 * y una oral floja da 8. Las preguntas reales del banco ("La tomaron") valen doble.
 */
export function xpForAnswer(type: QuestionType, result: AttemptResult, fromBank = false): number {
  let xp: number;
  if (type === "oral") xp = XP_ORAL[result === "solido" ? "solido" : result === "aceptable" ? "aceptable" : "flojo"];
  else {
    const base = XP_BY_TYPE[type];
    const good = result === "ok" || result === "aceptable" || result === "solido";
    xp = good ? base : Math.ceil(base / 2);
  }
  return fromBank ? xp * 2 : xp;
}

/** Autoevaluación sugerida para una oral según el % de puntos clave tildados (<50 / 50–80 / >80). */
export function suggestOral(checked: number, total: number): "flojo" | "aceptable" | "solido" {
  const pct = total > 0 ? (checked / total) * 100 : 0;
  if (pct > 80) return "solido";
  if (pct >= 50) return "aceptable";
  return "flojo";
}

/* ───────────── Libro de XP y puntos ───────────── */

function syncPlayer(p: McPlayer, xpDelta: number, pointsDelta: number): { levelsUp: number } {
  const before = levelOf(p.xp).level;
  p.xp += xpDelta;
  const after = levelOf(p.xp).level;
  const levelsUp = Math.max(0, after - before);
  p.level = after;
  p.skill_points += pointsDelta + levelsUp * REWARDS.puntosPorNivel;
  return { levelsUp };
}

/** Suma XP (y puntos, si corresponde) dejando registro. Devuelve cuántos niveles subió. */
export function grant(state: MedicampaignState, source: XpSource, ref: string, amount: number, points = 0, now: Date = new Date(), energy = 0): { levelsUp: number } {
  const ts = now.toISOString();
  state.xp_events.push({ id: crypto.randomUUID(), source, ref, amount, points, ...(energy ? { energy } : {}), created_at: ts });
  const r = syncPlayer(state.player, amount, points);
  if (r.levelsUp > 0) {
    state.xp_events.push({ id: crypto.randomUUID(), source: "nivel", ref: String(state.player.level), amount: 0, points: r.levelsUp * REWARDS.puntosPorNivel, created_at: ts });
  }
  return r;
}

/** Gasta puntos de habilidad. false si no alcanzan (no cambia nada). */
export function spend(state: MedicampaignState, points: number, ref: string, now: Date = new Date()): boolean {
  if (state.player.skill_points < points) return false;
  state.xp_events.push({ id: crypto.randomUUID(), source: "gasto", ref, amount: 0, points: -points, created_at: now.toISOString() });
  state.player.skill_points -= points;
  return true;
}

/** ¿Ya se dio esta recompensa? (para lo que se paga una sola vez: lectura, briefing, conquista). */
export function granted(state: MedicampaignState, source: XpSource, ref: string): boolean {
  return state.xp_events.some((e) => e.source === source && e.ref === ref);
}

/** Recalcula XP, nivel y puntos desde el libro (los 3 puntos iniciales no están en el libro). */
export function recompute(state: MedicampaignState, initialPoints = 3): Pick<McPlayer, "xp" | "level" | "skill_points"> {
  const xp = state.xp_events.reduce((a, e) => a + e.amount, 0);
  const points = initialPoints + state.xp_events.reduce((a, e) => a + e.points, 0);
  return { xp, level: levelOf(xp).level, skill_points: points };
}

/* ───────────── Racha ───────────── */

/**
 * Registra actividad de hoy. Los domingos sin estudio no cortan la racha (comodín automático);
 * cualquier otro día sin actividad gasta el comodín extra de esa semana, si queda. Si no alcanza, la racha
 * vuelve a 1 (nunca se pierde nada más).
 */
export function touchStreak(p: McPlayer, now: Date = new Date()): void {
  const day = isoDay(now);
  if (p.last_active === day) return;
  if (!p.last_active) {
    p.streak = 1;
    p.last_active = day;
    return;
  }
  const last = parseISO(p.last_active);
  // Comodín extra: uno por semana (se renueva el lunes).
  if (startOfWeek(now, { weekStartsOn: 1 }) > startOfWeek(last, { weekStartsOn: 1 })) p.freezes_left = 1;

  let ok = true;
  const gap = differenceInCalendarDays(now, last);
  for (let i = 1; i < gap; i++) {
    const missed = addDays(last, i);
    if (missed.getDay() === 0) continue;
    if (p.freezes_left > 0) p.freezes_left--;
    else {
      ok = false;
      break;
    }
  }
  p.streak = ok ? p.streak + 1 : 1;
  p.last_active = day;
}
