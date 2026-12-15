/*
 * Briefing semanal: datos para ChatGPT, reparación y validación del JSON, vista previa y fusión.
 *
 * Reglas del import (sección 9 del diseño):
 * - patologia/troncal/eje existen por el seed: el JSON los completa con su slug. Slug desconocido → aviso, y se crea
 *   como N3 solo si se confirma.
 * - habilidad: se crea por slug; si ya existe se fusiona (preguntas nuevas por id, requiere/integra unidos; la ficha
 *   se pisa solo si se confirma).
 * - Referencias a slugs que no existen quedan pendientes y se resuelven cuando aparecen.
 * - Ciclos en requiere: se rompen y se avisa. Siempre se guarda el JSON crudo.
 */

import type { ExamQuestion } from "@/lib/data/types";
import { bankToOral } from "./bank";
import { today } from "./calendar";
import { completeBriefing } from "./challenge";
import { importSchema, type ImportJson } from "./contract";
import { buildGraph, cycleBreakers } from "./graph";
import { seedNode, seedWeek } from "./seed";
import { FACETS, type Dfdct, type EjeCode, type Facet, type McQuestion, type MedicampaignState } from "./types";

const PRIORITY_EMOJI = { roja: "🔴", amarilla: "🟡", verde: "🟢" } as const;

/* ───────────── Datos para ChatGPT ───────────── */

function fmtRange(from: string, to: string): string {
  const m = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const [y, m1, d1] = from.split("-").map(Number);
  const [, m2, d2] = to.split("-").map(Number);
  const dd = (n: number) => String(n).padStart(2, "0");
  return m1 === m2 ? `${dd(d1)}–${dd(d2)} ${m[m1 - 1]} ${y}` : `${dd(d1)} ${m[m1 - 1]}–${dd(d2)} ${m[m2 - 1]} ${y}`;
}

/** Bloque que se pega en [DATOS DE LA SEMANA] de la plantilla. */
export function chatgptData(state: MedicampaignState, weekNum: number): string {
  const w = seedWeek(weekNum);
  if (!w) return "";
  const g = buildGraph(state);
  const lines = [
    `SEMANA ${w.num} · ${fmtRange(w.date_from, w.date_to)} · FASE ${w.phase_num} · Eje ${w.eje_codes.join("+") || "—"} · ${w.title} · ${w.priority}`,
    "TEMAS TRONCALES:",
    ...w.troncales.map((t) => `${PRIORITY_EMOJI[t.prioridad]} ${t.texto}`),
    "PATOLOGÍAS (slug: nombre):",
    ...w.patologias.map((s) => `${s}: ${seedNode(s)?.title ?? s}`),
    `MATERIAS ACTIVAS: ${w.materias_activas.join(" · ")}`,
    `DFDCT EJEMPLO: ${w.dfdct_example}`,
    "NODOS EXISTENTES (slug: título):",
  ];
  // Habilidades ya importadas + patologías de las semanas ya reveladas (para que "integra" use slugs reales).
  const shown = new Set(w.patologias);
  const existing = [...g.nodes.values()].filter((n) => n.kind === "habilidad" || (n.kind === "patologia" && n.week_num !== null && n.week_num <= Math.max(weekNum, today().lastStarted) && !shown.has(n.slug)));
  lines.push(...(existing.length ? existing.map((n) => `${n.slug}: ${n.title}`) : ["(ninguno todavía)"]));
  return lines.join("\n");
}

/* ───────────── Reparar y validar ───────────── */

