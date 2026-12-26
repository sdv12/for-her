"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Gavel, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { EXPEDIENTE, ORALES } from "@/lib/rpg/expedientes";
import { EMPTY, nivelCompetencia, responder } from "@/lib/rpg/progreso";
import { SECCION_TITULO } from "@/lib/rpg/secciones";
import { updateRpg, useRpg } from "@/lib/rpg/store";
import { armarSesion, premarcar, resultado, type Resultado } from "@/lib/rpg/tribunal";
import { NIVEL_LABEL } from "./Sello";

type Fase = "pregunta" | "corregir" | "repregunta" | "cierre" | "acta";
type Registro = { id: string; resultado: Resultado; faltantes: string[]; xp: number };

const RESULTADO: Record<Resultado, { label: string; tono: string }> = {
  completa: { label: "Completa", tono: "bg-accent-soft text-accent-text" },
  "con-repregunta": { label: "Completa con repreguntas", tono: "bg-honey-soft" },
  incompleta: { label: "Incompleta", tono: "bg-sunken" },
};

const area = "w-full rounded-btn border border-line bg-surface px-3 py-2 leading-relaxed";
const primario = "rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40";
const secundario = "rounded-btn border border-line px-4 py-2 text-sm font-medium hover:bg-sunken";

export function Tribunal({ id }: { id: string }) {
  const e = EXPEDIENTE[id];
  const rpg = useRpg() ?? EMPTY;
  const [cola, setCola] = useState<string[] | null>(null);
  const [i, setI] = useState(0);
  const [fase, setFase] = useState<Fase>("pregunta");
  const [texto, setTexto] = useState("");
  const [marcas, setMarcas] = useState<Record<string, boolean>>({});
  const [faltan, setFaltan] = useState<string[]>([]);
  const [k, setK] = useState(0);
  const [textoRe, setTextoRe] = useState("");
  const [reCorregir, setReCorregir] = useState<boolean | null>(null);
  const [explicando, setExplicando] = useState(false);
  const [recuperados, setRecuperados] = useState<Record<string, boolean>>({});
  const [historial, setHistorial] = useState<Registro[]>([]);
  const [reencolados, setReencolados] = useState<string[]>([]);
  const [aviso, setAviso] = useState<string | null>(null);

  const defensa = nivelCompetencia(e.chequeos.defensa, rpg);

  function empezar() {
    setCola(armarSesion(e.oral, rpg));
    setI(0);
    setHistorial([]);
    setReencolados([]);
    nueva();
  }

  function nueva() {
    setFase("pregunta");
    setTexto("");
    setMarcas({});
    setFaltan([]);
    setK(0);
    setTextoRe("");
    setReCorregir(null);
    setExplicando(false);
    setRecuperados({});
    setAviso(null);
  }

  if (!cola)
    return (
      <Marco id={id}>
        <div className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
          <p className="leading-relaxed">
            El tribunal te va a hacer {Math.min(5, e.oral.length)} preguntas de {e.titulo.toLowerCase()} elegidas entre {e.oral.length}: primero las que fallaste o te tocan repasar. Respondé como en el oral, por escrito y con el porqué.
          </p>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-muted">
            <li>Si tu respuesta está completa, el tribunal profundiza.</li>
            <li>Si te falta algo, te repregunta por cada punto.</li>
            <li>Si no llegás, te explica el mecanismo y vuelve a preguntártelo al final.</li>
            <li>La corrección te propone qué puntos cubriste; vos confirmás con honestidad.</li>
          </ul>
          <p className="text-sm">
            Defensa oral de este expediente: <strong>{NIVEL_LABEL[defensa]}</strong>. Se aprueba con todas sus preguntas aprobadas.
          </p>
          <button type="button" onClick={empezar} className={cn(primario, "self-start")}>
            Empezar la sesión
          </button>
        </div>
      </Marco>
    );

  if (fase === "acta") {
    const total = historial.reduce((n, h) => n + h.xp, 0);
    return (
      <Marco id={id}>
        <section aria-labelledby="acta" className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
          <h2 id="acta" className="font-display text-2xl font-semibold">
            Acta del tribunal
          </h2>
          <ul className="flex flex-col gap-3">
            {historial.map((h, n) => {
              const o = ORALES[h.id];
              return (
                <li key={n} className="flex flex-col gap-1 border-b border-line pb-3 last:border-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium">
                      {historial.slice(0, n).some((x) => x.id === h.id) && <span className="mr-1 text-sm text-muted">Segundo intento:</span>}
                      {o.pregunta}
                    </span>
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", RESULTADO[h.resultado].tono)}>{RESULTADO[h.resultado].label}</span>
                  </div>
                  {h.faltantes.length > 0 && <p className="text-sm text-muted">Faltó: {h.faltantes.map((f) => o.puntos.find((p) => p.id === f)!.texto).join(" · ")}.</p>}
                  <Link href={`/rpg/expediente/${id}#${o.tema}`} className="self-start text-sm text-accent-text hover:underline">
                    Repasar en el expediente: {SECCION_TITULO[o.tema]}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="text-sm">
            {total ? `+${total} XP en esta sesión. ` : ""}Defensa oral: <strong>{NIVEL_LABEL[defensa]}</strong>.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={empezar} className={primario}>
              Otra sesión
            </button>
            <Link href={`/rpg/expediente/${id}`} className={secundario}>
              Volver al expediente
            </Link>
          </div>
        </section>
      </Marco>
    );
  }

  const o = ORALES[cola[i]];
  const punto = o.puntos.find((p) => p.id === faltan[k]);

  function corregir() {
    setMarcas(premarcar(texto, o.puntos));
    setFase("corregir");
  }

  function confirmarCorreccion() {
    const f = o.puntos.filter((p) => !marcas[p.id]).map((p) => p.id);
    setFaltan(f);
    if (f.length === 0 || f.length === o.puntos.length) cerrar({});
    else setFase("repregunta");
  }

  function siguienteRepregunta(recup: Record<string, boolean>) {
    setTextoRe("");
    setReCorregir(null);
    setExplicando(false);
    if (k + 1 < faltan.length) setK(k + 1);
    else cerrar(recup);
  }

  function cerrar(recup: Record<string, boolean>) {
    const res = resultado(o.puntos, marcas, recup);
    let xp = 0;
    updateRpg((s) => {
      const r = responder(s, o, res !== "incompleta", res === "completa" ? "seguro" : "dudo");
      xp = r.xp;
      return r.state;
    });
    const faltantes = o.puntos.filter((p) => !marcas[p.id] && !recup[p.id]).map((p) => p.id);
    setHistorial((h) => [...h, { id: o.id, resultado: res, faltantes, xp }]);
    const nada = o.puntos.every((p) => !marcas[p.id]);
    if (res === "completa" && o.profundiza && !cola!.slice(0, i + 1).includes(o.profundiza)) {
      const resto = cola!.slice(i + 1).filter((x) => x !== o.profundiza);
      setCola([...cola!.slice(0, i + 1), o.profundiza, ...resto]);
      setAviso("Respuesta completa. El tribunal profundiza.");
    } else if (nada && !reencolados.includes(o.id)) {
      setCola([...cola!, o.id]);
      setReencolados((r) => [...r, o.id]);
      setAviso("Volvemos a esta pregunta al final de la sesión.");
    } else setAviso(null);
    setRecuperados(recup);
    setFase("cierre");
  }

  function siguiente() {
    if (i + 1 < cola!.length) {
      setI(i + 1);
      nueva();
    } else setFase("acta");
  }

  const res = fase === "cierre" ? resultado(o.puntos, marcas, recuperados) : null;

  return (
    <Marco id={id}>
      <p className="text-sm text-muted">
        Pregunta {i + 1} de {cola.length} · {SECCION_TITULO[o.tema]} · {"●".repeat(o.dificultad)}
        {"○".repeat(3 - o.dificultad)}
      </p>
      <div className="flex gap-3 rounded-card bg-hero p-5 text-hero-ink">
        <Gavel aria-hidden className="mt-1 size-5 shrink-0" />
        <div>
          <p className="text-sm font-semibold opacity-80">Tribunal</p>
          <p className="mt-1 text-lg leading-relaxed font-medium">{o.pregunta}</p>
        </div>
      </div>

      {fase === "pregunta" && (
        <div className="flex flex-col gap-3">
          <label htmlFor="resp" className="text-sm font-medium">
            Tu respuesta
          </label>
          <textarea id="resp" rows={7} value={texto} onChange={(ev) => setTexto(ev.target.value)} className={area} placeholder="Respondé como en el oral: qué pasa, por qué y qué hacés." />
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={texto.trim().length < 3} onClick={corregir} className={primario}>
              Entregar respuesta
            </button>
            <button type="button" onClick={() => { setTexto(""); setMarcas(Object.fromEntries(o.puntos.map((p) => [p.id, false]))); setFase("corregir"); }} className={secundario}>
              No sé
            </button>
          </div>
        </div>
      )}

      {fase === "corregir" && (
        <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
          {texto && <p className="rounded-card-sm bg-sunken px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap">{texto}</p>}
          <p className="font-semibold">¿Qué puntos cubriste?</p>
          <p className="text-sm text-muted">Están premarcados según lo que escribiste. Corregí lo que no corresponda: el tribunal real no regala puntos.</p>
          <ul className="flex flex-col gap-2">
            {o.puntos.map((p) => (
              <li key={p.id}>
                <label className="flex cursor-pointer items-start gap-2 rounded-btn border border-line px-3 py-2 text-sm hover:bg-sunken">
                  <input type="checkbox" checked={!!marcas[p.id]} onChange={(ev) => setMarcas((m) => ({ ...m, [p.id]: ev.target.checked }))} className="mt-1 accent-[var(--color-accent)]" />
                  <span>{p.texto}</span>
                </label>
              </li>
            ))}
          </ul>
          <button type="button" onClick={confirmarCorreccion} className={cn(primario, "self-start")}>
            Confirmar corrección
          </button>
        </div>
      )}

      {fase === "repregunta" && punto && (
        <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
          <p className="text-sm text-muted">
            Repregunta {k + 1} de {faltan.length}
          </p>
          <p className="font-medium">Le faltó algo. {punto.repregunta}</p>
          {!explicando && reCorregir === null && (
            <>
              <textarea aria-label="Tu respuesta a la repregunta" rows={4} value={textoRe} onChange={(ev) => setTextoRe(ev.target.value)} className={area} />
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={textoRe.trim().length < 3} onClick={() => setReCorregir(premarcar(textoRe, [punto])[punto.id])} className={primario}>
                  Responder
                </button>
                <button type="button" onClick={() => setExplicando(true)} className={secundario}>
                  No sé
                </button>
              </div>
            </>
          )}
          {!explicando && reCorregir !== null && (
            <div className="flex flex-col gap-2">
              <p className="rounded-card-sm bg-sunken px-3 py-2 text-sm whitespace-pre-wrap">{textoRe}</p>
              <p className="text-sm">
                ¿Cubriste esto? <strong>{punto.texto}</strong>
                {reCorregir ? " (la corrección sugiere que sí)" : " (la corrección sugiere que no)"}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => { const r = { ...recuperados, [punto.id]: true }; setRecuperados(r); siguienteRepregunta(r); }} className={primario}>
                  Sí, lo cubrí
                </button>
                <button type="button" onClick={() => setExplicando(true)} className={secundario}>
                  No
                </button>
              </div>
            </div>
          )}
          {explicando && (
            <div className="flex flex-col gap-2">
              <p className="rounded-card-sm bg-honey-soft px-3 py-2 text-sm leading-relaxed">
                <strong>El tribunal explica. </strong>
                {punto.explica}
              </p>
              <button type="button" onClick={() => siguienteRepregunta(recuperados)} className={cn(primario, "self-start")}>
                Seguir
              </button>
            </div>
          )}
        </div>
      )}

      {fase === "cierre" && res && (
        <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
          <p role="status" className="flex flex-wrap items-center gap-2 font-semibold">
            <span className={cn("rounded-full px-2 py-0.5 text-sm", RESULTADO[res].tono)}>{RESULTADO[res].label}</span>
            {historial.at(-1)?.xp ? <span className="text-sm">+{historial.at(-1)!.xp} XP</span> : null}
          </p>
          <ul className="flex flex-col gap-1.5 text-sm">
            {o.puntos.map((p) => {
              const ok = marcas[p.id] || recuperados[p.id];
              return (
                <li key={p.id} className="flex flex-col gap-0.5">
                  <span className="flex items-start gap-2">
                    {ok ? <Check aria-label="Cubierto" className="mt-0.5 size-4 shrink-0 text-accent-text" /> : <X aria-label="Faltó" className="mt-0.5 size-4 shrink-0" />}
                    <span>{p.texto}</span>
                  </span>
                  {!ok && res === "incompleta" && o.puntos.every((x) => !marcas[x.id]) && <span className="pl-6 text-muted">{p.explica}</span>}
                </li>
              );
            })}
          </ul>
          <div>
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Respuesta modelo</p>
            <p className="mt-1 text-sm leading-relaxed">{o.modelo}</p>
          </div>
          {aviso && <p className="text-sm font-medium">{aviso}</p>}
          <button type="button" onClick={siguiente} className={cn(primario, "self-start")}>
            {i + 1 < cola.length ? "Siguiente pregunta" : "Ver el acta"}
          </button>
        </div>
      )}
    </Marco>
  );
}

function Marco({ id, children }: { id: string; children: React.ReactNode }) {
  const e = EXPEDIENTE[id];
  return (
    <div className="flex max-w-3xl flex-col gap-5 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg/tribunal" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Tribunal oral
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Defensa oral · {e.ejeTitulo}</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.5rem]">Tribunal: {e.titulo}</h1>
        </div>
      </header>
      {children}
    </div>
  );
}
