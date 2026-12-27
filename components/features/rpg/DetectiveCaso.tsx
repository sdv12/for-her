"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { DETECTIVE } from "@/lib/rpg/detective";
import { datos, evaluar, evolucion, probabilidades, type Declaracion } from "@/lib/rpg/detective/motor";
import type { CasoDetective, CategoriaPista, Pista, Relevancia } from "@/lib/rpg/detective/types";
import { FUENTES } from "@/lib/rpg/expedientes";
import { responder, type Confianza } from "@/lib/rpg/progreso";
import { SECCION_TITULO } from "@/lib/rpg/secciones";
import { updateRpg } from "@/lib/rpg/store";
import { Verificar } from "./Bloques";

const CATEGORIAS: Array<{ id: CategoriaPista; label: string }> = [
  { id: "anamnesis", label: "Anamnesis" },
  { id: "examen", label: "Examen físico" },
  { id: "laboratorio", label: "Laboratorio" },
  { id: "imagenes", label: "Imágenes" },
  { id: "especificos", label: "Estudios específicos" },
];

const RELEVANCIA: Record<Relevancia, { label: string; tono: string }> = {
  clave: { label: "Clave", tono: "bg-accent-soft text-accent-text" },
  util: { label: "Útil", tono: "bg-sage-soft" },
  neutro: { label: "Neutro", tono: "bg-sunken" },
  innecesario: { label: "Innecesario", tono: "bg-honey-soft" },
};

const CONFIANZAS: Array<{ id: Confianza; label: string }> = [
  { id: "seguro", label: "Seguro" },
  { id: "dudo", label: "Dudo" },
  { id: "adivino", label: "Adivino" },
];

type Marca = "sospecha" | "descartado";

const primario = "rounded-btn bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40";
const secundario = "rounded-btn border border-line px-4 py-2 text-sm font-medium hover:bg-sunken";
const pct = (x: number) => `${Math.round(x * 100)}%`;

