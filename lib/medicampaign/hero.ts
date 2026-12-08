/*
 * El personaje (PJ): es el mismo de MediQuest (Sergio, con su retrato). Acá se define cómo se ve como ficha de rol:
 * marco por rango, equipo que se desbloquea, tamaño por nivel y dónde está parado en el árbol.
 */

import type { LayoutNode } from "./layout";
import { RANKS, rankOf } from "./progression";
import type { McNodeProgress, McPlayer } from "./types";

export type Portrait = { id: string; label: string; src: string };

/** Retratos de la galería de avatares (public/avatares). El tuyo es Sergio. */
export const PORTRAITS: Portrait[] = [
  { id: "sergio", label: "Sergio", src: "/avatares/sergio.webp" },
  { id: "mateo", label: "Mateo", src: "/avatares/mateo.webp" },
  { id: "camila", label: "Camila", src: "/avatares/camila.webp" },
  { id: "valentina", label: "Valentina", src: "/avatares/valentina.webp" },
  { id: "lucas", label: "Lucas", src: "/avatares/lucas.webp" },
  { id: "lucia", label: "Lucía", src: "/avatares/lucia.webp" },
];

export const DEFAULT_NAME = "Sergio";

export function portraitOf(id: string): Portrait {
  return PORTRAITS.find((p) => p.id === id) ?? PORTRAITS[0];
}

/** Nombre y retrato efectivos: si nunca se tocó, es Sergio (el personaje de MediQuest). */
export function identity(p: Pick<McPlayer, "name" | "avatar">): { name: string; portrait: Portrait } {
  return { name: p.name.trim() || DEFAULT_NAME, portrait: portraitOf(p.avatar) };
}

export function rankIndex(level: number): number {
  return RANKS.indexOf(rankOf(level));
}

/** Material del marco por rango, como en los juegos de rol. */
export const FRAMES = [
  { name: "Bronce", from: "#7a4a24", via: "#d08a4e", to: "#6b3d1c", glow: "rgb(208 138 78 / 0.45)" },
  { name: "Plata", from: "#7d8796", via: "#eef2f7", to: "#6b7584", glow: "rgb(220 228 240 / 0.45)" },
  { name: "Oro", from: "#9a6b12", via: "#ffe08a", to: "#8a5c08", glow: "rgb(255 210 90 / 0.55)" },
  { name: "Esmeralda", from: "#0d6b4c", via: "#6ef0bd", to: "#0a573d", glow: "rgb(90 230 170 / 0.5)" },
  { name: "Zafiro", from: "#1c3f9e", via: "#8fb4ff", to: "#162f78", glow: "rgb(120 160 255 / 0.55)" },
  { name: "Legendario", from: "#7a2fb8", via: "#ffb84d", to: "#c2305a", glow: "rgb(255 160 80 / 0.6)" },
] as const;

export function frameOf(level: number) {
  return FRAMES[rankIndex(level)];
}

/** Equipo que se gana al subir de rango (cada 5 niveles). */
export const EQUIPMENT = [
  { id: "mochila", label: "Mochila de apuntes", rank: 0, desc: "Para empezar la campaña." },
  { id: "guardapolvo", label: "Guardapolvo", rank: 1, desc: "Ya pisás la guardia." },
  { id: "estetoscopio", label: "Estetoscopio", rank: 2, desc: "Escuchás lo que otros no." },
  { id: "planilla", label: "Planilla de pase", rank: 3, desc: "Coordinás al equipo." },
  { id: "credencial", label: "Credencial de planta", rank: 4, desc: "Firmás vos." },
  { id: "toga", label: "Toga de profesor", rank: 5, desc: "Enseñás lo que dominás." },
] as const;

/** Crece un poco con cada nivel (de 1 a 1,35 veces). */
export function heroScale(level: number): number {
  return Math.round((1 + Math.min(level - 1, 29) * 0.012) * 100) / 100;
}

/**
 * Dónde está parado: el último nodo de la semana que abrió, dominó o repasó; si todavía no tocó ninguno,
 * el primer nodo disponible (el de más a la izquierda y arriba).
 */
