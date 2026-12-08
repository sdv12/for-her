"use client";

import { cn } from "@/lib/cn";
import { EQUIPMENT, frameOf, rankIndex } from "@/lib/medicampaign/hero";
import type { McLook } from "@/lib/medicampaign/types";
import { Box, shade } from "./voxel";

const SKIN = "#e9b38a";
const HAIR = "#6b4226";
const COAT = "#f4f7fb";

/** Ropa por rango: estudiante → interno → residente → jefe → médico de planta → profesor. */
const OUTFIT = [
  { top: "#5b7bd5", pants: "#34466f", shoes: "#f2f2f2", coat: "none" },
  { top: "#79c4d3", pants: "#5aa6b6", shoes: "#2b3550", coat: "short" },
  { top: "#2f6fd0", pants: "#2759b0", shoes: "#2b3550", coat: "short" },
  { top: "#2f6fd0", pants: "#2759b0", shoes: "#2b3550", coat: "short" },
  { top: "#2a5aa8", pants: "#22488a", shoes: "#2b3550", coat: "long" },
  { top: "#2a5aa8", pants: "#22488a", shoes: "#2b3550", coat: "long" },
] as const;

/**
 * Personaje voxel (cuerpo entero) que se parece a vos: pelo castaño con fade, cejas marcadas.
 * Animaciones: respira, balancea los brazos, parpadea; salta si lo tocás; festeja al subir de rango.
 */
/** Vestuario por defecto del rango: ropa del rango y todo lo ganado a la vista (la mochila se guarda al dejar de ser estudiante). */
export function defaultLook(level: number): McLook {
  const r = rankIndex(level);
  return { outfit: r, hidden: r > 0 ? ["mochila"] : [] };
}

export type HeroPose = "idle" | "wave" | "read" | "look";

