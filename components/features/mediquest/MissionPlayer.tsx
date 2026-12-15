"use client";

import { edad } from "@/lib/mediquest/edad";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, BookOpen, Check, ClipboardList, LayoutGrid, Lock, RotateCcw, Trophy, Users } from "lucide-react";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { cn } from "@/lib/cn";
import { premark } from "@/lib/mediquest/grade";
import { CAMPAIGNS, CONCEPTS, DEBATES, ITEMS, LADDERS, MISSIONS, missionConcepts } from "@/lib/mediquest/index";
import { conceptStatus, masteryRatio, reviewQueue } from "@/lib/mediquest/mastery";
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
import {
  actConcepts,
  actNumber,
  CaseBanner,
  ConceptCard,
  HintPanel,
  LibraryPanel,
  MissionHeader,
  PerformancePanel,
  ProgressPanel,
  SceneTiles,
  sceneConcept,
  statusTone,
  STATUS_LABEL,
  TeamPanel,
  teamTexts,
  toRoman,
} from "./MissionLayout";
import { Bubble, btn, CategoryBadge, Chip, ConfidencePicker, GameShell, LightPanel, PatientIllustration, SPEAKERS } from "./ui";

type MobileTab = "historia" | "equipo" | "escenas" | "progreso" | "biblioteca";

/** Diagnóstico de cada misión, para la calibración de las hipótesis iniciales. */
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

export { STATUS_LABEL, statusTone } from "./MissionLayout";

/** Vuelve el caso al principio (historia clínica vacía). Lo aprendido y la experiencia se conservan. */
export function confirmReset(missionId: string) {
  if (window.confirm("¿Reiniciar el caso? Se borra la historia clínica y volvés al principio. Lo aprendido y la experiencia se conservan.")) resetMission(missionId);
}

