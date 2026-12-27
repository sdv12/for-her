"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Building2, Gavel, Lock, Repeat, Search, Stethoscope, Swords } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { IS_GENERAL } from "@/lib/perfil";
import { CHEQUEOS, EXPEDIENTE, EXPEDIENTES, ORALES } from "@/lib/rpg/expedientes";
import { DETECTIVE } from "@/lib/rpg/detective";
import { DUELO } from "@/lib/rpg/duelo";
import { CASO } from "@/lib/rpg/hospital";
import { APROBADA, competencias, dominado, EMPTY, rango, vencidos } from "@/lib/rpg/progreso";
import { COMPETENCIAS, SECCION_TITULO } from "@/lib/rpg/secciones";
import { useRpg } from "@/lib/rpg/store";
import { Sello } from "./Sello";

const ALAS = [
  { n: 6, titulo: "Residencia", sub: "Rotaciones por servicio con pacientes internados, consultorio y guardia", icon: Stethoscope },
];

export function RpgHub() {
  const rpg = useRpg() ?? EMPTY;
  const r = rango(rpg.xp);
  const aprobadas = Object.values(rpg.chequeos).filter((c) => c.aprobado).length;
  const repasos = vencidos(rpg).filter((id) => CHEQUEOS[id] || ORALES[id] || CASO[id] || DETECTIVE[id] || DUELO[id]);
  const niveles = EXPEDIENTES.map((e) => ({ e, niv: competencias(e.chequeos, rpg) }));
  const dominados = niveles.filter((x) => dominado(x.niv)).length;
  const ultimo = rpg.ultimo ? EXPEDIENTE[rpg.ultimo] : null;
  const nombre = IS_GENERAL ? "Tu residente" : "Sergio";

  return (
    <div className="flex flex-col gap-8 pb-16">
      <header className="pt-safe pt-3 desk:pt-10">
        <p className="text-sm font-semibold text-muted">Modo nuevo · Hospital Escuela</p>
        <h1 className="mt-0.5 font-display text-[2rem] leading-tight font-semibold desk:text-[2.75rem]">Medical RPG</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">Cada patología es un expediente para estudiar a fondo y un sello de ocho competencias para ganar. Subís de rango solo cuando demostrás que entendiste.</p>
      </header>

      <section aria-label="Ficha del personaje" className="grid items-start gap-4 desk:grid-cols-[1.1fr_1fr]">
        <div className="rounded-card bg-hero p-5 text-hero-ink">
          <p className="text-sm font-semibold opacity-80">{nombre}</p>
          <p className="mt-1 font-display text-2xl font-semibold">{r.nombre}</p>
          <div className="mt-4 flex flex-col gap-1.5">
            <ProgressBar tone="hero" value={rpg.xp - r.desde} max={r.hasta ? r.hasta - r.desde : 1} label="Experiencia hacia el próximo rango" />
            <p className="text-sm opacity-80">{r.hasta ? `${rpg.xp} XP · faltan ${r.hasta - rpg.xp} para el próximo rango` : `${rpg.xp} XP · rango máximo`}</p>
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
            {[
              ["Comprobaciones aprobadas", aprobadas],
              ["Repasos pendientes", repasos.length],
              ["Expedientes dominados", dominados],
            ].map(([k, v]) => (
              <div key={k} className="rounded-card-sm bg-hero-ink/10 px-2 py-3">
                <dd className="font-display text-2xl font-semibold tabular-nums">{v}</dd>
                <dt className="text-xs opacity-80">{k}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-card border border-line bg-surface p-5">
          <h2 className="font-semibold">Atributos</h2>
          <p className="text-sm text-muted">Expedientes con la competencia aprobada, sobre los que ya tienen comprobaciones de esa competencia.</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {COMPETENCIAS.map((c) => {
              const con = niveles.filter((x) => x.e.chequeos[c.id].length > 0);
              const ok = con.filter((x) => APROBADA.includes(x.niv[c.id])).length;
              return (
                <li key={c.id} className="grid grid-cols-[8.5rem_1fr_auto] items-center gap-3 text-sm">
                  <span title={c.que}>{c.nombre}</span>
                  <ProgressBar value={ok} max={Math.max(1, con.length)} label={c.nombre} tone={ok && ok === con.length ? "honey" : "accent"} />
                  <span className="text-muted tabular-nums">{con.length ? `${ok}/${con.length}` : "—"}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs text-muted">La defensa oral se evalúa en el tribunal.</p>
        </div>
      </section>

      {(ultimo || repasos.length > 0) && (
        <section aria-label="Para seguir" className="grid gap-4 desk:grid-cols-2">
          {ultimo && (
            <Link href={`/rpg/expediente/${ultimo.id}`} className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-sunken">
              <Sello niveles={competencias(ultimo.chequeos, rpg)} size={56} />
              <span className="flex-1">
                <span className="block text-sm text-muted">Retomar expediente</span>
                <span className="font-semibold">{ultimo.titulo}</span>
              </span>
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          )}
          {repasos.length > 0 && (
            <div className="rounded-card border border-line bg-surface p-4">
              <p className="flex items-center gap-2 font-semibold">
                <Repeat aria-hidden className="size-4" /> Repasos de hoy
              </p>
              <ul className="mt-2 flex flex-col gap-1 text-sm">
                {repasos.slice(0, 5).map((id) => {
                  const c = CHEQUEOS[id];
                  const o = ORALES[id];
                  const h = CASO[id];
                  const dt = DETECTIVE[id];
                  const du = DUELO[id];
                  const href = c ? `/rpg/expediente/${c.expediente}#${c.seccion}` : o ? `/rpg/tribunal/${o.expediente}` : h ? `/rpg/hospital/${id}` : dt ? `/rpg/detective/${id}` : `/rpg/duelo/${id}`;
                  return (
                    <li key={id}>
                      <Link href={href} className="flex justify-between gap-3 hover:underline">
                        <span className="truncate">{c ? c.pregunta : o ? o.pregunta : (h ?? dt ?? du).titulo}</span>
                        <span className="shrink-0 text-muted">{c ? SECCION_TITULO[c.seccion] : o ? "Tribunal" : h ? "Hospital" : dt ? "Detective" : "Duelo"}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="alas" className="flex flex-col gap-3">
        <h2 id="alas" className="text-lg font-semibold">
          Alas del hospital
        </h2>
        <ul className="grid gap-3 desk:grid-cols-2 xl:grid-cols-3">
          <li>
            <Link href="/rpg/biblioteca" className="flex h-full flex-col gap-2 rounded-card border-2 border-accent bg-surface p-5 hover:bg-sunken">
              <BookOpen aria-hidden className="size-5 text-accent-text" />
              <span className="font-display text-xl font-semibold">Biblioteca médica</span>
              <span className="text-sm text-muted">{EXPEDIENTES.length} expedientes de 34 secciones, con profundidad A, B y C, cadenas causales, fichas de fármacos y comprobaciones.</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-text">
                Entrar <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/rpg/hospital" className="flex h-full flex-col gap-2 rounded-card border-2 border-accent bg-surface p-5 hover:bg-sunken">
              <Building2 aria-hidden className="size-5 text-accent-text" />
              <span className="font-display text-xl font-semibold">Hospital</span>
              <span className="text-sm text-muted">Pacientes que evolucionan según tus órdenes: signos vitales, laboratorio y eventos con su mecanismo. Primer caso: cetoacidosis en la guardia.</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-text">
                Entrar de guardia <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/rpg/tribunal" className="flex h-full flex-col gap-2 rounded-card border-2 border-accent bg-surface p-5 hover:bg-sunken">
              <Gavel aria-hidden className="size-5 text-accent-text" />
              <span className="font-display text-xl font-semibold">Tribunal oral</span>
              <span className="text-sm text-muted">Preguntas abiertas con repreguntas: si respondés completo profundiza, si te falta algo repregunta, si no llegás explica y vuelve a preguntar.</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-text">
                Rendir <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/rpg/detective" className="flex h-full flex-col gap-2 rounded-card border-2 border-accent bg-surface p-5 hover:bg-sunken">
              <Search aria-hidden className="size-5 text-accent-text" />
              <span className="font-display text-xl font-semibold">Detective diagnóstico</span>
              <span className="text-sm text-muted">Casos a ciegas: pedís datos con un límite, armás la pizarra de diferenciales y firmás el informe. Ves cómo cambió la probabilidad con cada dato.</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-text">
                Investigar <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
          <li>
            <Link href="/rpg/duelo" className="flex h-full flex-col gap-2 rounded-card border-2 border-accent bg-surface p-5 hover:bg-sunken">
              <Swords aria-hidden className="size-5 text-accent-text" />
              <span className="font-display text-xl font-semibold">Duelo de patologías</span>
              <span className="text-sm text-muted">Dos enfermedades que se parecen, frente a frente, por rondas. Ubicás rasgos y explicás la diferencia: la explicación vale el triple.</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-text">
                Batirse <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
          {ALAS.map((a) => (
            <li key={a.titulo} className="flex flex-col gap-2 rounded-card border border-dashed border-line p-5 text-muted" aria-label={`${a.titulo}: se abre en la etapa ${a.n}`}>
              <a.icon aria-hidden className="size-5" />
              <span className="font-display text-xl font-semibold">{a.titulo}</span>
              <span className="text-sm">{a.sub}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm">
                <Lock aria-hidden className="size-3.5" /> Se abre en la etapa {a.n}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reglas" className="rounded-card bg-sunken p-5">
        <h2 id="reglas" className="font-semibold">
          Cómo se juega
        </h2>
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed">
          <li>La experiencia sale solo de las comprobaciones: la primera vez que aprobás una y cada repaso aprobado a tiempo. Leer no suma XP, pero podés marcar las secciones que estudiaste.</li>
          <li>Antes de responder marcás qué tan seguro estás. Acertar marcando «adivino» no aprueba.</li>
          <li>Lo que fallás vuelve a los 10 minutos; lo que aprobás vuelve en días, cada vez más espaciado.</li>
          <li>Un expediente se domina con las ocho competencias aprobadas. La defensa oral se aprueba en el tribunal; la terapéutica incluye el Hospital, la diagnóstica el Detective y la diferencial los Duelos.</li>
          <li>Los casos clínicos son simulados. Lo marcado «para verificar» se coteja con la guía vigente.</li>
        </ul>
      </section>
    </div>
  );
}
