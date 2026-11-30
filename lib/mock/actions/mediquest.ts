"use client";

/*
 * Acciones de MediQuest sobre la base local. Tienen la forma de futuras Server Actions: al pasar a un backend
 * se reemplazan estas funciones, no los componentes.
 */

import type { DB, MediquestProgress } from "@/lib/data/types";
import { applyAttempt, type Attempt, type AttemptOutcome } from "@/lib/mediquest/mastery";
import type { MissionState } from "@/lib/mediquest/player";
import { mutate } from "../store";

export const emptyProgress = (): MediquestProgress => ({ mastery: {}, missions: {}, xp: 0 });

/** Progreso actual (vacío si todavía no se jugó nada). */
export function progressOf(db: DB | null): MediquestProgress {
  return db?.mediquest ?? emptyProgress();
}

function ensure(db: DB): MediquestProgress {
  if (!db.mediquest) db.mediquest = emptyProgress();
  return db.mediquest;
}

/** Guarda el estado de una misión (escena, historia clínica, resultados). */
export function saveMission(state: MissionState) {
  mutate((db) => {
    ensure(db).missions[state.mission] = state;
  });
}

/** Aplica un intento corregido al dominio y suma la experiencia ganada. */
export function recordAttempt(attempt: Attempt): AttemptOutcome {
  return mutate((db) => {
    const p = ensure(db);
    const { state, outcome } = applyAttempt(p.mastery, attempt);
    p.mastery = state;
    p.xp += outcome.xp;
    return outcome;
  });
}

/** Vuelve a empezar una misión. El dominio ganado se conserva: lo aprendido no se borra. */
export function resetMission(missionId: string) {
  mutate((db) => {
    delete ensure(db).missions[missionId];
  });
}
