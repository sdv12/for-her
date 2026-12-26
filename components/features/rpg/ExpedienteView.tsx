"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, ChevronDown, Gavel, Stethoscope } from "lucide-react";
import { cn } from "@/lib/cn";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ESTADO_LABEL, EXPEDIENTE, FUENTES, type Expediente, type SeccionResuelta } from "@/lib/rpg/expedientes";
import { competencias, dominado } from "@/lib/rpg/progreso";
import { CAPITULOS, COMPETENCIAS, SECCION_TITULO, SECCIONES } from "@/lib/rpg/secciones";
import { updateRpg, useRpg } from "@/lib/rpg/store";
import type { Bloque, Nivel } from "@/lib/rpg/types";
import { BloqueView, Verificar } from "./Bloques";
import { NIVEL_LABEL, Sello } from "./Sello";

const NUM = Object.fromEntries(SECCIONES.map((s, i) => [s.id, i + 1]));

function tieneContenido(s: SeccionResuelta) {
  return !!(s.manual || s.conceptos.length || s.misiones.length || s.enlaces.length || s.errores.length || s.fuentes.length);
}

export function ExpedienteView({ id }: { id: string }) {
  const e = EXPEDIENTE[id];
  const rpg = useRpg();
  const isDesk = useMediaQuery(DESKTOP_QUERY);
  useEffect(() => {
    updateRpg((s) => (s.ultimo === id ? s : { ...s, ultimo: id }));
  }, [id]);

  const niveles = competencias(e.chequeos, rpg ?? { v: 1, xp: 0, leidas: {}, chequeos: {}, ultimo: null });
  const leidas = SECCIONES.filter((s) => rpg?.leidas[`${id}:${s.id}`]).length;

  return (
    <div className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-5 pt-safe desk:pt-10">
        <Link href="/rpg/biblioteca" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Biblioteca
        </Link>
        <div className="flex flex-col gap-5 desk:flex-row desk:items-start desk:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="text-sm font-semibold text-muted">
              Expediente · {e.ejeTitulo} · {ESTADO_LABEL[e.estado]}
            </p>
            <h1 className="mt-1 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">{e.titulo}</h1>
            {e.resumen && <p className="mt-3 leading-relaxed text-muted">{e.resumen}</p>}
            {e.oral.length > 0 && (
              <Link href={`/rpg/tribunal/${id}`} className="mt-4 inline-flex items-center gap-2 rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-accent-ink">
                <Gavel aria-hidden className="size-4" /> Rendir ante el tribunal
              </Link>
            )}
            <div className="mt-4 flex max-w-sm flex-col gap-1.5">
              <ProgressBar value={leidas} max={SECCIONES.length} label="Secciones estudiadas" />
              <p className="text-sm text-muted">
                {leidas} de {SECCIONES.length} secciones estudiadas · {e.conContenido} con contenido
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-card border border-line bg-surface p-4">
            <Sello niveles={niveles} size={104} dominado={dominado(niveles)} />
            <ul className="flex flex-col gap-0.5 text-xs">
              {COMPETENCIAS.map((c) => (
                <li key={c.id} className="flex justify-between gap-3">
                  <span>{c.nombre}</span>
                  <span className="text-muted">{NIVEL_LABEL[niveles[c.id]]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {e.estado === "base" && (
          <p className="rounded-card-sm bg-sunken px-4 py-3 text-sm leading-relaxed">
            Este expediente se arma con los conceptos de la campaña de MediQuest. Las secciones vacías dicen que están pendientes: no hay contenido de relleno. Todavía no tiene comprobaciones, así que el sello no avanza.
          </p>
        )}
      </header>

      <div className="flex flex-col gap-8 desk:flex-row desk:items-start">
        <nav aria-label="Índice del expediente" className="desk:sticky desk:top-6 desk:w-60 desk:shrink-0">
          {isDesk ? (
            <Indice id={id} e={e} leidas={rpg?.leidas ?? {}} />
          ) : (
            <details className="group rounded-card border border-line bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold">
                Índice <ChevronDown aria-hidden className="size-4 transition group-open:rotate-180" />
              </summary>
              <Indice id={id} e={e} leidas={rpg?.leidas ?? {}} />
            </details>
          )}
        </nav>

        <div className="flex min-w-0 flex-1 flex-col gap-10">
          {CAPITULOS.map((cap) => (
            <section key={cap.id} aria-labelledby={`cap-${cap.id}`} className="flex flex-col gap-6">
              <h2 id={`cap-${cap.id}`} className="border-b border-line pb-2 font-display text-2xl font-semibold">
                {cap.titulo}
              </h2>
              {cap.secciones.map((s) => (
                <SeccionView key={s.id} expediente={id} s={e.secciones.find((x) => x.id === s.id)!} leida={!!rpg?.leidas[`${id}:${s.id}`]} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function Indice({ id, e, leidas }: { id: string; e: Expediente; leidas: Record<string, string> }) {
  return (
    <ol className="flex max-h-[70vh] flex-col gap-3 overflow-y-auto px-4 pb-4 text-sm desk:max-h-[calc(100vh-3rem)] desk:px-0">
      {CAPITULOS.map((cap) => (
        <li key={cap.id}>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">{cap.titulo}</p>
          <ol className="mt-1 flex flex-col">
            {cap.secciones.map((s) => {
              const r = e.secciones.find((x) => x.id === s.id)!;
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={cn("flex items-center gap-2 rounded px-1 py-0.5 hover:bg-sunken", !tieneContenido(r) && "text-muted")}>
                    <span className="w-5 text-right text-xs text-muted tabular-nums">{NUM[s.id]}</span>
                    <span className="flex-1">{s.titulo}</span>
                    {leidas[`${id}:${s.id}`] && <Check aria-label="Estudiada" className="size-3.5 text-accent-text" />}
                  </a>
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}

function porNivel(bloques: Bloque[], n: Nivel) {
  return bloques.filter((b) => b.nivel === n);
}

function SeccionView({ expediente, s, leida }: { expediente: string; s: SeccionResuelta; leida: boolean }) {
  const bloques = s.manual?.bloques ?? [];
  const A = porNivel(bloques, "A");
  const B = porNivel(bloques, "B");
  const C = porNivel(bloques, "C");
  const conB = s.conceptos.filter((c) => c.deep);
  const conC = s.conceptos.filter((c) => c.misconceptions.length);
  const vacia = !tieneContenido(s);
  const key = `${expediente}:${s.id}`;

  return (
    <article id={s.id} aria-labelledby={`t-${s.id}`} className="flex scroll-mt-6 flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id={`t-${s.id}`} className="text-xl font-semibold">
          <span className="mr-2 text-muted tabular-nums">{NUM[s.id]}.</span>
          {SECCION_TITULO[s.id]}
        </h3>
        {!vacia && (
          <button
            type="button"
            aria-pressed={leida}
            onClick={() =>
              updateRpg((st) => {
                const leidas = { ...st.leidas };
                if (leidas[key]) delete leidas[key];
                else leidas[key] = new Date().toISOString();
                return { ...st, leidas };
              })
            }
            className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm", leida ? "border-accent bg-accent-soft font-medium" : "border-line text-muted hover:bg-sunken")}
          >
            {leida && <Check aria-hidden className="size-3.5" />}
            {leida ? "Estudiada" : "Marcar estudiada"}
          </button>
        )}
      </div>

      {vacia && <p className="text-sm text-muted">Pendiente: este expediente todavía no tiene contenido en esta sección.</p>}

      {A.map((b, i) => (
        <BloqueView key={`a${i}`} b={b} />
      ))}

      {s.conceptos.length > 0 && (
        <div className="flex flex-col gap-3">
          {s.manual && <p className="text-xs font-semibold tracking-wide text-muted uppercase">De la campaña de MediQuest</p>}
          {s.conceptos.map((c) => (
            <div key={c.id} className="flex flex-col gap-1">
              <h4 className="font-semibold">{c.title}</h4>
              <p className="leading-relaxed">{c.micro}</p>
            </div>
          ))}
        </div>
      )}

      {s.misiones.length > 0 && (
        <ul className="flex flex-col gap-2">
          {s.misiones.map((m) => (
            <li key={m.id}>
              <Link href={`/casos/mision/${m.id}`} className="flex items-center gap-3 rounded-card-sm border border-line bg-surface px-4 py-3 hover:bg-sunken">
                <Stethoscope aria-hidden className="size-4 text-accent-text" />
                <span className="flex-1">
                  <span className="font-medium">
                    Misión {m.code} · {m.patient.name}, {m.patient.age} años
                  </span>
                  <span className="block text-sm text-muted">{m.patient.complaint}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="text-sm text-muted">Casos simulados: pacientes ficticios armados para estudiar.</li>
        </ul>
      )}

      {s.enlaces.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {s.enlaces.map((l) => (
            <li key={`${l.expediente}-${l.concepto}`}>
              <Link href={`/rpg/expediente/${l.expediente}`} className="inline-flex flex-col rounded-card-sm border border-line bg-surface px-3 py-2 text-sm hover:bg-sunken">
                <span className="font-medium">{l.titulo}</span>
                {l.concepto && <span className="text-muted">Se conecta por: {l.concepto}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {s.fuentes.length > 0 && <ListaFuentes ids={s.fuentes.map((f) => f.id)} />}

      {(B.length > 0 || conB.length > 0) && (
        <Profundidad nivel="B" titulo="Profundizar · nivel B">
          {B.map((b, i) => (
            <BloqueView key={`b${i}`} b={b} />
          ))}
          {conB.map((c) => (
            <div key={c.id} className="flex flex-col gap-1">
              <h4 className="font-semibold">{c.title}</h4>
              <p className="leading-relaxed">{c.deep}</p>
            </div>
          ))}
        </Profundidad>
      )}

      {(C.length > 0 || conC.length > 0 || s.errores.length > 0) && (
        <Profundidad nivel="C" titulo="Nivel tribunal · C">
          {C.map((b, i) => (
            <BloqueView key={`c${i}`} b={b} />
          ))}
          {[...conC.flatMap((c) => c.misconceptions.map((m) => ({ ...m, concepto: c.title }))), ...s.errores].map((m) => (
            <div key={`${m.id}-${m.concepto}`} className="rounded-card-sm border border-line px-4 py-3 text-sm">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">Trampa · {m.concepto}</p>
              <p className="mt-1 line-through decoration-ink/40">{m.text}</p>
              <p className="mt-1 leading-relaxed">{m.correction}</p>
            </div>
          ))}
        </Profundidad>
      )}

      {s.manual && s.manual.fuentes.length > 0 && <ListaFuentes ids={s.manual.fuentes} compacta />}
      {s.manual?.verificar?.length ? <Verificar items={s.manual.verificar} /> : null}
    </article>
  );
}

function Profundidad({ nivel, titulo, children }: { nivel: Nivel; titulo: string; children: React.ReactNode }) {
  return (
    <details className={cn("group rounded-card border", nivel === "B" ? "border-line bg-surface" : "border-accent/40 bg-accent-soft/40")}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold">
        {titulo}
        <ChevronDown aria-hidden className="size-4 shrink-0 transition group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-4 border-t border-line px-4 py-4">{children}</div>
    </details>
  );
}

function ListaFuentes({ ids, compacta = false }: { ids: string[]; compacta?: boolean }) {
  const fuentes = ids.map((i) => FUENTES[i]).filter(Boolean);
  if (compacta)
    return (
      <p className="flex gap-2 text-sm text-muted">
        <BookOpen aria-hidden className="mt-0.5 size-4 shrink-0" />
        <span>
          Fuentes: {fuentes.map((f) => `${f.author}, ${f.title}`).join(" · ")}
        </span>
      </p>
    );
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {fuentes.map((f) => (
        <li key={f.id} className="rounded-card-sm border border-line bg-surface px-4 py-2.5">
          <span className="font-medium">{f.author}</span>. {f.title}
          {f.edition ? `, ${f.edition}` : ""}.<span className="block text-muted">{f.scope}</span>
        </li>
      ))}
      <li className="text-muted">Se citan la obra y el autor. La edición, el año y el capítulo se agregan solo cuando están verificados.</li>
    </ul>
  );
}