export function VoxelHero({
  level,
  height = 340,
  jumping = false,
  cheering = false,
  walking = false,
  facing = 1,
  pose = "idle",
  back = false,
  look,
  onClick,
  label,
}: {
  level: number;
  height?: number;
  jumping?: boolean;
  cheering?: boolean;
  walking?: boolean;
  facing?: 1 | -1;
  pose?: HeroPose;
  /** De espaldas (cuando se aleja, por ejemplo al subir por el tablero). */
  back?: boolean;
  look?: McLook;
  onClick?: () => void;
  label: string;
}) {
  const r = rankIndex(level);
  const lk = look ?? defaultLook(level);
  const o = OUTFIT[Math.min(Math.max(0, lk.outfit), r)];
  const has = (id: string) => (EQUIPMENT.find((e) => e.id === id)?.rank ?? 99) <= r && !lk.hidden.includes(id);
  const f = frameOf(level);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn("mc-figure relative block select-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#93c0ff]", jumping && "mc-figure-jump", cheering && "mc-figure-cheer", walking && "mc-figure-walk", pose !== "idle" && `mc-pose-${pose}`)}
      style={{ width: (height * 200) / 300, height, transform: facing === -1 ? "scaleX(-1)" : undefined }}
    >
      <span aria-hidden className="mc-figure-shadow absolute bottom-[1%] left-1/2 h-[6%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/30 blur-[3px]" />
      {back ? (
        <svg viewBox="0 0 200 300" className="mc-figure-body absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          {/* Piernas */}
          <g className="mc-fig-leg-l">
            <Box x={66} y={214} w={30} h={62} c={shade(o.pants, -0.05)} />
            <Box x={62} y={272} w={36} h={14} c={o.shoes} />
          </g>
          <g className="mc-fig-leg-r">
            <Box x={104} y={214} w={30} h={62} c={shade(o.pants, -0.05)} />
            <Box x={100} y={272} w={36} h={14} c={o.shoes} />
          </g>
          {/* Espalda: remera o guardapolvo entero */}
          <Box x={60} y={126} w={80} h={94} d={8} c={shade(o.top, -0.08)} />
          {o.coat !== "none" && <Box x={56} y={126} w={88} h={o.coat === "long" ? 134 : 100} d={8} c={shade(COAT, -0.04)} />}
          {o.coat !== "none" && <rect x={98} y={o.coat === "long" ? 200 : 180} width={4} height={o.coat === "long" ? 60 : 46} fill={shade(COAT, -0.18)} />}
          {has("toga") && <Box x={62} y={126} w={76} h={40} d={6} c={f.via} />}
          {/* Brazos */}
          <g className="mc-fig-arm-l">
            <Box x={34} y={130} w={24} h={78} d={6} c={shade(o.coat !== "none" ? COAT : o.top, -0.06)} />
            <Box x={36} y={206} w={20} h={18} d={5} c={shade(SKIN, -0.06)} />
          </g>
          <g className="mc-fig-arm-r">
            <Box x={144} y={130} w={24} h={78} d={6} c={shade(o.coat !== "none" ? COAT : o.top, -0.06)} />
            <Box x={146} y={206} w={20} h={18} d={5} c={shade(SKIN, -0.06)} />
          </g>
          {/* Mochila (estudiante), bien a la vista */}
          {has("mochila") && (
            <>
              <rect x={70} y={126} width={10} height={20} fill="#8a5a12" />
              <rect x={120} y={126} width={10} height={20} fill="#8a5a12" />
              <Box x={62} y={140} w={76} h={72} d={10} c="#c98a2a" />
              <Box x={66} y={142} w={68} h={24} d={6} c="#a86f1c" />
              <rect x={94} y={160} width={12} height={8} fill="#e8c26a" />
              <Box x={74} y={180} w={52} h={24} d={5} c="#b57a22" />
            </>
          )}
          {/* Cuello */}
          <Box x={88} y={112} w={24} h={16} d={4} c={shade(SKIN, -0.12)} />
          {/* Cabeza de atrás: todo pelo, con la nuca */}
          <g className="mc-fig-head">
            <Box x={52} y={26} w={96} h={90} d={12} c={shade(SKIN, -0.08)} />
            <rect x={44} y={62} width={10} height={20} fill={shade(SKIN, -0.16)} />
            <rect x={146} y={62} width={10} height={20} fill={shade(SKIN, -0.16)} />
            <Box x={50} y={14} w={100} h={84} d={12} c={HAIR} />
            {[56, 70, 84, 98, 112, 126].map((x, i) => (
              <rect key={x} x={x + (i % 2) * 3} y={8 - (i % 3) * 3} width={14} height={12} fill={shade(HAIR, i % 2 ? 0.1 : -0.1)} />
            ))}
            {[60, 80, 100, 120].map((x, i) => (
              <rect key={`m${x}`} x={x} y={42 + (i % 2) * 14} width={16} height={10} fill={shade(HAIR, i % 2 ? -0.12 : 0.08)} />
            ))}
            <rect x={58} y={92} width={84} height={8} fill={shade(HAIR, 0.18)} />
          </g>
        </svg>
      ) : (
      <svg viewBox="0 0 200 300" className="mc-figure-body absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        {/* Mochila (estudiante) */}
        {has("mochila") && <Box x={52} y={128} w={96} h={86} d={10} c="#e0a43c" />}
        {/* Piernas */}
        <g className="mc-fig-leg-l">
          <Box x={66} y={214} w={30} h={62} c={o.pants} />
          <Box x={62} y={272} w={36} h={14} c={o.shoes} />
        </g>
        <g className="mc-fig-leg-r">
          <Box x={104} y={214} w={30} h={62} c={o.pants} />
          <Box x={100} y={272} w={36} h={14} c={o.shoes} />
        </g>
        {/* Guardapolvo largo, detrás */}
        {o.coat === "long" && <Box x={54} y={130} w={92} h={130} d={8} c={shade(COAT, -0.06)} />}
        {/* Torso */}
        <Box x={60} y={126} w={80} h={94} d={8} c={o.top} />
        {o.coat !== "none" && <polygon points="88,126 100,152 112,126" fill={shade(o.top, -0.25)} />}
        {has("mochila") && (
          <>
            <rect x={68} y={132} width={8} height={70} fill="#b07a1e" />
            <rect x={124} y={132} width={8} height={70} fill="#b07a1e" />
            <rect x={84} y={186} width={32} height={14} fill={shade(o.top, -0.2)} />
          </>
        )}
        {/* Guardapolvo abierto */}
        {o.coat !== "none" && (
          <>
            <Box x={56} y={126} w={30} h={o.coat === "long" ? 134 : 100} d={8} c={COAT} />
            <Box x={114} y={126} w={30} h={o.coat === "long" ? 134 : 100} d={8} c={COAT} />
            <rect x={118} y={168} width={18} height={14} fill="none" stroke="#c8d2e2" strokeWidth="2" />
          </>
        )}
        {/* Estetoscopio */}
        {has("estetoscopio") && (
          <g fill="none" stroke="#1f2a40" strokeWidth="4" strokeLinecap="round">
            <path d="M84 128 L82 166 Q100 182 118 166 L116 128" />
            <rect x={94} y={170} width={12} height={10} fill="#a7b2c6" stroke="#1f2a40" strokeWidth="2" />
          </g>
        )}
        {/* Credencial */}
        {has("credencial") && <Box x={120} y={186} w={16} h={20} d={3} c="#ffffff" />}
        {/* Estola de profesor */}
        {has("toga") && (
          <>
            <rect x={72} y={128} width={12} height={110} fill={f.via} />
            <rect x={116} y={128} width={12} height={110} fill={f.via} />
          </>
        )}
        {/* Brazo izquierdo (linterna) */}
        <g className="mc-fig-arm-l">
          <Box x={34} y={130} w={24} h={78} d={6} c={o.coat !== "none" ? COAT : o.top} />
          <Box x={36} y={206} w={20} h={18} d={5} c={SKIN} />
          {o.coat !== "none" && !has("toga") && (
            <g>
              <rect x={30} y={214} width={22} height={7} fill="#3a4cb0" />
              <rect x={24} y={214} width={7} height={7} fill="#fff6a8" className="mc-penlight" />
            </g>
          )}
          {has("toga") && <Box x={22} y={200} w={34} h={26} d={6} c="#7a3fb0" />}
        </g>
        {/* Brazo derecho (planilla) */}
        <g className="mc-fig-arm-r">
          <Box x={144} y={130} w={24} h={78} d={6} c={o.coat !== "none" ? COAT : o.top} />
          <Box x={146} y={206} w={20} h={18} d={5} c={SKIN} />
          {has("planilla") && (
            <g transform="rotate(-12 170 220)">
              <Box x={150} y={196} w={40} h={52} d={4} c="#b8834e" />
              <rect x={155} y={204} width={30} height={38} fill="#ffffff" />
              <rect x={163} y={199} width={14} height={6} fill="#8a8f99" />
              <path d="M159 214 H181 M159 222 H181 M159 230 H175" stroke="#9aa6bb" strokeWidth="2" />
              <path d="M166 208 h6 v-0 M169 205 v6" stroke="#e4504c" strokeWidth="2.5" />
            </g>
          )}
        </g>
        {/* Cuello */}
        <Box x={88} y={112} w={24} h={16} d={4} c={shade(SKIN, -0.08)} />
        {/* Cabeza */}
        <g className="mc-fig-head">
          <Box x={52} y={26} w={96} h={90} d={12} c={SKIN} />
          {/* Orejas */}
          <rect x={44} y={62} width={10} height={20} fill={shade(SKIN, -0.12)} />
          {/* Pelo: arriba con textura de bloques, costados con fade */}
          <Box x={50} y={14} w={100} h={24} d={12} c={HAIR} />
          {[56, 70, 84, 98, 112, 126].map((x, i) => (
            <rect key={x} x={x + (i % 2) * 3} y={8 - (i % 3) * 3} width={14} height={12} fill={shade(HAIR, i % 2 ? 0.1 : -0.1)} />
          ))}
          <rect x={52} y={38} width={10} height={22} fill={shade(HAIR, 0.15)} />
          <rect x={138} y={38} width={10} height={22} fill={shade(HAIR, 0.15)} />
          {/* Cejas */}
          <rect x={68} y={56} width={22} height={6} fill={shade(HAIR, -0.35)} transform="rotate(8 79 59)" />
          <rect x={110} y={56} width={22} height={6} fill={shade(HAIR, -0.35)} transform="rotate(-8 121 59)" />
          {/* Ojos (parpadean) */}
          <g className="mc-blink">
            <rect x={70} y={66} width={18} height={14} fill="#ffffff" />
            <rect x={78} y={67} width={10} height={12} fill="#2a1a10" />
            <rect x={112} y={66} width={18} height={14} fill="#ffffff" />
            <rect x={120} y={67} width={10} height={12} fill="#2a1a10" />
          </g>
          {/* Nariz y boca */}
          <rect x={96} y={80} width={10} height={14} fill={shade(SKIN, -0.14)} />
          <rect x={88} y={100} width={26} height={5} fill="#8a4a35" />
          <rect x={110} y={97} width={6} height={4} fill="#8a4a35" />
        </g>
      </svg>
      )}
    </button>
  );
}

