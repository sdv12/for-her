"use client";

import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import type { LayoutNode } from "@/lib/medicampaign/layout";
import { FACET_LABEL, FACETS, type Facet, type Metal } from "@/lib/medicampaign/types";

/* Paleta del juego (siempre sobre azul marino, en los dos temas). */
export const GOLD = "#e7b54a";
export const LOCKED = "#5b6b86";
export const METAL_COLOR: Record<Metal, string> = { bronce: "#c07a45", plata: "#cfd6e0", oro: "#f0c24b", diamante: "#9be7ff" };
export const METAL_LABEL: Record<Metal, string> = { bronce: "Bronce", plata: "Plata", oro: "Oro", diamante: "Diamante" };

export const TRUNK_SHORT: Record<string, string> = {
  Anatomía: "An",
  Fisiología: "Fi",
  Histología: "Hi",
  Bioquímica: "Bq",
  Patología: "Pa",
  "Clínica médica": "Cl",
  Semiología: "Se",
  Infectología: "In",
  "Farmacología I": "F1",
  "Farmacología II": "F2",
  Cirugía: "Ci",
  Traumatología: "Tr",
  Pediatría: "Pe",
  Ginecología: "Gi",
  Dermatología: "De",
  Oftalmología: "Of",
  Neurología: "Ne",
  "Salud mental": "SM",
  "Salud Comunitaria I": "C1",
  "Salud Comunitaria II": "C2",
  "Salud Comunitaria III": "C3",
};

export type McNodeData = LayoutNode & { lane: string; selected: boolean; mastery: number; facetsDone: Facet[]; facetsWithContent: Facet[]; weekLabel: string | null };
/* Color de cada materia en el tablero. */
const LANE_PALETTE = ["#4f9dff", "#2fd3b8", "#ffb534", "#b98bff", "#ff7aa8", "#7bd84f", "#ff8a4c", "#5fd0ff"];
export const PATHOLOGY_LANE = "#ffc24a";
export const GHOST_LANE = "#7d8fb3";
export function laneColor(trunk: string | null | undefined, order: readonly string[]): string {
  const i = trunk ? order.indexOf(trunk) : -1;
  return i < 0 ? GHOST_LANE : LANE_PALETTE[i % LANE_PALETTE.length];
}

export const PATHOLOGY_SIZE: Record<number, number> = { 1: 104, 2: 92, 3: 80 };

const STATE_LABEL = { niebla: "en niebla", bloqueado: "bloqueado", disponible: "disponible", abierto: "abierto", dominado: "dominado" } as const;

export function ariaFor(d: McNodeData): string {
  const parts = [d.node.title, STATE_LABEL[d.view.state]];
  if (d.view.metal) parts.push(METAL_LABEL[d.view.metal]);
  if (d.view.review) parts.push("para repasar");
  if (d.view.state === "disponible" && d.view.openable) parts.push("abrir cuesta 1 punto");
  if (d.view.state === "bloqueado" && d.view.openable) parts.push("atajo por 2 puntos");
  if (d.role === "ghost" && d.weekLabel) parts.push(d.weekLabel);
  return parts.join(", ");
}

/** Anillo de progreso (habilidad abierta). */
function ProgressRing({ size, pct, color }: { size: number; pct: number; color: string }) {
  const r = size / 2 - 3;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="absolute -rotate-90" aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(10 21 48 / 0.25)" strokeWidth={4} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={4} strokeDasharray={`${(pct / 100) * c} ${c}`} strokeLinecap="round" />
    </svg>
  );
}

