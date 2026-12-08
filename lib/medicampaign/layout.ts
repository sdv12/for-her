/*
 * Layout del árbol de la semana (determinístico, sin librería):
 *   Bases (troncos en columnas) │ Patologías │ Clínica y Terapéutica │ Salud Comunitaria │ Otras semanas (fantasmas)
 * Dentro de cada tronco, los nodos se ordenan por profundidad de `requiere` (lo que se necesita primero va arriba).
 * Las aristas van de izquierda a derecha: requisito → lo que desbloquea.
 */

import { SEED } from "./seed";
import { buildGraph, treeOf, viewOf, type GNode, type Graph, type NodeView } from "./graph";
import { TREE_LABEL, TRUNKS, type MedicampaignState, type Tree } from "./types";

export const COL_W = 215;
export const ROW_H = 170;
export const PAT_ROW = 215;
const GAP = 90;

export type LayoutNode = {
  slug: string;
  /** Centro horizontal de la columna. */
  x: number;
  y: number;
  /** ghost = nodo de otra semana conectado con esta. */
  role: "habilidad" | "patologia" | "ghost";
  node: GNode;
  view: NodeView;
};

export type LayoutEdge = {
  id: string;
  source: string;
  target: string;
  kind: "requiere" | "integra";
  /** Encendida: el requisito ya está dominado (o la patología abierta). */
  lit: boolean;
  /** Atajo: ya se llega de source a target por otro camino de requiere; se dibuja solo al tocar uno de los dos. */
  shortcut?: boolean;
};

export type LayoutLabel = { id: string; text: string; x: number; y: number; kind: "sector" | "trunk"; width: number };

export type WeekLayout = { nodes: LayoutNode[]; edges: LayoutEdge[]; labels: LayoutLabel[]; empty: boolean };

const mastered = (g: Graph, s: string) => g.progress.get(s)?.state === "dominado";
const opened = (g: Graph, s: string) => !!g.progress.get(s);

