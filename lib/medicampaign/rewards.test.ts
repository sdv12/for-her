import { describe, expect, it } from "vitest";
import { grant } from "./progression";
import { chestTier, claimable, comboBonus, dailyMissions, energyBonusToday, missionRef, rollChest } from "./rewards";
import { emptyCampaign } from "./types";

const DAY = "2026-12-10";
const at = new Date(2026, 11, 10, 15, 0);

describe("premios del día", () => {
  it("el combo suma desde el segundo acierto y tiene tope", () => {
    expect([0, 1, 2, 3, 6, 20].map(comboBonus)).toEqual([0, 0, 2, 4, 10, 10]);
  });

  it("la energía extra cuenta solo la de hoy", () => {
    const c = emptyCampaign();
    grant(c, "pregunta", `rapida:${DAY}:a`, 10, 0, at, 3);
    grant(c, "cofre", `cofre:${DAY}`, 0, 0, at, 10);
    grant(c, "pregunta", "rapida:2026-12-09:b", 10, 0, new Date(2026, 11, 9, 15), 3);
    expect(energyBonusToday(c, DAY)).toBe(13);
  });

  it("el cofre es fijo por día y mejora con la racha", () => {
    expect(rollChest(DAY, 1)).toEqual(rollChest(DAY, 1));
    expect([chestTier(1), chestTier(3), chestTier(7)]).toEqual(["bronce", "plata", "oro"]);
    for (let d = 1; d <= 28; d++) expect(rollChest(`2026-12-${String(d).padStart(2, "0")}`, 9).amount).toBeGreaterThan(0);
  });

  it("las misiones se cumplen con lo de hoy y la cuarta pide reclamar las tres", () => {
    const c = emptyCampaign();
    for (const id of ["a", "b", "c"]) grant(c, "pregunta", `rapida:${DAY}:${id}`, 10, 0, at);
    let m = dailyMissions(c, DAY, 10);
    expect(m.find((x) => x.id === "robot")!.progress).toBe(3);
    expect(claimable(m.find((x) => x.id === "robot")!)).toBe(true);
    expect(claimable(m.find((x) => x.id === "foco")!)).toBe(false);
    grant(c, "desafio", "x", 20, 0, at);
    for (const id of ["robot", "foco", "caso"] as const) grant(c, "mision", missionRef(DAY, id), 1, 0, at);
    m = dailyMissions(c, DAY, 30);
    expect(claimable(m.find((x) => x.id === "todas")!)).toBe(true);
  });
});