/** Anillo de 8 segmentos DFDCT: dorado = faceta dominada; claro = tiene contenido; oscuro = vacío. */
export function DfdctRing({ size, done, withContent, className, onSegment, active, light = false }: { size: number; done: Facet[]; withContent: Facet[]; className?: string; onSegment?: (f: Facet) => void; active?: Facet | null; light?: boolean }) {
  const r = size / 2 - 4;
  const cx = size / 2;
  const seg = (2 * Math.PI) / FACETS.length;
  const gap = 0.09;
  const arc = (i: number) => {
    const a0 = i * seg - Math.PI / 2 + gap / 2;
    const a1 = (i + 1) * seg - Math.PI / 2 - gap / 2;
    const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cx + r * Math.sin(a)).toFixed(2)}`;
    return `M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}`;
  };
  return (
    <svg width={size} height={size} className={cn("absolute inset-0", className)} aria-hidden={!onSegment}>
      {FACETS.map((f, i) => (
        <path
          key={f}
          d={arc(i)}
          fill="none"
          strokeWidth={onSegment ? 12 : 6}
          strokeLinecap="round"
          stroke={done.includes(f) ? (light ? "#f5a425" : GOLD) : active === f ? (light ? "#3b82f6" : "#93c0ff") : withContent.includes(f) ? (light ? "#5b6475" : "#4d6390") : light ? "#c3d0dc" : "#26365a"}
          opacity={active && active !== f ? 0.6 : 1}
          {...(onSegment && {
            role: "button",
            tabIndex: 0,
            "aria-label": FACET_LABEL[f],
            className: "cursor-pointer outline-none focus-visible:opacity-70",
            onClick: () => onSegment(f),
            onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSegment(f)),
          })}
        />
      ))}
    </svg>
  );
}

/* Estilo juego: botón grueso con borde tinta y sombra abajo, color por estado. */
const INK = "#0a1530";

export function Disc({ d, size }: { d: McNodeData; size: number }) {
  const { view } = d;
  const metal = view.metal ? METAL_COLOR[view.metal] : null;
  const fog = view.state === "niebla";
  const locked = view.state === "bloqueado";
  const available = view.state === "disponible";
  const open = view.state === "abierto";
  const mastered = view.state === "dominado";
  const ghost = d.role === "ghost";
  const isPat = d.node.kind === "patologia";
  const background = fog
    ? "#26365a"
    : metal
      ? `radial-gradient(circle at 35% 30%, #ffffff 0%, ${metal} 45%, ${metal} 100%)`
      : mastered
        ? "linear-gradient(180deg, #7ee2a8 0%, #3fbf7a 100%)"
        : available
          ? "linear-gradient(180deg, #ffd46b 0%, #f5a425 60%, #e58a12 100%)"
          : open
            ? "linear-gradient(180deg, #6aa5ff 0%, #3b82f6 100%)"
            : "linear-gradient(180deg, #8195b3 0%, #5d7194 100%)";
  const inner = isPat && !fog ? size - 22 : size;
  const glow = ghost || fog || locked ? null : open ? "rgb(90 170 255 / 0.75)" : available ? "rgb(255 190 70 / 0.7)" : mastered ? "rgb(110 230 160 / 0.6)" : null;
  return (
    <div className={cn("mc-disc relative flex shrink-0 items-center justify-center rounded-full transition", available && !ghost && "mc-pulse", view.review && "opacity-60")} style={{ width: size, height: size }}>
      {isPat && !fog && (
        <span aria-hidden className="absolute inset-0 rounded-full border-[3px] bg-[#ffffff]" style={{ borderColor: INK, boxShadow: `0 6px 0 ${INK}` }}>
          <DfdctRing size={size - 6} done={d.facetsDone} withContent={d.facetsWithContent} light />
        </span>
      )}
      <span
        className={cn("relative flex items-center justify-center rounded-full", d.selected && "ring-4 ring-[#7cc4ff] ring-offset-2 ring-offset-[#0c1b38]")}
        style={{
          width: inner,
          height: inner,
          background,
          border: `${ghost ? "3px dashed" : "4px solid"} ${fog ? "#9fb3c8" : INK}`,
          boxShadow: [isPat && !fog ? null : `0 6px 0 ${fog ? "#33476e" : INK}`, "inset 0 -5px 0 rgb(0 0 0 / 0.18)", glow ? `0 0 22px ${glow}` : null].filter(Boolean).join(", "),
          opacity: fog ? 0.75 : 1,
        }}
      >
        {open && !isPat && <ProgressRing size={inner - 8} pct={d.mastery} color="#ffd35c" />}
        <span className={cn("relative font-black", isPat ? "text-lg" : "text-base", open ? "text-[#ffffff] [text-shadow:0_2px_0_#0a1530]" : fog ? "text-[#6f86ad]" : locked ? "text-[#dbe4f3]" : "text-[#0a1530]")}>
          {fog ? "?" : locked ? <Lock aria-hidden className="size-5" /> : mastered && !metal ? <Check aria-hidden className="size-6" strokeWidth={3} /> : isPat ? d.node.level ? `N${d.node.level}` : "•" : (TRUNK_SHORT[d.node.trunk ?? ""] ?? "•")}
        </span>
      </span>
      {view.review && <span className="absolute -top-2 -right-3 rounded-full border-2 border-[#0a1530] bg-[#ffd35c] px-1.5 py-0.5 text-[10px] font-black text-[#0a1530]">repasar</span>}
    </div>
  );
}

