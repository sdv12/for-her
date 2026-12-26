"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { ESTADO_LABEL, porEje } from "@/lib/rpg/expedientes";
import { competencias, dominado, EMPTY } from "@/lib/rpg/progreso";
import { SECCIONES } from "@/lib/rpg/secciones";
import { useRpg } from "@/lib/rpg/store";
import { Sello } from "./Sello";

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function Biblioteca() {
  const rpg = useRpg() ?? EMPTY;
  const [busca, setBusca] = useState("");
  const grupos = useMemo(() => {
    const q = norm(busca.trim());
    return porEje()
      .map((g) => ({ ...g, expedientes: g.expedientes.filter((e) => !q || norm(`${e.titulo} ${g.titulo}`).includes(q)) }))
      .filter((g) => g.expedientes.length);
  }, [busca]);

  return (
    <div className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-4 pt-safe desk:pt-10">
        <Link href="/rpg" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Medical RPG
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Ala 1 · Archivo central</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Biblioteca médica</h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">Un expediente por patología, con 34 secciones en tres profundidades. Se completa el sello aprobando las comprobaciones de cada competencia.</p>
        </div>
        <label className="relative max-w-md">
          <span className="sr-only">Buscar patología o eje</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar patología o eje" className="w-full rounded-btn border border-line bg-surface py-2 pr-3 pl-9" />
        </label>
      </header>

      {grupos.length === 0 && <p className="text-muted">No hay expedientes con «{busca}».</p>}

      {grupos.map((g) => (
        <section key={g.eje} aria-labelledby={`eje-${g.eje}`} className="flex flex-col gap-3">
          <h2 id={`eje-${g.eje}`} className="text-lg font-semibold">
            {g.titulo} <span className="text-sm font-normal text-muted">· {g.expedientes.length}</span>
          </h2>
          <ul className="grid gap-3 desk:grid-cols-2 xl:grid-cols-3">
            {g.expedientes.map((e) => {
              const niv = competencias(e.chequeos, rpg);
              const leidas = SECCIONES.filter((s) => rpg.leidas[`${e.id}:${s.id}`]).length;
              return (
                <li key={e.id}>
                  <Link href={`/rpg/expediente/${e.id}`} className="flex h-full items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-sunken">
                    <Sello niveles={niv} size={56} dominado={dominado(niv)} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{e.titulo}</span>
                      <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium", e.estado === "base" ? "bg-sunken text-muted" : "bg-accent-soft text-accent-text")}>{ESTADO_LABEL[e.estado]}</span>
                      <span className="mt-1 block text-sm text-muted">
                        {e.conContenido} de {SECCIONES.length} secciones con contenido{leidas ? ` · ${leidas} estudiadas` : ""}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
