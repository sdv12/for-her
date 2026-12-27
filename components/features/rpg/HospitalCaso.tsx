"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowDown, ArrowLeft, ArrowUp, BookOpen, ChevronDown, Minus } from "lucide-react";
import { cn } from "@/lib/cn";
import { FUENTES } from "@/lib/rpg/expedientes";
import { CASO } from "@/lib/rpg/hospital";
import { mezclar } from "@/lib/rpg/mezclar";
import { aplicar, bandera, CLASE_LABEL, ctxDe, nuevaPartida, ordenesVisibles, puntaje, terminada, type Partida, type Turno } from "@/lib/rpg/hospital/motor";
import type { Caso, Clase, NivelCaso, TipoOrden, Valores } from "@/lib/rpg/hospital/types";
import { responder } from "@/lib/rpg/progreso";
import { SECCION_TITULO } from "@/lib/rpg/secciones";
import { updateRpg } from "@/lib/rpg/store";
import { Verificar } from "./Bloques";

export const NIVEL_CASO: Record<NivelCaso, string> = {
  inicial: "Inicial",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
  guardia: "Guardia",
  "terapia-intensiva": "Terapia intensiva",
  integrador: "Integrador",
};

const TIPOS: Array<{ id: TipoOrden; label: string }> = [
  { id: "estudio", label: "Estudios" },
  { id: "tratamiento", label: "Tratamiento" },
  { id: "monitoreo", label: "Monitoreo" },
  { id: "conducta", label: "Conducta" },
];

const TONO: Record<Clase, string> = {
  clave: "bg-accent-soft text-accent-text",
  util: "bg-sage-soft",
  neutro: "bg-sunken",
  innecesario: "bg-honey-soft",
  riesgoso: "bg-ink text-surface",
};

const primario = "rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40";

