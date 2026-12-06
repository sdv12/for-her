"use client";

import type { Scene } from "@/lib/medicampaign/hero";
import { Box, shade } from "./voxel";

const WALL = "#dfeaf3";
const FLOOR = "#cfe3ee";

/** Monitor de pared con el ECG animado. */
function Monitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Box x={x} y={y} w={74} h={52} d={6} c="#d7dde5" />
      <rect x={x + 6} y={y + 6} width={62} height={36} fill="#0d1b33" />
      <polyline className="mc-ecg" points={`${x + 8},${y + 26} ${x + 22},${y + 26} ${x + 27},${y + 16} ${x + 32},${y + 36} ${x + 37},${y + 22} ${x + 42},${y + 26} ${x + 66},${y + 26}`} fill="none" stroke="#4fe08a" strokeWidth="2.5" />
      <rect x={x + 8} y={y + 45} width={6} height={4} fill="#ef5f6c" />
      <rect x={x + 18} y={y + 45} width={6} height={4} fill="#4fe08a" />
      <rect x={x + 60} y={y + 45} width={6} height={4} fill="#5b8def" />
    </g>
  );
}

function Stretcher({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Box x={x} y={y} w={150} h={14} d={14} c="#3aa6a0" />
      <Box x={x + 4} y={y - 18} w={40} h={14} d={10} c="#f4f7fb" />
      <rect x={x + 8} y={y + 14} width={8} height={60} fill="#8a96a8" />
      <rect x={x + 134} y={y + 14} width={8} height={60} fill="#8a96a8" />
      <rect x={x + 6} y={y + 52} width={140} height={6} fill="#a7b2c3" />
    </g>
  );
}

function Curtain({ x, y }: { x: number; y: number }) {
  return (
    <g className="mc-curtain">
      <rect x={x - 6} y={y - 8} width={150} height={6} fill="#9aa6b8" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={x + i * 17} y={y} width={17} height={230} fill={i % 2 ? "#3aa6a0" : shade("#3aa6a0", -0.12)} />
      ))}
    </g>
  );
}

function Cabinets({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Box x={x} y={y} w={90} h={84} d={10} c="#d9b98f" />
      <rect x={x + 44} y={y} width={2} height={84} fill={shade("#d9b98f", -0.3)} />
      <rect x={x + 36} y={y + 34} width={4} height={18} fill="#5b6475" />
      <rect x={x + 50} y={y + 34} width={4} height={18} fill="#5b6475" />
      <Box x={x - 6} y={y + 190} w={102} h={14} d={12} c="#f4f7fb" />
      <Box x={x} y={y + 204} w={90} h={92} d={10} c="#d9b98f" />
      <Box x={x + 50} y={y + 176} w={34} h={14} d={8} c="#e9ddc6" />
      <rect x={x + 58} y={y + 180} width={18} height={4} fill="#e4504c" />
    </g>
  );
}

function IvPole({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={4} height={200} fill="#9aa6b8" />
      <rect x={x - 14} y={y} width={32} height={4} fill="#9aa6b8" />
      <Box x={x - 12} y={y + 8} w={14} h={24} d={3} c="#cdeefa" />
      <rect x={x - 6} y={y + 32} width={2} height={50} fill="#cdeefa" />
    </g>
  );
}

function Chalkboard({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Box x={x} y={y} w={200} h={100} d={6} c="#8a6a44" />
      <rect x={x + 8} y={y + 8} width={184} height={84} fill="#2f5a46" />
      <text x={x + 20} y={y + 40} fill="#eef5ff" fontSize="16" fontFamily="monospace" opacity="0.85">D → F → D → C → T</text>
      <text x={x + 20} y={y + 70} fill="#eef5ff" fontSize="10" fontFamily="monospace" opacity="0.7">causa → mecanismo → clínica</text>
    </g>
  );
}

function Desk({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Box x={x} y={y} w={110} h={12} d={14} c="#c79a63" />
      <rect x={x + 6} y={y + 12} width={8} height={50} fill={shade("#c79a63", -0.3)} />
      <rect x={x + 96} y={y + 12} width={8} height={50} fill={shade("#c79a63", -0.3)} />
    </g>
  );
}

export type RoomObject = "monitor" | "camilla" | "cortina" | "armario" | "suero" | "pizarron" | "escritorio" | "pantalla";

/** Qué hace cada objeto (para la etiqueta accesible) y dónde se para el personaje (en % del ancho). */
export const ROOM_OBJECTS: Record<RoomObject, { label: string; x: number }> = {
  monitor: { label: "Monitor: pregunta rápida", x: 34 },
  camilla: { label: "Camilla: jugar el caso", x: 26 },
  cortina: { label: "Cortina: elegir sala", x: 62 },
  armario: { label: "Armario: vestuario", x: 80 },
  suero: { label: "Suero: guardia de repaso", x: 50 },
  pizarron: { label: "Pizarrón: pregunta rápida", x: 52 },
  escritorio: { label: "Escritorio: briefing de la semana", x: 70 },
  pantalla: { label: "Pantalla: pregunta rápida", x: 52 },
};