export function MissionPlayer({ id }: { id: string }) {
  const db = useDB();
  const mission = MISSIONS[id];
  const [focusItem, setFocusItem] = useState<string | null>(null);
  const [gain, setGain] = useState<{ xp: number; levels: number } | null>(null);
  const isDesk = useMediaQuery(DESKTOP_QUERY);
  const [tab, setTab] = useState<MobileTab | null>(null);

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
    const outcome = recordAttempt({
      item: itemId,
      assesses: item.assesses,
      category: result.category,
      misconceptions: result.misconceptions,
      confidence,
      hints: st.hints[itemId] ?? 0,
      at: new Date(),
    });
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
  const key = sceneConcept(scene, st, activeItem);
  const hintsOpen = !!activeItem && !st.results[activeItem] && !(scene.kind === "ronda" && scene.exam);

  function onWhy(ladderId: string) {
    const target = flatScenes(mission).find((s) => s.data.kind === "porque" && s.data.ladders.includes(ladderId));
    if (!target) return;
    const moved = jumpTo(mission, st, target.data.id);
    if (moved === st && currentScene(mission, st).id !== target.data.id) return;
    const rung = ladderView(LADDERS[ladderId], moved).find((r) => r.status === "actual") ?? ladderView(LADDERS[ladderId], moved)[0];
    setFocusItem(rung.item);
    setGain(null);
    save(moved);
  }

  const scenePanel = (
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
  );

  // Celular: el desafío primero y el resto en pestañas que se abren de a una (sin una pila de paneles abajo).
  if (!isDesk) {
    const tabs: Array<{ id: MobileTab; label: string; icon: typeof Users }> = [
      { id: "historia", label: "Historia", icon: ClipboardList },
      { id: "equipo", label: "Equipo", icon: Users },
      { id: "escenas", label: "Escenas", icon: LayoutGrid },
      { id: "progreso", label: "Progreso", icon: Trophy },
      { id: "biblioteca", label: "Temas", icon: BookOpen },
    ];
    return (
      <GameShell>
        <MissionHeader mission={mission} st={st} xp={progressData.xp} player={db.profile.display_name?.trim() || "Vos"} onGo={go} onReset={() => confirmReset(id)} />
        <div className="mt-3 flex min-w-0 flex-col gap-3">
          <CaseBanner mission={mission} st={st} />
          {scenePanel}
          {hintsOpen && activeItem && <HintPanel used={st.hints[activeItem] ?? 0} onHint={() => save(takeHint(st, activeItem).state)} />}
          {key.id && key.resolved && <ConceptCard conceptId={key.id} resolved scene={scene} patient={mission.patient.name} />}
          <nav aria-label="Más del caso" className="grid grid-cols-5 gap-1 rounded-[18px] border border-[#24407a] bg-[#12234a] p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(tab === t.id ? null : t.id)}
                className={cn("flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 rounded-[14px] px-0.5 text-[11px] font-bold", tab === t.id ? "bg-[#ffffff] text-[#12234a]" : "text-[#c9d7ee] hover:bg-[#1b2f5c]")}
              >
                <t.icon aria-hidden className="size-5" />
                <span className="max-w-full truncate">{t.label}</span>
              </button>
            ))}
          </nav>
          {tab === "historia" && <ClinicalHistory mission={mission} st={st} onWhy={onWhy} />}
          {tab === "equipo" && <TeamPanel team={teamTexts(scene, st)} />}
          {tab === "escenas" && <SceneTiles mission={mission} st={st} onGo={(sid) => (go(sid), setTab(null))} />}
          {tab === "progreso" && (
            <>
              <ProgressPanel mission={mission} st={st} />
              <PerformancePanel ratio={masteryRatio(progressData.mastery, concepts)} xp={progressData.xp} />
            </>
          )}
          {tab === "biblioteca" && (
            <LibraryPanel
              title={`Biblioteca del acto ${toRoman(actNumber(mission, st.act))}`}
              note={`${actConceptIds.length} conceptos de este acto (${concepts.length} en toda la misión).`}
              concepts={actConceptIds}
              mastery={progressData.mastery}
            />
          )}
        </div>
      </GameShell>
    );
  }

  return (
    <GameShell>
      <MissionHeader mission={mission} st={st} xp={progressData.xp} player={db.profile.display_name?.trim() || "Vos"} onGo={go} onReset={() => confirmReset(id)} />

      <div className="mt-4 grid gap-4 desk:grid-cols-[minmax(0,1fr)_300px] desk:items-start wide:grid-cols-[minmax(0,1fr)_360px] wide:gap-5">
        {/* El reparto se decide por el ancho real de esta columna (container queries), no por el de la pantalla:
            con la barra lateral y la columna derecha, una pantalla de 1280 px deja poco lugar. */}
        <div className="@container flex min-w-0 flex-col gap-4">
          {/* El caso en un solo bloque claro: franja, paciente, historia clínica y equipo. */}
          <div className="flex flex-col gap-3 rounded-[22px] bg-[#e3ebfb] p-3 shadow-[0_10px_30px_rgba(5,12,30,0.35)]">
            <CaseBanner mission={mission} st={st} />

            <div className="grid grid-cols-[150px_minmax(0,1fr)] gap-3 @min-[56rem]:grid-cols-[240px_minmax(0,1.3fr)_minmax(0,1fr)]">
              <div className="flex flex-col justify-end overflow-hidden rounded-[18px] bg-[#cfe0f5]">
                <PatientIllustration look={mission.patient.look} avatar={mission.patient.avatar} label={`${mission.patient.name}, ${edad(mission.patient.age)}`} />
              </div>
              <ClinicalHistory mission={mission} st={st} onWhy={onWhy} />
              {/* Angosto: el equipo va abajo, los tres en fila. Ancho: columna propia. */}
              <div className="col-span-2 @min-[56rem]:col-span-1 [&>section]:grid [&>section]:grid-cols-1 @min-[40rem]:[&>section]:grid-cols-3 @min-[56rem]:[&>section]:grid-cols-1">
                <TeamPanel team={teamTexts(scene, st)} />
              </div>
            </div>
          </div>

          {/* Desafío y concepto clave: lado a lado solo si la columna es ancha; si no, el concepto va abajo. */}
          <div className="grid items-start gap-4 @min-[56rem]:grid-cols-[minmax(0,1.7fr)_minmax(300px,1fr)] @min-[56rem]:gap-5">
            {scenePanel}
            <ConceptCard conceptId={key.id} resolved={key.resolved} scene={scene} patient={mission.patient.name} />
          </div>

          <div>
            <SceneTiles mission={mission} st={st} onGo={go} />
          </div>
        </div>

        <aside className="flex flex-col gap-4" aria-label="Tu progreso">
          <ProgressPanel mission={mission} st={st} />
          {hintsOpen && activeItem && <HintPanel used={st.hints[activeItem] ?? 0} onHint={() => save(takeHint(st, activeItem).state)} />}
          <LibraryPanel
            title={`Biblioteca del acto ${toRoman(actNumber(mission, st.act))}`}
            note={`${actConceptIds.length} conceptos de este acto (${concepts.length} en toda la misión).`}
            concepts={actConceptIds}
            mastery={progressData.mastery}
          />
          <PerformancePanel ratio={masteryRatio(progressData.mastery, concepts)} xp={progressData.xp} />
        </aside>
      </div>
    </GameShell>
  );
}

/* ------------------------------------------------------------------ */

