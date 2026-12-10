import { granted } from "./progression";
import type { MedicampaignState } from "./types";

/*
 * Premios del día, al estilo de los juegos de celular: combo de aciertos, retos extra que cargan energía,
 * cofre diario con premio al azar (mejor con racha) y misiones del día para reclamar. Todo queda en el libro xp_events.
 */

/** Minutos de energía por cada acierto en un reto extra del robot. */
export const ENERGY_PER_EXTRA = 3;

/** XP extra por combo: desde el segundo acierto seguido, +2 por paso, con tope. */
export function comboBonus(combo: number): number {
  return combo >= 2 ? Math.min(10, (combo - 1) * 2) : 0;
}

const dayOf = (iso: string) => new Date(iso).toLocaleDateString("sv");

/** Energía extra ganada hoy (retos y cofre). */
export function energyBonusToday(state: MedicampaignState, dateKey: string): number {
  return state.xp_events.reduce((a, e) => a + (e.energy && dayOf(e.created_at) === dateKey ? e.energy : 0), 0);
}

/* ───────────── Cofre diario ───────────── */

export type ChestTier = "bronce" | "plata" | "oro";
export type ChestPrize = { kind: "xp" | "puntos" | "energia"; amount: number; label: string; rare: boolean };

export const chestRef = (dateKey: string) => `cofre:${dateKey}`;
export const chestTier = (streak: number): ChestTier => (streak >= 7 ? "oro" : streak >= 3 ? "plata" : "bronce");

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const TABLE: Record<ChestTier, Array<{ w: number; prize: ChestPrize }>> = {
  bronce: [
    { w: 45, prize: { kind: "xp", amount: 15, label: "+15 XP", rare: false } },
    { w: 30, prize: { kind: "xp", amount: 25, label: "+25 XP", rare: false } },
    { w: 18, prize: { kind: "energia", amount: 10, label: "+10 de energía", rare: false } },
    { w: 7, prize: { kind: "puntos", amount: 1, label: "+1 punto de habilidad", rare: true } },
  ],
  plata: [
    { w: 40, prize: { kind: "xp", amount: 30, label: "+30 XP", rare: false } },
    { w: 25, prize: { kind: "energia", amount: 15, label: "+15 de energía", rare: false } },
    { w: 20, prize: { kind: "xp", amount: 50, label: "+50 XP", rare: false } },
    { w: 15, prize: { kind: "puntos", amount: 1, label: "+1 punto de habilidad", rare: true } },
  ],
  oro: [
    { w: 35, prize: { kind: "xp", amount: 60, label: "+60 XP", rare: false } },
    { w: 25, prize: { kind: "energia", amount: 20, label: "+20 de energía", rare: false } },
    { w: 25, prize: { kind: "puntos", amount: 1, label: "+1 punto de habilidad", rare: true } },
    { w: 15, prize: { kind: "puntos", amount: 2, label: "+2 puntos de habilidad", rare: true } },
  ],
};

/** El premio del cofre de un día: al azar, pero fijo para esa fecha (recargar no lo cambia). */
export function rollChest(dateKey: string, streak: number): ChestPrize {
  const table = TABLE[chestTier(streak)];
  const total = table.reduce((a, x) => a + x.w, 0);
  let roll = hash(`cofre:${dateKey}`) % total;
  for (const x of table) {
    if (roll < x.w) return x.prize;
    roll -= x.w;
  }
  return table[0].prize;
}

export const chestOpened = (state: MedicampaignState, dateKey: string) => granted(state, "cofre", chestRef(dateKey));

/* ───────────── Misiones del día ───────────── */

export type MissionId = "robot" | "foco" | "caso" | "todas";
export type DailyMission = { id: MissionId; title: string; goal: number; progress: number; reward: string; xp: number; points: number; claimed: boolean };

export const missionRef = (dateKey: string, id: MissionId) => `mision:${dateKey}:${id}`;

export function dailyMissions(state: MedicampaignState, dateKey: string, focusMin: number): DailyMission[] {
  const today = state.xp_events.filter((e) => dayOf(e.created_at) === dateKey);
  const robot = today.filter((e) => e.source === "pregunta" && e.ref.startsWith(`rapida:${dateKey}:`)).length;
  const casos = today.filter((e) => e.source === "desafio" || e.source === "jefe" || e.source === "repaso" || e.source === "lectura").length;
  const base: DailyMission[] = [
    { id: "robot", title: "Respondé 3 preguntas del robot", goal: 3, progress: robot, reward: "+20 XP", xp: 20, points: 0, claimed: false },
    { id: "foco", title: "Hacé 25 minutos de Foco", goal: 25, progress: focusMin, reward: "+25 XP", xp: 25, points: 0, claimed: false },
    { id: "caso", title: "Jugá un caso o un repaso", goal: 1, progress: casos, reward: "+30 XP", xp: 30, points: 0, claimed: false },
  ].map((m) => ({ ...m, id: m.id as MissionId, claimed: granted(state, "mision", missionRef(dateKey, m.id as MissionId)) }));
  const done = base.filter((m) => m.claimed).length;
  return [
    ...base,
    { id: "todas", title: "Reclamá las tres misiones", goal: 3, progress: done, reward: "+1 punto de habilidad", xp: 0, points: 1, claimed: granted(state, "mision", missionRef(dateKey, "todas")) },
  ];
}

export const claimable = (m: DailyMission) => !m.claimed && m.progress >= m.goal;
