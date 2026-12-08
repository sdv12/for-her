"use client";

import "@xyflow/react/dist/style.css";
import { useRef, useState } from "react";
import Link from "next/link";
import { Background, BackgroundVariant, Controls, ReactFlow, type Edge } from "@xyflow/react";
import { ChevronLeft, ChevronRight, CircleHelp, ClipboardList, CloudFog, Flag, FlaskConical, X } from "lucide-react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { useToast } from "@/components/ui/Toast";
import { ADVANCE_WEEK_COST, isRevealed, nextAdvanceable, today } from "@/lib/medicampaign/calendar";
import { buildGraph, masteryOf } from "@/lib/medicampaign/graph";
import { heroTarget, identity } from "@/lib/medicampaign/hero";
import { weekLayout } from "@/lib/medicampaign/layout";
import { levelOf } from "@/lib/medicampaign/progression";
import { TEST_WEEK } from "@/lib/medicampaign/load-test";
import { SEED, seedWeek } from "@/lib/medicampaign/seed";
import { ALL_TRUNKS, FACETS, type Facet } from "@/lib/medicampaign/types";
import { advanceCampaignWeek, campaignOf, loadCampaignTestWeek, openCampaignNode } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";
import { NodePanel } from "./NodePanel";
import { GameBottomNav, GameStage, GameTopBar, HEX } from "./GameChrome";
import { TreeWalker } from "./TreeWalker";
import { RobotBuddy } from "./VoxelHero";
import { ariaFor, GHOST_LANE, LabelNode, laneColor, PATHOLOGY_LANE, PathologyNode, SkillNode, type LabelFlowNode, type McFlowNode, type McNodeData } from "./nodes";

const nodeTypes = {
  skill: SkillNode,
  pathology: PathologyNode,
  label: LabelNode,
};

const PRIORITY_DOT = {
  roja: "#ef7b6c",
  amarilla: "#f0c24b",
  verde: "#4fc28f",
} as const;
const PRIORITY_WORD = {
  roja: "imprescindible",
  amarilla: "importante",
  verde: "complementario",
} as const;

const fmt = (iso: string, pattern: string) => format(parseISO(iso), pattern, { locale: es });

