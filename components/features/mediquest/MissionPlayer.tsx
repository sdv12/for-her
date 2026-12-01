"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Lightbulb, Lock, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";
import { premark } from "@/lib/mediquest/grade";
import { CAMPAIGNS, CONCEPTS, DEBATES, ITEMS, LADDERS, MISSIONS, missionConcepts } from "@/lib/mediquest/index";
import { conceptStatus, masteryRatio, reviewQueue, type ConceptStatus } from "@/lib/mediquest/mastery";
import {
  advance,
  ask,
  blockers,
  calibration,
  currentScene,
  debateTurn,
  flatScenes,
  isFinished,
  jumpTo,
  ladderView,
  normalizeState,
  nudges,
  progress,
  recordDebate,
  recordResult,
  setHypotheses,
  startMission,
  takeHint,
  visibleFacts,
  type MissionState,
} from "@/lib/mediquest/player";
import type { Confidence, FactSection, GradeResult, Line, Mission, Scene, Stance } from "@/lib/mediquest/types";
import { useDB } from "@/lib/mock/store";
import { progressOf, recordAttempt, resetMission, saveMission } from "@/lib/mock/actions/mediquest";
import { ItemPlayer } from "./ItemPlayer";
import { Bar, Bubble, btn, CategoryBadge, Chip, ConfidencePicker, DarkPanel, GameShell, LightPanel, PatientIllustration, SPEAKERS } from "./ui";

/** Diagnóstico de cada misión, para la calibración de las hipótesis iniciales. */
const DIAGNOSIS: Record<string, RegExp> = { "m11-maria": /diabet|\bdbt\b|\bdm\b/i };

const SECTION_LABEL: Record<FactSection, string> = {
  motivo: "Motivo de consulta",
  "enfermedad-actual": "Enfermedad actual",
  antecedentes: "Antecedentes",
  familiares: "Antecedentes familiares",
  medicacion: "Medicación",
  habitos: "Hábitos",
  examen: "Examen físico",
  estudios: "Estudios",
};

export const STATUS_LABEL: Record<ConceptStatus, string> = {
  nuevo: "Nuevo",
  "en-aprendizaje": "En aprendizaje",
  reconoce: "Reconoce",
  recuerda: "Recuerda",
  explica: "Explica",
  aplica: "Aplica",
  integra: "Integra",
  consolidado: "Consolidado",
  olvidado: "Olvidado",
};

export function statusTone(s: ConceptStatus): "gray" | "blue" | "green" | "red" | "violet" {
  if (s === "nuevo") return "gray";
  if (s === "olvidado") return "red";
  if (s === "consolidado" || s === "aplica" || s === "integra") return "green";
  if (s === "en-aprendizaje") return "violet";
  return "blue";
}

