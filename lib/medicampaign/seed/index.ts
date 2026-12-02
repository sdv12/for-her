/*
 * Seed de MediCampaign: el Plan Maestro ya parseado (plan-maestro.json, generado por scripts/seed-plan-maestro.mts
 * desde docs/plan-maestro.md). Es estático: no se guarda en la base, se lee siempre de acá.
 */

import type { McSeed, McSeedNode, McWeek } from "../types";
import raw from "./plan-maestro.json";

export const SEED = raw as unknown as McSeed;

const bySlug = new Map<string, McSeedNode>(SEED.nodes.map((n) => [n.slug, n]));

export function seedNode(slug: string): McSeedNode | undefined {
  return bySlug.get(slug);
}

export function seedWeek(num: number): McWeek | undefined {
  return SEED.weeks.find((w) => w.num === num);
}
