/*
 * Grafo de MediCampaign: nodos del seed + nodos importados, aristas y estados derivados.
 *
 * Reglas de desbloqueo (sección 2.3 del diseño):
 * - habilidad de Bases: disponible cuando sus `requiere` están dominados.
 * - patologia: disponible cuando sus habilidades de Bases (las que la nombran en `patologias`) están dominadas.
 * - habilidad de Clínica/Terapéutica o Comunitaria: además pide alguna de sus patologías abierta o dominada.
 * - troncal y eje no se abren: son marcas del mapa.
 * Bloqueado y disponible nunca se guardan: se calculan acá. Un nodo "para repasar" sigue dominado y no bloquea a nadie.
 */

import { isRevealed } from "./calendar";
import { spend } from "./progression";
import { SEED } from "./seed";
import { isDue, METAL_MASTERY } from "./srs";
import { FACETS, treeOfTrunk, type McEdge, type McNode, type McNodeProgress, type MedicampaignState, type Metal, type NodeState, type Tree } from "./types";

export const OPEN_COST = 1;
export const SHORTCUT_COST = 2;

/** Nodo listo para mostrar: seed + lo importado encima. */
export type GNode = Omit<McNode, "created_at" | "updated_at"> & { group?: string; is_block?: boolean };

export function nodesOf(state: MedicampaignState): GNode[] {
  const imported = new Map(state.nodes.map((n) => [n.slug, n]));
  const out: GNode[] = SEED.nodes.map((s) => {
    const imp = imported.get(s.slug);
    imported.delete(s.slug);
    return {
      ...s,
      patologias: imp?.patologias ?? [],
      ficha: imp?.ficha ?? null,
      dfdct: imp?.dfdct ?? null,
      caso: imp?.caso ?? null,
      created_by_import: false,
    };
  });
  for (const n of imported.values()) {
    const { created_at: _c, updated_at: _u, ...rest } = n;
    void _c;
    void _u;
    out.push(rest);
  }
  return out;
}

/** Aristas importadas + las de eje (cada patología con su emblema). */
export function edgesOf(state: MedicampaignState, nodes: GNode[] = nodesOf(state)): McEdge[] {
  const out = [...state.edges];
  for (const n of nodes) {
    if (n.kind === "patologia" && n.eje_code) out.push({ from_slug: n.slug, to_slug: `eje-${n.eje_code.toLowerCase()}`, kind: "eje", pending: false });
  }
  return out;
}

export type Graph = {
  nodes: Map<string, GNode>;
  edges: McEdge[];
  progress: Map<string, McNodeProgress>;
};

export function buildGraph(state: MedicampaignState): Graph {
  const list = nodesOf(state);
  return {
    nodes: new Map(list.map((n) => [n.slug, n])),
    edges: edgesOf(state, list),
    // Copia: un Graph es una foto (unlockedBy compara el antes y el después).
    progress: new Map(state.node_progress.map((p) => [p.node_slug, { ...p, facets_done: [...p.facets_done] }])),
  };
}

export function treeOf(n: GNode): Tree | null {
  return n.tree ?? (n.trunk ? treeOfTrunk(n.trunk) : null);
}

const isOpen = (g: Graph, slug: string) => !!g.progress.get(slug);
const isMastered = (g: Graph, slug: string) => g.progress.get(slug)?.state === "dominado";

/** Lo que falta para que el nodo quede disponible (vacío = disponible). */
export function missingFor(g: Graph, slug: string): string[] {
  const n = g.nodes.get(slug);
  if (!n) return [];
  const missing: string[] = [];
  // requiere explícitos (las aristas pendientes todavía no cuentan).
  for (const e of g.edges) {
    if (e.kind === "requiere" && e.from_slug === slug && !e.pending && g.nodes.has(e.to_slug) && !isMastered(g, e.to_slug)) missing.push(e.to_slug);
  }
  if (n.kind === "patologia") {
    for (const h of g.nodes.values()) {
      if (h.kind === "habilidad" && treeOf(h) === "bases" && h.patologias.includes(slug) && !isMastered(g, h.slug)) missing.push(h.slug);
    }
  }
  if (n.kind === "habilidad" && treeOf(n) !== "bases" && n.patologias.length) {
    const known = n.patologias.filter((p) => g.nodes.has(p));
    if (known.length && !known.some((p) => isOpen(g, p))) missing.push(...known);
  }
  return [...new Set(missing)];
}

export type NodeView = {
  state: NodeState | "niebla";
  metal: Metal | null;
  /** Dominado con repaso vencido: se opaca con el chip "repasar". */
  review: boolean;
  openable: boolean;
  missing: string[];
};

export function weekOf(n: GNode): number | null {
  return n.week_num;
}

