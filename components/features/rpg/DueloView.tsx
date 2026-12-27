"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, Swords, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { DUELO } from "@/lib/rpg/duelo";
import { PUNTO_EXPLICACION, PUNTO_RASGO, puntajeDuelo, type RondaJugada } from "@/lib/rpg/duelo/motor";
import type { Duelo, Lado } from "@/lib/rpg/duelo/types";
import { FUENTES } from "@/lib/rpg/expedientes";
import { responder } from "@/lib/rpg/progreso";
import { SECCION_TITULO } from "@/lib/rpg/secciones";
import { updateRpg } from "@/lib/rpg/store";
import { premarcar } from "@/lib/rpg/tribunal";
import { Verificar } from "./Bloques";

const primario = "rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40";
const area = "w-full rounded-btn border border-line bg-surface p-3 text-sm leading-relaxed focus:border-accent focus:outline-none";

type Paso = "rasgos" | "rasgos-ok" | "pregunta" | "correccion";

export function DueloView({ id }: { id: string }) {
  const duelo = DUELO[id];
  const [ronda, setRonda] = useState(0);
  const [paso, setPaso] = useState<Paso>("rasgos");
  const [lados, setLados] = useState<Array<Lado | null>>(() => duelo.rondas[0].rasgos.map(() => null));
  const [texto, setTexto] = useState("");
  const [marcas, setMarcas] = useState<Record<string, boolean>>({});
  const [jugadas, setJugadas] = useState<RondaJugada[]>([]);
  const [fin, setFin] = useState<{ xp: number } | null>(null);

  const r = duelo.rondas[ronda];
  const nombre: Record<Lado, string> = { a: duelo.aCorto, b: duelo.bCorto, ambos: "Ambas", ninguno: "Ninguna" };
  const enCurso: RondaJugada | null = paso === "rasgos" ? null : { lados: lados as Lado[], puntos: paso === "correccion" ? marcas : {} };
  const parcial = puntajeDuelo(duelo, enCurso ? [...jugadas, enCurso] : jugadas);

  function reiniciar() {
    setRonda(0);
    setPaso("rasgos");
    setLados(duelo.rondas[0].rasgos.map(() => null));
    setTexto("");
    setMarcas({});
    setJugadas([]);
    setFin(null);
  }

  function siguiente() {
    const nuevas = [...jugadas, { lados: lados as Lado[], puntos: marcas }];
    setJugadas(nuevas);
    if (ronda + 1 < duelo.rondas.length) {
      setRonda(ronda + 1);
      setLados(duelo.rondas[ronda + 1].rasgos.map(() => null));
      setTexto("");
      setMarcas({});
      setPaso("rasgos");
    } else {
      const res = puntajeDuelo(duelo, nuevas);
      let xp = 0;
      updateRpg((s) => {
        const out = responder(s, { id: duelo.id, dificultad: duelo.dificultad }, res.aprobado, res.completo ? "seguro" : "dudo");
        xp = out.xp;
        return out.state;
      });
      setFin({ xp });
    }
    window.scrollTo({ top: 0 });
  }

  if (fin) return <Acta duelo={duelo} jugadas={jugadas} xp={fin.xp} reiniciar={reiniciar} nombre={nombre} />;

  return (
    <Marco duelo={duelo}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-card bg-hero p-4 text-hero-ink">
        <p className="text-right font-display text-lg leading-tight font-semibold">{duelo.a}</p>
        <Swords aria-hidden className="size-6" />
        <p className="font-display text-lg leading-tight font-semibold">{duelo.b}</p>
      </div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <p className="font-semibold">
          Ronda {ronda + 1} de {duelo.rondas.length} · {r.eje}
        </p>
        <p className="tabular-nums text-muted" aria-live="polite">
          {parcial.puntos} puntos
        </p>
      </div>
      <div className="flex gap-1" aria-hidden>
        {duelo.rondas.map((x, i) => (
          <span key={x.eje} className={cn("h-1.5 flex-1 rounded-full", i < ronda ? "bg-accent" : i === ronda ? "bg-accent/50" : "bg-sunken")} />
        ))}
      </div>

      {(paso === "rasgos" || paso === "rasgos-ok") && (
        <section aria-labelledby="rasgos" className="flex flex-col gap-3">
          <h2 id="rasgos" className="font-semibold">
            ¿De cuál es cada rasgo? <span className="font-normal text-muted">({PUNTO_RASGO} punto cada uno)</span>
          </h2>
          <ul className="flex flex-col gap-3">
            {r.rasgos.map((x, i) => {
              const elegido = lados[i];
              const revelado = paso === "rasgos-ok";
              const ok = elegido === x.lado;
              return (
                <li key={x.texto} className={cn("rounded-card border p-4", revelado ? (ok ? "border-accent bg-accent-soft/40" : "border-line bg-honey-soft/50") : "border-line bg-surface")}>
                  <p className="font-medium">{x.texto}</p>
                  <div role="group" aria-label={`Ubicar: ${x.texto}`} className="mt-2 flex flex-wrap gap-2">
                    {(["a", "b", "ambos", "ninguno"] as Lado[]).map((l) => (
                      <button
                        key={l}
                        type="button"
                        disabled={revelado}
                        aria-pressed={elegido === l}
                        onClick={() => setLados((v) => v.map((y, k) => (k === i ? l : y)))}
                        className={cn("rounded-full border px-3 py-1 text-sm disabled:cursor-default", elegido === l ? "border-accent bg-accent-soft font-semibold" : "border-line", revelado && x.lado === l && "ring-2 ring-accent")}
                      >
                        {nombre[l]}
                      </button>
                    ))}
                  </div>
                  {revelado && (
                    <p className="mt-2 flex items-start gap-2 text-sm">
                      {ok ? <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" /> : <X aria-hidden className="mt-0.5 size-4 shrink-0" />}
                      <span>
                        {!ok && <strong>Es de: {nombre[x.lado]}. </strong>}
                        {x.por}
                      </span>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {paso === "rasgos" ? (
            <button type="button" disabled={lados.some((l) => l === null)} onClick={() => setPaso("rasgos-ok")} className={cn(primario, "self-start")}>
              Comprobar
            </button>
          ) : (
            <button type="button" onClick={() => setPaso("pregunta")} className={cn(primario, "self-start")}>
              A la pregunta de la ronda
            </button>
          )}
        </section>
      )}

      {(paso === "pregunta" || paso === "correccion") && (
        <section aria-labelledby="pregunta" className="flex flex-col gap-3">
          <h2 id="pregunta" className="font-display text-xl leading-snug font-semibold">
            {r.pregunta}
          </h2>
          <p className="text-sm text-muted">Explicá el porqué: cada punto de la explicación vale {PUNTO_EXPLICACION}, el triple que un rasgo.</p>
          <textarea aria-label="Tu explicación" rows={6} value={texto} readOnly={paso === "correccion"} onChange={(e) => setTexto(e.target.value)} className={area} placeholder="Qué pasa, por qué pasa y qué cambia entre las dos." />
          {paso === "pregunta" ? (
            <button
              type="button"
              disabled={texto.trim().length < 10}
              onClick={() => {
                setMarcas(premarcar(texto, r.puntos));
                setPaso("correccion");
              }}
              className={cn(primario, "self-start")}
            >
              Corregir
            </button>
          ) : (
            <>
              <div className="rounded-card bg-sunken p-4">
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">Respuesta modelo</p>
                <p className="mt-1 leading-relaxed">{r.modelo}</p>
              </div>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 text-sm font-semibold">Puntos que tu respuesta cubre (premarcados por palabras clave; corregí con honestidad)</legend>
                {r.puntos.map((p) => (
                  <label key={p.id} className="flex cursor-pointer items-start gap-2 text-sm">
                    <input type="checkbox" checked={!!marcas[p.id]} onChange={(e) => setMarcas((m) => ({ ...m, [p.id]: e.target.checked }))} className="mt-1 accent-[var(--color-accent)]" />
                    <span>{p.texto}</span>
                  </label>
                ))}
              </fieldset>
              <button type="button" onClick={siguiente} className={cn(primario, "self-start")}>
                {ronda + 1 < duelo.rondas.length ? "Siguiente ronda" : "Ver el acta del duelo"}
              </button>
            </>
          )}
        </section>
      )}
    </Marco>
  );
}

function Acta({ duelo, jugadas, xp, reiniciar, nombre }: { duelo: Duelo; jugadas: RondaJugada[]; xp: number; reiniciar: () => void; nombre: Record<Lado, string> }) {
  const res = puntajeDuelo(duelo, jugadas);
  return (
    <Marco duelo={duelo}>
      <div className={cn("rounded-card p-5", res.aprobado ? "bg-accent-soft" : "bg-honey-soft")} role="status">
        <p className="font-display text-xl font-semibold">{res.aprobado ? "Duelo ganado" : "Duelo perdido"}</p>
        <p className="mt-1 text-sm">
          {res.puntos} de {res.maximo} puntos · rasgos {res.rasgos}/{res.rasgosTotal} · explicación {res.expl}/{res.explTotal}
          {xp > 0 ? ` · +${xp} XP` : ""}
        </p>
        {!res.aprobado && <p className="mt-1 text-sm">Se gana con el 75% de los rasgos y el 60% de los puntos de explicación.</p>}
      </div>
      <ul className="flex flex-col gap-3">
        {duelo.rondas.map((r, i) => {
          const j = jugadas[i];
          const bien = r.rasgos.filter((x, k) => j.lados[k] === x.lado).length;
          const faltan = r.puntos.filter((p) => !j.puntos[p.id]);
          return (
            <li key={r.eje} className="flex flex-col gap-2 rounded-card border border-line bg-surface p-5">
              <p className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold">{r.eje}</span>
                <span className="text-sm text-muted">
                  rasgos {bien}/{r.rasgos.length} · explicación {r.puntos.length - faltan.length}/{r.puntos.length}
                </span>
              </p>
              {r.rasgos
                .filter((x, k) => j.lados[k] !== x.lado)
                .map((x) => (
                  <p key={x.texto} className="text-sm">
                    <strong>{x.texto}:</strong> es de {nombre[x.lado]}. {x.por}
                  </p>
                ))}
              {faltan.length > 0 && <p className="text-sm">Faltó en la explicación: {faltan.map((p) => p.texto.toLowerCase()).join("; ")}.</p>}
              <Link href={`/rpg/expediente/${duelo.expediente}#${r.tema}`} className="self-start text-sm font-medium text-accent-text hover:underline">
                Repasar: {SECCION_TITULO[r.tema]}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="flex gap-2 text-sm text-muted">
        <BookOpen aria-hidden className="mt-0.5 size-4 shrink-0" />
        <span>Fuentes: {duelo.fuentes.map((f) => `${FUENTES[f].author}, ${FUENTES[f].title}`).join(" · ")}.</span>
      </p>
      {duelo.verificar?.length ? <Verificar items={duelo.verificar} /> : null}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={reiniciar} className={primario}>
          Revancha
        </button>
        <Link href="/rpg/duelo" className="rounded-btn border border-line px-4 py-2 text-sm font-medium hover:bg-sunken">
          Otros duelos
        </Link>
      </div>
    </Marco>
  );
}

function Marco({ duelo, children }: { duelo: Duelo; children: React.ReactNode }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg/duelo" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Duelos
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Duelo de patologías</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.5rem]">{duelo.titulo}</h1>
        </div>
      </header>
      {children}
    </div>
  );
}
