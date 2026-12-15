"use client";

/*
 * Acciones de MediCampaign sobre la base local (db.medicampaign). Misma forma que las de MediQuest:
 * al pasar a un backend se reemplazan estas funciones, no los componentes. Nunca escriben en db.mediquest.
 */

import type { DB } from "@/lib/data/types";
import { applyImport, type ApplyOptions, type ApplyResult } from "@/lib/medicampaign/briefing";
import { applyContentFile, CONTENT_INDEX, pendingFiles, type ContentIndex } from "@/lib/medicampaign/bundled";
import type { ImportJson } from "@/lib/medicampaign/contract";
import { advanceWeek, applyChallenge, challengePassed } from "@/lib/medicampaign/challenge";
import { buildGraph, openNode, unlockedBy, type OpenResult } from "@/lib/medicampaign/graph";
import { loadTestWeek } from "@/lib/medicampaign/load-test";
import { onReview, reviewPassed } from "@/lib/medicampaign/srs";
import { grant, granted, REWARDS, touchStreak, xpForAnswer } from "@/lib/medicampaign/progression";
import { emptyCampaign, type AttemptResult, type Facet, type Metal, type McAttempt, type McLook, type MedicampaignState } from "@/lib/medicampaign/types";
import { norm } from "@/lib/medicampaign/seed/parse";
import { QUICK_XP } from "@/lib/medicampaign/quick";
import { chestOpened, chestRef, claimable, comboBonus, dailyMissions, ENERGY_PER_EXTRA, missionRef, rollChest, type ChestPrize, type MissionId } from "@/lib/medicampaign/rewards";
import { createCard } from "./cards";
import { getDB, mutate, newRow, touch } from "../store";

const getSubjects = () => getDB().subjects;

/** Estado actual (vacío si todavía no se usó MediCampaign). */
export function campaignOf(db: DB | null): MedicampaignState {
  return db?.medicampaign ?? emptyCampaign();
}

/** Asegura el estado dentro de un borrador de mutate. */
export function ensureCampaign(db: DB): MedicampaignState {
  if (!db.medicampaign) db.medicampaign = emptyCampaign();
  return db.medicampaign;
}

/** Aplica una receta sobre el estado de MediCampaign y guarda. */
export function mutateCampaign<T>(recipe: (c: MedicampaignState, db: DB) => T): T {
  return mutate((db) => recipe(ensureCampaign(db), db));
}

/** Borra el progreso y lo importado de MediCampaign. No toca el resto de For her. */
export function resetCampaign() {
  mutate((db) => {
    db.medicampaign = emptyCampaign();
  });
}

/* ───────────── Acciones del árbol ───────────── */


/** Ejecuta un cambio y devuelve qué nodos pasaron de bloqueados a disponibles (para "Nueva rama"). */
function withUnlocks<T>(c: MedicampaignState, change: () => T): { result: T; unlocked: string[] } {
  const before = buildGraph(c);
  const result = change();
  return { result, unlocked: unlockedBy(before, buildGraph(c), c) };
}

/** Abre un nodo con 1 punto (o 2 por atajo). */
export function openCampaignNode(slug: string): { result: OpenResult; unlocked: string[] } {
  return mutateCampaign((c) => withUnlocks(c, () => openNode(c, slug)));
}

/** Cierra un desafío: si aprobó (4 de 5), domina el nodo o la faceta; devuelve XP y ramas nuevas. */
export function finishCampaignChallenge(slug: string, results: boolean[], facet: Facet | null): { passed: boolean; mastered: boolean; xp: number; unlocked: string[] } {
  const passed = challengePassed(results);
  const { result, unlocked } = mutateCampaign((c) => withUnlocks(c, () => applyChallenge(c, slug, passed, facet)));
  return { passed, ...result, unlocked };
}

/** Adelanta la siguiente semana por 3 puntos. Devuelve la semana revelada o null. */
export function advanceCampaignWeek(): number | null {
  return mutateCampaign((c) => advanceWeek(c));
}

/** Carga el contenido de prueba de la Semana 4 (hasta que exista el importador del Briefing). */
export function loadCampaignTestWeek() {
  mutateCampaign((c) => loadTestWeek(c));
}

