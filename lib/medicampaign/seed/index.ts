/*
 * Seed de MediCampaign: el Plan Maestro ya parseado (plan-maestro.json, generado por scripts/seed-plan-maestro.mts
 * desde docs/plan-maestro.md). Es estático: no se guarda en la base, se lee siempre de acá.
 */

import type { McSeed, McSeedNode, McWeek } from "../types";
import raw from "./plan-maestro.json";
import { getDB } from "@/lib/mock/store";
import { IS_GENERAL } from "@/lib/perfil";
import { weeksFor } from "../weeks-general";

const RAW = raw as unknown as McSeed;

let memo: { key: string; weeks: McWeek[] } | null = null;

/** En el modo general (y en el navegador) las semanas dependen de las materias que rinde; en For her, las del plan. */
function activeWeeks(): McWeek[] {
  if (!IS_GENERAL || typeof window === "undefined") return RAW.weeks;
  const carrera = getDB().profile.carrera;
  const key = JSON.stringify(carrera ?? null);
  if (memo?.key !== key) memo = { key, weeks: weeksFor(RAW.weeks, carrera, new Date().toISOString().slice(0, 10)) };
  return memo.weeks;
}

export const SEED: McSeed = {
  ...RAW,
  get weeks() {
    return activeWeeks();
  },
};

const bySlug = new Map<string, McSeedNode>(SEED.nodes.map((n) => [n.slug, n]));

export function seedNode(slug: string): McSeedNode | undefined {
  return bySlug.get(slug);
}

export function seedWeek(num: number): McWeek | undefined {
  return SEED.weeks.find((w) => w.num === num);
}