export function MissionPlayer({ id }: { id: string }) {
  const db = useDB();
  const mission = MISSIONS[id];
  const [focusItem, setFocusItem] = useState<string | null>(null);
  const [gain, setGain] = useState<{ xp: number; levels: number } | null>(null);

  if (!db) return <GameShell>Cargando…</GameShell>;
  const progressData = progressOf(db);
  const saved = progressData.missions[id];

  if (!saved) return <MissionIntro mission={mission} />;
  // Si el contenido cambió desde que se guardó (escenas nuevas), la posición se repara.
  const st = normalizeState(mission, saved);

  const scene = currentScene(mission, st);
  const blocking = blockers(mission, st, LADDERS);

  function save(next: MissionState) {
    saveMission({ ...next, sceneId: currentScene(mission, next).id });
  }

  function graded(itemId: string, result: GradeResult, confidence: Confidence) {
    const item = ITEMS[itemId];
    const outcome = recordAttempt({ item: itemId, assesses: item.assesses, category: result.category, misconceptions: result.misconceptions, confidence, hints: st.hints[itemId] ?? 0, at: new Date() });
    setGain({ xp: outcome.xp, levels: outcome.newlyAchieved.length });
    // Fija el desafío para que la devolución quede a la vista hasta que el jugador siga.
    setFocusItem(itemId);
    save(recordResult(st, itemId, result));
  }

  function next() {
    setFocusItem(null);
    setGain(null);
    save(advance(mission, st, LADDERS));
  }

  function go(sceneId: string) {
    setFocusItem(null);
    setGain(null);
    save(jumpTo(mission, st, sceneId));
  }

  // Desafío activo (para la pista y el concepto clave).
  const activeItem = activeItemOf(scene, st, focusItem);
  const concepts = missionConcepts(id);
  const actConceptIds = actConcepts(mission, st.act);
  const prog = progress(mission, st);

  return (
    <GameShell>
      <MissionHeader mission={mission} st={st} xp={progressData.xp} onGo={go} />

      <div className="mt-4 grid gap-4 desk:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex min-w-0 flex-col gap-4">
          {/* Fila de la historia: paciente, historia clínica, equipo. En celular va después del desafío. */}
          <div className="order-2 grid gap-4 desk:order-1 desk:grid-cols-[150px_minmax(0,1fr)_minmax(0,0.9fr)]">
            <div className="hidden overflow-hidden rounded-[18px] desk:block">
              <PatientIllustration label={`${mission.patient.name}, ${mission.patient.age} años`} />
            </div>
            <ClinicalHistory
              mission={mission}
              st={st}
              onWhy={(ladderId) => {
                const target = flatScenes(mission).find((s) => s.data.kind === "porque" && s.data.ladders.includes(ladderId));
                if (!target) return;
                const moved = jumpTo(mission, st, target.data.id);
                if (moved === st && currentScene(mission, st).id !== target.data.id) return;
                const rung = ladderView(LADDERS[ladderId], moved).find((r) => r.status === "actual") ?? ladderView(LADDERS[ladderId], moved)[0];
                setFocusItem(rung.item);
                setGain(null);
                save(moved);
              }}
            />
            <TeamPanel lines={teamLines(scene, st)} />
          </div>

          <div className="order-1 desk:order-2">
            <ScenePanel
              key={`${scene.id}-${st.act}-${st.scene}`}
              mission={mission}
              scene={scene}
              st={st}
              focusItem={activeItem}
              setFocusItem={(i) => {
                setFocusItem(i);
                setGain(null);
              }}
              gain={gain}
              blocking={blocking}
              onGraded={graded}
              onSave={save}
              onNext={next}
            />
          </div>

          {activeItem && (
            <div className="order-3">
              <ConceptCard itemId={activeItem} resolved={!!st.results[activeItem]} />
            </div>
          )}

          <div className="order-4">
            <SceneTiles mission={mission} st={st} onGo={go} />
          </div>
        </div>

        <aside className="flex flex-col gap-4" aria-label="Tu progreso">
          <LightPanel label="Progreso">
            <h3 className="font-display text-lg font-semibold">Progreso de la misión</h3>
            <p className="mb-2 text-sm text-[#4a5f7e]">
              {prog.done} de {flatScenes(mission).length} escenas jugables.{" "}
              {mission.pendingActs.length > 0 && `${mission.pendingActs.length} ${mission.pendingActs.length === 1 ? "acto" : "actos"} en preparación.`}
            </p>
            <Bar value={prog.done / prog.total} label="Progreso de la misión" />
            <h3 className="mt-4 font-display text-lg font-semibold">Dominio</h3>
            <p className="mb-2 text-sm text-[#4a5f7e]">Conceptos de esta misión en «aplica» o más.</p>
            <Bar value={masteryRatio(progressData.mastery, concepts)} color="#2bb5a8" label="Dominio de los conceptos" />
          </LightPanel>

          {activeItem && !st.results[activeItem] && !(scene.kind === "ronda" && scene.exam) && (
            <DarkPanel label="Pistas">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <Lightbulb aria-hidden className="size-5 text-[#ffe3a3]" /> Pistas
              </h3>
              <p className="mt-1 text-sm text-[#b8c8e6]">
                Usadas: {st.hints[activeItem] ?? 0} de 5. Con 4 o más el desafío no te sube de nivel; la quinta es la resolución.
              </p>
              <button type="button" className={btn("violet", "mt-3 w-full")} disabled={(st.hints[activeItem] ?? 0) >= 5} onClick={() => save(takeHint(st, activeItem).state)}>
                Pedir una pista
              </button>
            </DarkPanel>
          )}

          <LightPanel label="Biblioteca de conceptos">
            <h3 className="font-display text-lg font-semibold">Biblioteca del acto {toRoman(actNumber(mission, st.act))}</h3>
            <p className="text-sm text-[#4a5f7e]">
              {actConceptIds.length} conceptos de este acto. Toda la misión: {concepts.length}.
            </p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {actConceptIds.map((c) => {
                const s = conceptStatus(progressData.mastery[c]);
                return (
                  <li key={c} className="flex items-center justify-between gap-2 text-sm">
                    <span className="min-w-0">{CONCEPTS[c]?.title ?? c}</span>
                    <Chip tone={statusTone(s)}>{STATUS_LABEL[s]}</Chip>
                  </li>
                );
              })}
            </ul>
          </LightPanel>

          <Link href="/casos" className={btn("ghost", "border-[#24407a] text-[#eef5ff] hover:bg-[#12234a]")}>
            <ArrowLeft aria-hidden className="size-4" /> Volver a MediQuest
          </Link>
        </aside>
      </div>
    </GameShell>
  );
}

/* ------------------------------------------------------------------ */

/** Conceptos que trabaja un acto (desafíos, charlas, escaleras y debates). */
function actConcepts(mission: Mission, act: number): string[] {
  const ids = new Set<string>();
  for (const s of mission.acts[act]?.scenes ?? []) {
    const items = s.kind === "desafio" || s.kind === "ronda" ? s.items : s.kind === "porque" ? s.ladders.flatMap((l) => LADDERS[l]?.rungs.map((r) => r.item) ?? []) : [];
    for (const i of items) ITEMS[i]?.assesses.forEach((a) => ids.add(a.concept));
    if (s.kind === "debate") DEBATES[s.debate]?.assesses.forEach((a) => ids.add(a.concept));
  }
  return [...ids];
}

function activeItemOf(scene: Scene, st: MissionState, focus: string | null): string | null {
  if (scene.kind === "desafio" || scene.kind === "ronda") return focus && scene.items.includes(focus) ? focus : (scene.items.find((i) => !st.results[i]) ?? scene.items[scene.items.length - 1]);
  if (scene.kind === "porque") {
    const all = scene.ladders.flatMap((l) => ladderView(LADDERS[l], st));
    if (focus && all.some((r) => r.item === focus && r.status !== "bloqueado")) return focus;
    return all.find((r) => r.status === "actual")?.item ?? null;
  }
  return null;
}