export function DetectiveCaso({ id }: { id: string }) {
  const caso = DETECTIVE[id];
  const [abierto, setAbierto] = useState(false);
  const [pedidas, setPedidas] = useState<string[]>([]);
  const [pizarra, setPizarra] = useState<Record<string, Marca>>({});
  const [declarando, setDeclarando] = useState(false);
  const [principal, setPrincipal] = useState("");
  const [desenc, setDesenc] = useState<string[]>([]);
  const [confianza, setConfianza] = useState<Confianza | null>(null);
  const [final, setFinal] = useState<{ d: Declaracion; confianza: Confianza; xp: number } | null>(null);

  function reiniciar() {
    setPedidas([]);
    setPizarra({});
    setDeclarando(false);
    setPrincipal("");
    setDesenc([]);
    setConfianza(null);
    setFinal(null);
  }

  if (!abierto)
    return (
      <Marco caso={caso}>
        <div className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
          <p className="leading-relaxed">{caso.presentacion}</p>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-muted">
            <li>No sabés el diagnóstico. Pedís datos de a uno: anamnesis, examen, laboratorio, imágenes y estudios específicos.</li>
            <li>Tenés {caso.limite} pedidos. Pedir lo que no aporta resta, y no pedir lo clave también.</li>
            <li>En la pizarra marcás qué sospechás y qué descartás a medida que llegan los datos.</li>
            <li>Al final declarás el diagnóstico principal y los desencadenantes, con tu nivel de confianza.</li>
            <li>El informe muestra cómo cambió la probabilidad con cada dato, los diferenciales y por qué. Cuenta para la competencia diagnóstica.</li>
          </ul>
          <button type="button" onClick={() => setAbierto(true)} className={cn(primario, "self-start")}>
            Abrir el caso
          </button>
        </div>
      </Marco>
    );

  if (final) return <Informe caso={caso} pedidas={pedidas} pizarra={pizarra} final={final} reiniciar={reiniciar} />;

  const quedan = caso.limite - pedidas.length;

  function declarar() {
    const d = { principal, desencadenantes: desenc };
    const ev = evaluar(caso, pedidas, d);
    const c = confianza!;
    let xp = 0;
    updateRpg((s) => {
      const out = responder(s, { id: caso.id, dificultad: caso.dificultad }, ev.aprobado, c);
      xp = out.xp;
      return out.state;
    });
    setFinal({ d, confianza: c, xp });
    window.scrollTo({ top: 0 });
  }

  return (
    <Marco caso={caso}>
      <div className="flex flex-col gap-5 desk:flex-row desk:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <section className="rounded-card bg-hero p-5 text-hero-ink">
            <p className="leading-relaxed">{caso.presentacion}</p>
            <ul className="mt-3 flex flex-col gap-1 text-sm">
              {caso.inicial.map((x) => (
                <li key={x}>· {x}</li>
              ))}
            </ul>
          </section>

          {pedidas.length > 0 && (
            <section aria-labelledby="obtenidos" className="flex flex-col gap-2">
              <h2 id="obtenidos" className="text-xs font-semibold tracking-wide text-muted uppercase">
                Datos obtenidos
              </h2>
              <ol className="flex flex-col gap-2">
                {pedidas.map((pid, i) => {
                  const p = caso.pistas.find((x) => x.id === pid)!;
                  return (
                    <li key={pid} className="rounded-card border border-line bg-surface px-4 py-3 text-sm">
                      <p className="font-semibold">
                        {i + 1}. {p.pide}
                      </p>
                      <p className="mt-0.5 leading-relaxed">{p.resultado}</p>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {!declarando ? (
            <>
              <p className="text-sm font-semibold" aria-live="polite">
                {quedan > 0 ? `Te quedan ${quedan} ${quedan === 1 ? "pedido" : "pedidos"}` : "No te quedan pedidos: es hora de declarar."}
              </p>
              {CATEGORIAS.map((cat) => {
                const ps = caso.pistas.filter((p) => p.categoria === cat.id && !pedidas.includes(p.id));
                if (!ps.length) return null;
                return (
                  <section key={cat.id} className="flex flex-col gap-2">
                    <h3 className="text-xs font-semibold tracking-wide text-muted uppercase">{cat.label}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {ps.map((p) => (
                        <li key={p.id}>
                          <button type="button" disabled={quedan <= 0} onClick={() => setPedidas((x) => [...x, p.id])} className="rounded-btn border border-line bg-surface px-3 py-1.5 text-left text-sm hover:bg-sunken disabled:opacity-40">
                            {p.pide}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
              <button type="button" disabled={pedidas.length === 0} onClick={() => setDeclarando(true)} className={cn(primario, "self-start")}>
                Declarar el diagnóstico
              </button>
            </>
          ) : (
            <section aria-labelledby="declaracion" className="flex flex-col gap-4 rounded-card border-2 border-accent bg-surface p-5">
              <h2 id="declaracion" className="font-display text-xl font-semibold">
                Declaración
              </h2>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 font-semibold">Diagnóstico principal</legend>
                {caso.candidatos.map((c) => (
                  <label key={c.id} className={cn("flex cursor-pointer items-center gap-2 rounded-btn border px-3 py-2 text-sm", principal === c.id ? "border-accent bg-accent-soft" : "border-line")}>
                    <input type="radio" name="principal" checked={principal === c.id} onChange={() => setPrincipal(c.id)} className="accent-[var(--color-accent)]" />
                    {c.nombre}
                  </label>
                ))}
              </fieldset>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 font-semibold">Desencadenantes o factores que contribuyen (todos los que estén presentes)</legend>
                {caso.desencadenantes.map((c) => (
                  <label key={c.id} className={cn("flex cursor-pointer items-center gap-2 rounded-btn border px-3 py-2 text-sm", desenc.includes(c.id) ? "border-accent bg-accent-soft" : "border-line")}>
                    <input type="checkbox" checked={desenc.includes(c.id)} onChange={(e) => setDesenc((x) => (e.target.checked ? [...x, c.id] : x.filter((y) => y !== c.id)))} className="accent-[var(--color-accent)]" />
                    {c.nombre}
                  </label>
                ))}
              </fieldset>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 font-semibold">¿Qué tan seguro estás?</legend>
                <div className="flex flex-wrap gap-2">
                  {CONFIANZAS.map((c) => (
                    <button key={c.id} type="button" aria-pressed={confianza === c.id} onClick={() => setConfianza(c.id)} className={cn("rounded-full border px-3 py-1 text-sm", confianza === c.id ? "border-accent bg-accent-soft font-semibold" : "border-line")}>
                      {c.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={!principal || !confianza} onClick={declarar} className={primario}>
                  Firmar el informe
                </button>
                {quedan > 0 && (
                  <button type="button" onClick={() => setDeclarando(false)} className={secundario}>
                    Seguir investigando
                  </button>
                )}
              </div>
            </section>
          )}
        </div>

        <aside aria-labelledby="pizarra" className="flex flex-col gap-2 rounded-card border border-line bg-surface p-4 desk:sticky desk:top-4 desk:w-72">
          <h2 id="pizarra" className="font-semibold">
            Pizarra
          </h2>
          <p className="text-xs text-muted">Tocá para marcar sospecha o descarte. Es tuya: no cambia el puntaje, pero el informe la compara con la probabilidad real.</p>
          <ul className="flex flex-col gap-1.5">
            {caso.candidatos.map((c) => {
              const m = pizarra[c.id];
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setPizarra((x) => {
                        const { [c.id]: _, ...resto } = x;
                        return m === undefined ? { ...x, [c.id]: "sospecha" } : m === "sospecha" ? { ...x, [c.id]: "descartado" } : resto;
                      })
                    }
                    className={cn("flex w-full items-center gap-2 rounded-btn border px-3 py-1.5 text-left text-sm", m === "sospecha" ? "border-accent bg-accent-soft font-semibold" : m === "descartado" ? "border-line text-muted line-through" : "border-line")}
                  >
                    {m === "sospecha" ? <Search aria-hidden className="size-3.5 shrink-0" /> : m === "descartado" ? <X aria-hidden className="size-3.5 shrink-0" /> : <span className="size-3.5 shrink-0" />}
                    <span>{c.nombre}</span>
                    <span className="sr-only">{m === "sospecha" ? "(sospecha)" : m === "descartado" ? "(descartado)" : ""}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </Marco>
  );
}

function Informe({ caso, pedidas, pizarra, final, reiniciar }: { caso: CasoDetective; pedidas: string[]; pizarra: Record<string, Marca>; final: { d: Declaracion; confianza: Confianza; xp: number }; reiniciar: () => void }) {
  const ev = evaluar(caso, pedidas, final.d);
  const prob = probabilidades(caso, pedidas);
  const curva = evolucion(caso, pedidas);
  const nombre = (id: string) => [...caso.candidatos, ...caso.desencadenantes].find((c) => c.id === id)?.nombre ?? id;
  const aprobado = ev.aprobado && final.confianza !== "adivino";
  const confirmatorios = caso.pistas.filter((p) => p.confirma);
  const errores: string[] = [];
  if (!ev.principalOk) errores.push(`Declaraste ${nombre(final.d.principal)}; el diagnóstico era ${nombre(caso.principal)}.`);
  for (const x of caso.desencadenante.filter((a) => !final.d.desencadenantes.includes(a))) errores.push(`No marcaste un factor presente: ${nombre(x)}.`);
  for (const x of final.d.desencadenantes.filter((a) => !caso.desencadenante.includes(a))) errores.push(`Marcaste un factor que no estaba: ${nombre(x)}.`);
  if (pizarra[caso.principal] === "descartado") errores.push("En la pizarra tenías descartado el diagnóstico correcto.");
  if (ev.principalOk && final.confianza === "adivino") errores.push("Acertaste marcando «adivino»: no aprueba. Volvé a resolverlo cuando puedas fundamentarlo.");

  return (
    <Marco caso={caso}>
      <section className="flex flex-col gap-4">
        <div className={cn("rounded-card p-5", aprobado ? "bg-accent-soft" : "bg-honey-soft")} role="status">
          <p className="font-display text-xl font-semibold">{aprobado ? "Caso resuelto" : "Caso no resuelto"}</p>
          <p className="mt-1 text-sm">
            {ev.puntos} puntos · {pedidas.length} de {caso.limite} pedidos{final.xp > 0 ? ` · +${final.xp} XP` : ""}
          </p>
        </div>

        <Bloque titulo="Diagnóstico principal">
          <p className="flex items-center gap-2 font-semibold">
            {ev.principalOk ? <Check aria-hidden className="size-4 text-accent-text" /> : <X aria-hidden className="size-4" />}
            {nombre(caso.principal)}
          </p>
          <p className="text-sm text-muted">Probabilidad final con tus datos: {pct(prob[caso.principal])}.</p>
          <DatosAFavor caso={caso} pedidas={pedidas} dx={caso.principal} />
        </Bloque>

        <Bloque titulo="Estudios que lo confirman">
          <ul className="flex flex-col gap-1 text-sm">
            {confirmatorios.map((p) => (
              <li key={p.id} className="flex items-start gap-2">
                {pedidas.includes(p.id) ? <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" /> : <X aria-hidden className="mt-0.5 size-4 shrink-0" />}
                <span>
                  <strong>{p.pide}:</strong> {p.resultado}
                  {!pedidas.includes(p.id) && <span className="text-muted"> (no lo pediste)</span>}
                </span>
              </li>
            ))}
          </ul>
        </Bloque>

        <Bloque titulo="Desencadenantes">
          <ul className="flex flex-col gap-2 text-sm">
            {caso.desencadenantes.map((c) => {
              const esta = caso.desencadenante.includes(c.id);
              const marco = final.d.desencadenantes.includes(c.id);
              return (
                <li key={c.id}>
                  <p className="flex items-center gap-2 font-semibold">
                    {esta === marco ? <Check aria-hidden className="size-4 text-accent-text" /> : <X aria-hidden className="size-4" />}
                    {c.nombre} <span className="font-normal text-muted">· {esta ? "presente" : "ausente"}</span>
                  </p>
                  <p className="leading-relaxed text-muted">{c.descarte}</p>
                </li>
              );
            })}
          </ul>
        </Bloque>

        <Bloque titulo="Cómo cambió la probabilidad">
          <p className="text-sm text-muted">Probabilidad de {nombre(caso.principal)} después de cada dato, en el orden en que los pediste.</p>
          <ol className="flex flex-col gap-2">
            {curva.map(({ pista, antes, despues }) => {
              const delta = despues - antes;
              return (
                <li key={pista.id} className="text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="truncate">{pista.pide}</span>
                    <span className={cn("shrink-0 tabular-nums", Math.abs(delta) < 0.01 ? "text-muted" : "font-semibold")}>
                      {pct(despues)} {Math.abs(delta) >= 0.01 ? `(${delta > 0 ? "+" : ""}${Math.round(delta * 100)})` : ""}
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-sunken" aria-hidden>
                    <div className="h-full rounded-full bg-accent" style={{ width: pct(despues) }} />
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="text-xs text-muted">Los pesos de cada dato son aproximaciones docentes, no razones de verosimilitud publicadas.</p>
        </Bloque>

        <Bloque titulo="Diagnósticos diferenciales">
          <ul className="flex flex-col gap-3">
            {caso.candidatos
              .filter((c) => c.id !== caso.principal)
              .sort((a, b) => prob[b.id] - prob[a.id])
              .map((c) => (
                <li key={c.id} className="text-sm">
                  <p className="font-semibold">
                    {c.nombre} <span className="font-normal text-muted">· {pct(prob[c.id])}{pizarra[c.id] ? ` · en tu pizarra: ${pizarra[c.id]}` : ""}</span>
                  </p>
                  <p className="leading-relaxed">{c.descarte}</p>
                  <DatosAFavor caso={caso} pedidas={pedidas} dx={c.id} />
                </li>
              ))}
          </ul>
        </Bloque>

        {(errores.length > 0 || ev.clavesNoPedidas.length > 0 || ev.innecesarias.length > 0) && (
          <Bloque titulo="Errores">
            <ul className="flex flex-col gap-2 text-sm">
              {errores.map((e) => (
                <li key={e}>{e}</li>
              ))}
              {ev.clavesNoPedidas.map((p) => (
                <li key={p.id}>
                  <strong>Faltó pedir: {p.pide}.</strong> {p.por}
                </li>
              ))}
              {ev.innecesarias.map((p) => (
                <li key={p.id}>
                  <strong>Innecesario: {p.pide}.</strong> {p.por}
                </li>
              ))}
            </ul>
          </Bloque>
        )}

        <Bloque titulo="Explicación de cada dato que pediste">
          <ul className="flex flex-col gap-2 text-sm">
            {pedidas.map((pid) => {
              const p = caso.pistas.find((x) => x.id === pid)!;
              return (
                <li key={pid} className="flex items-start gap-2">
                  <span className={cn("mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold", RELEVANCIA[p.relevancia].tono)}>{RELEVANCIA[p.relevancia].label}</span>
                  <span>
                    <strong>{p.pide}.</strong> {p.por}
                  </span>
                </li>
              );
            })}
          </ul>
        </Bloque>

        <Bloque titulo="Fisiopatología">
          <p className="leading-relaxed">{caso.informe.fisiopatologia}</p>
        </Bloque>
        <Bloque titulo="Conducta">
          <p className="leading-relaxed">{caso.informe.conducta}</p>
        </Bloque>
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
          <span>Bibliografía: {caso.informe.fuentes.map((f) => `${FUENTES[f].author}, ${FUENTES[f].title}`).join(" · ")}. Caso ficticio, armado para estudiar.</span>
        </p>
        {caso.informe.verificar?.length ? <Verificar items={caso.informe.verificar} /> : null}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={reiniciar} className={primario}>
            Resolver de nuevo
          </button>
          <Link href="/rpg/detective" className={secundario}>
            Otros casos
          </Link>
        </div>
      </section>
    </Marco>
  );
}

function DatosAFavor({ caso, pedidas, dx }: { caso: CasoDetective; pedidas: string[]; dx: string }) {
  const { aFavor, enContra } = datos(caso, pedidas, dx);
  if (!aFavor.length && !enContra.length) return <p className="text-xs text-muted">Ninguno de los datos que pediste lo movió.</p>;
  const lista = (ps: Pista[]) => ps.map((p) => p.pide.replace(/[¿?]/g, "")).join(" · ");
  return (
    <div className="mt-1 flex flex-col gap-0.5 text-xs">
      {aFavor.length > 0 && <p>A favor: {lista(aFavor)}</p>}
      {enContra.length > 0 && <p className="text-muted">En contra: {lista(enContra)}</p>}
    </div>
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

function Marco({ caso, children }: { caso: CasoDetective; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5 pb-16">
      <header className="flex flex-col gap-3 pt-safe desk:pt-10">
        <Link href="/rpg/detective" className="inline-flex items-center gap-1.5 self-start pt-3 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Detective
        </Link>
        <div>
          <p className="text-sm font-semibold text-muted">Caso a ciegas · Caso ficticio</p>
          <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.5rem]">{caso.titulo}</h1>
        </div>
      </header>
      {children}
    </div>
  );
}
