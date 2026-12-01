"use client";

import Link from "next/link";
import { ArrowRight, Lock, Repeat, Stethoscope } from "lucide-react";
import { CASES } from "@/lib/cases";
import { CAMPAIGNS, CONCEPTS, MISSIONS, missionConcepts } from "@/lib/mediquest/index";
import { conceptStatus, masteryRatio, reviewQueue } from "@/lib/mediquest/mastery";
import { flatScenes, isFinished } from "@/lib/mediquest/player";
import { useDB } from "@/lib/mock/store";
import { progressOf } from "@/lib/mock/actions/mediquest";
import { STATUS_LABEL, statusTone } from "./MissionPlayer";
import { Bar, btn, Chip, DarkPanel, GameShell, LightPanel, PatientIllustration, Portrait } from "./ui";

/** Próximas campañas, en el orden del ranking de la matriz maestra (docs/mediquest/04-matriz-maestra.md). */
const NEXT_CAMPAIGNS = [
  "HTA y riesgo cardiovascular",
  "Sepsis",
  "Embarazo normal",
  "Neumonía aguda de la comunidad",
  "Diarrea aguda y SUH",
  "Abdomen agudo",
  "Cardiopatía isquémica",
  "ITS y sífilis",
  "Tuberculosis",
  "Politraumatismo",
  "Anemias",
  "Cánceres de la mujer",
  "Estados hipertensivos del embarazo",
  "Fracturas",
];

