/*
 * Tablero «de subida» del árbol de la semana: se arranca abajo (plataforma de inicio) y se sube fila por fila.
 *   Inicio → Bases (por profundidad de requiere) → Patologías → Clínica → Comunitaria → Otras semanas → Meta.
 * Coordenadas del tablero (antes de la perspectiva): x a la derecha, y hacia abajo; el inicio queda abajo de todo.
 */

import { treeOf } from "./graph";
import type { LayoutEdge, LayoutNode, WeekLayout } from "./layout";
import { ALL_TRUNKS } from "./types";

export const CLIMB_SX = 250; // separación entre nodos de una fila
export const CLIMB_ROW = 230; // separación entre filas
export const CLIMB_MAX_PER_ROW = 4;
const MARGIN_X = 210;
const MARGIN_TOP = 260;
const MARGIN_BOTTOM = 200;

export type ClimbSector = "bases" | "patologias" | "clinica" | "comunitaria" | "otras";
export const SECTOR_LABEL: Record<ClimbSector, string> = { bases: "Bases", patologias: "Patologías", clinica: "Clínica y Terapéutica", comunitaria: "Salud Comunitaria", otras: "Otras semanas" };

export type ClimbRow = { y: number; sector: ClimbSector; first: boolean };
export type ClimbLayout = {
  width: number;
  height: number;
  /** Plataforma de inicio (abajo) y meta (arriba). */
  start: { x: number; y: number };
  goal: { x: number; y: number };
  /** Nodos con x, y = centro de su plataforma. */
  nodes: LayoutNode[];
  rows: ClimbRow[];
  /** Caminos dibujados: requiere sin atajos + inicio → primera fila. */
  paths: Array<{ id: string; source: string; target: string; lit: boolean; edge: LayoutEdge | null }>;
  /** Filas de arriba que llegan a la meta. */
  goalFrom: string[];
};

export const START = "inicio";

function sectorOf(n: LayoutNode): ClimbSector {
  if (n.role === "ghost") return "otras";
  if (n.node.kind === "patologia") return "patologias";
  return (treeOf(n.node) as ClimbSector | null) ?? "clinica";
}

export function climbLayout(layout: WeekLayout): ClimbLayout {
  const order: ClimbSector[] = ["bases", "patologias", "clinica", "comunitaria", "otras"];
  const req = layout.edges.filter((e) => e.kind === "requiere");
  const sectorBySlug = new Map(layout.nodes.map((n) => [n.slug, sectorOf(n)]));

  // Profundidad dentro de su sector (lo que se necesita primero va más abajo).
  const depth = new Map<string, number>();
  const depthOf = (s: string, stack = new Set<string>()): number => {
    if (depth.has(s)) return depth.get(s)!;
    if (stack.has(s)) return 0;
    stack.add(s);
    const pre = req.filter((e) => e.target === s && sectorBySlug.get(e.source) === sectorBySlug.get(s)).map((e) => e.source);
    const d = Math.max(-1, ...pre.map((p) => depthOf(p, stack))) + 1;
    stack.delete(s);
    depth.set(s, d);
    return d;
  };

  // Filas de abajo hacia arriba.
  const groups: Array<{ sector: ClimbSector; items: LayoutNode[] }> = [];
  for (const sector of order) {
    const items = layout.nodes.filter((n) => sectorBySlug.get(n.slug) === sector);
    if (!items.length) continue;
    const byDepth = new Map<number, LayoutNode[]>();
    for (const n of items) {
      const d = sector === "patologias" || sector === "otras" ? 0 : depthOf(n.slug);
      byDepth.set(d, [...(byDepth.get(d) ?? []), n]);
    }
    for (const d of [...byDepth.keys()].sort((a, b) => a - b)) {
      const row = byDepth.get(d)!;
      for (let i = 0; i < row.length; i += CLIMB_MAX_PER_ROW) groups.push({ sector, items: row.slice(i, i + CLIMB_MAX_PER_ROW) });
    }
  }

  const widest = Math.max(1, ...groups.map((g) => g.items.length));
  const width = (widest - 1) * CLIMB_SX + MARGIN_X * 2;
  const cx = width / 2;
  const height = MARGIN_TOP + (groups.length + 1) * CLIMB_ROW + MARGIN_BOTTOM;
  const start = { x: cx, y: height - MARGIN_BOTTOM };

  // Cada fila se ordena por el x promedio de lo que la conecta con las filas ya ubicadas (las líneas suben derechas).
  const placedX = new Map<string, number>([[START, cx]]);
  const trunkRank = (n: LayoutNode) => {
    const i = ALL_TRUNKS.indexOf(n.node.trunk ?? "");
    return i < 0 ? 99 : i;
  };
  const bary = (s: string) => {
    const xs = layout.edges
      .filter((e) => e.source === s || e.target === s)
      .map((e) => placedX.get(e.source === s ? e.target : e.source))
      .filter((x): x is number => x !== undefined);
    return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
  };
  const nodes: LayoutNode[] = [];
  const rows: ClimbRow[] = [];
  groups.forEach((g, r) => {
    const y = start.y - (r + 1) * CLIMB_ROW;
    rows.push({ y, sector: g.sector, first: r === 0 || groups[r - 1].sector !== g.sector });
    const b = new Map(g.items.map((n) => [n.slug, bary(n.slug)]));
    const linked = g.items.filter((n) => b.get(n.slug) !== null).sort((p, q) => b.get(p.slug)! - b.get(q.slug)! || trunkRank(p) - trunkRank(q));
    const loose = g.items.filter((n) => b.get(n.slug) === null).sort((p, q) => trunkRank(p) - trunkRank(q));
    const half = Math.floor(loose.length / 2);
    const items = linked.length ? [...loose.slice(0, half), ...linked, ...loose.slice(half)] : loose;
    items.forEach((n, i) => {
      const x = cx + (i - (items.length - 1) / 2) * CLIMB_SX;
      placedX.set(n.slug, x);
      nodes.push({ ...n, x, y });
    });
  });

  const goal = { x: cx, y: start.y - (groups.length + 1) * CLIMB_ROW };

  // Caminos: requiere sin atajos; el inicio conecta con la primera fila.
  const paths: ClimbLayout["paths"] = [];
  const firstRow = nodes.filter((n) => rows[0] && n.y === rows[0].y);
  for (const n of firstRow) paths.push({ id: `inicio>${n.slug}`, source: START, target: n.slug, lit: n.view.state !== "niebla" && n.view.state !== "bloqueado", edge: null });
  for (const e of req) if (!e.shortcut && placedX.has(e.source) && placedX.has(e.target)) paths.push({ id: e.id, source: e.source, target: e.target, lit: e.lit, edge: e });
  // Nodos a los que no llega ningún camino: se unen con el más cercano de la fila de abajo (se puede caminar hasta todos).
  const reached = new Set(paths.map((p) => p.target));
  rows.forEach((row, r) => {
    if (r === 0) return;
    const below = nodes.filter((n) => n.y === rows[r - 1].y);
    for (const n of nodes.filter((m) => m.y === row.y && !reached.has(m.slug))) {
      const from = below.reduce((a, b) => (Math.abs(b.x - n.x) < Math.abs(a.x - n.x) ? b : a));
      paths.push({ id: `paso:${from.slug}>${n.slug}`, source: from.slug, target: n.slug, lit: false, edge: null });
    }
  });

  const topY = rows.length ? rows[rows.length - 1].y : start.y;
  const goalFrom = nodes.filter((n) => n.y === topY).map((n) => n.slug);

  return { width, height, start, goal, nodes, rows, paths, goalFrom };
}