/** Reparación tolerante: saca fences de markdown y texto alrededor, comillas tipográficas y comas finales. */
export function repairJson(text: string): string {
  let s = text.replace(/```(?:json)?/gi, "").trim();
  const a = s.indexOf("{");
  const b = s.lastIndexOf("}");
  if (a >= 0 && b > a) s = s.slice(a, b + 1);
  s = s.replace(/[“”]/g, '"').replace(/,\s*([}\]])/g, "$1");
  return s;
}

export type ParseResult = { ok: true; data: ImportJson; raw: string } | { ok: false; errors: string[] };

export function parseImport(text: string): ParseResult {
  const raw = repairJson(text);
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (e) {
    return { ok: false, errors: [`No es un JSON válido: ${(e as Error).message}. Pedile a la IA: CORREGÍ: y pegale este error.`] };
  }
  const r = importSchema.safeParse(json);
  if (r.success) return { ok: true, data: r.data, raw };
  const nodos = (json as { nodos?: Array<{ slug?: string }> })?.nodos;
  const errors = r.error.issues.slice(0, 20).map((i) => {
    const path = i.path
      .map((p, k) => (i.path[k - 1] === "nodos" && typeof p === "number" && nodos?.[p]?.slug ? `"${nodos[p].slug}"` : typeof p === "number" ? `[${p + 1}]` : String(p)))
      .join(" › ");
    return `${path || "raíz"}: ${i.message}`;
  });
  if (r.error.issues.length > 20) errors.push(`…y ${r.error.issues.length - 20} errores más.`);
  return { ok: false, errors };
}

/* ───────────── Vista previa ───────────── */

export type ImportPreview = {
  week: number;
  part: string;
  nodesNew: string[];
  nodesMerged: string[];
  /** Patologías con slug que no está en el seed ni en la campaña. */
  unknownPatologias: string[];
  /** Habilidades existentes cuya ficha cambiaría si se confirma. */
  fichasChanged: string[];
  questionsNew: number;
  questionsSkipped: number;
  byTrunk: Record<string, number>;
  byFacet: Partial<Record<Facet | "sin faceta", number>>;
  warnings: string[];
};

function known(state: MedicampaignState, slug: string): boolean {
  return !!seedNode(slug) || state.nodes.some((n) => n.slug === slug);
}

export function previewImport(state: MedicampaignState, data: ImportJson): ImportPreview {
  const p: ImportPreview = {
    week: data.semana.numero,
    part: `${data.parte.numero} de ${data.parte.total}${data.parte.bloque ? ` · ${data.parte.bloque}` : ""}`,
    nodesNew: [],
    nodesMerged: [],
    unknownPatologias: [],
    fichasChanged: [],
    questionsNew: 0,
    questionsSkipped: 0,
    byTrunk: {},
    byFacet: {},
    warnings: [],
  };
  const inFile = new Set(data.nodos.map((n) => n.slug));
  const existingQ = new Set(state.questions.map((q) => q.ext_id));
  const seenQ = new Set<string>();
  const dupIds: string[] = [];
  const week = seedWeek(data.semana.numero);
  if (week && !week.eje_codes.includes(data.semana.eje as EjeCode) && week.eje_codes.length) p.warnings.push(`La semana ${week.num} es del eje ${week.eje_codes.join("+")}, pero el JSON dice ${data.semana.eje}.`);

  for (const n of data.nodos) {
    const exists = known(state, n.slug);
    if (n.tipo === "patologia") {
      if (!exists) p.unknownPatologias.push(n.slug);
      else p.nodesMerged.push(n.slug);
    } else {
      const cur = state.nodes.find((x) => x.slug === n.slug);
      if (cur) {
        p.nodesMerged.push(n.slug);
        if (cur.ficha && JSON.stringify(cur.ficha) !== JSON.stringify(n.ficha)) p.fichasChanged.push(n.slug);
      } else if (seedNode(n.slug)) p.warnings.push(`"${n.slug}" ya es un nodo del plan (${seedNode(n.slug)!.kind}): no se puede usar como habilidad.`);
      else p.nodesNew.push(n.slug);
    }
    for (const r of [...("requiere" in n ? n.requiere : []), ...("integra" in n ? n.integra : [])]) {
      if (!known(state, r) && !inFile.has(r)) p.warnings.push(`"${n.slug}" apunta a "${r}", que todavía no existe: queda pendiente.`);
    }
    const noFacet = n.tipo === "patologia" ? n.preguntas.filter((q) => !q.faceta).length : 0;
    if (noFacet) p.warnings.push(`"${n.slug}" trae ${noFacet} ${noFacet === 1 ? "pregunta" : "preguntas"} sin faceta: no cuentan para dominar la patología.`);
    for (const q of n.preguntas) {
      if (existingQ.has(q.id) || seenQ.has(q.id)) {
        p.questionsSkipped++;
        dupIds.push(q.id);
        continue;
      }
      seenQ.add(q.id);
      p.questionsNew++;
      p.byTrunk[q.tronco] = (p.byTrunk[q.tronco] ?? 0) + 1;
      const f = q.faceta ?? "sin faceta";
      p.byFacet[f] = (p.byFacet[f] ?? 0) + 1;
    }
  }
  if (dupIds.length) p.warnings.push(`${dupIds.length} ${dupIds.length === 1 ? "pregunta tiene un id que ya existe" : "preguntas tienen ids que ya existen"} (${dupIds.slice(0, 3).join(", ")}${dupIds.length > 3 ? "…" : ""}): no se importan. Si son nuevas, pedile a la IA ids con la parte ("-p2-q1").`);
  // Ciclos: se simulan sobre las aristas que quedarían.
  const edges = [...state.edges, ...data.nodos.flatMap((n) => ("requiere" in n ? n.requiere : []).map((to) => ({ from_slug: n.slug, to_slug: to, kind: "requiere" as const, pending: false })))];
  for (const e of cycleBreakers(edges)) p.warnings.push(`Ciclo en "requiere": se corta ${e.from_slug} → ${e.to_slug}.`);
  return p;
}

/* ───────────── Fusión ───────────── */

export type ApplyOptions = {
  updateFichas?: boolean;
  createUnknown?: boolean;
  /** Preguntas reales del banco confirmadas en la vista previa: se suman como orales del nodo. */
  bank?: Array<{ question: ExamQuestion; node: string }>;
  /** Contenido incluido en la app: se anota el archivo y no se guarda el JSON crudo (ocupa lugar y ya está en el archivo). */
  bundle?: { path: string; hash: string };
};
export type ApplyResult = { report: ImportPreview; briefingPoints: boolean };

export function applyImport(state: MedicampaignState, data: ImportJson, raw: string, opts: ApplyOptions = {}, now: Date = new Date()): ApplyResult {
  const report = previewImport(state, data);
  const ts = now.toISOString();
  const week = data.semana.numero;
  const eje = data.semana.eje as EjeCode;
  const addEdge = (from: string, to: string, kind: "requiere" | "integra") => {
    if (from === to || state.edges.some((e) => e.from_slug === from && e.to_slug === to && e.kind === kind)) return;
    state.edges.push({ from_slug: from, to_slug: to, kind, pending: false });
  };

  for (const n of data.nodos) {
    let node = state.nodes.find((x) => x.slug === n.slug);
    if (n.tipo === "habilidad") {
      if (seedNode(n.slug)) continue;
      if (!node) {
        node = { slug: n.slug, kind: "habilidad", title: n.titulo, tree: null, trunk: n.tronco, eje_code: eje, week_num: week, level: null, priority: null, is_nucleo: false, patologias: [], ficha: n.ficha, dfdct: null, caso: null, created_by_import: true, created_at: ts, updated_at: ts };
        state.nodes.push(node);
      } else if (opts.updateFichas) {
        node.ficha = n.ficha;
        node.title = n.titulo;
      }
      node.patologias = [...new Set([...node.patologias, ...n.patologias])];
      node.updated_at = ts;
    } else {
      const seed = seedNode(n.slug);
      if (!seed && !node && !opts.createUnknown) continue;
      if (!node) {
        node = { slug: n.slug, kind: "patologia", title: seed?.title ?? n.titulo ?? n.slug, tree: null, trunk: null, eje_code: seed?.eje_code ?? eje, week_num: seed?.week_num ?? week, level: seed?.level ?? 3, priority: seed?.priority ?? "verde", is_nucleo: seed?.is_nucleo ?? false, patologias: [], ficha: null, dfdct: null, caso: null, created_by_import: !seed, created_at: ts, updated_at: ts };
        state.nodes.push(node);
      }
      const merged: Partial<Dfdct> = { ...(node.dfdct ?? {}) };
      for (const f of FACETS) {
        const c = n.dfdct[f];
        if (c && (!merged[f] || opts.updateFichas)) merged[f] = c;
      }
      node.dfdct = merged;
      if (n.caso_breve && (!node.caso || opts.updateFichas)) node.caso = n.caso_breve;
      node.updated_at = ts;
    }
    for (const r of n.requiere) addEdge(n.slug, r, "requiere");
    for (const r of n.integra) addEdge(n.slug, r, "integra");
    for (const q of n.preguntas) {
      if (state.questions.some((x) => x.ext_id === q.id)) continue;
      const { id, tronco, faceta, prioridad, dificultad, explicacion, tipo, ...rest } = q;
      state.questions.push({ ext_id: id, node_slug: n.slug, trunk: tronco, facet: faceta, priority: prioridad, difficulty: dificultad, explicacion, source: "gpt", bank_question_id: null, payload: { type: tipo, ...rest } as McQuestion["payload"] });
    }
  }

  for (const { question, node } of opts.bank ?? []) {
    const n = state.nodes.find((x) => x.slug === node) ?? seedNode(node);
    if (!n || state.questions.some((q) => q.bank_question_id === question.id && q.node_slug === node)) continue;
    const oral = bankToOral(question, node, n.trunk);
    if (state.questions.some((q) => q.ext_id === oral.ext_id)) oral.ext_id = `${oral.ext_id}-${node}`;
    state.questions.push(oral);
  }

  // Pendientes: se marcan (o se resuelven si el destino ya apareció). Ciclos: se cortan.
  for (const e of state.edges) e.pending = !known(state, e.to_slug);
  for (const b of cycleBreakers(state.edges.filter((e) => !e.pending))) {
    state.edges = state.edges.filter((e) => !(e.kind === "requiere" && e.from_slug === b.from_slug && e.to_slug === b.to_slug));
  }

  state.imports.push({ id: crypto.randomUUID(), week_num: week, part: data.parte.numero, total_parts: data.parte.total, raw: opts.bundle ? "" : raw, ...(opts.bundle ? { bundle: opts.bundle.path, bundle_hash: opts.bundle.hash } : {}), status: "aplicado", report: { nodes_new: report.nodesNew, nodes_merged: report.nodesMerged, questions_new: report.questionsNew, questions_skipped: report.questionsSkipped, warnings: report.warnings }, created_at: ts });
  const briefingPoints = completeBriefing(state, week, now);
  return { report, briefingPoints };
}

/** Partes ya importadas de una semana ("1 de 3", "2 de 3"…). */
export function importedParts(state: MedicampaignState, week: number): Array<{ part: number; total: number; at: string }> {
  const seen = new Set<number>();
  return state.imports
    .filter((i) => i.week_num === week && i.status === "aplicado")
    .filter((i) => !seen.has(i.part) && !!seen.add(i.part))
    .map((i) => ({ part: i.part, total: i.total_parts, at: i.created_at }));
}