export function WeekTree({ num }: { num: number }) {
  const db = useDB();
  const toast = useToast();
  const [selected, setSelected] = useState<string | null>(null);
  // Animaciones en curso: nodo recién abierto o dominado, líneas que se encienden y ramas nuevas.
  const [anim, setAnim] = useState<{
    opened?: string;
    mastered?: string;
    ignite: string[];
    unlocked: string[];
  }>({ ignite: [], unlocked: [] });
  const animTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const state = campaignOf(db);
  const week = seedWeek(num)!;
  const [now] = useState(() => new Date());
  const revealed = isRevealed(num, state, now);

  const graph = buildGraph(state);
  const layout = weekLayout(state, num, now, graph);

  const flow = (() => {
    // Franjas de color por materia (y para Patologías / Otras semanas), de arriba hasta debajo del último nodo.
    const bottom = Math.max(0, ...layout.nodes.map((n) => n.y + (n.node.kind === "patologia" ? 190 : 150)));
    const laneOf = (l: (typeof layout.labels)[number]) => (l.kind === "trunk" ? laneColor(l.text, ALL_TRUNKS) : l.text === "Patologías" ? PATHOLOGY_LANE : l.text === "Otras semanas" ? GHOST_LANE : "#4f9dff");
    const nodes: Array<McFlowNode | LabelFlowNode> = layout.labels.map((l) => ({
      id: l.id,
      type: "label",
      position: { x: l.x, y: l.y },
      data: { text: l.text, kind: l.kind, width: l.width, color: laneOf(l), lane: l.kind === "trunk" || l.text === "Patologías" || l.text === "Otras semanas" ? bottom - 34 : null },
      draggable: false,
      selectable: false,
      focusable: false,
      zIndex: -1,
      style: { pointerEvents: "none" },
    }));
    for (const n of layout.nodes) {
      const p = graph.progress.get(n.slug);
      const facetsWithContent = n.node.dfdct ? (FACETS.filter((f) => n.node.dfdct?.[f]) as Facet[]) : [];
      const width = 180;
      const data: McNodeData = {
        ...n,
        lane: n.role === "ghost" ? GHOST_LANE : n.node.kind === "patologia" ? PATHOLOGY_LANE : laneColor(n.node.trunk, ALL_TRUNKS),
        selected: selected === n.slug,
        mastery: masteryOf(state, n.slug),
        facetsDone: p?.facets_done ?? [],
        facetsWithContent,
        weekLabel: n.node.week_num ? `Semana ${n.node.week_num}` : null,
      };
      nodes.push({
        id: n.slug,
        type: n.node.kind === "patologia" ? "pathology" : "skill",
        position: { x: n.x - width / 2, y: n.y },
        data,
        draggable: false,
        ariaLabel: ariaFor(data),
        className: anim.mastered === n.slug ? "mc-mastered" : anim.opened === n.slug ? "mc-opened" : anim.unlocked.includes(n.slug) ? "mc-unlocked" : undefined,
      });
    }
    // Las líneas de integración aparecen al tocar un nodo; sus conexiones se resaltan y el resto se atenúa.
    const touches = (e: { source: string; target: string }) => !!selected && (e.source === selected || e.target === selected);
    // Los atajos (A→C cuando ya existe A→B→C) solo aparecen al tocar uno de sus extremos: el mapa muestra el camino paso a paso.
    const xOf = new Map(layout.nodes.filter((n) => n.node.kind !== "patologia").map((n) => [n.slug, n.x]));
    const edges: Edge[] = layout.edges
      .filter((e) => (e.kind === "requiere" && !e.shortcut) || touches(e))
      .map((e) => {
        const vertical = xOf.has(e.source) && xOf.get(e.source) === xOf.get(e.target);
        return {
        id: e.id,
        source: e.source,
        target: e.target,
        sourceHandle: vertical ? "b" : "r",
        targetHandle: vertical ? "t" : "l",
        type: vertical ? "straight" : "default",
        focusable: false,
        className: e.lit && anim.ignite.includes(e.source) ? "mc-ignite" : undefined,
        style:
          e.kind === "integra"
            ? {
                stroke: "#ffb15c",
                strokeWidth: 2.5,
                strokeDasharray: "6 7",
                opacity: 0.9,
              }
            : {
                stroke: e.lit ? "#ffc24a" : touches(e) ? "#5ab8ff" : "#5574ad",
                strokeWidth: e.lit || touches(e) ? 5 : 4,
                strokeLinecap: "round",
                opacity: selected && !touches(e) ? 0.3 : 1,
                filter: e.lit ? "drop-shadow(0 0 6px rgb(255 194 74 / 0.8))" : touches(e) ? "drop-shadow(0 0 6px rgb(90 184 255 / 0.85))" : undefined,
              },
        };
      });
    return { nodes, edges };
  })();

  // El personaje: está en el nodo actual (el último que tocó) y camina hasta el que elijas.
  const here = heroTarget(layout.nodes, graph.progress);
  const walkEdges = layout.edges.filter((e) => e.kind === "requiere");
  const hereNode = here ? graph.nodes.get(here) : null;

  const sel = flow.nodes.find((n) => n.id === selected && n.type !== "label") as McFlowNode | undefined;
  const titleOf = (s: string) => graph.nodes.get(s)?.title ?? s;

  const animate = (next: { opened?: string; mastered?: string; ignite: string[]; unlocked: string[] }) => {
    if (animTimer.current) clearTimeout(animTimer.current);
    setAnim(next);
    // Camina mientras se traslada (la transición del nodo dura 1,4 s).
    animTimer.current = setTimeout(() => setAnim({ ignite: [], unlocked: [] }), 3200);
  };

  const branchMessage = (unlocked: string[]) => (unlocked.length ? ` Nueva rama: ${unlocked.map(titleOf).join(", ")}.` : "");

  const open = () => {
    if (!sel) return;
    const { result: r, unlocked } = openCampaignNode(sel.id);
    if (!r.ok) {
      toast({
        message: r.reason === "sin-puntos" ? "No te alcanzan los puntos." : "No se pudo abrir este nodo.",
      });
      return;
    }
    // Abrir una patología enciende sus líneas hacia Clínica y puede abrir ramas nuevas.
    animate({
      opened: sel.id,
      ignite: unlocked.length ? [sel.id] : [],
      unlocked,
    });
    toast({
      message: (r.with === "atajo" ? `Abriste "${sel.data.node.title}" con atajo (−${r.cost} puntos).` : `Abriste "${sel.data.node.title}" (−${r.cost} punto).`) + branchMessage(unlocked),
    });
  };

  const prev = num > 1 ? num - 1 : null;
  const next = num < SEED.weeks.length ? num + 1 : null;
  const t = today(now);
  const phase = SEED.phases.find((p) => p.num === week.phase_num)!;

  const [help, setHelp] = useState(false);
  const [missions, setMissions] = useState(false);
  const [robotOpen, setRobotOpen] = useState(true);

  return (
    <GameStage wide className="bg-[#dfeaf3]">
      <GameTopBar db={db} state={state} now={now} />

      {/* Cabecera: banner de la semana */}
      <header className="relative z-10 flex items-center gap-2 px-3 pt-3 desk:gap-3 desk:px-5">
        <WeekArrow num={prev} dir="prev" />
        <div className="min-w-0 flex-1 text-center">
          <p className="inline-flex items-center gap-2 border-[3px] border-[#0a1530] bg-[#3b82f6] px-5 py-0.5 text-[11px] font-black tracking-[0.14em] text-[#ffffff] uppercase shadow-[0_3px_0_#0a1530]" style={{ clipPath: HEX }}>
            Semana {num} · Fase {phase.num} · {phase.name}
            {t.week?.num === num && <span className="rounded-sm bg-[#ffd35c] px-1.5 text-[10px] text-[#0a1530]">Esta semana</span>}
          </p>
          <h1 className="mt-1 truncate text-xl leading-tight font-black text-[#0a1530] desk:text-2xl">
            {week.eje_codes.length ? `${week.eje_codes.join(" + ")} · ` : ""}
            {week.title}
          </h1>
          <p className="truncate text-xs font-bold text-[#33405a] desk:text-sm">
            {fmt(week.date_from, "d 'de' MMMM")} al {fmt(week.date_to, "d 'de' MMMM")} · {week.materias_activas.slice(0, 4).join(" · ")}
            {week.materias_activas.length > 4 ? " · …" : ""}
          </p>
        </div>
        <div className="hidden items-center gap-2 wide:flex">
          <button type="button" onClick={() => setHelp(true)} aria-label="Cómo se juega" title="Cómo se juega" className="flex size-12 items-center justify-center rounded-lg border-[3px] border-[#0a1530] bg-[#ffffff] text-[#0a1530] shadow-[0_4px_0_#0a1530]">
            <CircleHelp aria-hidden className="size-6" />
          </button>
          <Link href={`/campaign/briefing?semana=${num}`} className="flex h-12 items-center gap-2 border-[3px] border-[#0a1530] px-6 text-sm font-black text-[#0a1530] uppercase shadow-[0_4px_0_#0a1530]" style={{ clipPath: HEX, background: "linear-gradient(180deg, #ffd46b 0%, #f5a425 100%)" }}>
            <ClipboardList aria-hidden className="size-4" />
            Briefing
          </Link>
        </div>
        <WeekArrow num={next} dir="next" />
      </header>

      {revealed ? (
        <div className="relative z-0 mt-3 flex min-h-0 flex-1 gap-4 px-3 pb-3 desk:px-5 desk:pb-4">
          <div className="mc-flow relative min-h-0 flex-1 overflow-hidden rounded-[22px] border-4 border-[#0a1530] bg-[radial-gradient(ellipse_at_30%_20%,#1b3666_0%,#11254a_45%,#0a1833_100%)] shadow-[0_6px_0_#0a1530]">
            <ReactFlow
              // Se vuelve a encuadrar cuando cambia qué nodos hay (semana nueva o contenido cargado).
              key={`${num}:${layout.nodes.map((n) => n.slug).join(",")}`}
              nodes={flow.nodes}
              edges={flow.edges}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={{ padding: 0.14, maxZoom: 1.1 }}
              minZoom={0.3}
              maxZoom={1.8}
              nodesDraggable={false}
              nodesConnectable={false}
              elementsSelectable
              proOptions={{ hideAttribution: true }}
              onNodeClick={(_, n) => n.type !== "label" && n.id !== "hero" && setSelected(n.id)}
              onPaneClick={() => setSelected(null)}
              aria-label={`Árbol de habilidades de la semana ${num}`}
            >
              <Background variant={BackgroundVariant.Dots} gap={24} size={1.6} color="#35507f" bgColor="transparent" />
              <Controls showInteractive={false} position="bottom-right" />
              {here && (
                <TreeWalker
                  nodes={layout.nodes}
                  edges={walkEdges}
                  home={here}
                  dest={selected}
                  level={levelOf(state.player.xp).level}
                  look={state.player.look}
                  name={`${identity(state.player).name}${hereNode ? ` está en ${hereNode.title}` : ""}`}
                />
              )}
            </ReactFlow>

            {/* Botones del mapa */}
            <div className="absolute top-3 left-3 z-10 flex gap-2 wide:hidden">
              <button
                type="button"
                onClick={() => setMissions((v) => !v)}
                aria-expanded={missions}
                className="flex h-11 items-center gap-2 rounded-lg border-2 border-[#0a1530] bg-[#ffffff] px-3 text-sm font-black text-[#0a1530] shadow-[0_3px_0_#0a1530] wide:hidden"
              >
                <Flag aria-hidden className="size-4" />
                Temas ({week.troncales.length})
              </button>
              <button
                type="button"
                onClick={() => setHelp(true)}
                aria-label="Cómo se juega"
                title="Cómo se juega"
                className="flex size-11 items-center justify-center rounded-lg border-2 border-[#0a1530] bg-[#ffffff] text-[#0a1530] shadow-[0_3px_0_#0a1530]"
              >
                <CircleHelp aria-hidden className="size-5" />
              </button>
            </div>
            <Link
              href={`/campaign/briefing?semana=${num}`}
              className="absolute top-3 right-3 z-10 flex h-11 items-center wide:hidden gap-2 border-[3px] border-[#0a1530] px-5 text-sm font-black text-[#0a1530] uppercase shadow-[0_3px_0_#0a1530]"
              style={{
                clipPath: HEX,
                background: "linear-gradient(180deg, #ffd46b 0%, #f5a425 100%)",
              }}
            >
              <ClipboardList aria-hidden className="size-4" />
              Briefing
            </Link>

            {missions && (
              <div className="absolute inset-x-3 top-16 z-20 wide:hidden">
                <Missions troncales={week.troncales} />
              </div>
            )}

            {/* El robot avisa si falta el contenido de la semana */}
            {layout.empty && !sel && (
              <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-end gap-2">
                <div className="pointer-events-auto">
                  <RobotBuddy size={72} onClick={() => setRobotOpen((v) => !v)} />
                </div>
                {robotOpen && (
                  <div role="status" className="pointer-events-auto relative mb-10 max-w-[300px] rounded-2xl border-[3px] border-[#0a1530] bg-[#ffffff] py-3 pr-8 pl-3 text-[13px] leading-snug font-bold text-[#0a1530] shadow-[0_4px_0_#0a1530]">
                    <button type="button" onClick={() => setRobotOpen(false)} aria-label="Cerrar" className="absolute top-1 right-1 inline-flex size-7 items-center justify-center rounded-full hover:bg-[#e8edf3]">
                      <X aria-hidden className="size-4" />
                    </button>
                    Todavía no cargaste el contenido de esta semana: por ahora ves solo sus patologías. Las habilidades llegan con el JSON del lunes, desde el Briefing.
                    {num === TEST_WEEK && (
                      <button
                        type="button"
                        onClick={() => loadCampaignTestWeek()}
                        className="mt-2 flex h-10 w-full items-center justify-center gap-2 border-[3px] border-[#0a1530] bg-[#ffd35c] text-xs font-black uppercase shadow-[0_3px_0_#0a1530]"
                        style={{ clipPath: HEX }}
                      >
                        <FlaskConical aria-hidden className="size-4" />
                        Cargar contenido de prueba
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {sel && (
              <div className="absolute inset-x-2 bottom-2 z-20 max-h-[72%] wide:hidden">
                <NodePanel
                  data={sel.data}
                  edges={layout.edges}
                  titleOf={titleOf}
                  questions={state.questions.filter((q) => q.node_slug === sel.id)}
                  points={state.player.skill_points}
                  onSelect={(s) => setSelected(s)}
                  onOpen={open}
                  onClose={() => setSelected(null)}
                />
              </div>
            )}
          </div>

          {/* Columna derecha en pantallas anchas: detalle del nodo o temas de la semana */}
          <div className="hidden min-h-0 w-[380px] shrink-0 flex-col wide:flex">
            {sel ? (
              <NodePanel
                data={sel.data}
                edges={layout.edges}
                titleOf={titleOf}
                questions={state.questions.filter((q) => q.node_slug === sel.id)}
                points={state.player.skill_points}
                onSelect={(s) => setSelected(s)}
                onOpen={open}
                onClose={() => setSelected(null)}
              />
            ) : (
              <Missions troncales={week.troncales} />
            )}
          </div>
        </div>
      ) : (
        <div className="relative flex min-h-0 flex-1 flex-col px-3 pt-3 pb-3 desk:px-5">
          <FogWeek dateFrom={week.date_from} canAdvance={nextAdvanceable(state, now) === num} points={state.player.skill_points} />
        </div>
      )}

      {help && (
        <div role="dialog" aria-modal="true" aria-label="Cómo se juega" className="absolute inset-0 z-40 flex items-center justify-center bg-[#050b18]/60 p-4" onClick={() => setHelp(false)}>
          <div className="w-full max-w-md rounded-[20px] border-4 border-[#0a1530] bg-[#e8edf3] p-5 text-[#0a1530] shadow-[0_6px_0_#0a1530]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <p className="text-lg font-black uppercase">Cómo se juega</p>
              <button type="button" onClick={() => setHelp(false)} aria-label="Cerrar" className="inline-flex size-10 items-center justify-center rounded-full hover:bg-[#d3dbe6]">
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm font-semibold">
              <li>Tocá un nodo para ver qué es, qué requiere y qué desbloquea.</li>
              <li>Los dorados que laten están disponibles: se abren por 1 punto.</li>
              <li>Los grises están bloqueados: dominá sus requisitos o usá un atajo por 2 puntos.</li>
              <li>Los azules están abiertos para estudiar; los verdes, dominados; los de metal, repasados a tiempo.</li>
              <li>Las patologías tienen un anillo de 8 partes: una por faceta DFDCT.</li>
              <li>Las líneas punteadas unen temas de distintas materias.</li>
            </ul>
          </div>
        </div>
      )}

      <GameBottomNav active="arbol" weekNum={num} />
    </GameStage>
  );
}

function Missions({ troncales }: { troncales: Array<{ texto: string; prioridad: keyof typeof PRIORITY_DOT }> }) {
  return (
    <section aria-label="Temas troncales" className="flex max-h-full flex-col overflow-hidden rounded-[20px] border-4 border-[#0a1530] bg-[#e8edf3] text-[#0a1530] shadow-[0_6px_0_#0a1530]">
      <p className="border-b-2 border-[#0a1530]/15 px-4 py-3 text-sm font-black tracking-wide uppercase">Temas de la semana</p>
      <ul className="flex flex-col gap-2 overflow-y-auto p-3">
        {troncales.map((tr, i) => (
          <li key={i} className="flex items-start gap-2.5 rounded-lg border-2 border-[#0a1530] bg-[#ffffff] px-3 py-2 text-[13px] leading-snug font-semibold shadow-[0_2px_0_#0a1530]">
            <span aria-hidden className="mt-1 size-3 shrink-0 rotate-45 border-2 border-[#0a1530]" style={{ background: PRIORITY_DOT[tr.prioridad] }} />
            <span className="sr-only">{PRIORITY_WORD[tr.prioridad]}: </span>
            <span>{tr.texto}</span>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap gap-x-3 gap-y-1 border-t-2 border-[#0a1530]/15 px-4 py-2 text-[11px] font-bold text-[#33405a]">
        {(Object.keys(PRIORITY_DOT) as Array<keyof typeof PRIORITY_DOT>).map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rotate-45 border border-[#0a1530]" style={{ background: PRIORITY_DOT[k] }} />
            {PRIORITY_WORD[k]}
          </span>
        ))}
      </p>
    </section>
  );
}

function WeekArrow({ num, dir }: { num: number | null; dir: "prev" | "next" }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  const label = dir === "prev" ? "Semana anterior" : "Semana siguiente";
  if (!num) return <span className="size-12 shrink-0" aria-hidden />;
  return (
    <Link
      href={`/campaign/semana/${num}`}
      aria-label={`${label} (${num})`}
      title={`Semana ${num}`}
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg border-[3px] border-[#0a1530] bg-[#ffffff] text-[#0a1530] shadow-[0_4px_0_#0a1530] hover:bg-[#f5f7fa]"
    >
      <Icon aria-hidden className="size-6" strokeWidth={3} />
    </Link>
  );
}

function FogWeek({ dateFrom, canAdvance, points }: { dateFrom: string; canAdvance: boolean; points: number }) {
  const toast = useToast();
  const enough = points >= ADVANCE_WEEK_COST;
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 rounded-[22px] border-4 border-[#0a1530] bg-[#b9c9d8] p-8 text-center text-[#0a1530] shadow-[0_6px_0_#0a1530]">
      <CloudFog aria-hidden className="size-16 text-[#5b6b86]" />
      <p className="text-xl font-black">Esta semana todavía está en niebla.</p>
      <p className="max-w-md text-sm font-semibold text-[#33405a]">
        Se revela el {fmt(dateFrom, "EEEE d 'de' MMMM")}. Si querés adelantarte, podés revelarla antes por {ADVANCE_WEEK_COST} puntos.
      </p>
      {canAdvance ? (
        <button
          type="button"
          disabled={!enough}
          onClick={() => {
            const n = advanceCampaignWeek();
            toast({
              message: n ? `Revelaste la semana ${n} (−${ADVANCE_WEEK_COST} puntos).` : "No te alcanzan los puntos.",
            });
          }}
          className="h-12 border-[3px] border-[#0a1530] px-8 font-black text-[#0a1530] uppercase shadow-[0_4px_0_#0a1530] disabled:opacity-50"
          style={{
            clipPath: HEX,
            background: "linear-gradient(180deg, #ffd46b 0%, #f5a425 100%)",
          }}
        >
          Adelantar semana · {ADVANCE_WEEK_COST} puntos
        </button>
      ) : (
        <p className="text-[13px] font-bold text-[#33405a]">Se adelanta de a una semana: primero revelá la anterior.</p>
      )}
    </div>
  );
}
