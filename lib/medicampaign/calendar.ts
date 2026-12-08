/*
 * Niebla de guerra semanal: qué semana del Plan Maestro es hoy y cuáles están reveladas.
 * Fechas en hora local ("YYYY-MM-DD"). La semana del plan va de lunes a viernes, pero el sábado y el domingo
 * siguen siendo de esa semana (sábado: repaso y Jefe; domingo: descanso).
 */

import { addDays, format, parseISO } from "date-fns";
import { SEED } from "./seed";
import type { McDaily, McWeek, MedicampaignState } from "./types";

export const ADVANCE_WEEK_COST = 3;

export function isoDay(d: Date): string {
  return format(d, "yyyy-MM-dd");
}

/** Domingo que cierra la semana del plan. */
export function weekEnd(w: McWeek): string {
  return isoDay(addDays(parseISO(w.date_from), 6));
}

export type Today = {
  /** Semana del plan en curso (de lunes a domingo), o null si hoy cae en una pausa o fuera del plan. */
  week: McWeek | null;
  /** Última semana que ya empezó (en la pausa de fin de año, la 6). 0 si el plan no arrancó. */
  lastStarted: number;
  /** En una pausa del plan (entre la 6 y la 7): ninguna semana cuenta como atrasada. */
  paused: boolean;
  /** Próxima semana a revelarse y desde cuándo. */
  next: { num: number; date: string } | null;
};

export function today(now: Date = new Date(), weeks: McWeek[] = SEED.weeks): Today {
  const d = isoDay(now);
  const week = weeks.find((w) => d >= w.date_from && d <= weekEnd(w)) ?? null;
  const started = weeks.filter((w) => w.date_from <= d);
  const lastStarted = started.length ? started[started.length - 1].num : 0;
  const nextW = weeks.find((w) => w.date_from > d) ?? null;
  return {
    week,
    lastStarted,
    paused: !week && lastStarted > 0 && !!nextW,
    next: nextW ? { num: nextW.num, date: nextW.date_from } : null,
  };
}

/** Una semana está revelada si ya empezó o si se adelantó con puntos. */
export function isRevealed(weekNum: number, state: MedicampaignState, now: Date = new Date()): boolean {
  if (weekNum <= today(now).lastStarted) return true;
  return state.week_progress.some((w) => w.week_num === weekNum && w.advanced);
}

/** Semanas reveladas (en orden). */
export function revealedWeeks(state: MedicampaignState, now: Date = new Date()): number[] {
  return SEED.weeks.map((w) => w.num).filter((n) => isRevealed(n, state, now));
}

/** La siguiente semana que se puede adelantar (una por vez, en orden). */
export function nextAdvanceable(state: MedicampaignState, now: Date = new Date()): number | null {
  const shown = revealedWeeks(state, now);
  const last = shown.length ? shown[shown.length - 1] : 0;
  return SEED.weeks.find((w) => w.num > last)?.num ?? null;
}

/** Bloques de mañana y noche del día según la distribución del plan. */
export function dayPlan(now: Date = new Date()): McDaily {
  const idx = (now.getDay() + 6) % 7; // 0 = lunes
  return SEED.daily[idx];
}

export function isSunday(now: Date = new Date()): boolean {
  return now.getDay() === 0;
}