export function HospitalCaso({ id }: { id: string }) {
  const caso = CASO[id];
  const [p, setP] = useState<Partida | null>(null);
  const [sel, setSel] = useState<string[]>([]);
  const [turno, setTurno] = useState<Turno | null>(null);
  const [registrado, setRegistrado] = useState<{ xp: number } | null>(null);
  const [relato, setRelato] = useState("");

  if (!p)
    return (
      <Marco caso={caso}>
        <div className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
          <p className="leading-relaxed">
            {caso.paciente.nombre}, {caso.paciente.edad} años. {caso.paciente.resumen}
          </p>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-muted">
            <li>El caso avanza en {caso.fases.length} momentos. En cada uno elegís las órdenes que darías.</li>
            <li>Los estudios muestran resultados solo si los pedís. Los signos vitales se ven siempre.</li>
            <li>Cada orden tiene consecuencias: el paciente evoluciona según lo que indicaste.</li>
            <li>Después de cada momento ves por qué cada orden era clave, útil, neutra, innecesaria o riesgosa, y qué faltó.</li>
            <li>Se aprueba sin órdenes riesgosas y sin omitir las claves. Cuenta para la competencia terapéutica.</li>
          </ul>
          <button type="button" onClick={() => setP(nuevaPartida(caso))} className={cn(primario, "self-start")}>
            Recibir a {caso.paciente.nombre}
          </button>
        </div>
      </Marco>
    );

  if (terminada(caso, p) && !turno) return <Informe caso={caso} p={p} xp={registrado?.xp ?? 0} reiniciar={() => { setP(nuevaPartida(caso)); setSel([]); setRegistrado(null); }} />;

  const fase = caso.fases[turno ? p.fase - 1 : p.fase];
  const c = ctxDe(caso, turno ? { ...p, fase: p.fase - 1 } : p);
  const valores = turno ? (p.previos as Valores) : c.v;
  const ordenes = ordenesVisibles(fase, c);

  function confirmar() {
    setRelato(fase.relato(c));
    const r = aplicar(caso, p!, sel);
    setP(r.partida);
    setTurno(r.turno);
    setSel([]);
    if (terminada(caso, r.partida)) {
      const { aprobado } = puntaje(r.partida);
      let xp = 0;
      updateRpg((s) => {
        const out = responder(s, { id: caso.id, dificultad: caso.dificultad }, aprobado, "seguro");
        xp = out.xp;
        return out.state;
      });
      setRegistrado({ xp });
    }
  }

  return (
    <Marco caso={caso}>
      <div className="flex flex-col gap-5 desk:flex-row desk:items-start">
        <Monitor caso={caso} valores={valores} previos={turno ? null : p.previos} conocidos={new Set(p.conocidos)} />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <p className="text-sm font-semibold text-muted">
            {fase.tiempo} · momento {caso.fases.indexOf(fase) + 1} de {caso.fases.length}
          </p>
          <p className="rounded-card bg-hero p-5 leading-relaxed text-hero-ink">{turno ? relato : fase.relato(c)}</p>

          {!turno ? (
            <>
              {TIPOS.map((t) => {
                const os = mezclar(ordenes.filter((o) => o.tipo === t.id), `${caso.id}:${fase.id}:${t.id}`);
                if (!os.length) return null;
                return (
                  <fieldset key={t.id} className="flex flex-col gap-2">
                    <legend className="mb-1 text-xs font-semibold tracking-wide text-muted uppercase">{t.label}</legend>
                    {os.map((o) => (
                      <label key={o.id} className={cn("flex cursor-pointer items-start gap-2 rounded-btn border px-3 py-2 text-sm", sel.includes(o.id) ? "border-accent bg-accent-soft" : "border-line bg-surface hover:bg-sunken")}>
                        <input type="checkbox" checked={sel.includes(o.id)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, o.id] : s.filter((x) => x !== o.id)))} className="mt-1 accent-[var(--color-accent)]" />
                        <span>{o.label}</span>
                      </label>
                    ))}
                  </fieldset>
                );
              })}
              <button type="button" onClick={confirmar} className={cn(primario, "self-start")}>
                {sel.length ? `Confirmar ${sel.length} ${sel.length === 1 ? "orden" : "órdenes"}` : "Confirmar sin indicar nada"}
              </button>
            </>
          ) : (
            <Devolucion turno={turno} />
          )}

          {turno && (
            <button type="button" onClick={() => setTurno(null)} className={cn(primario, "self-start")}>
              {terminada(caso, p) ? "Ver el informe" : `Avanzar: ${caso.fases[p.fase].tiempo}`}
            </button>
          )}
        </div>
      </div>
    </Marco>
  );
}

