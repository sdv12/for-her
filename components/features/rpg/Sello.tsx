import { cn } from "@/lib/cn";
import type { NivelCompetencia } from "@/lib/rpg/progreso";
import { COMPETENCIAS } from "@/lib/rpg/secciones";
import type { Competencia } from "@/lib/rpg/types";

export const NIVEL_FILL: Record<NivelCompetencia, string> = {
  "sin-evaluacion": "fill-transparent stroke-line [stroke-dasharray:3_3]",
  pendiente: "fill-sunken stroke-line",
  "en-curso": "fill-accent-soft stroke-line",
  aprobada: "fill-accent stroke-surface",
  consolidada: "fill-honey stroke-surface",
};

export const NIVEL_LABEL: Record<NivelCompetencia, string> = {
  "sin-evaluacion": "Sin evaluar",
  pendiente: "Pendiente",
  "en-curso": "En curso",
  aprobada: "Aprobada",
  consolidada: "Consolidada",
};

const R = 46;
const vertex = (k: number) => {
  const a = ((-90 - 22.5 + k * 45) * Math.PI) / 180;
  return `${(50 + R * Math.cos(a)).toFixed(2)},${(50 + R * Math.sin(a)).toFixed(2)}`;
};

/** Sello de dominio: un octógono con una porción por competencia, en el orden de COMPETENCIAS desde arriba. */
export function Sello({ niveles, size = 96, dominado = false, className }: { niveles: Record<Competencia, NivelCompetencia>; size?: number; dominado?: boolean; className?: string }) {
  const resumen = COMPETENCIAS.map((c) => `${c.nombre}: ${NIVEL_LABEL[niveles[c.id]].toLowerCase()}`).join(". ");
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`Sello de dominio. ${resumen}.`} className={cn("shrink-0", className)}>
      {COMPETENCIAS.map((c, k) => (
        <polygon key={c.id} points={`50,50 ${vertex(k)} ${vertex(k + 1)}`} className={cn("stroke-[1.5]", NIVEL_FILL[niveles[c.id]])}>
          <title>{`${c.nombre}: ${NIVEL_LABEL[niveles[c.id]]}`}</title>
        </polygon>
      ))}
      <polygon points={Array.from({ length: 8 }, (_, k) => vertex(k)).join(" ")} className={cn("fill-none stroke-[2]", dominado ? "stroke-honey" : "stroke-line")} />
      <circle cx="50" cy="50" r="9" className={dominado ? "fill-honey" : "fill-surface stroke-line"} />
    </svg>
  );
}
