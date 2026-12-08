"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LocateFixed, Minus, Plus, Trophy } from "lucide-react";
import { cn } from "@/lib/cn";
import { SECTOR_LABEL, START, type ClimbLayout } from "@/lib/medicampaign/climb";
import { heroScale } from "@/lib/medicampaign/hero";
import type { LayoutEdge } from "@/lib/medicampaign/layout";
import { ALL_TRUNKS, type McLook } from "@/lib/medicampaign/types";
import { ariaFor, Disc, GHOST_LANE, laneColor, PATHOLOGY_LANE, PATHOLOGY_SIZE, type McNodeData } from "./nodes";
import { useHeroWalk, type Spot } from "./useHeroWalk";
import { VoxelHero } from "./VoxelHero";

/*
 * Tablero en perspectiva: el plano (plataformas y caminos) se inclina hacia atrás y todo lo que «está parado»
 * (botones, carteles, el personaje) se gira al revés para mirar de frente. La cámara sigue al personaje;
 * se puede arrastrar, usar la rueda y el zoom.
 */

const TILT = 46;
const COS = Math.cos((TILT * Math.PI) / 180);
const SKILL_DISC = 72;
const TILE_R = 74;
const PAT_TILE_R = 86;

type Anim = { opened?: string; mastered?: string; ignite: string[]; unlocked: string[] };

const STATE_RING: Record<string, string> = { abierto: "#5ab8ff", disponible: "#ffc24a", dominado: "#6ee6a0", bloqueado: "#2c3b5c", niebla: "#1f2b45" };

