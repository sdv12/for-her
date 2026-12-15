"use client";

/*
 * Piezas del tablero de la misión con el diseño de la maqueta aprobada: encabezado con los actos en círculos,
 * franja del caso, equipo completo a la vista, concepto clave con «por qué importa» y «profundizar»,
 * baldosas de colores, progreso por actos, pista violeta y rendimiento.
 */

import { edad } from "@/lib/mediquest/edad";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, ChevronRight, ClipboardList, Lightbulb, Lock, RotateCcw, Sparkles, Target, Trophy } from "lucide-react";
import { cn } from "@/lib/cn";
import { CAMPAIGNS, CONCEPTS, DEBATES, ITEMS, LADDERS, SOURCES } from "@/lib/mediquest/index";
import { conceptStatus, type ConceptStatus, type MasteryState } from "@/lib/mediquest/mastery";
import { currentScene, flatScenes, nudges, type MissionState } from "@/lib/mediquest/player";
import type { Mission, Scene, SpeakerId } from "@/lib/mediquest/types";
import { Chip, PlayerAvatar, Portrait, SPEAKERS } from "./ui";

export function toRoman(n: number) {
  return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n - 1] ?? String(n);
}

/** Número de cada acto: el del guion si está, si no su posición. */
export function actNumber(mission: Mission, index: number) {
  return mission.acts[index]?.n ?? index + 1;
}

/** Conceptos que trabaja un acto (desafíos, charlas, escaleras y debates). */
export function actConcepts(mission: Mission, act: number): string[] {
  const ids = new Set<string>();
  for (const s of mission.acts[act]?.scenes ?? []) {
    const items = s.kind === "desafio" || s.kind === "ronda" ? s.items : s.kind === "porque" ? s.ladders.flatMap((l) => LADDERS[l]?.rungs.map((r) => r.item) ?? []) : [];
    for (const i of items) ITEMS[i]?.assesses.forEach((a) => ids.add(a.concept));
    if (s.kind === "debate") DEBATES[s.debate]?.assesses.forEach((a) => ids.add(a.concept));
  }
  return [...ids];
}

function rank(xp: number) {
  if (xp < 100) return "Estudiante";
  if (xp < 300) return "Interno";
  if (xp < 700) return "Residente";
  return "Especialista";
}

/** Índice de la primera escena pendiente (hasta dónde se puede saltar). */
function reachLimit(mission: Mission, st: MissionState) {
  const all = flatScenes(mission);
  const first = all.findIndex((s) => !st.done.includes(s.data.id));
  return first < 0 ? all.length - 1 : first;
}

/* ------------------------------------------------------------------ */
/* Encabezado                                                          */
/* ------------------------------------------------------------------ */

