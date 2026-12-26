"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Gavel } from "lucide-react";
import { EXPEDIENTES } from "@/lib/rpg/expedientes";
import { EMPTY, nivelCompetencia } from "@/lib/rpg/progreso";
import { useRpg } from "@/lib/rpg/store";
import { NIVEL_LABEL } from "./Sello";

export function TribunalLista() {
  const rpg = useRpg() ?? EMPTY;
  const con = EXPEDIENTES.filter((e) => e.oral.length);
  const sin = EXPEDIENTES.length - con.length;
  return (
    <div className="flex max-w-3xl flex-col gap-6 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Medical RPG
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Defensa oral</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Tribunal oral</h1>
          <p className="mt-2 leading-relaxed text-muted">Preguntas abiertas con repreguntas, como en el examen. Es la octava competencia: sin ella ningún expediente queda dominado.</p>
        </div>
      </header>
      <ul className="flex flex-col gap-3">
        {con.map((e) => {
          const n = nivelCompetencia(e.chequeos.defensa, rpg);
          const ok = e.chequeos.defensa.filter((id) => rpg.chequeos[id]?.aprobado).length;
          return (
            <li key={e.id}>
              <Link href={`/rpg/tribunal/${e.id}`} className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-sunken">
                <Gavel aria-hidden className="size-5 text-accent-text" />
                <span className="flex-1">
                  <span className="block font-semibold">{e.titulo}</span>
                  <span className="text-sm text-muted">
                    {ok} de {e.oral.length} preguntas aprobadas · {NIVEL_LABEL[n]}
                  </span>
                </span>
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-muted">Los otros {sin} expedientes todavía no tienen tribunal: se suma a medida que cada uno se escribe completo.</p>
    </div>
  );
}