/** Robot compañero: flota, parpadea y da consejos si lo tocás. */
export function RobotBuddy({ size = 120, onClick }: { size?: number; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Robot compañero. Tocalo para un consejo" className="mc-robot relative block select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93c0ff]" style={{ width: size, height: size * 1.2 }}>
      <span aria-hidden className="mc-robot-shadow absolute bottom-0 left-1/2 h-[7%] w-[55%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-[3px]" />
      <svg viewBox="0 0 100 120" className="mc-robot-body absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <rect x={48} y={2} width={4} height={12} fill="#9fb3c8" />
        <circle cx={50} cy={4} r={5} fill="#5ee0f0" className="mc-robot-led" />
        <Box x={18} y={16} w={60} h={46} d={8} c="#eef3f8" />
        <rect x={25} y={23} width={46} height={32} rx={4} fill="#0d1b33" />
        <g className="mc-blink" fill="#5ee0f0">
          <rect x={35} y={32} width={8} height={10} />
          <rect x={53} y={32} width={8} height={10} />
        </g>
        <rect x={41} y={47} width={14} height={3} fill="#5ee0f0" />
        <Box x={28} y={68} w={40} h={30} d={6} c="#e4ebf2" />
        <rect x={42} y={75} width={12} height={4} fill="#5ee0f0" />
        <rect x={46} y={71} width={4} height={12} fill="#5ee0f0" />
        <Box x={14} y={70} w={12} h={24} d={4} c="#cfd9e4" />
        <Box x={70} y={70} w={12} h={24} d={4} c="#cfd9e4" />
        <Box x={32} y={100} w={12} h={12} d={4} c="#9fb3c8" />
        <Box x={52} y={100} w={12} h={12} d={4} c="#9fb3c8" />
      </svg>
    </button>
  );
}
