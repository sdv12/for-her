"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Lock, Stethoscope } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/cn";
import { DETECTIVES } from "@/lib/rpg/detective";
import { DUELOS } from "@/lib/rpg/duelo";
import { CHEQUEOS, EXPEDIENTE } from "@/lib/rpg/expedientes";
import { CASOS } from "@/lib/rpg/hospital";
import { competencias, dominado, EMPTY } from "@/lib/rpg/progreso";
import { armarGuardia, progresoRotacion, ROTACION, ROTACIONES, type Rotacion } from "@/lib/rpg/residencia";
import { useRpg } from "@/lib/rpg/store";
import { Chequeo } from "./Bloques";
import { Sello } from "./Sello";

const primario = "rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40";

export function ResidenciaLista() {
  const rpg = useRpg() ?? EMPTY;
  return (
    <div className="flex max-w-3xl flex-col gap-6 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Medical RPG
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Programa de residencia</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Residencia</h1>
          <p className="mt-2 leading-relaxed text-muted">
            Rotaciones por servicio. Cada una junta sus expedientes, casos, duelos y tribunal, y tiene su pase de guardia: comprobaciones intercaladas de toda la rotación, con lo vencido primero. Se aprueba dominando todos sus expedientes.
          </p>
        </div>
      </header>
      <ul className="flex flex-col gap-3">
        {ROTACIONES.map((r) => {
          const pr = progresoRotacion(r, rpg);
          const cuerpo = (
            <>
              {pr.aprobada ? <Award aria-hidden className="size-5 text-accent-text" /> : pr.abierta ? <Stethoscope aria-hidden className="size-5 text-accent-text" /> : <Lock aria-hidden className="size-5" />}
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-semibold">{r.servicio}</span>
                <span className="text-sm text-muted">{r.sub}</span>
                {pr.abierta ? (
                  <>
                    <span className="text-sm">
                      {pr.aprobada ? "Rotación aprobada · " : ""}
                      {pr.aprobadas} de {pr.total} competencias · {pr.listos.length} de {r.expedientes.length} expedientes completos
                    </span>
                    <ProgressBar value={pr.aprobadas} max={Math.max(1, pr.total)} label={`Progreso de ${r.servicio}`} />
                  </>
                ) : (
                  <span className="text-sm">Se abre cuando uno de sus {r.expedientes.length} expedientes esté completo.</span>
                )}
              </span>
              {pr.abierta && <ArrowRight aria-hidden className="size-4 shrink-0" />}
            </>
          );
          return (
            <li key={r.id}>
              {pr.abierta ? (
                <Link href={`/rpg/residencia/${r.id}`} className={cn("flex items-start gap-4 rounded-card border-2 bg-surface p-4 hover:bg-sunken", pr.aprobada ? "border-accent" : "border-line")}>
                  {cuerpo}
                </Link>
              ) : (
                <div className="flex items-start gap-4 rounded-card border border-dashed border-line p-4 text-muted">{cuerpo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function RotacionView({ id }: { id: string }) {
  const r = ROTACION[id];
  const rpg = useRpg() ?? EMPTY;
  const pr = progresoRotacion(r, rpg);
  const [guardia, setGuardia] = useState<{ ids: string[]; i: number; res: Array<{ aprobo: boolean; xp: number }> } | null>(null);
  const exps = new Set(r.expedientes);
  const actividades = [
    ...CASOS.filter((c) => exps.has(c.expediente)).map((c) => ({ id: c.id, href: `/rpg/hospital/${c.id}`, tipo: "Hospital", titulo: c.titulo })),
    ...DETECTIVES.filter((c) => exps.has(c.expediente)).map((c) => ({ id: c.id, href: `/rpg/detective/${c.id}`, tipo: "Detective", titulo: c.titulo })),
    ...DUELOS.filter((c) => exps.has(c.expediente)).map((c) => ({ id: c.id, href: `/rpg/duelo/${c.id}`, tipo: "Duelo", titulo: c.titulo })),
    ...pr.listos.filter((e) => EXPEDIENTE[e].oral.length).map((e) => ({ id: `tribunal-${e}`, href: `/rpg/tribunal/${e}`, tipo: "Tribunal", titulo: EXPEDIENTE[e].titulo })),
  ];

  function empezar() {
    setGuardia({ ids: armarGuardia(r, rpg), i: 0, res: [] });
    window.scrollTo({ top: 0 });
  }

  if (guardia) return <Guardia r={r} g={guardia} setG={setGuardia} reiniciar={empezar} />;

  return (
    <Marco r={r}>
      <p className="rounded-card bg-hero p-5 leading-relaxed text-hero-ink">{r.jefe}</p>
      <section className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Pase de guardia</h2>
          <span className="text-sm text-muted">
            {pr.aprobadas} de {pr.total} competencias aprobadas
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">Hasta 8 comprobaciones de toda la rotación, intercaladas: primero lo que venció, después lo que fallaste y lo nuevo. Cada una cuenta igual que en el expediente.</p>
        <button type="button" onClick={empezar} className={cn(primario, "self-start")}>
          Tomar la guardia
        </button>
      </section>

      <section aria-labelledby="exps" className="flex flex-col gap-2">
        <h2 id="exps" className="font-semibold">
          Expedientes de la rotación
        </h2>
        <ul className="grid gap-2 desk:grid-cols-2">
          {r.expedientes.map((e) => {
            const x = EXPEDIENTE[e];
            const completo = x.estado === "completo";
            const niv = competencias(x.chequeos, rpg);
            return (
              <li key={e}>
                <Link href={`/rpg/expediente/${e}`} className={cn("flex items-center gap-3 rounded-card border bg-surface p-3 hover:bg-sunken", completo ? "border-line" : "border-dashed border-line text-muted")}>
                  {completo ? <Sello niveles={niv} size={40} dominado={dominado(niv)} /> : <Lock aria-hidden className="size-4 shrink-0" />}
                  <span className="flex-1 text-sm">
                    <span className="block font-semibold">{x.titulo}</span>
                    {completo ? (dominado(niv) ? "Dominado" : "Completo") : "En desarrollo: todavía no cuenta para la rotación"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {actividades.length > 0 && (
        <section aria-labelledby="act" className="flex flex-col gap-2">
          <h2 id="act" className="font-semibold">
            Casos, duelos y tribunal
          </h2>
          <ul className="flex flex-col gap-2">
            {actividades.map((a) => {
              const st = rpg.chequeos[a.id];
              return (
                <li key={a.id}>
                  <Link href={a.href} className="flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 text-sm hover:bg-sunken">
                    <span className="w-20 shrink-0 font-semibold text-accent-text">{a.tipo}</span>
                    <span className="flex-1">{a.titulo}</span>
                    {st && <span className="shrink-0 text-muted">{st.ultimoOk ? "Aprobado" : "A repetir"}</span>}
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </Marco>
  );
}

type G = { ids: string[]; i: number; res: Array<{ aprobo: boolean; xp: number }> };

function Guardia({ r, g, setG, reiniciar }: { r: Rotacion; g: G; setG: (g: G | null) => void; reiniciar: () => void }) {
  if (!g.ids.length)
    return (
      <Marco r={r}>
        <p className="rounded-card bg-sunken p-5">No hay comprobaciones en esta rotación todavía.</p>
      </Marco>
    );
  const fin = g.i >= g.ids.length;
  if (fin) {
    const ok = g.res.filter((x) => x.aprobo).length;
    const xp = g.res.reduce((n, x) => n + x.xp, 0);
    return (
      <Marco r={r}>
        <div className={cn("rounded-card p-5", ok === g.ids.length ? "bg-accent-soft" : "bg-sunken")} role="status">
          <p className="font-display text-xl font-semibold">Guardia cerrada</p>
          <p className="mt-1 text-sm">
            {ok} de {g.ids.length} aprobadas{xp > 0 ? ` · +${xp} XP` : ""}. {ok < g.ids.length ? "Lo que fallaste vuelve en 10 minutos." : "Pase impecable."}
          </p>
        </div>
        <ol className="flex flex-col gap-1 text-sm">
          {g.ids.map((id, k) => (
            <li key={id} className="flex justify-between gap-3">
              <Link href={`/rpg/expediente/${CHEQUEOS[id].expediente}#${CHEQUEOS[id].seccion}`} className="truncate hover:underline">
                {CHEQUEOS[id].pregunta}
              </Link>
              <span className={cn("shrink-0", g.res[k]?.aprobo ? "text-accent-text" : "text-muted")}>{g.res[k]?.aprobo ? "Aprobada" : "A repasar"}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={reiniciar} className={primario}>
            Otra guardia
          </button>
          <button type="button" onClick={() => setG(null)} className="rounded-btn border border-line px-4 py-2 text-sm font-medium hover:bg-sunken">
            Volver a la rotación
          </button>
        </div>
      </Marco>
    );
  }
  const c = CHEQUEOS[g.ids[g.i]];
  const respondida = g.res.length > g.i;
  return (
    <Marco r={r}>
      <div className="flex items-center justify-between gap-3 text-sm">
        <p className="font-semibold">
          Paciente {g.i + 1} de {g.ids.length} · {EXPEDIENTE[c.expediente].titulo}
        </p>
        <p className="text-muted">{g.res.filter((x) => x.aprobo).length} aprobadas</p>
      </div>
      <div className="flex gap-1" aria-hidden>
        {g.ids.map((id, k) => (
          <span key={id} className={cn("h-1.5 flex-1 rounded-full", k < g.res.length ? (g.res[k].aprobo ? "bg-accent" : "bg-ink/30") : k === g.i ? "bg-accent/40" : "bg-sunken")} />
        ))}
      </div>
      <Chequeo key={c.id} c={c} sinReintento onRespondido={(x) => setG({ ...g, res: [...g.res, x] })} />
      {respondida && (
        <button type="button" onClick={() => setG({ ...g, i: g.i + 1 })} className={cn(primario, "self-start")}>
          {g.i + 1 < g.ids.length ? "Siguiente paciente" : "Cerrar la guardia"}
        </button>
      )}
    </Marco>
  );
}

function Marco({ r, children }: { r: Rotacion; children: React.ReactNode }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg/residencia" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Residencia
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Rotación</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.5rem]">{r.servicio}</h1>
        </div>
      </header>
      {children}
    </div>
  );
}