function hex(x: number, y: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a) * 0.86).toFixed(1)}`;
  }).join(" ");
}

/** Algo parado sobre el tablero en (x, y): mira a la cámara, con la base en ese punto. */
function Stand({ x, y, children, className, style }: { x: number; y: number; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("absolute", className)} style={{ left: x, top: y, transformStyle: "preserve-3d", ...style }}>
      <div className="absolute bottom-0 left-0" style={{ transform: `translateX(-50%) rotateX(${-TILT}deg)`, transformOrigin: "50% 100%" }}>
        {children}
      </div>
    </div>
  );
}

function Tile({ x, y, r, ring, glow, onClick, label }: { x: number; y: number; r: number; ring: string; glow: boolean; onClick?: () => void; label?: string }) {
  return (
    <g onClick={onClick} className={onClick ? "cursor-pointer" : undefined} aria-label={label}>
      <polygon points={hex(x, y + 12, r)} fill="#141c2e" />
      <polygon points={hex(x, y + 6, r)} fill="#29344d" />
      <polygon points={hex(x, y, r)} fill="url(#mc-stone)" stroke="#0b1222" strokeWidth={3} />
      <polygon points={hex(x, y, r - 14)} fill="none" stroke={ring} strokeWidth={glow ? 5 : 3} style={glow ? { filter: `drop-shadow(0 0 8px ${ring})` } : undefined} />
    </g>
  );
}

function walkway(s: Spot, t: Spot) {
  if (Math.abs(s.x - t.x) < 2) return `M ${s.x} ${s.y} L ${t.x} ${t.y}`;
  const my = (s.y + t.y) / 2;
  return `M ${s.x} ${s.y} L ${s.x} ${my} L ${t.x} ${my} L ${t.x} ${t.y}`;
}

export function ClimbMap({
  climb,
  data,
  extraEdges,
  selected,
  onSelect,
  anim,
  home,
  level,
  look,
  heroName,
  goal,
  onGoal,
}: {
  climb: ClimbLayout;
  data: Map<string, McNodeData>;
  /** Conexiones que se muestran solo con un nodo elegido (atajos e integraciones). */
  extraEdges: LayoutEdge[];
  selected: string | null;
  onSelect: (slug: string | null) => void;
  anim: Anim;
  home: string;
  level: number;
  look: McLook | undefined;
  heroName: string;
  goal: { done: number; total: number };
  onGoal: () => void;
}) {
  const at = useCallback((slug: string): Spot | null => (slug === START ? climb.start : (climb.nodes.find((n) => n.slug === slug) ?? null)), [climb]);
  const heroSpot = useCallback(
    (slug: string): Spot | null => {
      const p = at(slug);
      if (!p) return null;
      return slug === START ? { x: p.x, y: p.y + 10 } : { x: p.x - 58, y: p.y + 34 };
    },
    [at],
  );
  const hero = useHeroWalk({ spot: heroSpot, edges: climb.paths, home, dest: selected, level, look });
  const heroH = Math.round(118 * heroScale(level));

  /* Cámara */
  const vp = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.9);
  // En pantallas angostas el detalle tapa la mitad de abajo: el nodo elegido sube.
  const [narrow, setNarrow] = useState(false);
  const [cam, setCam] = useState<Spot>(() => {
    const p = at(home) ?? climb.start;
    return { x: climb.width / 2, y: p.y - 40 };
  });
  const [smooth, setSmooth] = useState(false);
  const clampCam = useCallback((c: Spot): Spot => ({ x: Math.min(climb.width, Math.max(0, c.x)), y: Math.min(climb.start.y + 60, Math.max(climb.goal.y - 60, c.y)) }), [climb]);
  const focus = useCallback(
    (slug: string | null) => {
      const p = slug ? at(slug) : null;
      if (!p) return;
      setSmooth(true);
      setCam(clampCam({ x: climb.width / 2 + (p.x - climb.width / 2) * 0.6, y: p.y - 40 }));
    },
    [at, clampCam, climb.width],
  );

  // Zoom inicial según el ancho disponible.
  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const fit = () => (setNarrow(el.clientWidth < 600), setZoom(Math.min(1.1, Math.max(0.55, el.clientWidth / (climb.width * 0.8)))));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [climb.width]);

  // La cámara acompaña al nodo elegido (o vuelve al personaje).
  const focusRef = useRef(focus);
  useEffect(() => {
    focusRef.current = focus;
  });
  useEffect(() => {
    focusRef.current(selected ?? home);
  }, [selected, home]);

  // Arrastrar y rueda.
  const drag = useRef<{ px: number; py: number; cam: Spot; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const camRef = useRef(cam);
  useEffect(() => {
    camRef.current = cam;
  });
  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) {
        setZoom((z) => Math.min(1.5, Math.max(0.45, z * (e.deltaY > 0 ? 0.92 : 1.08))));
        return;
      }
      setSmooth(false);
      setCam((c) => clampCam({ x: c.x + e.deltaX / zoom, y: c.y + e.deltaY / (zoom * COS) }));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [clampCam, zoom]);

  const pointer = {
    onPointerDown: (e: React.PointerEvent) => {
      dragged.current = false;
      drag.current = { px: e.clientX, py: e.clientY, cam: camRef.current, moved: false };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.px;
      const dy = e.clientY - d.py;
      if (!d.moved && Math.hypot(dx, dy) < 6) return;
      if (!d.moved) {
        d.moved = true;
        setSmooth(false);
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      }
      setCam(clampCam({ x: d.cam.x - dx / zoom, y: d.cam.y - dy / (zoom * COS) }));
    },
    onPointerUp: () => {
      dragged.current = !!drag.current?.moved;
      drag.current = null;
    },
    onClickCapture: (e: React.MouseEvent) => {
      if (dragged.current) {
        e.stopPropagation();
        dragged.current = false;
      }
    },
  };

  const touches = (s: string, t: string) => !!selected && (s === selected || t === selected);

  return (
    <div ref={vp} {...pointer} className="relative h-full w-full cursor-grab touch-none overflow-hidden select-none active:cursor-grabbing" style={{ perspective: 1500, perspectiveOrigin: "50% 20%" }}>
      <div
        className="absolute left-1/2"
        style={{
          top: selected && narrow ? "20%" : "60%",
          width: climb.width,
          height: climb.height,
          transformOrigin: "0 0",
          transformStyle: "preserve-3d",
          transform: `scale(${zoom}) rotateX(${TILT}deg) translate(${-cam.x}px, ${-cam.y}px)`,
          transition: smooth ? "transform 850ms cubic-bezier(0.3, 0.7, 0.3, 1), top 850ms cubic-bezier(0.3, 0.7, 0.3, 1)" : "none",
        }}
      >
        {/* Piso: grilla que se pierde a lo lejos */}
        <div
          aria-hidden
          onClick={() => onSelect(null)}
          className="absolute"
          style={{
            left: -1600,
            top: -1400,
            width: climb.width + 3200,
            height: climb.height + 2800,
            backgroundImage: "linear-gradient(rgb(90 150 255 / 0.16) 2px, transparent 2px), linear-gradient(90deg, rgb(90 150 255 / 0.16) 2px, transparent 2px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse at 50% 55%, #000 30%, transparent 70%)",
          }}
        />

        {/* Caminos y plataformas (apoyados en el piso) */}
        <svg width={climb.width} height={climb.height} className="absolute inset-0 overflow-visible">
          <defs>
            <linearGradient id="mc-stone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6a7894" />
              <stop offset="1" stopColor="#3d4964" />
            </linearGradient>
          </defs>
          {/* Calzada de piedra */}
          {[
            ...climb.paths.map((p) => ({ id: p.id, s: at(p.source)!, t: at(p.target)! })),
            ...climb.goalFrom.map((s) => ({ id: `meta:${s}`, s: at(s)!, t: climb.goal })),
          ].map((p) => (
            <g key={p.id}>
              <path d={walkway(p.s, p.t)} fill="none" stroke="#0b1222" strokeWidth={50} strokeLinejoin="round" />
              <path d={walkway(p.s, p.t)} fill="none" stroke="#3a465f" strokeWidth={40} strokeLinejoin="round" />
            </g>
          ))}
          {/* Línea de luz sobre cada camino */}
          {climb.paths.map((p) => {
            const hot = touches(p.source, p.target);
            const color = hot ? "#ffc24a" : p.lit ? "#5ab8ff" : "#2a4570";
            return (
              <path
                key={`luz:${p.id}`}
                d={walkway(at(p.source)!, at(p.target)!)}
                fill="none"
                stroke={color}
                strokeWidth={hot || p.lit ? 7 : 5}
                strokeLinejoin="round"
                strokeLinecap="round"
                className={p.lit && anim.ignite.includes(p.source) ? "mc-ignite-path" : undefined}
                style={hot || p.lit ? { filter: `drop-shadow(0 0 7px ${color})` } : undefined}
                opacity={selected && !hot ? 0.45 : 1}
              />
            );
          })}
          {climb.goalFrom.map((s) => (
            <path key={`luz:meta:${s}`} d={walkway(at(s)!, climb.goal)} fill="none" stroke={goal.total && goal.done === goal.total ? "#ffc24a" : "#4a3e1c"} strokeWidth={5} strokeLinejoin="round" />
          ))}
          {/* Atajos e integraciones del nodo elegido */}
          {extraEdges
            .filter((e) => touches(e.source, e.target) && at(e.source) && at(e.target))
            .map((e) => {
              const s = at(e.source)!;
              const t = at(e.target)!;
              return <line key={`extra:${e.id}`} x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke={e.kind === "integra" ? "#ffb15c" : "#5ab8ff"} strokeWidth={4} strokeDasharray={e.kind === "integra" ? "10 10" : undefined} strokeLinecap="round" opacity={0.9} />;
            })}

          <Tile x={climb.start.x} y={climb.start.y} r={92} ring="#5ab8ff" glow />
          <Tile x={climb.goal.x} y={climb.goal.y} r={96} ring="#ffc24a" glow onClick={onGoal} />
          {climb.nodes.map((n) => {
            const d = data.get(n.slug);
            const st = d?.view.state ?? "bloqueado";
            const r = n.node.kind === "patologia" ? PAT_TILE_R : TILE_R;
            return <Tile key={n.slug} x={n.x} y={n.y} r={r} ring={selected === n.slug ? "#ffc24a" : STATE_RING[st]} glow={selected === n.slug || st === "abierto" || st === "disponible" || st === "dominado"} onClick={() => onSelect(n.slug)} />;
          })}
        </svg>

        {/* Carteles de sector, al costado de su primera fila */}
        {climb.rows
          .filter((r) => r.first)
          .map((r) => {
            const left = Math.min(...climb.nodes.filter((n) => n.y === r.y).map((n) => n.x));
            return (
              <Stand key={`sector:${r.y}`} x={left - 175} y={r.y}>
                <span className="block border-2 border-[#0a1530] bg-[#3b82f6] px-5 py-1 text-xs font-black tracking-[0.14em] whitespace-nowrap text-[#ffffff] uppercase shadow-[0_0_16px_rgb(59_130_246/0.6)]" style={{ clipPath: "polygon(6% 0, 94% 0, 100% 50%, 94% 100%, 6% 100%, 0 50%)" }}>
                  {SECTOR_LABEL[r.sector]}
                </span>
              </Stand>
            );
          })}

        {/* Inicio */}
        <Stand x={climb.start.x + 120} y={climb.start.y + 20}>
          <span className="block rounded-full border-2 border-[#5ab8ff] bg-[#0c1b38]/90 px-3 py-0.5 text-xs font-black tracking-widest text-[#9fd3ff] uppercase">Inicio</span>
        </Stand>

        {/* Meta de la semana */}
        <Stand x={climb.goal.x} y={climb.goal.y}>
          <div className="flex flex-col items-center">
            <span className="mb-2 text-base font-black whitespace-nowrap text-[#ffd46b] [text-shadow:0_0_12px_rgb(255_194_74/0.8)]">Meta de la semana</span>
            <button
              type="button"
              onClick={onGoal}
              onFocus={() => focus(null)}
              aria-label={`Meta de la semana: ${goal.done} de ${goal.total} patologías dominadas`}
              className="flex size-[92px] items-center justify-center rounded-full border-4 border-[#0a1530] shadow-[0_0_30px_rgb(255_194_74/0.7),inset_0_-6px_0_rgb(0_0_0/0.2)] transition hover:scale-105"
              style={{ background: "radial-gradient(circle at 35% 30%, #fff3c4 0%, #ffc24a 45%, #d98a12 100%)" }}
            >
              <Trophy aria-hidden className="size-11 text-[#6b3d00]" strokeWidth={2.5} />
            </button>
            <span className="mt-2 rounded-full border-2 border-[#ffc24a] bg-[#0c1b38]/95 px-3 py-0.5 text-xs font-bold whitespace-nowrap text-[#ffe7a8]">
              {goal.done}/{goal.total} patologías dominadas
            </span>
          </div>
        </Stand>

        {/* Nodos */}
        {climb.nodes.map((n) => {
          const d = data.get(n.slug);
          if (!d) return null;
          const isPat = n.node.kind === "patologia";
          const size = isPat ? (PATHOLOGY_SIZE[n.node.level ?? 3] ?? 80) : SKILL_DISC;
          const color = n.role === "ghost" ? GHOST_LANE : isPat ? PATHOLOGY_LANE : laneColor(n.node.trunk, ALL_TRUNKS);
          const st = d.view.state;
          const showCaption = st !== "niebla" && (isPat || st !== "bloqueado" || selected === n.slug || n.role === "ghost");
          const tag = n.role === "ghost" ? (d.weekLabel ?? "Otra semana") : isPat ? (n.node.level ? `Patología · N${n.node.level}` : "Patología") : (n.node.trunk ?? "Otras");
          return (
            <Stand key={n.slug} x={n.x} y={n.y - 4} className={anim.mastered === n.slug ? "mc-mastered" : anim.opened === n.slug ? "mc-opened" : anim.unlocked.includes(n.slug) ? "mc-unlocked" : undefined}>
              <div className="relative flex flex-col items-center">
                <span className="mb-2 rounded-full border-2 px-2.5 py-0.5 text-[11px] font-black tracking-[0.08em] whitespace-nowrap uppercase" style={{ borderColor: color, color, background: "rgb(12 27 56 / 0.92)", boxShadow: `0 0 12px ${color}55` }}>
                  {tag}
                </span>
                <button type="button" onClick={() => onSelect(n.slug)} onFocus={() => focus(n.slug)} aria-label={ariaFor(d)} aria-pressed={selected === n.slug} className="rounded-full transition hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#7cc4ff]">
                  <Disc d={d} size={size} />
                </button>
                {showCaption && (
                  <p
                    className="absolute bottom-1 left-[calc(50%+var(--r)+10px)] w-[150px] rounded-lg border-2 bg-[#0c1b38]/95 px-2.5 py-1.5 text-[12px] leading-snug font-bold text-[#f2f6ff] shadow-[0_4px_12px_rgb(0_0_0/0.4)]"
                    style={{ "--r": `${size / 2}px`, borderColor: st === "bloqueado" ? "#33476e" : color } as React.CSSProperties}
                  >
                    {n.node.title}
                  </p>
                )}
              </div>
            </Stand>
          );
        })}

        {/* El personaje */}
        <Stand x={hero.pos.x} y={hero.pos.y} className="pointer-events-none" style={{ transition: `left ${hero.ms}ms linear, top ${hero.ms}ms linear`, zIndex: 5 }}>
          <div title={heroName}>
            <VoxelHero level={level} height={heroH} walking={hero.walking} facing={hero.facing} pose={hero.back ? "idle" : hero.pose} back={hero.back} jumping={hero.hop} look={look} label={heroName} />
          </div>
        </Stand>
      </div>

      {/* Zoom y volver al personaje */}
      <div className="absolute right-3 bottom-3 z-10 flex flex-col overflow-hidden rounded-[10px] border-[3px] border-[#0a1530] shadow-[0_3px_0_#0a1530]" onPointerDown={(e) => e.stopPropagation()}>
        {[
          { label: "Acercar", icon: Plus, run: () => setZoom((z) => Math.min(1.5, z * 1.15)) },
          { label: "Alejar", icon: Minus, run: () => setZoom((z) => Math.max(0.45, z / 1.15)) },
          { label: "Volver al personaje", icon: LocateFixed, run: () => (onSelect(null), focus(home)) },
        ].map((b) => (
          <button key={b.label} type="button" onClick={b.run} aria-label={b.label} title={b.label} className="flex size-10 items-center justify-center border-b-2 border-[#0a1530] bg-[#16305c] text-[#e6efff] last:border-b-0 hover:bg-[#21427a]">
            <b.icon aria-hidden className="size-5" />
          </button>
        ))}
      </div>
      <span className="sr-only">Arrastrá para moverte por el tablero.</span>
    </div>
  );
}