function teamLines(scene: Scene, st: MissionState): Line[] {
  if (scene.kind === "relato" || scene.kind === "giro") return scene.lines;
  if (scene.kind === "historia") {
    const n = nudges(scene, st);
    return n.length ? n : [{ speaker: "vega", text: scene.prompt }];
  }
  if (scene.kind === "debate") return [{ speaker: DEBATES[scene.debate].speaker, text: DEBATES[scene.debate].claim }];
  if (scene.kind === "hipotesis") return [{ speaker: "vega", text: scene.prompt }];
  if (scene.kind === "ronda") return [{ speaker: scene.speaker, text: scene.intro }];
  if (scene.kind === "porque") return [{ speaker: "sofia", text: "Cada dato tiene un porqué. Subamos la escalera hasta el mecanismo." }];
  if (scene.kind === "cierre") return [{ speaker: "vega", text: "Antes de seguir, miremos cómo te fue y qué hay que repasar." }];
  return [{ speaker: "nico", text: "Vamos con esto." }];
}

function MissionIntro({ mission }: { mission: Mission }) {
  const campaign = CAMPAIGNS.find((c) => c.id === mission.campaign);
  return (
    <GameShell>
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <Link href="/casos" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#b8c8e6] hover:text-[#ffffff]">
          <ArrowLeft aria-hidden className="size-4" /> MediQuest
        </Link>
        <div className="flex flex-col gap-5 desk:flex-row">
          <div className="w-44 shrink-0 overflow-hidden rounded-[18px]">
            <PatientIllustration label={`${mission.patient.name}, ${mission.patient.age} años`} />
          </div>
          <div className="flex flex-col gap-3">
            {campaign && <Chip tone="violet">Campaña: {campaign.title}</Chip>}
            <h1 className="font-display text-3xl font-semibold">{mission.title}</h1>
            <p className="text-[#b8c8e6]">{mission.patient.context}</p>
            <p className="text-sm text-[#b8c8e6]">
              {mission.acts.length} {mission.acts.length === 1 ? "acto jugable" : "actos jugables"}
              {mission.pendingActs.length > 0 && ` y ${mission.pendingActs.length} en preparación`}. No hay apuro: cada respuesta se escribe, se fundamenta y se guarda para repasar.
            </p>
            <button type="button" className={btn("primary", "self-start")} onClick={() => saveMission(startMission(mission))}>
              Empezar la misión
            </button>
          </div>
        </div>
      </div>
    </GameShell>
  );
}

/** Número de cada acto: el del guion si está, si no su posición. */
export function actNumber(mission: Mission, index: number) {
  return mission.acts[index]?.n ?? index + 1;
}