/** Importa una parte del JSON semanal (ya validado y revisado en la vista previa). */
/** Las preguntas del banco se resuelven acá (están en la base de For her, no en la campaña). */
export function applyCampaignImport(data: ImportJson, raw: string, opts: Omit<ApplyOptions, "bank"> & { bank?: Array<{ bankId: string; node: string }> }): ApplyResult {
  const bank = (opts.bank ?? []).map((b) => ({ question: getDB().exam_questions.find((q) => q.id === b.bankId)!, node: b.node })).filter((b) => b.question);
  return mutateCampaign((c) => applyImport(c, data, raw, { ...opts, bank }));
}

/**
 * Aplica el contenido incluido en la app que falte. Sin conexión usa la copia del service worker;
 * si no hay ninguna, no hace nada y lo intenta la próxima vez.
 */
export async function syncCampaignContent(fetcher: typeof fetch = fetch): Promise<{ weeks: number[]; questions: number; errors: string[] }> {
  const out = { weeks: [] as number[], questions: 0, errors: [] as string[] };
  let index: ContentIndex;
  try {
    const res = await fetcher(CONTENT_INDEX, { cache: "no-cache" });
    if (!res.ok) return out;
    index = (await res.json()) as ContentIndex;
  } catch {
    return out;
  }
  for (const file of pendingFiles(campaignOf(getDB()), index)) {
    let text: string;
    try {
      const res = await fetcher(file.path);
      if (!res.ok) continue;
      text = await res.text();
    } catch {
      continue;
    }
    const r = mutateCampaign((c) => applyContentFile(c, file, text));
    if (r.ok) {
      if (!out.weeks.includes(r.week)) out.weeks.push(r.week);
      out.questions += r.questions;
    } else out.errors.push(`${file.path}: ${r.errors[0]}`);
  }
  return out;
}

/** "Lo leí": +5 XP una sola vez por nodo y cuenta para la racha. Devuelve si dio XP. */
export function markNodeRead(slug: string): boolean {
  return mutateCampaign((c) => {
    const p = c.node_progress.find((x) => x.node_slug === slug);
    if (!p || granted(c, "lectura", slug)) return false;
    p.read_at = new Date().toISOString();
    grant(c, "lectura", slug, REWARDS.lectura);
    touchStreak(c.player);
    return true;
  });
}

/** Pasa un punto clave, una perla o una faceta a Tarjetas. La materia sale del tronco (o Clínica si no hay). */
export function cardFromCampaign(front: string, back: string, trunk: string | null, slug: string): string {
  const subjects = getSubjects();
  const want = norm(trunk ?? "");
  const pick =
    subjects.find((s) => norm(s.name) === want) ??
    (want.startsWith("salud comunitaria") ? subjects.find((s) => norm(s.name).startsWith("salud comunitaria")) : undefined) ??
    subjects.find((s) => norm(s.name) === "clinica") ??
    subjects[0];
  return createCard({ front, back, subject_id: pick?.id ?? "", tags: "MediCampaign" }, { source: "MediCampaign", source_ref: slug });
}

/** Registra una respuesta: intento, XP (el esfuerzo siempre suma; banco doble) y racha. Devuelve la XP ganada. */
export function recordCampaignAnswer(questionId: string, result: AttemptResult, context: McAttempt["context"] = "encuentro", checked: number[] | null = null): { xp: number; levelsUp: number; mistake: boolean } {
  return mutateCampaign((c, db) => {
    const q = c.questions.find((x) => x.ext_id === questionId);
    if (!q) return { xp: 0, levelsUp: 0, mistake: false };
    const xp = xpForAnswer(q.payload.type, result, !!q.bank_question_id);
    const now = new Date();
    c.attempts.push({ id: crypto.randomUUID(), question_id: questionId, result, checked_points: checked, context, xp, created_at: now.toISOString() });
    const { levelsUp } = grant(c, "pregunta", questionId, xp, 0, now);
    touchStreak(c.player, now);

    // Oral floja → Errores de For her, con lo que faltó y link al nodo. Si ya estaba, suma una vez más.
    let mistake = false;
    if (q.payload.type === "oral" && result === "flojo") {
      const missing = q.payload.puntos_clave.filter((_, i) => !(checked ?? []).includes(i));
      const correction = [missing.length ? `Te faltó:\n${missing.map((m) => `• ${m}`).join("\n")}` : "", `Respuesta modelo:\n${q.payload.respuesta_modelo}`].filter(Boolean).join("\n\n");
      const ref = `${q.node_slug}|${q.ext_id}`;
      const existing = db.mistakes.find((m) => m.origin === "medicampaign" && m.origin_ref === ref);
      if (existing) {
        touch(existing).times += 1;
        existing.resolved_at = null;
        existing.correction = correction;
      } else db.mistakes.push({ ...newRow(), text: `Flojo en: ${q.payload.enunciado}`, correction, origin: "medicampaign", origin_ref: ref, times: 1, resolved_at: null });
      mistake = true;
    }
    return { xp, levelsUp, mistake };
  });
}

