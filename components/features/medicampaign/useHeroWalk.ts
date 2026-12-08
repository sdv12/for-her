"use client";

import { useEffect, useRef, useState } from "react";
import { heroRoute, rankIndex } from "@/lib/medicampaign/hero";
import type { McLook } from "@/lib/medicampaign/types";
import type { HeroPose } from "./VoxelHero";

const SPEED = 260; // unidades del tablero por segundo
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type Spot = { x: number; y: number };

/**
 * El personaje en el árbol: se para en el nodo donde está y, cuando tocás otro, camina hasta él
 * siguiendo los caminos, nodo por nodo. Mientras espera, mira alrededor, saluda o lee la planilla.
 */
export function useHeroWalk({ spot, edges, home, dest, level, look }: { spot: (slug: string) => Spot | null; edges: Array<{ source: string; target: string }>; home: string; dest: string | null; level: number; look: McLook | undefined }) {
  const spotRef = useRef(spot);
  useEffect(() => {
    spotRef.current = spot;
  });

  const [pos, setPos] = useState<Spot>(() => spot(home) ?? { x: 0, y: 0 });
  const [ms, setMs] = useState(0);
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [pose, setPose] = useState<HeroPose>("idle");
  const [hop, setHop] = useState(false);
  // De espaldas mientras sube (se aleja de la cámara); al llegar se da vuelta.
  const [back, setBack] = useState(false);
  const at = useRef(home);
  const posRef = useRef(pos);
  const run = useRef(0);

  // Caminar hasta un nodo, tramo por tramo siguiendo los caminos.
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
          setBack(!still && to.y < from.y - 4);
          setMs(dur);
          setPos(to);
          posRef.current = to;
          await wait(dur);
          if (token !== run.current) return;
          at.current = slug;
        }
        setWalking(false);
        setBack(false);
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

  return { pos, ms, walking, facing, pose, hop, back };
}