function MissionHeader({ mission, st, xp, onGo }: { mission: Mission; st: MissionState; xp: number; onGo: (sceneId: string) => void }) {
  const campaign = CAMPAIGNS.find((c) => c.id === mission.campaign);
  const all = flatScenes(mission);
  const firstPending = all.findIndex((s) => !st.done.includes(s.data.id));
  const limit = firstPending < 0 ? all.length - 1 : firstPending;
  const acts = [
    ...mission.acts.map((a, i) => ({ id: a.id, n: actNumber(mission, i), title: a.title, index: i, open: all.findIndex((s) => s.act === i) <= limit, first: a.scenes[0].id })),
    ...mission.pendingActs.map((a, i) => ({ id: a.id, n: a.n ?? mission.acts.length + i + 1, title: a.title, index: -1, open: false, first: "" })),
  ].sort((a, b) => a.n - b.n);
  return (
    <DarkPanel label="Misión" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          {campaign && (
            <span className="text-xs font-extrabold tracking-wide text-[#9db4dc] uppercase">
              MediQuest · Campaña {campaign.title}
            </span>
          )}
          <h1 className="font-display text-xl leading-tight font-semibold desk:text-2xl">{mission.title}</h1>
        </div>
        <span className="rounded-full bg-[#ffe3a3] px-3 py-1 text-sm font-extrabold text-[#5f430a]">{xp} XP</span>
      </div>
      <ol className="flex gap-1.5 overflow-x-auto pb-1" aria-label="Actos">
        {acts.map((a) => {
          const current = a.index === st.act;
          const ready = a.index >= 0;
          return (
            <li key={a.id} className="shrink-0">
              <button
                type="button"
                disabled={!a.open || current}
                aria-current={current ? "step" : undefined}
                title={ready ? a.title : `${a.title} (en preparación)`}
                onClick={() => onGo(a.first)}
                className={cn(
                  "flex min-w-24 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold",
                  current ? "bg-[#4a2fb8] text-[#ffffff]" : a.open ? "bg-[#1b3366] text-[#dbe6fb] hover:bg-[#24407a]" : ready ? "bg-[#14284f] text-[#9db4dc]" : "bg-[#0f1d3e] text-[#6f86b0]",
                )}
              >
                {!a.open && <Lock aria-hidden className="size-3.5" />}
                <span>
                  Acto {toRoman(a.n)}
                  <span className="sr-only">: {a.title}{ready ? "" : " (en preparación)"}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </DarkPanel>
  );
}

export function toRoman(n: number) {
  return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n - 1] ?? String(n);
}

function ClinicalHistory({ mission, st, onWhy }: { mission: Mission; st: MissionState; onWhy: (ladderId: string) => void }) {
  const facts = visibleFacts(mission, st);
  const sections = Object.keys(SECTION_LABEL) as FactSection[];
  return (
    <LightPanel label="Historia clínica" className="flex max-h-[420px] flex-col gap-2 overflow-y-auto">
      <h2 className="font-display text-lg font-semibold">
        {mission.patient.name}, {mission.patient.age} años
      </h2>
      {sections.map((sec) => {
        const list = facts.filter((f) => f.section === sec);
        if (!list.length) return null;
        return (
          <div key={sec}>
            <h3 className="text-xs font-extrabold tracking-wide text-[#4a5f7e] uppercase">{SECTION_LABEL[sec]}</h3>
            <ul className="mt-1 flex flex-col gap-1">
              {list.map((f) => (
                <li key={f.id} className="flex items-start justify-between gap-2 text-sm">
                  <span>
                    {f.label !== SECTION_LABEL[sec] && <strong>{f.label}: </strong>}
                    {f.text}
                  </span>
                  {f.ladder && (
                    <button type="button" className="shrink-0 rounded-lg bg-[#ece6ff] px-2 py-1 text-xs font-bold text-[#4a2fb8] hover:bg-[#ddd3ff]" onClick={() => onWhy(f.ladder!)}>
                      ¿Por qué?
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </LightPanel>
  );
}

function TeamPanel({ lines }: { lines: Line[] }) {
  return (
    <DarkPanel label="Equipo" className="flex flex-col gap-2.5">
      <h2 className="font-display text-lg font-semibold">Equipo</h2>
      {lines.map((l, i) => (
        <Bubble key={i} who={l.speaker} text={l.text} />
      ))}
    </DarkPanel>
  );
}

/* ------------------------------------------------------------------ */
/* Escena actual                                                        */
/* ------------------------------------------------------------------ */

type SceneProps = {
  mission: Mission;
  scene: Scene;
  st: MissionState;
  focusItem: string | null;
  setFocusItem: (id: string) => void;
  gain: { xp: number; levels: number } | null;
  blocking: string[];
  onGraded: (itemId: string, r: GradeResult, c: Confidence) => void;
  onSave: (s: MissionState) => void;
  onNext: () => void;
};

function ScenePanel(p: SceneProps) {
  const { scene } = p;
  return (
    <section aria-labelledby="escena-titulo" className="overflow-hidden rounded-[18px] bg-[#ffffff] text-[#0e1c33]">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-[#4a2fb8] px-4 py-3 text-[#ffffff]">
        <h2 id="escena-titulo" className="font-display text-lg font-semibold">
          {scene.title}
        </h2>
        {p.gain && (p.gain.xp > 0 || p.gain.levels > 0) && (
          <span className="rounded-full bg-[#ffe3a3] px-3 py-0.5 text-sm font-extrabold text-[#5f430a]" role="status">
            +{p.gain.xp} XP{p.gain.levels ? ` · ${p.gain.levels} nivel${p.gain.levels > 1 ? "es" : ""} nuevo${p.gain.levels > 1 ? "s" : ""}` : ""}
          </span>
        )}
      </header>
      <div className="p-4">
        <SceneBody {...p} />
      </div>
    </section>
  );
}

function NextButton({ blocking, onNext, label = "Seguir" }: { blocking: string[]; onNext: () => void; label?: string }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-[#e3e9f3] pt-3">
      <button type="button" className={btn("primary", "self-start")} disabled={blocking.length > 0} onClick={onNext}>
        {label}
      </button>
      {blocking.length > 0 && <p className="text-sm text-[#4a5f7e]">Para seguir, resolvé lo obligatorio de esta escena ({blocking.length} pendiente{blocking.length > 1 ? "s" : ""}).</p>}
    </div>
  );
}

function SceneBody(p: SceneProps) {
  const { scene, st, mission } = p;
  switch (scene.kind) {
    case "relato":
    case "giro":
      return (
        <div className="flex flex-col gap-3">
          {scene.lines.map((l, i) => (
            <div key={i} className="rounded-xl bg-[#f3f6fc] px-3 py-2 text-[15px]">
              <strong>{l.speaker === "paciente" ? mission.patient.name : l.speaker === "vega" ? "Dr. Vega" : l.speaker === "nico" ? "Nico" : l.speaker === "sofia" ? "Sofía" : l.speaker}:</strong> {l.text}
            </div>
          ))}
          <NextButton blocking={p.blocking} onNext={p.onNext} />
        </div>
      );
    case "hipotesis":
      return <HypothesesScene {...p} scene={scene} />;
    case "historia":
      return (
        <div className="flex flex-col gap-3">
          <p className="text-[15px]">{scene.prompt}</p>
          <p className="text-sm text-[#4a5f7e]">Elegí qué preguntar. Cada respuesta se suma a la historia clínica. Preguntado: {st.asked.length}.</p>
          <div className="grid gap-2 desk:grid-cols-2">
            {scene.actions.map((a) => {
              const done = st.asked.includes(a.id);
              return (
                <div key={a.id} className={cn("rounded-xl border px-3 py-2", done ? "border-[#cfe9db] bg-[#f1fbf5]" : "border-[#d8e3f1]")}>
                  {done ? (
                    <>
                      <strong className="text-sm">{a.label}</strong>
                      <p className="mt-0.5 text-sm">{a.result}</p>
                    </>
                  ) : (
                    <button type="button" className="min-h-11 w-full text-left text-[15px] font-semibold text-[#1e56b8] hover:underline" onClick={() => p.onSave(ask(st, a))}>
                      {a.label}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <NextButton blocking={p.blocking} onNext={p.onNext} label="Terminar el interrogatorio" />
        </div>
      );
    case "desafio":
      return (
        <div className="flex flex-col gap-3">
          <ItemTabs items={scene.items} mandatory={scene.mandatory} st={st} focus={p.focusItem} onPick={p.setFocusItem} />
          {p.focusItem && <ItemSlot {...p} itemId={p.focusItem} next={scene.items.find((i) => i !== p.focusItem && !st.results[i])} />}
          <NextButton blocking={p.blocking} onNext={p.onNext} />
        </div>
      );
    case "porque":
      return (
        <div className="flex flex-col gap-4">
          {scene.ladders.map((lid) => {
            const ladder = LADDERS[lid];
            const view = ladderView(ladder, st);
            return (
              <div key={lid} className="rounded-xl border border-[#d8e3f1] p-3">
                <h3 className="font-semibold">{ladder.question}</h3>
                <ol className="mt-2 flex flex-wrap gap-1.5" aria-label="Escalones">
                  {view.map((r, i) => (
                    <li key={r.item}>
                      <button
                        type="button"
                        disabled={r.status === "bloqueado"}
                        aria-current={p.focusItem === r.item ? "true" : undefined}
                        onClick={() => p.setFocusItem(r.item)}
                        className={cn(
                          "inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-bold",
                          p.focusItem === r.item ? "bg-[#4a2fb8] text-[#ffffff]" : r.status === "resuelto" ? "bg-[#dcf5e8] text-[#1f5e43]" : r.status === "actual" ? "bg-[#ece6ff] text-[#4a2fb8]" : "bg-[#eef3fb] text-[#8a9ab5]",
                        )}
                      >
                        {r.status === "resuelto" ? <Check aria-hidden className="size-4" /> : r.status === "bloqueado" ? <Lock aria-hidden className="size-3.5" /> : null}
                        Escalón {i + 1}
                        {!r.mandatory && <span className="font-normal"> (extra)</span>}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
          {p.focusItem && (
            <ItemSlot
              {...p}
              itemId={p.focusItem}
              next={scene.ladders.flatMap((l) => ladderView(LADDERS[l], st)).find((r) => r.status === "actual" && r.item !== p.focusItem)?.item}
            />
          )}
          <NextButton blocking={p.blocking} onNext={p.onNext} />
        </div>
      );
    case "debate":
      return <DebateScene {...p} scene={scene} />;
    case "ronda":
      return <RondaScene {...p} scene={scene} />;
    case "concepto": {
      const c = CONCEPTS[scene.concept];
      return (
        <div className="flex flex-col gap-3">
          <h3 className="font-display text-xl font-semibold">{c.title}</h3>
          <p>{c.micro}</p>
          {c.deep && <p className="text-sm">{c.deep}</p>}
          <NextButton blocking={p.blocking} onNext={p.onNext} />
        </div>
      );
    }
    case "cierre":
      return <ClosingScene {...p} />;
  }
}

function ItemTabs({ items, mandatory, st, focus, onPick }: { items: string[]; mandatory: string[]; st: MissionState; focus: string | null; onPick: (id: string) => void }) {
  if (items.length < 2) return null;
  return (
    <ol className="flex flex-wrap gap-1.5" aria-label="Desafíos de la escena">
      {items.map((id, i) => (
        <li key={id}>
          <button
            type="button"
            aria-current={focus === id ? "true" : undefined}
            onClick={() => onPick(id)}
            className={cn("inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-bold", focus === id ? "bg-[#4a2fb8] text-[#ffffff]" : st.results[id] ? "bg-[#dcf5e8] text-[#1f5e43]" : "bg-[#ece6ff] text-[#4a2fb8]")}
          >
            {st.results[id] && <Check aria-hidden className="size-4" />}
            Desafío {i + 1}
            {!mandatory.includes(id) && <span className="font-normal"> (extra)</span>}
          </button>
        </li>
      ))}
    </ol>
  );
}

function ItemSlot(p: SceneProps & { itemId: string; next?: string }) {
  const item = ITEMS[p.itemId];
  return (
    <ItemPlayer
      key={item.id}
      item={item}
      hintsUsed={p.st.hints[item.id] ?? 0}
      previous={p.st.results[item.id]}
      onGraded={(r, c) => p.onGraded(item.id, r, c)}
      onContinue={p.next ? () => p.setFocusItem(p.next!) : undefined}
      continueLabel={p.scene.kind === "porque" ? "Siguiente escalón" : "Siguiente desafío"}
    />
  );
}

function HypothesesScene(p: SceneProps & { scene: Extract<Scene, { kind: "hipotesis" }> }) {
  const { st, scene } = p;
  const [rows, setRows] = useState<Array<{ text: string; confidence: Confidence }>>(() =>
    Array.from({ length: scene.max }, (_, i) => st.hypotheses[i] ?? { text: "", confidence: "dudo" as Confidence }),
  );
  const saved = st.hypotheses.some((h) => h.text.trim());
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[15px]">{scene.prompt}</p>
      {rows.map((r, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#d8e3f1] p-3">
          <label htmlFor={`hip-${i}`} className="text-sm font-semibold text-[#4a5f7e]">
            Hipótesis {i + 1}
          </label>
          <input
            id={`hip-${i}`}
            className="w-full rounded-xl border border-[#cfd9ea] px-3 py-2.5 text-[15px]"
            value={r.text}
            onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))}
          />
          <ConfidencePicker value={r.confidence} onChange={(c) => setRows(rows.map((x, j) => (j === i ? { ...x, confidence: c } : x)))} label="Seguridad" />
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn("secondary")} disabled={!rows.some((r) => r.text.trim())} onClick={() => p.onSave(setHypotheses(st, rows.filter((r) => r.text.trim()), scene.max))}>
          {saved ? "Actualizar hipótesis" : "Guardar hipótesis"}
        </button>
      </div>
      <p className="text-sm text-[#4a5f7e]">No se corrigen ahora: al cierre vas a ver si acertaste y si tu seguridad estaba bien calibrada.</p>
      <NextButton blocking={p.blocking} onNext={p.onNext} />
    </div>
  );
}

const STANCES: Array<{ value: Stance; label: string }> = [
  { value: "acuerdo", label: "Estoy de acuerdo" },
  { value: "desacuerdo", label: "No estoy de acuerdo" },
  { value: "depende", label: "Depende / incompleto" },
];

function DebateScene(p: SceneProps & { scene: Extract<Scene, { kind: "debate" }> }) {
  const node = DEBATES[p.scene.debate];
  const record = p.st.debates[node.id];
  const [stance, setStance] = useState<Stance | null>(null);
  const [argument, setArgument] = useState("");
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [marks, setMarks] = useState<Record<string, boolean> | null>(null);
  const [reply, setReply] = useState<Line[]>([]);

  function confirm() {
    if (!stance || !marks) return;
    const turn = debateTurn(node, p.st, stance, argument, marks);
    setReply(turn.lines);
    setMarks(null);
    setArgument("");
    setStance(null);
    if (turn.record.resolved) {
      recordAttempt({ item: node.id, assesses: node.assesses, category: turn.record.result.category, misconceptions: turn.record.result.misconceptions, confidence: confidence ?? "dudo", hints: 0, at: new Date() });
    }
    setConfidence(null);
    p.onSave(recordDebate(p.st, node.id, turn.record));
  }

  const resolved = !!record?.resolved;
  return (
    <div className="flex flex-col gap-3">
      <Bubble who={node.speaker} text={node.claim} />
      {record && (
        <p className="flex flex-wrap items-center gap-2 text-sm">
          Ronda {record.round}: <CategoryBadge category={record.result.category} /> {resolved ? "Debate resuelto." : "Tu compañero no se convenció todavía."}
        </p>
      )}
      {reply.length > 0 && (
        <div className="flex flex-col gap-2 rounded-xl bg-[#12234a] p-3" aria-live="polite">
          {reply.map((l, i) => (
            <Bubble key={i} who={l.speaker} text={l.text} />
          ))}
        </div>
      )}

      {!resolved && !marks && (
        <>
          <div role="group" aria-label="Tu postura" className="flex flex-wrap gap-2">
            {STANCES.map((s) => (
              <button key={s.value} type="button" aria-pressed={stance === s.value} onClick={() => setStance(s.value)} className={cn("min-h-11 rounded-xl border px-4 text-sm font-bold", stance === s.value ? "border-[#6c4ce0] bg-[#ece6ff] text-[#3b2596]" : "border-[#d8e3f1] bg-[#ffffff]")}>
                {s.label}
              </button>
            ))}
          </div>
          <label htmlFor="argumento" className="text-sm font-semibold text-[#4a5f7e]">
            Tu argumento: convencelo con el mecanismo, no con la conclusión.
          </label>
          <textarea id="argumento" rows={5} className="w-full rounded-xl border border-[#cfd9ea] px-3 py-2.5 text-[15px]" value={argument} onChange={(e) => setArgument(e.target.value)} />
          <ConfidencePicker value={confidence} onChange={setConfidence} />
          <button type="button" className={btn("primary", "self-start")} disabled={!stance || argument.trim().length < 4 || !confidence} onClick={() => setMarks(premark(argument, node.rubric))}>
            Argumentar
          </button>
        </>
      )}

      {!resolved && marks && (
        <div className="flex flex-col gap-2 border-t border-[#e3e9f3] pt-3">
          <h4 className="font-display text-lg font-semibold">¿Qué puntos cubriste?</h4>
          <p className="text-sm text-[#4a5f7e]">Premarqué lo que encontré en tu argumento. Corregilo si hace falta.</p>
          {[...node.rubric.must.map((x) => ({ ...x, kind: "Clave" })), ...node.rubric.nice.map((x) => ({ ...x, kind: "Suma" })), ...node.rubric.penalize.map((x) => ({ id: x.id, text: x.text, kind: "Error" }))].map((x) => (
            <label key={x.id} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#d8e3f1] px-3 py-2">
              <input type="checkbox" className="mt-1 size-5 accent-[#4a2fb8]" checked={!!marks[x.id]} onChange={() => setMarks({ ...marks, [x.id]: !marks[x.id] })} />
              <span className="flex flex-col gap-1">
                <Chip tone={x.kind === "Clave" ? "blue" : x.kind === "Suma" ? "green" : "red"}>{x.kind}</Chip>
                <span className="text-sm">{x.text}</span>
              </span>
            </label>
          ))}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn("primary")} onClick={confirm}>
              Confirmar
            </button>
            <button type="button" className={btn("ghost")} onClick={() => setMarks(null)}>
              Volver al argumento
            </button>
          </div>
        </div>
      )}

      <NextButton blocking={p.blocking} onNext={p.onNext} />
    </div>
  );
}

function ClosingScene(p: SceneProps) {
  const { mission, st } = p;
  const db = useDB();
  const mastery = progressOf(db).mastery;
  const finished = isFinished(mission, st);
  const cal = calibration(st, DIAGNOSIS[mission.id] ?? /$^/);
  const results = Object.entries(st.results);
  const strong = results.filter(([, r]) => r.category === "correcta-fundamentada").length;
  const errors = results.filter(([, r]) => r.misconceptions.length > 0 || r.category === "riesgo-clinico" || r.category === "error-conceptual");
  const queue = reviewQueue(mastery).length;
  const actN = actNumber(mission, st.act);
  const hasNextAct = st.act + 1 < mission.acts.length;
  const nextN = hasNextAct ? actNumber(mission, st.act + 1) : 0;

  return (
    <div className="flex flex-col gap-4">
      {finished && (
        <p className="rounded-xl bg-[#dcf5e8] px-3 py-2 text-[15px] font-bold text-[#1f5e43]">
          Misión completa. Lo que respondiste queda en tus repasos: los conceptos vuelven cuando toca.
        </p>
      )}
      <div className="grid gap-3 desk:grid-cols-3">
        <Stat label="Desafíos resueltos" value={`${results.length}`} />
        <Stat label="Con fundamento" value={`${strong}`} />
        <Stat label="Para repasar hoy" value={`${queue}`} />
      </div>

      <div className="rounded-xl bg-[#f3f6fc] p-3 text-[15px]">
        <h3 className="font-semibold">Calibración de tus hipótesis</h3>
        {cal.count === 0 ? (
          <p>No anotaste hipótesis.</p>
        ) : cal.hit ? (
          <p>
            La diabetes estaba entre tus {cal.count} hipótesis, marcada como «{cal.confidence}».{" "}
            {cal.confidence === "adivino" ? "Acertaste, pero sin seguridad: repasá por qué la tríada la sugiere." : "Bien calibrado."}
          </p>
        ) : (
          <p>La diabetes no estaba entre tus hipótesis iniciales. Volvé a la tríada clásica: qué la produce y por qué.</p>
        )}
      </div>

      {errors.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <h3 className="font-semibold">Para revisar</h3>
          <ul className="flex flex-col gap-1.5">
            {errors.map(([id, r]) => (
              <li key={id} className="flex flex-wrap items-center gap-2 rounded-xl border border-[#d8e3f1] px-3 py-2 text-sm">
                <CategoryBadge category={r.category} /> {ITEMS[id]?.prompt ?? DEBATES[id]?.claim ?? id}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <h3 className="font-semibold">Conceptos</h3>
        <ul className="grid gap-1.5 desk:grid-cols-2">
          {missionConcepts(mission.id).map((c) => {
            const s = conceptStatus(mastery[c]);
            return (
              <li key={c} className="flex items-center justify-between gap-2 rounded-xl bg-[#f3f6fc] px-3 py-2 text-sm">
                <span>{CONCEPTS[c]?.title}</span>
                <Chip tone={statusTone(s)}>{STATUS_LABEL[s]}</Chip>
              </li>
            );
          })}
        </ul>
      </div>

      {mission.pendingActs.length > 0 && (
        <p className="rounded-xl bg-[#fff7e3] px-3 py-2 text-sm text-[#5f430a]">
          En preparación: {mission.pendingActs.map((a) => `acto ${toRoman(a.n ?? 0)} (${a.title})`).join(", ")}. Lo que aprendiste queda guardado y entra en tus repasos.
        </p>
      )}

      <div className="flex flex-wrap gap-2 border-t border-[#e3e9f3] pt-3">
        {!finished && (
          <button type="button" className={btn("primary")} onClick={p.onNext}>
            {hasNextAct ? `Terminar el acto ${toRoman(actN)} y seguir al ${toRoman(nextN)}` : `Terminar el acto ${toRoman(actN)}`}
          </button>
        )}
        {queue > 0 && (
          <Link href="/casos/repaso" className={btn(finished ? "primary" : "secondary")}>
            Ir al repaso
          </Link>
        )}
        <button
          type="button"
          className={btn("ghost")}
          onClick={() => {
            if (window.confirm("¿Volver a empezar la misión? Lo aprendido se conserva.")) resetMission(mission.id);
          }}
        >
          <RotateCcw aria-hidden className="size-4" /> Volver a jugarla
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#ece6ff] px-3 py-2">
      <div className="text-2xl font-extrabold text-[#3b2596]">{value}</div>
      <div className="text-sm text-[#3b2596]">{label}</div>
    </div>
  );
}

function ConceptCard({ itemId, resolved }: { itemId: string; resolved: boolean }) {
  const item = ITEMS[itemId];
  const concept = CONCEPTS[item?.assesses[0]?.concept ?? ""];
  if (!concept) return null;
  return (
    <section aria-label="Concepto clave" className="overflow-hidden rounded-[18px] bg-[#fff7e3] text-[#3d2a05]">
      <header className="bg-[#ffe3a3] px-4 py-2.5">
        <h2 className="font-display text-lg font-semibold">Concepto clave: {concept.title}</h2>
      </header>
      <div className="p-4 text-[15px]">
        {resolved ? (
          <div className="flex flex-col gap-2">
            <p>{concept.micro}</p>
            {concept.why && <p className="text-sm">{concept.why}</p>}
          </div>
        ) : (
          <p className="text-sm">Se abre cuando resolvés el desafío: primero producís, después leés.</p>
        )}
      </div>
    </section>
  );
}

const KIND_LABEL: Record<Scene["kind"], string> = {
  relato: "Escuchar",
  hipotesis: "Hipótesis",
  historia: "Interrogar",
  desafio: "Definir",
  porque: "Preguntar por qué",
  debate: "Debatir",
  concepto: "Concepto",
  giro: "Giro",
  ronda: "Charla",
  cierre: "Cierre",
};

/** "¿Qué querés hacer?": las escenas del acto actual como baldosas; se puede volver a cualquiera ya abierta. */
function SceneTiles({ mission, st, onGo }: { mission: Mission; st: MissionState; onGo: (id: string) => void }) {
  const all = flatScenes(mission);
  const firstPending = all.findIndex((s) => !st.done.includes(s.data.id));
  const limit = firstPending < 0 ? all.length - 1 : firstPending;
  const current = currentScene(mission, st).id;
  return (
    <DarkPanel label="¿Qué querés hacer?">
      <h2 className="font-display text-lg font-semibold">¿Qué querés hacer?</h2>
      <ol className="mt-3 grid grid-cols-2 gap-2 desk:grid-cols-4">
        {all.map((s, i) => {
          if (s.act !== st.act) return null;
          const open = i <= limit;
          const done = st.done.includes(s.data.id);
          return (
            <li key={s.data.id}>
              <button
                type="button"
                disabled={!open}
                aria-current={s.data.id === current ? "step" : undefined}
                onClick={() => onGo(s.data.id)}
                className={cn(
                  "flex min-h-16 w-full flex-col items-start justify-center rounded-xl px-3 py-2 text-left",
                  s.data.id === current ? "bg-[#4a2fb8] text-[#ffffff]" : done ? "bg-[#1b3366] text-[#dbe6fb] hover:bg-[#24407a]" : open ? "bg-[#1b3366] text-[#ffffff] hover:bg-[#24407a]" : "bg-[#0f1d3e] text-[#6f86b0]",
                )}
              >
                <span className="flex items-center gap-1 text-[11px] font-extrabold tracking-wide uppercase opacity-80">
                  {done ? <Check aria-hidden className="size-3.5" /> : !open ? <Lock aria-hidden className="size-3" /> : null}
                  {KIND_LABEL[s.data.kind]}
                </span>
                <span className="text-sm font-semibold">{s.data.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </DarkPanel>
  );
}

/** Calificación orientativa de la mesa, por tema. */
function examVerdict(c: GradeResult["category"]): string {
  if (c === "correcta-fundamentada") return "Muy bueno. Siguiente tema.";
  if (c === "correcta-sin-fundamento" || c === "parcial") return "Aprobado, pero te faltó algo de lo que la mesa espera: mirá la devolución.";
  if (c === "riesgo-clinico" || c === "error-conceptual") return "Insuficiente: hay un error que la mesa no deja pasar. Revisalo en la devolución.";
  return "Insuficiente en este tema. Mirá la respuesta modelo antes de seguir.";
}

const OK_REACTIONS = ["¡Eso! Me sirve.", "Bien, me lo anoto.", "Perfecto, sigamos.", "Ahí está. Esa me la tomaban seguro."];

/** Charla con un compañero: preguntas cortas una atrás de otra, con su reacción a cada respuesta. */
function RondaScene(p: SceneProps & { scene: Extract<Scene, { kind: "ronda" }> }) {
  const { scene, st } = p;
  const current = p.focusItem;
  const answered = scene.items.filter((i) => st.results[i] && i !== current);
  const next = scene.items.find((i) => i !== current && !st.results[i]);
  return (
    <div className="flex flex-col gap-3">
      <ol className="flex flex-col gap-3" aria-label="Charla">
        {answered.map((id, k) => {
          const item = ITEMS[id];
          const r = st.results[id];
          const ok = r.category === "correcta-fundamentada" || r.category === "correcta-sin-fundamento";
          return (
            <li key={id} className="flex flex-col gap-2 rounded-xl bg-[#f3f6fc] p-3">
              <p className="text-sm">
                <strong style={{ color: SPEAKERS[scene.speaker].color }}>{SPEAKERS[scene.speaker].name}:</strong> {item.prompt}
              </p>
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <strong>Vos:</strong> <CategoryBadge category={r.category} />
                <button type="button" className="text-xs font-bold text-[#1e56b8] underline-offset-2 hover:underline" onClick={() => p.setFocusItem(id)}>
                  Ver la devolución
                </button>
              </p>
              <p className="text-sm">
                <strong style={{ color: SPEAKERS[scene.speaker].color }}>{SPEAKERS[scene.speaker].name}:</strong>{" "}
                {scene.exam ? examVerdict(r.category) : ok ? OK_REACTIONS[k % OK_REACTIONS.length] : `Mmm, no me cierra. ${item.explanation}`}
              </p>
            </li>
          );
        })}
      </ol>
      {current && (
        <div className="flex flex-col gap-3 rounded-xl border-2 border-[#ece6ff] p-3">
          <Bubble who={scene.speaker} text={ITEMS[current].prompt} />
          <ItemPlayer
            key={current}
            item={ITEMS[current]}
            hidePrompt
            hintsUsed={st.hints[current] ?? 0}
            previous={st.results[current]}
            onGraded={(r, c) => p.onGraded(current, r, c)}
            onContinue={next ? () => p.setFocusItem(next) : undefined}
            continueLabel="Siguiente pregunta"
          />
        </div>
      )}
      <p className="text-sm text-[#4a5f7e]">
        Pregunta {Math.min(scene.items.length, scene.items.filter((i) => st.results[i]).length + (current && !st.results[current] ? 1 : 0))} de {scene.items.length}.
      </p>
      <NextButton blocking={p.blocking} onNext={p.onNext} />
    </div>
  );
}