export function MissionHeader({ mission, st, xp, player, onGo, onReset }: { mission: Mission; st: MissionState; xp: number; player: string; onGo: (sceneId: string) => void; onReset: () => void }) {
  const campaign = CAMPAIGNS.find((c) => c.id === mission.campaign);
  const all = flatScenes(mission);
  const limit = reachLimit(mission, st);
  const acts = [
    ...mission.acts.map((a, i) => ({
      id: a.id,
      n: actNumber(mission, i),
      title: a.title,
      index: i,
      open: all.findIndex((s) => s.act === i) <= limit,
      done: a.scenes.every((s) => st.done.includes(s.id)),
      first: a.scenes[0].id,
    })),
    ...mission.pendingActs.map((a, i) => ({
      id: a.id,
      n: a.n ?? mission.acts.length + i + 1,
      title: a.title,
      index: -1,
      open: false,
      done: false,
      first: "",
    })),
  ].sort((a, b) => a.n - b.n);

  return (
    <header className="flex flex-wrap items-center gap-x-2 gap-y-2.5 desk:gap-x-3 desk:gap-y-3 min-[1600px]:flex-nowrap">
      <Link href="/casos" aria-label="Volver a MediQuest" className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#24407a] bg-[#12234a] text-[#ffffff] hover:bg-[#17306a]">
        <ArrowLeft aria-hidden className="size-5" />
      </Link>
      {campaign && (
        <div title={`Campaña: ${campaign.title}`} className="flex min-w-0 flex-1 basis-0 items-center gap-2 rounded-[14px] border border-[#3b2f8f] bg-[#241d63] px-3 py-2.5 text-sm font-bold desk:max-w-full desk:flex-none desk:basis-auto desk:px-4 desk:text-base min-[1600px]:flex-1 min-[1600px]:basis-0">
          <Target aria-hidden className="size-5 shrink-0 text-[#b9a8ff]" />
          <span className="truncate">Campaña: {campaign.title}</span>
        </div>
      )}
      <ol aria-label="Actos de la misión" className="order-last flex w-full min-w-0 items-center desk:order-none desk:w-auto desk:shrink-0 desk:gap-1">
        {acts.map((a, i) => {
          const current = a.index === st.act;
          const ready = a.index >= 0;
          return (
            <li key={a.id} className={cn("flex min-w-0 items-center gap-0.5 desk:gap-1", i < acts.length - 1 && "flex-1 desk:flex-none")}>
              <button
                type="button"
                disabled={!a.open || current}
                aria-current={current ? "step" : undefined}
                aria-label={`Acto ${toRoman(a.n)}: ${a.title}${current ? ", en curso" : a.done ? ", completado" : ready ? (a.open ? "" : ", bloqueado") : ", en preparación"}`}
                title={a.title}
                onClick={() => onGo(a.first)}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold transition-colors",
                  current
                    ? "border-[#93c0ff] bg-[#ffffff] text-[#12234a]"
                    : a.done
                      ? "border-[#2fb36f] bg-[#2fb36f] text-[#06210f] hover:bg-[#3fc47f]"
                      : a.open
                        ? "border-[#6f8fd0] bg-transparent text-[#dbe6fb] hover:bg-[#24407a]"
                        : "border-[#3b5488] bg-transparent text-transparent",
                )}
              >
                {a.done && !current ? <Check aria-hidden className="size-4" strokeWidth={3} /> : !a.open && !current ? null : toRoman(a.n)}
              </button>
              {i < acts.length - 1 && <span aria-hidden className={cn("h-0.5 min-w-0.5 flex-1 desk:w-2.5 desk:flex-none", a.done ? "bg-[#2fb36f]" : "bg-[#3b5488]")} />}
            </li>
          );
        })}
      </ol>
      <div className="flex items-center gap-2 desk:ml-auto desk:gap-4 wide:shrink-0">
        <button
          type="button"
          onClick={onReset}
          aria-label="Reiniciar caso"
          title="Borra la historia clínica y vuelve al principio del caso. Lo aprendido y la experiencia se conservan."
          className="inline-flex size-11 items-center justify-center rounded-[14px] border border-[#24407a] bg-[#12234a] text-[#dbe6fb] hover:bg-[#17306a]"
        >
          <RotateCcw aria-hidden className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden className="size-6 text-[#ffd166]" />
          <div className="flex flex-col leading-tight">
            <strong className="text-lg">{xp} XP</strong>
            <span className="hidden text-xs text-[#a9bcdb] desk:inline">Experiencia</span>
          </div>
        </div>
        <div className="hidden items-center gap-2.5 border-l border-[#24407a] pl-4 desk:flex">
          <PlayerAvatar size={42} />
          <div className="flex flex-col leading-tight">
            <strong>{player}</strong>
            <span className="text-xs text-[#a9bcdb]">Rango: {rank(xp)}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Franja celeste del caso: número, paciente, acto y escena. */
