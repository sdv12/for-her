"use client";

import { memo } from "react";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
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

export type McNodeData = LayoutNode & { selected: boolean; mastery: number; facetsDone: Facet[]; facetsWithContent: Facet[]; weekLabel: string | null };
export type McFlowNode = Node<McNodeData, "skill" | "pathology">;
export type LabelData = { text: string; kind: "sector" | "trunk"; width: number };
export type LabelFlowNode = Node<LabelData, "label">;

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
    <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#2a3b5e" strokeWidth={4} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={4} strokeDasharray={`${(pct / 100) * c} ${c}`} strokeLinecap="round" />
    </svg>
  );
}

/** Anillo de 8 segmentos DFDCT: dorado = faceta dominada; claro = tiene contenido; oscuro = vacío. */
export function DfdctRing({ size, done, withContent, className, onSegment, active }: { size: number; done: Facet[]; withContent: Facet[]; className?: string; onSegment?: (f: Facet) => void; active?: Facet | null }) {
  const r = size / 2 - 4;
  const cx = size / 2;
  const seg = (2 * Math.PI) / FACETS.length;
  const gap = 0.09;
  const arc = (i: number) => {
    const a0 = i * seg - Math.PI / 2 + gap / 2;
    const a1 = (i + 1) * seg - Math.PI / 2 - gap / 2;
    const p = (a: number) => `${cx + r * Math.cos(a)} ${cx + r * Math.sin(a)}`;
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
          stroke={done.includes(f) ? GOLD : active === f ? "#93c0ff" : withContent.includes(f) ? "#4d6390" : "#26365a"}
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

function Disc({ d, size }: { d: McNodeData; size: number }) {
  const { view } = d;
  const metal = view.metal ? METAL_COLOR[view.metal] : null;
  const fog = view.state === "niebla";
  const locked = view.state === "bloqueado";
  const available = view.state === "disponible";
  const open = view.state === "abierto";
  const ghost = d.role === "ghost";
  const isPat = d.node.kind === "patologia";
  const fill = metal ?? (open ? "#1b2f5c" : available ? "#16294f" : "#101d3b");
  const ring = metal ?? (available || open ? GOLD : LOCKED);
  return (
    <div
      className={cn(
        "mc-disc relative flex shrink-0 items-center justify-center rounded-full transition",
        available && !ghost && "mc-pulse",
        view.review && "opacity-55",
        d.selected && "ring-4 ring-[#93c0ff]/70 ring-offset-2 ring-offset-[#0a1530]",
      )}
      style={{
        width: size,
        height: size,
        background: fog ? "#0e1a33" : fill,
        border: `${ghost ? "2px dashed" : isPat ? "0" : "3px solid"} ${fog ? "#1e2c4a" : ring}`,
        boxShadow: metal ? `0 0 18px ${metal}66` : isPat && d.node.level === 1 && !fog ? `0 0 22px ${GOLD}40` : undefined,
      }}
    >
      {isPat && !fog && <DfdctRing size={size} done={d.facetsDone} withContent={d.facetsWithContent} />}
      {open && !isPat && <ProgressRing size={size} pct={d.mastery} color={GOLD} />}
      <span className={cn("relative text-base font-bold", metal ? "text-[#0a1530]" : fog ? "text-[#2d3d5e]" : locked ? "text-[#8a9bb8]" : "text-[#eef5ff]")}>
        {fog ? "?" : locked ? <Lock aria-hidden className="size-4" /> : view.state === "dominado" && !metal ? <Check aria-hidden className="size-5" /> : isPat ? d.node.level ? `N${d.node.level}` : "•" : (TRUNK_SHORT[d.node.trunk ?? ""] ?? "•")}
      </span>
      {view.review && <span className="absolute -top-2 -right-3 rounded-full bg-[#fbefd3] px-1.5 py-0.5 text-[10px] font-bold text-[#7a5208]">repasar</span>}
    </div>
  );
}

function Caption({ d }: { d: McNodeData }) {
  if (d.view.state === "niebla") return <p className="mt-2 w-[180px] text-center text-sm text-[#4b5f86]">{d.weekLabel ?? "En niebla"}</p>;
  return (
    <div className="mt-2 w-[180px] text-center">
      <p className={cn("line-clamp-2 text-[15px] leading-tight font-semibold", d.view.state === "bloqueado" ? "text-[#a3b2cc]" : "text-[#eef5ff]")}>{d.node.title}</p>
      {d.role === "ghost" && d.weekLabel && <p className="mt-0.5 text-xs text-[#93c0ff]">{d.weekLabel}</p>}
    </div>
  );
}

const handleStyle = { opacity: 0, width: 1, height: 1, minWidth: 0, minHeight: 0, border: 0 };

export const SkillNode = memo(function SkillNode({ data }: NodeProps<McFlowNode>) {
  return (
    <div className="flex w-[180px] flex-col items-center">
      <Handle type="target" position={Position.Left} style={{ ...handleStyle, top: 36 }} isConnectable={false} />
      <Disc d={data} size={72} />
      <Handle type="source" position={Position.Right} style={{ ...handleStyle, top: 36 }} isConnectable={false} />
      <Caption d={data} />
    </div>
  );
});

export const PATHOLOGY_SIZE: Record<number, number> = { 1: 112, 2: 94, 3: 78 };

export const PathologyNode = memo(function PathologyNode({ data }: NodeProps<McFlowNode>) {
  const size = PATHOLOGY_SIZE[data.node.level ?? 3] ?? 78;
  return (
    <div className="flex w-[180px] flex-col items-center">
      <Handle type="target" position={Position.Left} style={{ ...handleStyle, top: size / 2 }} isConnectable={false} />
      <Disc d={data} size={size} />
      <Handle type="source" position={Position.Right} style={{ ...handleStyle, top: size / 2 }} isConnectable={false} />
      <Caption d={data} />
    </div>
  );
});

export const LabelNode = memo(function LabelNode({ data }: NodeProps<LabelFlowNode>) {
  return data.kind === "sector" ? (
    <div style={{ width: data.width }} className="flex justify-center border-b border-[#24407a] pb-1.5 text-sm font-bold tracking-[0.18em] whitespace-nowrap text-[#e7b54a] uppercase">
      {data.text}
    </div>
  ) : (
    <div style={{ width: data.width }} className="pt-8 text-center text-[15px] font-semibold text-[#a9bcdb]">
      {data.text}
    </div>
  );
});