export function MediquestHome() {
  const db = useDB();
  if (!db) return <GameShell>Cargando…</GameShell>;
  const p = progressOf(db);
  const queue = reviewQueue(p.mastery);
  const allConcepts = Object.keys(CONCEPTS);

  return (
    <GameShell>
      <div className="flex flex-col gap-5">
        <DarkPanel label="MediQuest" className="flex flex-col gap-4 desk:flex-row desk:items-center desk:justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-extrabold tracking-wide text-[#9db4dc] uppercase">Historias clínicas jugables</span>
            <h1 className="font-display text-3xl font-semibold">MediQuest</h1>
            <p className="max-w-xl text-[#b8c8e6]">Cada paciente es una historia larga: interrogás, definís, preguntás el porqué de cada dato, debatís con el equipo y todo se integra. Lo que aprendés vuelve en los repasos.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              <Portrait who="nico" size={52} />
              <Portrait who="sofia" size={52} />
              <Portrait who="vega" size={52} />
            </div>
            <span className="rounded-full bg-[#ffe3a3] px-3 py-1 text-sm font-extrabold text-[#5f430a]">{p.xp} XP</span>
          </div>
        </DarkPanel>

        <div className="grid gap-5 desk:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-w-0 flex-col gap-5">
            {CAMPAIGNS.map((c) => (
              <LightPanel key={c.id} label={`Campaña ${c.title}`} className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Chip tone="violet">Campaña</Chip>
                    <h2 className="mt-1 font-display text-2xl font-semibold">{c.title}</h2>
                  </div>
                  <div className="w-48">
                    <p className="mb-1 text-xs font-bold text-[#4a5f7e]">Dominio de la campaña</p>
                    <Bar value={masteryRatio(p.mastery, c.missions.flatMap(missionConcepts))} color="#2bb5a8" label={`Dominio de ${c.title}`} />
                  </div>
                </div>
                {c.missions.map((mid) => {
                  const m = MISSIONS[mid];
                  const st = p.missions[mid];
                  const total = flatScenes(m).length;
                  const done = st?.done.length ?? 0;
                  const finished = st ? isFinished(m, st) : false;
                  return (
                    <article key={mid} className="flex flex-col gap-4 rounded-[18px] border border-[#d8e3f1] p-3 desk:flex-row">
                      <div className="w-full shrink-0 overflow-hidden rounded-xl desk:w-36">
                        <PatientIllustration label={`${m.patient.name}, ${m.patient.age} años`} />
                      </div>
                      <div className="flex flex-1 flex-col gap-2">
                        <span className="text-xs font-extrabold tracking-wide text-[#4a5f7e] uppercase">Misión 1</span>
                        <h3 className="font-display text-xl font-semibold">{m.title}</h3>
                        <p className="text-sm text-[#4a5f7e]">{m.patient.complaint}</p>
                        <p className="text-sm">
                          {m.acts.length} actos jugables ({total} escenas){m.pendingActs.length > 0 ? ` · ${m.pendingActs.length} en preparación` : ""}
                        </p>
                        <Bar value={done / total} label={`Progreso de ${m.title}`} />
                        <Link href={`/casos/mision/${mid}`} className={btn("primary", "mt-1 self-start")}>
                          {!st ? "Empezar" : finished ? "Ver el cierre" : "Continuar"} <ArrowRight aria-hidden className="size-4" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
                <p className="flex items-center gap-2 text-sm text-[#4a5f7e]">
                  <Lock aria-hidden className="size-4" /> Las próximas misiones de la campaña se desbloquean a medida que se cargan y que dominás sus prerrequisitos.
                </p>
              </LightPanel>
            ))}

            <DarkPanel label="Próximas campañas">
              <h2 className="font-display text-lg font-semibold">Próximas campañas</h2>
              <p className="mt-1 text-sm text-[#b8c8e6]">En el orden de prioridad de la matriz maestra.</p>
              <ol className="mt-3 grid gap-2 desk:grid-cols-2">
                {NEXT_CAMPAIGNS.map((t, i) => (
                  <li key={t} className="flex items-center gap-2 rounded-xl bg-[#0f1d3e] px-3 py-2 text-sm text-[#9db4dc]">
                    <span className="w-5 text-right font-bold">{i + 2}</span>
                    <Lock aria-hidden className="size-3.5" /> {t}
                  </li>
                ))}
              </ol>
            </DarkPanel>
          </div>

          <aside className="flex flex-col gap-5" aria-label="Repaso y conceptos">
            <LightPanel label="Repaso del día">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                <Repeat aria-hidden className="size-5" /> Repaso del día
              </h2>
              <p className="mt-1 text-sm text-[#4a5f7e]">
                {queue.length
                  ? `${queue.length} ${queue.length === 1 ? "concepto vence" : "conceptos vencen"} hoy. Primero los errores, después lo vencido.`
                  : "No hay nada vencido. Los conceptos vuelven cuando toca repasarlos."}
              </p>
              <Link href="/casos/repaso" aria-disabled={!queue.length} className={btn(queue.length ? "primary" : "secondary", "mt-3 w-full")}>
                {queue.length ? "Repasar ahora" : "Ver el repaso"}
              </Link>
            </LightPanel>

            <LightPanel label="Mapa de conceptos">
              <h2 className="font-display text-lg font-semibold">Mapa de conceptos</h2>
              <ul className="mt-2 flex flex-col gap-1.5">
                {allConcepts.map((id) => {
                  const s = conceptStatus(p.mastery[id]);
                  return (
                    <li key={id} className="flex items-center justify-between gap-2 text-sm">
                      <span className="min-w-0">{CONCEPTS[id].title}</span>
                      <Chip tone={statusTone(s)}>{STATUS_LABEL[s]}</Chip>
                    </li>
                  );
                })}
              </ul>
            </LightPanel>

            <DarkPanel label="Casos rápidos">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                <Stethoscope aria-hidden className="size-5" /> Casos rápidos
              </h2>
              <p className="mt-1 text-sm text-[#b8c8e6]">Los {CASES.length} casos cortos de siempre, por eje y por materia, para practicar a ritmo de guardia.</p>
              <Link href="/casos/rapidos" className={btn("violet", "mt-3 w-full")}>
                Ir a los casos rápidos
              </Link>
            </DarkPanel>
          </aside>
        </div>
      </div>
    </GameShell>
  );
}
