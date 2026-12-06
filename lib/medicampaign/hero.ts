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
