"use client";

import { useEffect, useRef, useState } from "react";
import { ViewportPortal } from "@xyflow/react";
import { heroRoute, heroScale, rankIndex } from "@/lib/medicampaign/hero";
import type { LayoutNode } from "@/lib/medicampaign/layout";
import type { McLook } from "@/lib/medicampaign/types";
import { PATHOLOGY_SIZE } from "./nodes";
import { VoxelHero, type HeroPose } from "./VoxelHero";

const SPEED = 240; // px del mapa por segundo
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * El personaje en el árbol: se para al lado del nodo donde está y, cuando tocás otro, camina hasta él
 * siguiendo las líneas, nodo por nodo. Mientras espera, mira alrededor, saluda o lee la planilla.
 */
export function TreeWalker({ nodes, edges, home, dest, level, look, name }: { nodes: LayoutNode[]; edges: Array<{ source: string; target: string }>; home: string; dest: string | null; level: number; look: McLook | undefined; name: string }) {
  const height = Math.round(120 * heroScale(level));
  const width = (height * 2) / 3;
  const spot = (slug: string) => {
    const n = nodes.find((x) => x.slug === slug);
    if (!n) return null;
    const disc = n.node.kind === "patologia" ? (PATHOLOGY_SIZE[n.node.level ?? 3] ?? 78) : 72;
    // A la izquierda del nodo, con los pies a la altura de la base del botón.
    return { x: n.x - disc / 2 - width - 6, y: n.y + disc + 6 - height };
  };
  const spotRef = useRef(spot);
  useEffect(() => {
    spotRef.current = spot;
  });

  const [pos, setPos] = useState(() => spot(home) ?? { x: 0, y: 0 });
  const [ms, setMs] = useState(0);
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [pose, setPose] = useState<HeroPose>("idle");
  const [hop, setHop] = useState(false);
  const at = useRef(home);
  const posRef = useRef(pos);
  const run = useRef(0);

  // Caminar hasta un nodo, tramo por tramo siguiendo las líneas.
  const walkTo = useRef((goal: string) => {
    void goal;
  });
  useEffect(() => {
    walkTo.current = (goal: string) => {
      if (goal === at.current || !spotRef.current(goal)) return;
      const token = ++run.current;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const path = heroRoute(at.current, goal, edges).slice(1);
      (async () => {
        setPose("idle");
        setWalking(!still);
        for (const slug of still ? path.slice(-1) : path) {
          const to = spotRef.current(slug);
          if (!to) continue;
          const from = posRef.current;
          const dist = Math.hypot(to.x - from.x, to.y - from.y);
          const dur = still ? 0 : Math.min(1500, Math.max(320, (dist / SPEED) * 1000));
          if (Math.abs(to.x - from.x) > 4) setFacing(to.x < from.x ? -1 : 1);
          setMs(dur);
          setPos(to);
          posRef.current = to;
          await wait(dur);
          if (token !== run.current) return;
          at.current = slug;
        }
        setWalking(false);
        setFacing(1);
        if (!still) {
          setHop(true);
          await wait(700);
          setHop(false);
        }
      })();
    };
  }, [edges]);

  // Va al nodo que tocás; si cambia su nodo actual (abriste o avanzaste), va para allá.
  useEffect(() => {
    if (dest) walkTo.current(dest);
  }, [dest]);
  useEffect(() => {
    walkTo.current(home);
  }, [home]);

  // Vida propia mientras espera.
  useEffect(() => {
    if (walking) return;
    const r = rankIndex(level);
    const id = setInterval(() => {
      const roll = Math.random();
      const next: HeroPose = roll < 0.4 ? "look" : roll < 0.7 && r >= 3 && !look?.hidden.includes("planilla") ? "read" : "wave";
      setPose(next);
      setTimeout(() => setPose("idle"), next === "wave" ? 1600 : 2800);
    }, 7000);
    return () => clearInterval(id);
  }, [walking, level, look]);

  return (
    <ViewportPortal>
      <div
        title={name}
        className="pointer-events-none absolute top-0 left-0"
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: `transform ${ms}ms linear`, zIndex: 1000 }}
      >
        <span aria-hidden className="absolute -bottom-1 left-1/2 h-4 w-20 -translate-x-1/2 rounded-[50%] bg-[#5ab8ff]/35 shadow-[0_0_20px_#5ab8ff]" />
        <VoxelHero level={level} height={height} walking={walking} facing={facing} pose={pose} jumping={hop} look={look} label={name} />
      </div>
    </ViewportPortal>
  );
}