export function viewOf(g: Graph, state: MedicampaignState, slug: string, now: Date = new Date()): NodeView {
  const n = g.nodes.get(slug);
  const p = g.progress.get(slug);
  const week = n ? weekOf(n) : null;
  if (!p && week !== null && !isRevealed(week, state, now)) return { state: "niebla", metal: null, review: false, openable: false, missing: [] };
  if (p) return { state: p.state, metal: p.metal, review: isDue(p, now), openable: false, missing: [] };
  const openable = !!n && (n.kind === "habilidad" || n.kind === "patologia");
  const missing = missingFor(g, slug);
  return { state: missing.length ? "bloqueado" : "disponible", metal: null, review: false, openable, missing };
}

export type OpenResult = { ok: true; cost: number; with: "punto" | "atajo" } | { ok: false; reason: "no-existe" | "no-se-abre" | "niebla" | "ya-abierto" | "sin-puntos" };

/** Abre un nodo: 1 punto si está disponible, 2 (atajo) si está bloqueado. Muta el estado. */
export function openNode(state: MedicampaignState, slug: string, now: Date = new Date()): OpenResult {
  const g = buildGraph(state);
  const n = g.nodes.get(slug);
  if (!n) return { ok: false, reason: "no-existe" };
  if (n.kind !== "habilidad" && n.kind !== "patologia") return { ok: false, reason: "no-se-abre" };
  const v = viewOf(g, state, slug, now);
  if (v.state === "niebla") return { ok: false, reason: "niebla" };
  if (v.state === "abierto" || v.state === "dominado") return { ok: false, reason: "ya-abierto" };
  const shortcut = v.state === "bloqueado";
  const cost = shortcut ? SHORTCUT_COST : OPEN_COST;
  if (!spend(state, cost, `abrir:${slug}`, now)) return { ok: false, reason: "sin-puntos" };
  state.node_progress.push({
    node_slug: slug,
    state: "abierto",
    metal: null,
    facets_done: [],
    mastery: 0,
    opened_with: shortcut ? "atajo" : "punto",
    step: 0,
    due_at: null,
    last_review_at: null,
    read_at: null,
    opened_at: now.toISOString(),
  });
  return { ok: true, cost, with: shortcut ? "atajo" : "punto" };
}

/** Hijos que pasaron a disponibles después de dominar `slug` (para el toast "Nueva rama"). */
export function unlockedBy(before: Graph, after: Graph, state: MedicampaignState, now: Date = new Date()): string[] {
  const out: string[] = [];
  for (const slug of after.nodes.keys()) {
    const was = viewOf(before, state, slug, now).state;
    const is = viewOf(after, state, slug, now).state;
    if (was === "bloqueado" && is === "disponible") out.push(slug);
  }
  return out;
}

/* ───────────── Dominio y atributos ───────────── */

/** Dominio 0–100 de un nodo: metal si está dominado; si está abierto, facetas (patologías) o preguntas acertadas. */
export function masteryOf(state: MedicampaignState, slug: string): number {
  const p = state.node_progress.find((x) => x.node_slug === slug);
  if (!p) return 0;
  if (p.state === "dominado") return METAL_MASTERY[p.metal ?? "bronce"];
  const qs = state.questions.filter((q) => q.node_slug === slug);
  if (p.facets_done.length) return Math.round(10 + 40 * (p.facets_done.length / FACETS.length));
  if (!qs.length) return 10;
  const good = new Set(state.attempts.filter((a) => ["ok", "aceptable", "solido"].includes(a.result)).map((a) => a.question_id));
  const hit = qs.filter((q) => good.has(q.ext_id)).length;
  return Math.round(10 + 40 * (hit / qs.length));
}

/** Atributos del PJ: dominio promedio por tronco sobre las habilidades reveladas (lo no abierto cuenta 0). */
export function attributes(state: MedicampaignState, now: Date = new Date()): Record<string, number> {
  const g = buildGraph(state);
  const sums = new Map<string, { total: number; n: number }>();
  for (const n of g.nodes.values()) {
    if (n.kind !== "habilidad" || !n.trunk) continue;
    if (n.week_num !== null && !isRevealed(n.week_num, state, now)) continue;
    const s = sums.get(n.trunk) ?? { total: 0, n: 0 };
    s.total += masteryOf(state, n.slug);
    s.n++;
    sums.set(n.trunk, s);
  }
  return Object.fromEntries([...sums].map(([t, s]) => [t, Math.round(s.total / s.n)]));
}

/* ───────────── Ciclos ───────────── */

/** Detecta ciclos en `requiere` y devuelve las aristas a romper (la que cierra cada ciclo). */
export function cycleBreakers(edges: McEdge[]): McEdge[] {
  const req = edges.filter((e) => e.kind === "requiere");
  const adj = new Map<string, McEdge[]>();
  for (const e of req) adj.set(e.from_slug, [...(adj.get(e.from_slug) ?? []), e]);
  const color = new Map<string, 0 | 1 | 2>();
  const breakers: McEdge[] = [];
  const visit = (u: string) => {
    color.set(u, 1);
    for (const e of adj.get(u) ?? []) {
      const c = color.get(e.to_slug) ?? 0;
      if (c === 1) breakers.push(e);
      else if (c === 0) visit(e.to_slug);
    }
    color.set(u, 2);
  };
  for (const u of adj.keys()) if (!color.get(u)) visit(u);
  return breakers;
}