/** Cierra un repaso: aprobado (2 de 3) a tiempo sube metal; flojo repite el intervalo anterior sin bajar metal. */
export function finishCampaignReview(slug: string, results: boolean[]): { passed: boolean; metal: Metal | null; due: string | null } {
  return mutateCampaign((c) => {
    const p = c.node_progress.find((x) => x.node_slug === slug);
    const passed = reviewPassed(results);
    if (!p) return { passed, metal: null, due: null };
    onReview(p, passed);
    touchStreak(c.player);
    return { passed, metal: p.metal, due: p.due_at };
  });
}

/** Crea o edita el personaje (nombre y avatar). */
export function saveCampaignCharacter(name: string, avatar: string) {
  mutateCampaign((c) => {
    c.player.name = name.trim().slice(0, 30);
    c.player.avatar = avatar;
  });
}

/** Guarda el vestuario elegido en el hub. */
export function saveCampaignLook(look: McLook) {
  mutateCampaign((c) => {
    c.player.look = { outfit: look.outfit, hidden: [...look.hidden] };
  });
}

/** Pregunta rápida del robot: suma XP una sola vez por pregunta y día. */
/** Pregunta del robot. `combo`: aciertos seguidos contando esta; `extra`: es de un reto extra (el acierto carga energía). */
export function answerQuickQuestion(ref: string, ok: boolean, opts: { combo?: number; extra?: boolean } = {}): { xp: number; bonus: number; energy: number; levelsUp: number } {
  return mutateCampaign((c) => {
    if (granted(c, "pregunta", ref)) return { xp: 0, bonus: 0, energy: 0, levelsUp: 0 };
    const bonus = ok ? comboBonus(opts.combo ?? 0) : 0;
    const xp = (ok ? QUICK_XP.ok : QUICK_XP.fail) + bonus;
    const energy = ok && opts.extra ? ENERGY_PER_EXTRA : 0;
    const { levelsUp } = grant(c, "pregunta", ref, xp, 0, new Date(), energy);
    touchStreak(c.player, new Date());
    return { xp, bonus, energy, levelsUp };
  });
}

/** Abre el cofre del día (una vez). Devuelve el premio o null si ya estaba abierto. */
export function openDailyChest(dateKey: string): ChestPrize | null {
  return mutateCampaign((c) => {
    if (chestOpened(c, dateKey)) return null;
    const prize = rollChest(dateKey, c.player.streak);
    grant(c, "cofre", chestRef(dateKey), prize.kind === "xp" ? prize.amount : 0, prize.kind === "puntos" ? prize.amount : 0, new Date(), prize.kind === "energia" ? prize.amount : 0);
    touchStreak(c.player, new Date());
    return prize;
  });
}

/** Reclama una misión del día cumplida. false si no se puede. */
export function claimMission(dateKey: string, id: MissionId, focusMin: number): boolean {
  return mutateCampaign((c) => {
    const m = dailyMissions(c, dateKey, focusMin).find((x) => x.id === id);
    if (!m || !claimable(m)) return false;
    grant(c, "mision", missionRef(dateKey, id), m.xp, m.points);
    return true;
  });
}