export function heroTarget(nodes: LayoutNode[], progress: Map<string, McNodeProgress>): string | null {
  let best: { slug: string; t: string } | null = null;
  for (const n of nodes) {
    if (n.role === "ghost") continue;
    const p = progress.get(n.slug);
    if (!p) continue;
    const t = [p.opened_at, p.mastered_at ?? "", p.last_review_at ?? ""].sort().at(-1)!;
    if (!best || t > best.t) best = { slug: n.slug, t };
  }
  if (best) return best.slug;
  const first = nodes.filter((n) => n.role !== "ghost" && n.view.state === "disponible").sort((a, b) => a.x - b.x || a.y - b.y)[0];
  return first?.slug ?? nodes.find((n) => n.role !== "ghost")?.slug ?? null;
}

/* ───────────── Escenarios de la pantalla principal (se desbloquean por rango) ───────────── */

export type Scene = { id: string; name: string; rank: number; sky: [string, string, string]; floor: string; kind: "facultad" | "guardia" | "sala" | "pase" | "consultorio" | "aula" };

export const SCENES: Scene[] = [
  { id: "facultad", name: "Aula de la facultad", rank: 0, sky: ["#2a3f7a", "#e58a5c", "#f6c27a"], floor: "#c98a5a", kind: "facultad" },
  { id: "guardia", name: "La guardia", rank: 1, sky: ["#0f2147", "#3b5ba6", "#7fb2e8"], floor: "#8fa3b8", kind: "guardia" },
  { id: "sala", name: "Sala de internación", rank: 2, sky: ["#1d3b5e", "#4c8bb0", "#bfe3ea"], floor: "#a9c4c8", kind: "sala" },
  { id: "pase", name: "Pase de sala", rank: 3, sky: ["#2b2350", "#6a5aa8", "#c8b6ea"], floor: "#9a8fbf", kind: "pase" },
  { id: "consultorio", name: "Tu consultorio", rank: 4, sky: ["#123d3a", "#2f8f7f", "#a9e5cf"], floor: "#7fb8a6", kind: "consultorio" },
  { id: "aula", name: "Aula magna", rank: 5, sky: ["#3a1f4a", "#a8558a", "#f4c96b"], floor: "#b98a5e", kind: "aula" },
];

/** El escenario de hoy: el más alto desbloqueado. */
export function sceneOf(level: number): Scene {
  const r = rankIndex(level);
  return [...SCENES].reverse().find((s) => s.rank <= r) ?? SCENES[0];
}

/** Lo que dice el personaje cuando lo tocás: una perla del Grimorio si hay, si no, una frase de estudio. */
export const HERO_LINES = [
  "Primero la fisiopatología: el resto se deduce.",
  "Definición, mecanismo, consecuencia y conducta. Así se contesta en la mesa.",
  "Tres diferenciales antes de pedir un estudio.",
  "Si no lo podés explicar en voz alta, todavía no lo sabés.",
  "Un repaso a tiempo vale más que tres horas de relectura.",
  "Hoy un nodo. Mañana otro. Así se llega.",
];

/**
 * Camino que recorre el personaje entre dos nodos del árbol, siguiendo las líneas (en cualquier sentido).
 * Incluye origen y destino; si no hay camino, va directo.
 */
export function heroRoute(from: string, to: string, edges: Array<{ source: string; target: string }>): string[] {
  if (from === to) return [from];
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    adj.set(e.source, [...(adj.get(e.source) ?? []), e.target]);
    adj.set(e.target, [...(adj.get(e.target) ?? []), e.source]);
  }
  const prev = new Map<string, string>([[from, from]]);
  const queue = [from];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === to) break;
    for (const n of adj.get(cur) ?? []) {
      if (!prev.has(n)) {
        prev.set(n, cur);
        queue.push(n);
      }
    }
  }
  if (!prev.has(to)) return [from, to];
  const path = [to];
  while (path[0] !== from) path.unshift(prev.get(path[0])!);
  return path;
}