function activeItemOf(scene: Scene, st: MissionState, focus: string | null): string | null {
  if (scene.kind === "desafio" || scene.kind === "ronda") return focus && scene.items.includes(focus) ? focus : (scene.items.find((i) => !st.results[i]) ?? scene.items[scene.items.length - 1]);
  if (scene.kind === "porque") {
    const all = scene.ladders.flatMap((l) => ladderView(LADDERS[l], st));
    if (focus && all.some((r) => r.item === focus && r.status !== "bloqueado")) return focus;
    return all.find((r) => r.status === "actual")?.item ?? null;
  }
  return null;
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
            <PatientIllustration look={mission.patient.look} avatar={mission.patient.avatar} label={`${mission.patient.name}, ${edad(mission.patient.age)}`} />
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

function ClinicalHistory({ mission, st, onWhy }: { mission: Mission; st: MissionState; onWhy: (ladderId: string) => void }) {
  const facts = visibleFacts(mission, st);
  const sections = Object.keys(SECTION_LABEL) as FactSection[];
  return (
    <LightPanel label="Historia clínica" className="flex max-h-[360px] min-w-0 flex-col gap-2 overflow-y-auto wide:max-h-[420px]">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
        <ClipboardList aria-hidden className="size-5 text-[#4a2fb8]" />
        Historia clínica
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
        <h2 id="escena-titulo" className="flex items-center gap-2.5 font-display text-lg font-semibold">
          <span aria-hidden className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-[#ffffff] text-base font-extrabold text-[#4a2fb8]">
            ?
          </span>
          {scene.title}
        </h2>
        {p.gain && (p.gain.xp > 0 || p.gain.levels > 0) && (
          <span className="rounded-full bg-[#ffe3a3] px-3 py-0.5 text-sm font-extrabold text-[#5f430a]" role="status">
            +{p.gain.xp} XP
            {p.gain.levels ? ` · ${p.gain.levels} nivel${p.gain.levels > 1 ? "es" : ""} nuevo${p.gain.levels > 1 ? "s" : ""}` : ""}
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
      {blocking.length > 0 && (
        <p className="text-sm text-[#4a5f7e]">
          Para seguir, resolvé lo obligatorio de esta escena ({blocking.length} pendiente{blocking.length > 1 ? "s" : ""}).
        </p>
      )}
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
              <strong>{l.speaker === "paciente" ? mission.patient.name : SPEAKERS[l.speaker].name}:</strong>{" "}
              {l.text}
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
          <div className="grid gap-3 desk:grid-cols-2">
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
                            p.focusItem === r.item
                              ? "bg-[#4a2fb8] text-[#ffffff]"
                              : r.status === "resuelto"
                                ? "bg-[#dcf5e8] text-[#1f5e43]"
                                : r.status === "actual"
                                  ? "bg-[#ece6ff] text-[#4a2fb8]"
                                  : "bg-[#eef3fb] text-[#8a9ab5]",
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
          </div>
          {p.focusItem && <ItemSlot {...p} itemId={p.focusItem} next={scene.ladders.flatMap((l) => ladderView(LADDERS[l], st)).find((r) => r.status === "actual" && r.item !== p.focusItem)?.item} />}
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
            className={cn(
              "inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-bold",
              focus === id ? "bg-[#4a2fb8] text-[#ffffff]" : st.results[id] ? "bg-[#dcf5e8] text-[#1f5e43]" : "bg-[#ece6ff] text-[#4a2fb8]",
            )}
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
        <button
          type="button"
          className={btn("secondary")}
          disabled={!rows.some((r) => r.text.trim())}
          onClick={() =>
            p.onSave(
              setHypotheses(
                st,
                rows.filter((r) => r.text.trim()),
                scene.max,
              ),
            )
          }
        >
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
      recordAttempt({
        item: node.id,
        assesses: node.assesses,
        category: turn.record.result.category,
        misconceptions: turn.record.result.misconceptions,
        confidence: confidence ?? "dudo",
        hints: 0,
        at: new Date(),
      });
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
              <button
                key={s.value}
                type="button"
                aria-pressed={stance === s.value}
                onClick={() => setStance(s.value)}
                className={cn("min-h-11 rounded-xl border px-4 text-sm font-bold", stance === s.value ? "border-[#6c4ce0] bg-[#ece6ff] text-[#3b2596]" : "border-[#d8e3f1] bg-[#ffffff]")}
              >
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
          {[
            ...node.rubric.must.map((x) => ({ ...x, kind: "Clave" })),
            ...node.rubric.nice.map((x) => ({ ...x, kind: "Suma" })),
            ...node.rubric.penalize.map((x) => ({
              id: x.id,
              text: x.text,
              kind: "Error",
            })),
          ].map((x) => (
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
  const cal = calibration(st, new RegExp(mission.dx.pattern, "i"));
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
        <p className="rounded-xl bg-[#dcf5e8] px-3 py-2 text-[15px] font-bold text-[#1f5e43]">Misión completa. Lo que respondiste queda en tus repasos: los conceptos vuelven cuando toca.</p>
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
            {mission.dx.name} estaba entre tus {cal.count} hipótesis, marcada como «{cal.confidence}».{" "}
            {cal.confidence === "adivino" ? "Acertaste, pero sin seguridad: repasá qué datos la sugerían." : "Bien calibrado."}
          </p>
        ) : (
          <p>
            {mission.dx.name} no estaba entre tus hipótesis iniciales. {mission.dx.miss}
          </p>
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
            confirmReset(mission.id);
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
