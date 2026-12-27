"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Swords } from "lucide-react";
import { EXPEDIENTE } from "@/lib/rpg/expedientes";
import { DUELOS } from "@/lib/rpg/duelo";
import { EMPTY } from "@/lib/rpg/progreso";
import { useRpg } from "@/lib/rpg/store";

export function DueloLista() {
  const rpg = useRpg() ?? EMPTY;
  return (
    <div className="flex max-w-3xl flex-col gap-6 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Medical RPG
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Arena de diferenciales</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Duelo de patologías</h1>
          <p className="mt-2 leading-relaxed text-muted">Dos enfermedades que se parecen, frente a frente, por rondas: fisiopatología, clínica, laboratorio y tratamiento. Ubicás rasgos y explicás la diferencia; la explicación vale el triple.</p>
        </div>
      </header>
      <ul className="flex flex-col gap-3">
        {DUELOS.map((c) => {
          const st = rpg.chequeos[c.id];
          return (
            <li key={c.id}>
              <Link href={`/rpg/duelo/${c.id}`} className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-sunken">
                <Swords aria-hidden className="size-5 text-accent-text" />
                <span className="flex-1">
                  <span className="block font-semibold">{c.titulo}</span>
                  <span className="text-sm text-muted">
                    {c.rondas.length} rondas · {EXPEDIENTE[c.expediente].titulo} · {st ? (st.ultimoOk ? "Ganado" : "Perdido, va la revancha") : "Sin jugar"}
                  </span>
                </span>
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-muted">Se suman más duelos a medida que avanzan los expedientes.</p>
    </div>
  );
}