export function weekLayout(state: MedicampaignState, weekNum: number, now: Date = new Date(), g: Graph = buildGraph(state)): WeekLayout {
  const week = SEED.weeks.find((w) => w.num === weekNum);
  const skills = [...g.nodes.values()].filter((n) => n.kind === "habilidad" && n.week_num === weekNum);
  const patSlugs = [...new Set([...(week?.patologias ?? []), ...[...g.nodes.values()].filter((n) => n.kind === "patologia" && n.week_num === weekNum).map((n) => n.slug)])];
  const pats = patSlugs.map((s) => g.nodes.get(s)).filter((n): n is GNode => !!n);
  const inWeek = new Set([...skills, ...pats].map((n) => n.slug));

  /* Aristas (con los fantasmas que aparezcan). */
  const edges: LayoutEdge[] = [];
  const seen = new Set<string>();
  const ghosts = new Set<string>();
  const add = (source: string, target: string, kind: LayoutEdge["kind"], lit: boolean) => {
    if (source === target || !g.nodes.has(source) || !g.nodes.has(target)) return;
    if (!inWeek.has(source) && !inWeek.has(target)) return;
    const key = kind === "integra" ? [source, target].sort().join("~") : `${source}>${target}`;
    if (seen.has(key)) return;
    seen.add(key);
    for (const s of [source, target]) if (!inWeek.has(s)) ghosts.add(s);
    edges.push({ id: `${kind}:${key}`, source, target, kind, lit });
  };
  for (const e of g.edges) {
    if (e.pending) continue;
    if (e.kind === "requiere") add(e.to_slug, e.from_slug, "requiere", mastered(g, e.to_slug));
    if (e.kind === "integra") add(e.from_slug, e.to_slug, "integra", mastered(g, e.from_slug) && mastered(g, e.to_slug));
  }
  for (const h of skills) {
    const tree = treeOf(h);
    for (const p of h.patologias) {
      if (!g.nodes.has(p)) continue;
      if (tree === "bases") add(h.slug, p, "requiere", mastered(g, h.slug));
      else add(p, h.slug, "requiere", opened(g, p));
    }
  }

  /* Profundidad por requiere dentro de la semana. */
  const depth = new Map<string, number>();
  const prereqs = (s: string) => edges.filter((e) => e.kind === "requiere" && e.target === s && inWeek.has(e.source) && g.nodes.get(e.source)?.kind === "habilidad").map((e) => e.source);
  const depthOf = (s: string, stack: Set<string> = new Set()): number => {
    if (depth.has(s)) return depth.get(s)!;
    if (stack.has(s)) return 0;
    stack.add(s);
    const d = Math.max(-1, ...prereqs(s).map((p) => depthOf(p, stack))) + 1;
    stack.delete(s);
    depth.set(s, d);
    return d;
  };

  /* Columnas. */
  type Col = { x: number; items: GNode[]; role: LayoutNode["role"]; rowH: number };
  const cols: Col[] = [];
  const labels: LayoutLabel[] = [];
  let x = 0;
  const sector = (text: string, x0: number, x1: number) => labels.push({ id: `sector:${text}`, text, x: x0, y: 0, kind: "sector", width: x1 - x0 });

  const treeColumns = (tree: Tree) => {
    const start = x;
    for (const trunk of TRUNKS[tree]) {
      const items = skills.filter((n) => n.trunk === trunk).sort((a, b) => depthOf(a.slug) - depthOf(b.slug) || a.title.localeCompare(b.title));
      if (!items.length) continue;
      labels.push({ id: `trunk:${trunk}`, text: trunk, x, y: 0, kind: "trunk", width: COL_W });
      cols.push({ x: x + COL_W / 2, items, role: "habilidad", rowH: ROW_H });
      x += COL_W;
    }
    // Habilidades con un tronco que no está en la lista: al final de Clínica.
    if (tree === "clinica") {
      const odd = skills.filter((n) => !treeOf(n));
      if (odd.length) {
        labels.push({ id: "trunk:otros", text: "Otras materias", x, y: 0, kind: "trunk", width: COL_W });
        cols.push({ x: x + COL_W / 2, items: odd, role: "habilidad", rowH: ROW_H });
        x += COL_W;
      }
    }
    if (x > start) {
      sector(TREE_LABEL[tree], start, x);
      x += GAP;
    }
  };

  treeColumns("bases");
  if (pats.length) {
    const w = COL_W + 40;
    sector("Patologías", x, x + w);
    cols.push({ x: x + w / 2, items: pats, role: "patologia", rowH: PAT_ROW });
    x += w + GAP;
  }
  treeColumns("clinica");
  treeColumns("comunitaria");
  const ghostNodes = [...ghosts].map((s) => g.nodes.get(s)!).sort((a, b) => (a.week_num ?? 99) - (b.week_num ?? 99) || a.title.localeCompare(b.title));
  if (ghostNodes.length) {
    sector("Otras semanas", x, x + COL_W);
    cols.push({ x: x + COL_W / 2, items: ghostNodes, role: "ghost", rowH: ROW_H });
  }

  /* Filas, centradas en la columna más alta. */
  const TOP = 90;
  const maxH = Math.max(0, ...cols.map((c) => c.items.length * c.rowH));
  const nodes: LayoutNode[] = [];
  // De izquierda a derecha: cada columna se ordena por la altura promedio de lo que la conecta con las columnas ya ubicadas,
  // así las líneas van lo más derechas posible (las habilidades respetan primero la profundidad de requiere).
  const placedY = new Map<string, number>();
  const neighbors = (s: string) => edges.filter((e) => e.source === s || e.target === s).map((e) => (e.source === s ? e.target : e.source));
  const bary = (s: string) => {
    const ys = neighbors(s)
      .map((o) => placedY.get(o))
      .filter((y): y is number => y !== undefined);
    return ys.length ? ys.reduce((a, b) => a + b, 0) / ys.length : null;
  };
  for (const c of cols) {
    const offset = (maxH - c.items.length * c.rowH) / 2;
    const b = new Map(c.items.map((n) => [n.slug, bary(n.slug)]));
    let items = c.items;
    if ([...b.values()].some((v) => v !== null)) {
      if (c.role === "habilidad") {
        items = [...c.items].sort((x, y) => depthOf(x.slug) - depthOf(y.slug) || (b.get(x.slug) ?? Infinity) - (b.get(y.slug) ?? Infinity));
      } else {
        const linked = c.items.filter((n) => b.get(n.slug) !== null).sort((x, y) => b.get(x.slug)! - b.get(y.slug)!);
        const loose = c.items.filter((n) => b.get(n.slug) === null);
        const half = Math.floor(loose.length / 2);
        items = [...loose.slice(0, half), ...linked, ...loose.slice(half)];
      }
    }
    items.forEach((n, i) => {
      const y = TOP + offset + i * c.rowH;
      placedY.set(n.slug, y);
      nodes.push({ slug: n.slug, x: c.x, y, role: c.role, node: n, view: viewOf(g, state, n.slug, now) });
    });
  }

  markShortcuts(edges);
  return { nodes, edges, labels, empty: skills.length === 0 };
}

/** Reducción transitiva: marca como atajo cada requiere A→B si B ya se alcanza desde A por un camino más largo. */
export function markShortcuts(edges: LayoutEdge[]): void {
  const req = edges.filter((e) => e.kind === "requiere");
  const out = new Map<string, string[]>();
  for (const e of req) out.set(e.source, [...(out.get(e.source) ?? []), e.target]);
  const reachesAvoiding = (from: string, to: string, skip: LayoutEdge) => {
    const seen = new Set<string>([from]);
    const stack = (out.get(from) ?? []).filter((t) => t !== skip.target);
    while (stack.length) {
      const n = stack.pop()!;
      if (n === to) return true;
      if (seen.has(n)) continue;
      seen.add(n);
      stack.push(...(out.get(n) ?? []));
    }
    return false;
  };
  for (const e of req) e.shortcut = reachesAvoiding(e.source, e.target, e);
}