function Devolucion({ turno }: { turno: Turno }) {
  return (
    <div className="flex flex-col gap-3">
      {turno.eventos.map((e) => (
        <div key={e.id} role="alert" className="flex gap-3 rounded-card border-2 border-ink px-4 py-3">
          <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{e.titulo}</p>
            <p className="mt-1 text-sm leading-relaxed">{e.explica}</p>
          </div>
        </div>
      ))}
      {turno.decisiones.length > 0 && (
        <ul className="flex flex-col gap-2">
          {turno.decisiones.map((d) => (
            <li key={d.orden} className="rounded-card-sm border border-line bg-surface px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{d.label}</span>
                <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", TONO[d.clase])}>{CLASE_LABEL[d.clase]}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d.por}</p>
            </li>
          ))}
        </ul>
      )}
      {turno.faltaron.length > 0 && (
        <div className="rounded-card-sm border border-dashed border-line px-4 py-3">
          <p className="font-semibold">Te faltó indicar</p>
          <ul className="mt-1 flex flex-col gap-1.5 text-sm">
            {turno.faltaron.map((f) => (
              <li key={f.orden}>
                <span className="font-medium">{f.label}.</span> <span className="text-muted">{f.por}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!turno.decisiones.length && !turno.faltaron.length && !turno.eventos.length && <p className="text-sm text-muted">No indicaste nada y no faltaba nada clave en este momento.</p>}
    </div>
  );
}

function Monitor({ caso, valores, previos, conocidos }: { caso: Caso; valores: Valores; previos: Valores | null; conocidos: Set<string> }) {
  const fila = (id: string) => {
    const prm = caso.parametros.find((x) => x.id === id)!;
    const v = valores[id];
    const known = conocidos.has(id);
    const b = known ? bandera(caso, id, v) : null;
    const prev = previos?.[id];
    const trend = known && typeof v === "number" && typeof prev === "number" && previos && conocidos.has(id) ? (v > prev ? "up" : v < prev ? "down" : "eq") : null;
    return (
      <div key={id} className="flex items-baseline justify-between gap-2 py-1 text-sm">
        <dt className="text-muted">{prm.label}</dt>
        <dd className={cn("flex items-center gap-1 tabular-nums", b && "font-semibold")}>
          {known ? (
            <>
              {typeof v === "number" && prm.dec !== undefined ? v.toFixed(prm.dec).replace(".", ",") : String(v).replace(".", ",")}
              {prm.unidad && <span className="text-xs font-normal text-muted">{prm.unidad}</span>}
              {b && <span className="text-xs">{b === "alto" ? "alto" : "bajo"}</span>}
              {trend === "up" && <ArrowUp aria-label="subió" className="size-3.5" />}
              {trend === "down" && <ArrowDown aria-label="bajó" className="size-3.5" />}
              {trend === "eq" && <Minus aria-label="igual" className="size-3.5 text-muted" />}
            </>
          ) : (
            <span className="text-xs text-muted">sin pedir</span>
          )}
        </dd>
      </div>
    );
  };
  const signos = caso.parametros.filter((x) => x.grupo === "signos").map((x) => x.id);
  const labs = caso.parametros.filter((x) => x.grupo === "laboratorio").map((x) => x.id);
  const ecg = caso.parametros.find((x) => x.grupo === "ecg");
  return (
    <aside aria-label="Monitor del paciente" className="rounded-card border border-line bg-surface p-4 desk:sticky desk:top-6 desk:w-80 desk:shrink-0">
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">Signos vitales</p>
      <dl className="mt-1 divide-y divide-line">{signos.map(fila)}</dl>
      <p className="mt-4 text-xs font-semibold tracking-wide text-muted uppercase">Laboratorio</p>
      <dl className="mt-1 divide-y divide-line">{labs.map(fila)}</dl>
      {ecg && (
        <>
          <p className="mt-4 text-xs font-semibold tracking-wide text-muted uppercase">{ecg.label}</p>
          <p className="mt-1 text-sm">{conocidos.has(ecg.id) ? String(valores[ecg.id]) : <span className="text-xs text-muted">sin pedir</span>}</p>
        </>
      )}
    </aside>
  );
}

function Informe({ caso, p, xp, reiniciar }: { caso: Caso; p: Partida; xp: number; reiniciar: () => void }) {
  const r = puntaje(p);
  const errores = p.registro.flatMap((t) => [...t.decisiones.filter((d) => d.clase === "riesgoso").map((d) => ({ t, txt: `Indicaste: ${d.label}. ${d.por}` })), ...t.faltaron.map((f) => ({ t, txt: `Faltó: ${f.label}. ${f.por}` }))]);
  const eventos = p.registro.flatMap((t) => t.eventos.map((e) => ({ t, e })));
  return (
    <Marco caso={caso}>
      <section aria-labelledby="informe" className="flex flex-col gap-5">
        <div className={cn("rounded-card p-5", r.aprobado ? "bg-accent-soft" : "bg-sunken")}>
          <h2 id="informe" className="font-display text-2xl font-semibold">
            {r.aprobado ? "Caso aprobado" : "Caso no aprobado"}
          </h2>
          <p className="mt-1 text-sm">
            {r.puntos} de {r.maximo} puntos · {r.riesgosas} {r.riesgosas === 1 ? "orden riesgosa" : "órdenes riesgosas"} · {r.faltaron} {r.faltaron === 1 ? "clave omitida" : "claves omitidas"}
            {xp ? ` · +${xp} XP` : ""}
          </p>
          {!r.aprobado && <p className="mt-1 text-sm">Se aprueba sin órdenes riesgosas y sin omitir las claves. Podés volver a jugarlo.</p>}
        </div>

        {eventos.length > 0 && (
          <Bloque titulo="Lo que le pasó al paciente">
            <ul className="flex flex-col gap-2 text-sm">
              {eventos.map(({ t, e }, i) => (
                <li key={i}>
                  <span className="font-semibold">{t.tiempo}: {e.titulo}.</span> {e.explica}
                </li>
              ))}
            </ul>
          </Bloque>
        )}
        {errores.length > 0 && (
          <Bloque titulo="Errores cometidos">
            <ul className="flex flex-col gap-2 text-sm">
              {errores.map(({ t, txt }, i) => (
                <li key={i}>
                  <span className="font-semibold">{t.tiempo}.</span> {txt}
                </li>
              ))}
            </ul>
          </Bloque>
        )}
        <Bloque titulo="Diagnóstico">
          <p className="leading-relaxed">{caso.informe.diagnostico}</p>
        </Bloque>
        <Bloque titulo="Diagnósticos diferenciales">
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed">
            {caso.informe.diferenciales.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </Bloque>
        <Bloque titulo="Fisiopatología">
          <p className="leading-relaxed">{caso.informe.fisiopatologia}</p>
        </Bloque>
        <Bloque titulo="Conducta correcta">
          <p className="leading-relaxed">{caso.informe.conducta}</p>
        </Bloque>
        <details className="group rounded-card border border-line bg-surface">
          <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold">
            Todas tus decisiones, momento por momento
            <ChevronDown aria-hidden className="size-4 transition group-open:rotate-180" />
          </summary>
          <div className="flex flex-col gap-4 border-t border-line px-5 py-4">
            {p.registro.map((t) => (
              <div key={t.fase}>
                <p className="text-sm font-semibold">{t.tiempo}</p>
                <ul className="mt-1 flex flex-col gap-1 text-sm">
                  {t.decisiones.map((d) => (
                    <li key={d.orden} className="flex items-start gap-2">
                      <span className={cn("mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold", TONO[d.clase])}>{CLASE_LABEL[d.clase]}</span>
                      <span>{d.label}</span>
                    </li>
                  ))}
                  {!t.decisiones.length && <li className="text-muted">Sin órdenes.</li>}
                </ul>
              </div>
            ))}
          </div>
        </details>
        <Bloque titulo="Repasar en el expediente">
          <ul className="flex flex-wrap gap-2">
            {caso.informe.temas.map((t) => (
              <li key={t}>
                <Link href={`/rpg/expediente/${caso.expediente}#${t}`} className="inline-flex rounded-card-sm border border-line px-3 py-1.5 text-sm hover:bg-sunken">
                  {SECCION_TITULO[t]}
                </Link>
              </li>
            ))}
          </ul>
        </Bloque>
        <p className="flex gap-2 text-sm text-muted">
          <BookOpen aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>Fuentes: {caso.informe.fuentes.map((f) => `${FUENTES[f].author}, ${FUENTES[f].title}`).join(" · ")}. Caso ficticio, armado para estudiar.</span>
        </p>
        {caso.informe.verificar?.length ? <Verificar items={caso.informe.verificar} /> : null}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={reiniciar} className={primario}>
            Jugar de nuevo
          </button>
          <Link href="/rpg/hospital" className="rounded-btn border border-line px-4 py-2 text-sm font-medium hover:bg-sunken">
            Otros casos
          </Link>
        </div>
      </section>
    </Marco>
  );
}

function Bloque({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2 rounded-card border border-line bg-surface p-5">
      <h3 className="font-semibold">{titulo}</h3>
      {children}
    </section>
  );
}

function Marco({ caso, children }: { caso: Caso; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg/hospital" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Hospital
        </Link>
        <div>
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted">
            <span>{NIVEL_CASO[caso.nivel]}</span>·<span>Caso ficticio</span>
          </p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.5rem]">{caso.titulo}</h1>
        </div>
      </header>
      {children}
    </div>
  );
}