export function CaseBanner({ mission, st }: { mission: Mission; st: MissionState }) {
  const scene = currentScene(mission, st);
  const act = mission.acts[st.act];
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 rounded-[16px] bg-[#ffffff] px-3.5 py-2.5 text-[#0e1c33]">
      <span className="inline-flex items-center gap-2 rounded-xl bg-[#4a2fb8] px-3.5 py-2 font-extrabold text-[#ffffff]">
        <ClipboardList aria-hidden className="size-[18px]" />
        Caso clínico {mission.code}
      </span>
      <p className="min-w-0 flex-1 basis-full font-display text-base font-semibold desk:min-w-60 desk:basis-auto desk:text-lg">
        {mission.patient.name}, {edad(mission.patient.age)} · Acto {toRoman(actNumber(mission, st.act))}: {act.title}
      </p>
      <span className="inline-flex items-center gap-2 rounded-xl bg-[#d4e3ff] px-3 py-2 text-sm font-extrabold text-[#1e56b8]">
        <Target aria-hidden className="size-[18px]" />
        Escena: {scene.title}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Equipo: los tres siempre a la vista                                 */
/* ------------------------------------------------------------------ */

type Team = Record<"nico" | "sofia" | "vega", string>;

const DEFAULT_TEAM: Record<Scene["kind"], Team> = {
  relato: {
    nico: "Escuchemos bien: cada dato después hay que explicarlo.",
    sofia: "Anotá lo que te llame la atención.",
    vega: "Atentos a la historia.",
  },
  giro: {
    nico: "¿Qué cambia con esto?",
    sofia: "Leé cada número: qué confirma, qué descarta y qué agrega.",
    vega: "Llegaron datos nuevos.",
  },
  hipotesis: {
    nico: "Para mí es obvio. Pero anotá igual qué tan seguro estás.",
    sofia: "Comprometete con una hipótesis antes de preguntar: así sabemos si tu intuición tenía fundamento.",
    vega: "Antes de investigar, decime qué pensás.",
  },
  historia: {
    nico: "Con tres preguntas alcanza, ¿no?",
    sofia: "Preguntá con un objetivo: todo lo que aparezca tiene un porqué.",
    vega: "Cada dato que sumás a la historia después lo vas a tener que explicar.",
  },
  desafio: {
    nico: "Yo lo respondería de memoria…",
    sofia: "Mirá la historia clínica antes de responder.",
    vega: "Escribilo con tus palabras: primero se produce, después se compara.",
  },
  porque: {
    nico: "¿No alcanza con nombrar el diagnóstico?",
    sofia: "Cada dato tiene un porqué. Subamos la escalera hasta el mecanismo.",
    vega: "Bajá hasta la fisiología: ahí está la respuesta.",
  },
  debate: {
    nico: "Sostengo lo que dije. Convenceme.",
    sofia: "Pensá qué más hay que decidir además de la conclusión.",
    vega: "Escucho los argumentos.",
  },
  ronda: {
    nico: "Dale, que te tomo.",
    sofia: "Respuestas cortas y precisas.",
    vega: "Lo que no sale rápido, se repasa.",
  },
  concepto: {
    nico: "Esto me lo tomaron.",
    sofia: "Conectalo con el caso.",
    vega: "Leelo con atención.",
  },
  cierre: {
    nico: "Buen tramo. ¿Seguimos?",
    sofia: "Mirá tus errores antes de seguir: vuelven en el repaso.",
    vega: "Antes de seguir, miremos cómo te fue.",
  },
};

export function teamTexts(scene: Scene, st: MissionState): Team {
  const t: Team = { ...DEFAULT_TEAM[scene.kind] };
  const say = (who: SpeakerId, text: string) => {
    if (who === "nico" || who === "sofia" || who === "vega") t[who] = text;
  };
  if (scene.kind === "relato" || scene.kind === "giro") scene.lines.forEach((l) => say(l.speaker, l.text));
  if (scene.kind === "hipotesis") say("vega", scene.prompt);
  if (scene.kind === "historia") {
    say("vega", scene.prompt);
    nudges(scene, st).forEach((l) => say(l.speaker, l.text));
  }
  if (scene.kind === "debate") {
    const d = DEBATES[scene.debate];
    say(d.speaker, d.claim);
    if (d.speaker === "sofia") say("nico", "Yo no estoy tan seguro de lo que dice Sofía…");
  }
  if (scene.kind === "ronda") say(scene.speaker, scene.intro);
  return t;
}

export function TeamPanel({ team }: { team: Team }) {
  return (
    <section aria-label="Equipo" className="flex min-w-0 flex-col gap-2.5">
      {(["nico", "sofia", "vega"] as const).map((who) => (
        <div key={who} className="flex items-start gap-3 rounded-2xl bg-[#ffffff] p-2.5 text-[#0e1c33]">
          <Portrait who={who} size={52} />
          <div className="min-w-0 flex-1">
            <strong className="text-sm" style={{ color: SPEAKERS[who].color }}>
              {SPEAKERS[who].name}
            </strong>
            <p className="mt-0.5 text-sm">{team[who]}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Concepto clave                                                      */
/* ------------------------------------------------------------------ */

const SCENE_TIP: Partial<Record<Scene["kind"], { title: string; text: string }>> = {
  relato: {
    title: "Cómo se juega",
    text: "Leé la escena: lo que pase después lo vas a tener que explicar.",
  },
  giro: {
    title: "Llegaron datos",
    text: "Los resultados ya están en la historia clínica. Leelos antes de seguir.",
  },
  hipotesis: {
    title: "Hipótesis con seguridad",
    text: "Anotá hasta tres diagnósticos y qué tan seguro estás. Al cierre ves si tu seguridad tenía fundamento.",
  },
  historia: {
    title: "Interrogatorio dirigido",
    text: "Cada pregunta suma un dato. Algunas no aportan: no restan, pero hacen perder tiempo.",
  },
  porque: {
    title: "Escalera del porqué",
    text: "Cada escalón abre el siguiente. Los obligatorios llevan hasta el mecanismo.",
  },
  cierre: {
    title: "Cierre",
    text: "Lo que respondiste mal vuelve en los repasos, con otra pregunta del mismo concepto.",
  },
};

export function ConceptCard({ conceptId, resolved, scene, patient }: { conceptId: string | null; resolved: boolean; scene: Scene; patient: string }) {
  const concept = conceptId ? CONCEPTS[conceptId] : null;
  const tip = SCENE_TIP[scene.kind];
  return (
    <section aria-label="Concepto clave" className="overflow-hidden rounded-[18px] bg-[#fff7e3] text-[#0e1c33]">
      <header className="flex items-center gap-2.5 bg-[#ffe3a3] px-4 py-3">
        <Lightbulb aria-hidden className="size-[22px] text-[#8a5d0c]" />
        <strong>Concepto clave</strong>
      </header>
      <div className="flex flex-col gap-2.5 p-4">
        {!concept && tip && (
          <>
            <h3 className="font-display text-lg font-semibold">{tip.title}</h3>
            <p className="text-sm">{tip.text}</p>
          </>
        )}
        {concept && (
          <>
            <h3 className="font-display text-lg font-semibold">{concept.title}</h3>
            {resolved ? (
              <>
                <p className="flex items-start gap-2 text-sm">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 rounded-full bg-[#2fb36f] p-0.5 text-[#ffffff]" />
                  <span>{concept.micro}</span>
                </p>
                {concept.why && (
                  <p className="rounded-xl bg-[#ffe9b5] px-2.5 py-2 text-[13px] text-[#5f430a]">
                    <strong>Por qué importa acá:</strong> {concept.why}
                  </p>
                )}
                {(concept.deep || concept.citations.length > 0) && (
                  <details className="text-sm">
                    <summary className="cursor-pointer font-bold text-[#6b4a06]">Profundizar</summary>
                    {concept.deep && <p className="mt-1.5">{concept.deep}</p>}
                    <p className="mt-1.5 text-xs text-[#4a5f7e]">Fuentes: {concept.citations.map((c) => SOURCES[c.source]?.author ?? c.source).join(" · ")} (referencia general, sin verificar).</p>
                  </details>
                )}
              </>
            ) : (
              <p className="text-sm text-[#5f430a]">Se abre cuando respondés: primero producís, después leés la definición, por qué importa en {patient} y para profundizar.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/** Concepto que se muestra para la escena: el del desafío activo o el del debate. */
export function sceneConcept(scene: Scene, st: MissionState, activeItem: string | null): { id: string | null; resolved: boolean } {
  if (activeItem)
    return {
      id: ITEMS[activeItem]?.assesses[0]?.concept ?? null,
      resolved: !!st.results[activeItem],
    };
  if (scene.kind === "debate") {
    const d = DEBATES[scene.debate];
    return {
      id: d.assesses[0]?.concept ?? null,
      resolved: !!st.debates[d.id]?.resolved,
    };
  }
  if (scene.kind === "concepto") return { id: scene.concept, resolved: true };
  return { id: null, resolved: false };
}

/* ------------------------------------------------------------------ */
/* ¿Qué querés hacer?                                                   */
/* ------------------------------------------------------------------ */

const TILE: Record<Scene["kind"], { label: string; bg: string }> = {
  relato: { label: "Escuchar", bg: "#e3ecf9" },
  giro: { label: "Resultados", bg: "#e3ecf9" },
  hipotesis: { label: "Plantear hipótesis", bg: "#dbe8ff" },
  historia: { label: "Interrogar o examinar", bg: "#d4f5ee" },
  desafio: { label: "Responder", bg: "#fff0c7" },
  porque: { label: "¿Por qué?", bg: "#e6defc" },
  debate: { label: "Debatir", bg: "#ffe3cc" },
  ronda: { label: "Charla", bg: "#fde2ef" },
  concepto: { label: "Concepto", bg: "#fff0c7" },
  cierre: { label: "Cierre", bg: "#dcf5e8" },
};

export function SceneTiles({ mission, st, onGo }: { mission: Mission; st: MissionState; onGo: (id: string) => void }) {
  const all = flatScenes(mission);
  const limit = reachLimit(mission, st);
  const current = currentScene(mission, st).id;
  return (
    <section aria-labelledby="que-hacer" className="flex flex-col gap-2.5 rounded-[20px] border border-[#24407a] bg-[#12234a] px-4 py-3.5">
      <h2 id="que-hacer" className="flex items-center gap-2 font-display text-lg font-semibold">
        <Sparkles aria-hidden className="size-5 text-[#ffd166]" />
        ¿Qué querés hacer?
      </h2>
      <ol className="grid grid-cols-2 gap-2.5 desk:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
        {all.map((s, i) => {
          if (s.act !== st.act) return null;
          const open = i <= limit;
          const done = st.done.includes(s.data.id);
          const on = s.data.id === current;
          const t = TILE[s.data.kind];
          return (
            <li key={s.data.id}>
              <button
                type="button"
                disabled={!open}
                aria-current={on ? "step" : undefined}
                onClick={() => onGo(s.data.id)}
                style={open ? { background: t.bg } : undefined}
                className={cn(
                  "flex min-h-24 w-full flex-col items-center justify-center gap-1 rounded-[18px] border-2 px-3 py-2.5 text-center",
                  open ? "border-transparent text-[#12234a] hover:border-[#ffffff]" : "border-transparent bg-[#0f1d3e] text-[#6f86b0]",
                  on && "border-[#ffffff] shadow-[0_0_0_3px_#4787ee]",
                )}
              >
                <span className="flex items-center gap-1 text-[11px] font-extrabold tracking-wide uppercase opacity-80">
                  {done ? <Check aria-hidden className="size-3.5" /> : !open ? <Lock aria-hidden className="size-3" /> : null}
                  {t.label}
                </span>
                <strong className="text-[15px] leading-snug">{s.data.title}</strong>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Columna derecha                                                     */
/* ------------------------------------------------------------------ */

export function ProgressPanel({ mission, st }: { mission: Mission; st: MissionState }) {
  const all = flatScenes(mission);
  const done = all.filter((s) => st.done.includes(s.data.id)).length;
  return (
    <section aria-label="Tu progreso en esta misión" className="flex flex-col gap-2.5 rounded-[18px] bg-[#ffffff] p-4 text-[#0e1c33]">
      <h2 className="flex items-center gap-2 font-display text-[17px] font-semibold">
        <Trophy aria-hidden className="size-5 text-[#2f6fe0]" />
        Tu progreso en esta misión
      </h2>
      <ol className="flex flex-col gap-2">
        {mission.acts.map((a, i) => {
          const actDone = a.scenes.every((s) => st.done.includes(s.id));
          const current = i === st.act;
          return (
            <li key={a.id} className="flex items-center gap-2.5 text-sm font-semibold">
              <span
                aria-hidden
                className={cn(
                  "flex size-[22px] shrink-0 items-center justify-center rounded-full text-xs font-extrabold",
                  actDone ? "bg-[#2fb36f] text-[#ffffff]" : current ? "bg-[#4787ee] text-[#ffffff]" : "bg-[#e3e9f3] text-[#8a9bb5]",
                )}
              >
                {actDone ? <Check className="size-3.5" /> : current ? <ChevronRight className="size-3.5" /> : null}
              </span>
              <span className={cn(current ? "font-extrabold" : !actDone ? "text-[#6b7c96]" : "")}>
                {toRoman(actNumber(mission, i))}. {a.title}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-col gap-1 border-t border-[#e3e9f3] pt-2.5">
        <span className="text-xs font-bold text-[#4a5f7e]">
          {done} de {all.length} escenas
        </span>
        <div className="h-2 overflow-hidden rounded-full bg-[#e3e9f3]" role="progressbar" aria-label="Escenas completadas" aria-valuemin={0} aria-valuemax={all.length} aria-valuenow={done}>
          <div className="h-2 rounded-full bg-[#4787ee]" style={{ width: `${Math.round((done / all.length) * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}

/** Biblioteca del acto: altura fija con su propio scroll, para que no estire la página. */
export function LibraryPanel({ title, concepts, mastery, note }: { title: string; concepts: string[]; mastery: MasteryState; note?: string }) {
  return (
    <section aria-label={title} className="flex flex-col gap-2 rounded-[18px] bg-[#ffffff] p-4 text-[#0e1c33]">
      <h2 className="flex items-center gap-2 font-display text-[17px] font-semibold">
        <BookOpen aria-hidden className="size-5 text-[#2f6fe0]" />
        {title}
      </h2>
      {note && <p className="text-xs text-[#4a5f7e]">{note}</p>}
      <ul tabIndex={0} aria-label={`Conceptos de ${title.toLowerCase()}`} className="-mr-2 flex max-h-64 flex-col gap-1 overflow-y-auto pr-2 focus-visible:outline-3 focus-visible:outline-[#93c0ff]">
        {concepts.map((c) => {
          const s = conceptStatus(mastery[c]);
          return (
            <li key={c} className="flex min-h-8 shrink-0 items-center justify-between gap-2 text-sm">
              <span className="min-w-0">{CONCEPTS[c]?.title ?? c}</span>
              <Chip tone={statusTone(s)}>{STATUS_LABEL[s]}</Chip>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function HintPanel({ used, onHint }: { used: number; onHint: () => void }) {
  return (
    <section aria-label="Pista" className="flex flex-col gap-2.5 rounded-[18px] bg-[#5b3fd6] p-4 text-[#ffffff]">
      <h2 className="flex items-center gap-2 font-display text-[17px] font-semibold text-[#ffe08a]">
        <Lightbulb aria-hidden className="size-[22px] text-[#ffd166]" />
        ¿Necesitás una pista?
      </h2>
      <p className="text-sm">Usadas: {used} de 5. Con 4 o más el desafío no te sube de nivel; la quinta es la resolución.</p>
      <button type="button" disabled={used >= 5} onClick={onHint} className="min-h-11 rounded-xl bg-[#ffffff] px-4 font-extrabold text-[#4a2fb8] hover:bg-[#f6f3ff] disabled:opacity-50">
        Usar pista ({5 - used} restantes)
      </button>
    </section>
  );
}

export function PerformancePanel({ ratio, xp }: { ratio: number; xp: number }) {
  const pct = Math.round(ratio * 100);
  return (
    <section aria-label="Rendimiento" className="flex flex-col gap-2 rounded-[20px] border border-[#24407a] bg-[#12234a] p-4">
      <span className="text-sm font-bold text-[#7fe0a8]">Dominio ganado en esta misión</span>
      <div className="flex items-baseline gap-2.5">
        <strong className="font-display text-[34px] leading-none">{pct} %</strong>
        <span className="rounded-full bg-[#2fb36f] px-2.5 py-0.5 text-[13px] font-extrabold text-[#06210f]">{xp} XP</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-[#0a1530]" role="progressbar" aria-label="Conceptos en aplica o más" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <div className="h-2.5 rounded-full bg-[#4787ee]" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-[#a9bcdb]">Conceptos en «aplica» o más. Sube solo con niveles nuevos: repetir lo dominado no suma.</span>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Estados de concepto (compartidos con el inicio)                     */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/* Mapa de conceptos del inicio: por acto, con altura fija              */
/* ------------------------------------------------------------------ */

/** Mapa de todos los conceptos, agrupados por caso (una campaña por grupo), con altura fija y scroll propio. */
export function ConceptMap({ missions, mastery }: { missions: Mission[]; mastery: MasteryState }) {
  const seen = new Set<string>();
  const groups = missions.map((m) => {
    const ids = m.acts.flatMap((_, i) => actConcepts(m, i)).filter((c) => !seen.has(c) && !!seen.add(c));
    return {
      id: m.id,
      label: `Caso ${m.code}: ${CAMPAIGNS.find((c) => c.id === m.campaign)?.title ?? m.title}`,
      ids,
    };
  });
  const all = [...seen];
  const counts = new Map<ConceptStatus, number>();
  all.forEach((c) => {
    const s = conceptStatus(mastery[c]);
    counts.set(s, (counts.get(s) ?? 0) + 1);
  });
  const started = all.length - (counts.get("nuevo") ?? 0);
  return (
    <section aria-label="Mapa de conceptos" className="flex flex-col gap-2.5 rounded-[18px] bg-[#ffffff] p-4 text-[#0e1c33]">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
        <BookOpen aria-hidden className="size-5 text-[#2f6fe0]" />
        Mapa de conceptos
      </h2>
      <p className="text-sm text-[#4a5f7e]">
        {started} de {all.length} conceptos empezados.
      </p>
      <ul className="flex flex-wrap gap-1.5" aria-label="Resumen por estado">
        {[...counts.entries()].map(([s, n]) => (
          <li key={s}>
            <Chip tone={statusTone(s)}>
              {STATUS_LABEL[s]}: {n}
            </Chip>
          </li>
        ))}
      </ul>
      <div tabIndex={0} aria-label="Conceptos por caso" className="-mr-2 flex max-h-[min(440px,55dvh)] flex-col gap-1.5 overflow-y-auto pr-2 focus-visible:outline-3 focus-visible:outline-[#93c0ff]">
        {groups.map((g, gi) =>
          g.ids.length ? (
            <details key={g.id} open={gi === 0} className="shrink-0 rounded-xl border border-[#e3e9f3] px-3 py-2">
              <summary className="flex min-h-8 cursor-pointer items-center justify-between gap-2 text-sm font-bold">
                <span>{g.label}</span>
                <span className="text-xs font-semibold text-[#4a5f7e]">{g.ids.length}</span>
              </summary>
              <ul className="mt-1.5 flex flex-col gap-1">
                {g.ids.map((c) => {
                  const s = conceptStatus(mastery[c]);
                  return (
                    <li key={c} className="flex min-h-7 items-center justify-between gap-2 text-sm">
                      <span className="min-w-0">{CONCEPTS[c]?.title ?? c}</span>
                      <Chip tone={statusTone(s)}>{STATUS_LABEL[s]}</Chip>
                    </li>
                  );
                })}
              </ul>
            </details>
          ) : null,
        )}
      </div>
    </section>
  );
}
