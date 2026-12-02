/*
 * Contenido de prueba de la Semana 4 (seed/semana-4.json): entra por el mismo importador que el JSON de ChatGPT.
 */

import { applyImport } from "./briefing";
import { importSchema } from "./contract";
import week4 from "./seed/semana-4.json";
import type { MedicampaignState } from "./types";

export const TEST_WEEK = 4;

export function hasWeekContent(state: MedicampaignState, week: number): boolean {
  return state.nodes.some((n) => n.kind === "habilidad" && n.week_num === week);
}

export function loadTestWeek(state: MedicampaignState, now: Date = new Date()): void {
  applyImport(state, importSchema.parse(week4), JSON.stringify(week4), {}, now);
}
