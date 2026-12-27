"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { EXPEDIENTE } from "@/lib/rpg/expedientes";
import { DETECTIVES } from "@/lib/rpg/detective";
import { EMPTY } from "@/lib/rpg/progreso";
import { useRpg } from "@/lib/rpg/store";

export function DetectiveLista() {
  const rpg = useRpg() ?? EMPTY;
  return (
    <div className="flex max-w-3xl flex-col gap-6 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Medical RPG
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Ala de diagnóstico</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Detective diagnóstico</h1>
          <p className="mt-2 leading-relaxed text-muted">Casos sin diagnóstico. Pedís datos con un límite, armás la pizarra de diferenciales y firmás el informe. Al final ves cómo cambió la probabilidad con cada dato.</p>
        </div>
      </header>
      <ul className="flex flex-col gap-3">
        {DETECTIVES.map((c) => {
          const st = rpg.chequeos[c.id];
          return (
            <li key={c.id}>
              <Link href={`/rpg/detective/${c.id}`} className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-sunken">
                <Search aria-hidden className="size-5 text-accent-text" />
                <span className="flex-1">
                  <span className="block font-semibold">{c.titulo}</span>
                  <span className="text-sm text-muted">
                    Dificultad {c.dificultad} · {EXPEDIENTE[c.expediente].titulo} · {c.limite} pedidos · {st ? (st.ultimoOk ? "Resuelto" : "No resuelto todavía") : "Sin abrir"}
                  </span>
                </span>
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-muted">Los casos son ficticios. Se suman más a medida que avanzan los expedientes.</p>
    </div>
  );
}
