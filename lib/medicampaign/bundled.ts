/*
 * Contenido incluido en la app: los JSON de public/contenido/campaign/semana-N/ viajan con cada versión.
 * Al abrir la app se aplican solos los que falten (o los que cambiaron), en cualquier dispositivo y sin
 * tener que pegar ni subir nada. El service worker los guarda para usarlos sin conexión.
 */
import { applyImport, parseImport } from "./briefing";
import type { MedicampaignState } from "./types";

export const CONTENT_INDEX = "/contenido/campaign/index.json";

export type ContentFile = { path: string; week: number; hash: string };
export type ContentIndex = { version: 1; files: ContentFile[] };

/** Archivos del índice que todavía no se aplicaron con ese contenido exacto. */
export function pendingFiles(state: MedicampaignState, index: ContentIndex): ContentFile[] {
  return index.files.filter((f) => !state.imports.some((i) => i.bundle === f.path && i.bundle_hash === f.hash && i.status === "aplicado"));
}

export type BundleResult = { ok: true; week: number; part: number; questions: number } | { ok: false; errors: string[] };

/**
 * Aplica un archivo. Si ya se había aplicado una versión anterior del mismo archivo, se reemplaza su registro
 * y se actualizan las fichas; las preguntas con ids que ya existen no se duplican.
 */
export function applyContentFile(state: MedicampaignState, file: ContentFile, text: string, now: Date = new Date()): BundleResult {
  const r = parseImport(text);
  if (!r.ok) return { ok: false, errors: r.errors };
  const before = state.imports.some((i) => i.bundle === file.path);
  state.imports = state.imports.filter((i) => i.bundle !== file.path);
  const { report } = applyImport(state, r.data, "", { createUnknown: true, updateFichas: before, bundle: { path: file.path, hash: file.hash } }, now);
  return { ok: true, week: report.week, part: r.data.parte.numero, questions: report.questionsNew };
}
