"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2 } from "lucide-react";
import { EXPEDIENTE } from "@/lib/rpg/expedientes";
import { CASOS } from "@/lib/rpg/hospital";
import { EMPTY } from "@/lib/rpg/progreso";
import { useRpg } from "@/lib/rpg/store";
import { NIVEL_CASO } from "./HospitalCaso";

export function HospitalLista() {
  const rpg = useRpg() ?? EMPTY;
  return (
    <div className="flex max-w-3xl flex-col gap-6 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Medical RPG
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Ala de internación y guardia</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Hospital</h1>
          <p className="mt-2 leading-relaxed text-muted">Pacientes simulados que evolucionan según lo que indicás. Cada orden tiene consecuencias, y después de cada momento ves el porqué.</p>
        </div>
      </header>
      <ul className="flex flex-col gap-3">
        {CASOS.map((c) => {
          const st = rpg.chequeos[c.id];
          return (
            <li key={c.id}>
              <Link href={`/rpg/hospital/${c.id}`} className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-sunken">
                <Building2 aria-hidden className="size-5 text-accent-text" />
                <span className="flex-1">
                  <span className="block font-semibold">{c.titulo}</span>
                  <span className="text-sm text-muted">
                    {NIVEL_CASO[c.nivel]} · {EXPEDIENTE[c.expediente].titulo} · {c.paciente.nombre}, {c.paciente.edad} años · {st ? (st.ultimoOk ? "Aprobado" : "No aprobado todavía") : "Sin jugar"}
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