function Hit({ id, onPick, children }: { id: RoomObject; onPick?: (o: RoomObject) => void; children: React.ReactNode }) {
  if (!onPick) return <g>{children}</g>;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={ROOM_OBJECTS[id].label}
      className="mc-room-hit"
      onClick={() => onPick(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPick(id);
        }
      }}
    >
      <title>{ROOM_OBJECTS[id].label}</title>
      {children}
    </g>
  );
}

/** Habitación voxel según el escenario (aula, guardia, sala, pase, consultorio, aula magna). Los objetos se tocan. */
export function VoxelRoom({ scene, onPick }: { scene: Scene; onPick?: (o: RoomObject) => void }) {
  const hospital = scene.kind !== "facultad" && scene.kind !== "aula";
  const wall = scene.kind === "aula" ? "#e9dccd" : scene.kind === "facultad" ? "#efe4d2" : WALL;
  const accent = scene.kind === "pase" ? "#8f7fd0" : scene.kind === "consultorio" ? "#4fb29a" : "#5b9fd6";
  return (
    <svg viewBox="0 0 400 640" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      {/* Paredes y piso */}
      <rect x="0" y="0" width="400" height="640" fill={wall} />
      <polygon points="0,0 70,40 70,430 0,500" fill={shade(wall, -0.1)} />
      <rect x="70" y="40" width="330" height="390" fill={wall} />
      <rect x="70" y="330" width="330" height="40" fill={accent} opacity="0.55" />
      <polygon points="0,440 70,370 70,410 0,480" fill={accent} opacity="0.45" />
      <polygon points="0,500 70,430 400,430 400,640 0,640" fill={scene.kind === "aula" ? "#c9a27a" : FLOOR} />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={70 + i * 55} y1="430" x2={i * 70 - 20} y2="640" stroke={shade(FLOOR, -0.08)} strokeWidth="2" />
      ))}
      {/* Ventana en la pared lateral */}
      <polygon points="12,120 56,100 56,230 12,256" fill="#bfe6fa" stroke="#ffffff" strokeWidth="4" />

      {scene.kind === "facultad" && (
        <>
          <Hit id="pizarron" onPick={onPick}>
            <Chalkboard x={110} y={110} />
          </Hit>
          <Desk x={40} y={470} />
          <Hit id="escritorio" onPick={onPick}>
            <Desk x={260} y={480} />
          </Hit>
        </>
      )}
      {hospital && (
        <>
          <Hit id="cortina" onPick={onPick}>
            <Curtain x={220} y={150} />
          </Hit>
          <Hit id="monitor" onPick={onPick}>
            <Monitor x={100} y={160} />
          </Hit>
          <Hit id="camilla" onPick={onPick}>
            <Stretcher x={20} y={420} />
          </Hit>
          <Hit id="armario" onPick={onPick}>
            <Cabinets x={318} y={200} />
          </Hit>
          {(scene.kind === "sala" || scene.kind === "pase") && (
            <Hit id="suero" onPick={onPick}>
              <IvPole x={190} y={240} />
            </Hit>
          )}
          {scene.kind === "consultorio" && (
            <Hit id="escritorio" onPick={onPick}>
              <Desk x={250} y={470} />
            </Hit>
          )}
        </>
      )}
      {scene.kind === "aula" && (
        <>
          <Hit id="pantalla" onPick={onPick}>
            <Box x={120} y={90} w={200} h={120} d={8} c="#2d3a55" />
            <rect x={132} y={102} width={176} height={96} fill="#eef5ff" />
            <text x={150} y={156} fill="#2d3a55" fontSize="20" fontWeight="700">Clase magistral</text>
          </Hit>
          <Hit id="escritorio" onPick={onPick}>
            <Box x={160} y={430} w={70} h={80} d={12} c="#8a5a3a" />
          </Hit>
        </>
      )}
      {!hospital && (
        <Hit id="armario" onPick={onPick}>
          <Box x={326} y={250} w={66} h={170} d={10} c="#9fb3c8" />
          <rect x={358} y={250} width={2} height={170} fill={shade("#9fb3c8", -0.3)} />
          <rect x={350} y={320} width={4} height={18} fill="#5b6475" />
          <rect x={364} y={320} width={4} height={18} fill="#5b6475" />
        </Hit>
      )}
      {/* Luz */}
      <rect x="0" y="0" width="400" height="640" fill="url(#mc-light)" pointerEvents="none" />
      <defs>
        <radialGradient id="mc-light" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0a1530" stopOpacity="0.18" />
        </radialGradient>
      </defs>
    </svg>
  );
}
