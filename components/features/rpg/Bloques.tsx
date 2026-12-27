"use client";

import { useState } from "react";
import { ArrowDown, Check, ChevronDown, Gavel, Lightbulb, Pill, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { FARMACOS } from "@/lib/rpg/content";
import { responder, type Confianza } from "@/lib/rpg/progreso";
import { COMPETENCIA_NOMBRE } from "@/lib/rpg/secciones";
import { updateRpg, useRpg } from "@/lib/rpg/store";
import type { Bloque, Chequeo as ChequeoT, Paso } from "@/lib/rpg/types";

export function BloqueView({ b }: { b: Bloque }) {
  switch (b.t) {
    case "texto":
      return (
        <div className="flex flex-col gap-2">
          {b.titulo && <h4 className="font-semibold">{b.titulo}</h4>}
          {b.texto.split("\n\n").map((p, i) => (
            <p key={i} className="leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      );
    case "cadena":
      return <Cadena titulo={b.titulo} pasos={b.pasos} />;
    case "tabla":
      return (
        <figure className="flex flex-col gap-2">
          <figcaption className="font-semibold">{b.titulo}</figcaption>
          <div className="overflow-x-auto rounded-card-sm border border-line">
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <thead className="bg-sunken text-left">
                <tr>
                  {b.columnas.map((c) => (
                    <th key={c} scope="col" className="px-3 py-2 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.filas.map((f, i) => (
                  <tr key={i} className="border-t border-line align-top">
                    {f.map((cell, j) => (j === 0 ? <th key={j} scope="row" className="px-3 py-2 text-left font-medium">{cell}</th> : <td key={j} className="px-3 py-2">{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.nota && <p className="text-sm text-muted">{b.nota}</p>}
        </figure>
      );
    case "correlacion":
      return (
        <div className="rounded-card-sm border border-line">
          <p className="border-b border-line bg-sunken px-4 py-2 text-sm font-semibold">Correlación anatomoclínica · {b.estructura}</p>
          <dl className="grid gap-px bg-line desk:grid-cols-3">
            {[
              ["Función normal", b.normal],
              ["Cuando se altera", b.alterada],
              ["Consecuencia clínica", b.clinica],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface px-4 py-3">
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{k}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "farmaco":
      return <Farmaco id={b.id} />;
    case "perla":
      return (
        <p className="flex gap-3 rounded-card-sm bg-honey-soft px-4 py-3 text-sm leading-relaxed">
          <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>
            <strong>Clave. </strong>
            {b.texto}
          </span>
        </p>
      );
    case "tribunal":
      return (
        <details className="group rounded-card-sm border border-line">
          <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3">
            <Gavel aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" />
            <span className="flex-1 font-medium">{b.pregunta}</span>
            <ChevronDown aria-hidden className="mt-0.5 size-4 shrink-0 transition group-open:rotate-180" />
          </summary>
          <p className="border-t border-line px-4 py-3 text-sm leading-relaxed">{b.respuesta}</p>
        </details>
      );
    case "chequeo":
      return <Chequeo c={b} />;
  }
}

function Cadena({ titulo, pasos }: { titulo: string; pasos: Paso[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const all = open.size === pasos.length;
  const toggle = (i: number) => setOpen((s) => (s.has(i) ? new Set([...s].filter((x) => x !== i)) : new Set([...s, i])));
  return (
    <figure className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="font-semibold">Cadena causal · {titulo}</figcaption>
        <button type="button" onClick={() => setOpen(all ? new Set() : new Set(pasos.map((_, i) => i)))} className="text-sm font-medium text-accent-text underline-offset-2 hover:underline">
          {all ? "Cerrar todos" : "Abrir todos"}
        </button>
      </div>
      <ol className="flex flex-col">
        {pasos.map((p, i) => (
          <li key={i} className="flex flex-col items-stretch">
            {i > 0 && <ArrowDown aria-hidden className="mx-auto my-1 size-4 text-muted" />}
            <div className="rounded-card-sm border border-line bg-surface">
              <button type="button" aria-expanded={open.has(i)} onClick={() => toggle(i)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left">
                <span className="w-28 shrink-0 text-xs font-semibold text-accent-text uppercase">{p.etapa}</span>
                <span className="flex-1 font-medium">{p.titulo}</span>
                <ChevronDown aria-hidden className={cn("size-4 shrink-0 transition", open.has(i) && "rotate-180")} />
              </button>
              {open.has(i) && <p className="border-t border-line px-4 py-2.5 text-sm leading-relaxed">{p.explica}</p>}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Farmaco({ id }: { id: string }) {
  const f = FARMACOS[id];
  if (!f) return null;
  const campos: Array<[string, string]> = [
    ["Diana terapéutica", f.diana],
    ["Mecanismo de acción", f.mecanismo],
    ["Efectos fisiológicos", f.efectos],
    ["Indicaciones", f.indicaciones],
    ["Contraindicaciones", f.contraindicaciones],
    ["Efectos adversos", f.adversos],
    ["Interacciones relevantes", f.interacciones],
    ["Por qué se elige", f.eleccion],
  ];
  return (
    <details className="group rounded-card-sm border border-line">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3">
        <Pill aria-hidden className="size-4 shrink-0 text-accent-text" />
        <span className="flex-1">
          <span className="font-semibold">Ficha · {f.nombre}</span>
          <span className="block text-sm text-muted">{f.grupo}</span>
        </span>
        <ChevronDown aria-hidden className="size-4 shrink-0 transition group-open:rotate-180" />
      </summary>
      <dl className="flex flex-col gap-3 border-t border-line px-4 py-3">
        {campos.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{k}</dt>
            <dd className="mt-0.5 text-sm leading-relaxed">{v}</dd>
          </div>
        ))}
        {f.verificar?.length ? <Verificar items={f.verificar} /> : null}
      </dl>
    </details>
  );
}

export function Verificar({ items }: { items: string[] }) {
  return (
    <div className="rounded-card-sm border border-dashed border-line px-3 py-2 text-sm text-muted">
      <p className="font-semibold">Para verificar con la guía vigente</p>
      <ul className="mt-1 list-disc pl-5">
        {items.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    </div>
  );
}

const CONFIANZAS: Array<{ id: Confianza; label: string }> = [
  { id: "seguro", label: "Seguro" },
  { id: "dudo", label: "Dudo" },
  { id: "adivino", label: "Adivino" },
];

export function Chequeo({ c, onRespondido, sinReintento }: { c: ChequeoT; onRespondido?: (r: { aprobo: boolean; xp: number }) => void; sinReintento?: boolean }) {
  const rpg = useRpg();
  const [sel, setSel] = useState<number | null>(null);
  const [conf, setConf] = useState<Confianza | null>(null);
  const [res, setRes] = useState<{ ok: boolean; aprobo: boolean; xp: number } | null>(null);
  const st = rpg?.chequeos[c.id];

  function enviar() {
    if (sel === null || !conf) return;
    const ok = c.opciones[sel].ok;
    let out = { aprobo: false, xp: 0 };
    updateRpg((s) => {
      const r = responder(s, c, ok, conf);
      out = r;
      return r.state;
    });
    setRes({ ok, ...out });
    onRespondido?.(out);
  }

  const name = `q-${c.id}`;
  return (
    <fieldset className="rounded-card-sm border border-line bg-surface px-4 py-3">
      <legend className="sr-only">Comprobación</legend>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-wide text-muted uppercase">
        <span>
          Comprobación · {COMPETENCIA_NOMBRE[c.competencia]} · {"●".repeat(c.dificultad)}
          {"○".repeat(3 - c.dificultad)}
        </span>
        {st && !res && (
          <span className={st.ultimoOk ? "text-accent-text" : ""}>
            {st.ultimoOk ? "Aprobada" : "A repasar"}
            {st.due_at ? ` · repaso ${new Date(st.due_at).toLocaleDateString("es-AR", { day: "numeric", month: "short" })}` : ""}
          </span>
        )}
      </div>
      <p className="mt-2 font-medium">{c.pregunta}</p>
      <div className="mt-3 flex flex-col gap-2">
        {c.opciones.map((o, i) => {
          const shown = res !== null;
          return (
            <label
              key={i}
              className={cn(
                "flex cursor-pointer flex-col gap-1 rounded-btn border px-3 py-2 text-sm",
                !shown && (sel === i ? "border-accent bg-accent-soft" : "border-line hover:bg-sunken"),
                shown && o.ok && "border-accent bg-accent-soft",
                shown && !o.ok && sel === i && "border-ink/40 bg-sunken",
                shown && !o.ok && sel !== i && "border-line",
                shown && "cursor-default",
              )}
            >
              <span className="flex items-start gap-2">
                <input type="radio" name={name} checked={sel === i} disabled={shown} onChange={() => setSel(i)} className="mt-1 accent-[var(--color-accent)]" />
                <span className="flex-1">{o.texto}</span>
                {shown && (o.ok ? <Check aria-label="Correcta" className="size-4 text-accent-text" /> : sel === i ? <X aria-label="Tu respuesta" className="size-4" /> : null)}
              </span>
              {shown && <span className="pl-6 text-muted">{o.por}</span>}
            </label>
          );
        })}
      </div>
      {!res ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted">¿Qué tan seguro estás?</span>
          {CONFIANZAS.map((x) => (
            <button key={x.id} type="button" aria-pressed={conf === x.id} onClick={() => setConf(x.id)} className={cn("rounded-full border px-3 py-1 text-sm", conf === x.id ? "border-accent bg-accent-soft font-medium" : "border-line hover:bg-sunken")}>
              {x.label}
            </button>
          ))}
          <button type="button" disabled={sel === null || !conf} onClick={enviar} className="ml-auto rounded-btn bg-accent px-4 py-1.5 text-sm font-semibold text-accent-ink disabled:opacity-40">
            Responder
          </button>
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-2 text-sm">
          <p role="status" className="font-semibold">
            {res.aprobo ? `Aprobada${res.xp ? ` · +${res.xp} XP` : " · ya estaba aprobada; el próximo repaso a tiempo suma"}` : res.ok ? "Correcta, pero marcaste «adivino»: no aprueba. Vuelve en 10 minutos." : "No era esa. Vuelve en 10 minutos para que la fijes."}
          </p>
          <p className="leading-relaxed">{c.explica}</p>
          {!sinReintento && (
            <button type="button" onClick={() => { setRes(null); setSel(null); setConf(null); }} className="self-start text-sm font-medium text-accent-text underline-offset-2 hover:underline">
              Responder de nuevo
            </button>
          )}
        </div>
      )}
    </fieldset>
  );
}
