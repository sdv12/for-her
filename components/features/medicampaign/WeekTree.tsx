"use client";

import "@xyflow/react/dist/style.css";
import { memo, useRef, useState } from "react";
import Link from "next/link";
import { Background, BackgroundVariant, Controls, ReactFlow, type Edge } from "@xyflow/react";
import { ChevronLeft, ChevronRight, CloudFog, FlaskConical } from "lucide-react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { GameShell } from "@/components/features/mediquest/ui";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { ADVANCE_WEEK_COST, isRevealed, nextAdvanceable, today } from "@/lib/medicampaign/calendar";
import { buildGraph, masteryOf } from "@/lib/medicampaign/graph";
import { heroScale, heroTarget, identity } from "@/lib/medicampaign/hero";
import { weekLayout } from "@/lib/medicampaign/layout";
import { levelOf } from "@/lib/medicampaign/progression";
import { TEST_WEEK } from "@/lib/medicampaign/load-test";
import { SEED, seedWeek } from "@/lib/medicampaign/seed";
import { FACETS, type Facet } from "@/lib/medicampaign/types";
import { advanceCampaignWeek, campaignOf, loadCampaignTestWeek, openCampaignNode } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";
import { NodePanel } from "./NodePanel";
import { HeroToken } from "./Hero";
import { ariaFor, GOLD, PATHOLOGY_SIZE, LabelNode, PathologyNode, SkillNode, type LabelFlowNode, type McFlowNode, type McNodeData } from "./nodes";
import { PlayerFooter } from "./PlayerFooter";

type HeroData = { avatar: string; level: number; size: number; walking: boolean; name: string };
const HeroNode = memo(function HeroNode({ data }: { data: HeroData }) {
  return <HeroToken avatar={data.avatar} level={data.level} size={data.size} walking={data.walking} title={data.name} />;
});

const nodeTypes = { skill: SkillNode, pathology: PathologyNode, label: LabelNode, hero: HeroNode };

const PRIORITY_DOT = { roja: "#ef7b6c", amarilla: "#f0c24b", verde: "#4fc28f" } as const;
const PRIORITY_WORD = { roja: "imprescindible", amarilla: "importante", verde: "complementario" } as const;

const fmt = (iso: string, pattern: string) => format(parseISO(iso), pattern, { locale: es });

export function WeekTree({ num }: { num: number }) {
  const db = useDB();
  const toast = useToast();
  const [selected, setSelected] = useState<string | null>(null);
  // Animaciones en curso: nodo recién abierto o dominado, líneas que se encienden y ramas nuevas.
  const [anim, setAnim] = useState<{ opened?: string; mastered?: string; ignite: string[]; unlocked: string[] }>({ ignite: [], unlocked: [] });
  const animTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [walking, setWalking] = useState(false);
  const walkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const state = campaignOf(db);
  const week = seedWeek(num)!;
  const [now] = useState(() => new Date());
  const revealed = isRevealed(num, state, now);

  const graph = buildGraph(state);
  const layout = weekLayout(state, num, now, graph);

  const flow = (() => {
    const nodes: Array<McFlowNode | LabelFlowNode> = layout.labels.map((l) => ({
      id: l.id,
      type: "label",
      position: { x: l.x, y: l.y },
      data: { text: l.text, kind: l.kind, width: l.width },
      draggable: false,
      selectable: false,
      focusable: false,
    }));
    for (const n of layout.nodes) {
      const p = graph.progress.get(n.slug);
      const facetsWithContent = n.node.dfdct ? (FACETS.filter((f) => n.node.dfdct?.[f]) as Facet[]) : [];
      const width = 180;
      const data: McNodeData = {
        ...n,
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
    // El personaje se para a la izquierda del nodo actual (el último que tocó) y camina cuando cambia.
    const here = heroTarget(layout.nodes, graph.progress);
    const at = layout.nodes.find((n) => n.slug === here);
    if (at) {
      const level = levelOf(state.player.xp).level;
      const size = Math.round(88 * heroScale(level));
      const disc = at.node.kind === "patologia" ? (PATHOLOGY_SIZE[at.node.level ?? 3] ?? 78) : 72;
      // Ficha a la izquierda del nodo, a la altura de su círculo (como un peón parado en el mapa).
      nodes.push({
        id: "hero",
        type: "hero",
        position: { x: at.x - disc / 2 - size - 14, y: at.y + disc / 2 - size / 2 },
        data: { avatar: state.player.avatar, level, size, walking, name: `${identity(state.player).name} está en ${at.node.title}` },
        draggable: false,
        selectable: false,
        focusable: false,
        zIndex: 20,
      } as unknown as McFlowNode);
    }

    const edges: Edge[] = layout.edges
      .filter((e) => e.kind === "requiere" || touches(e))
      .map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: "default",
        focusable: false,
        className: e.lit && anim.ignite.includes(e.source) ? "mc-ignite" : undefined,
        style:
          e.kind === "integra"
            ? { stroke: GOLD, strokeWidth: 1.6, strokeDasharray: "5 6", opacity: 0.9 }
            : {
                stroke: e.lit ? GOLD : touches(e) ? "#93c0ff" : "#34476b",
                strokeWidth: e.lit || touches(e) ? 2.6 : 1.8,
                opacity: selected && !touches(e) ? 0.3 : 1,
              },
      }));
    return { nodes, edges };
  })();

  const sel = flow.nodes.find((n) => n.id === selected && n.type !== "label") as McFlowNode | undefined;
  const titleOf = (s: string) => graph.nodes.get(s)?.title ?? s;

  const animate = (next: { opened?: string; mastered?: string; ignite: string[]; unlocked: string[] }) => {
    if (animTimer.current) clearTimeout(animTimer.current);
    setAnim(next);
    // Camina mientras se traslada (la transición del nodo dura 1,4 s).
    setWalking(true);
    if (walkTimer.current) clearTimeout(walkTimer.current);
    walkTimer.current = setTimeout(() => setWalking(false), 1400);
    animTimer.current = setTimeout(() => setAnim({ ignite: [], unlocked: [] }), 3200);
  };

  const branchMessage = (unlocked: string[]) => (unlocked.length ? ` Nueva rama: ${unlocked.map(titleOf).join(", ")}.` : "");

  const open = () => {
    if (!sel) return;
    const { result: r, unlocked } = openCampaignNode(sel.id);
    if (!r.ok) {
      toast({ message: r.reason === "sin-puntos" ? "No te alcanzan los puntos." : "No se pudo abrir este nodo." });
      return;
    }
    // Abrir una patología enciende sus líneas hacia Clínica y puede abrir ramas nuevas.
    animate({ opened: sel.id, ignite: unlocked.length ? [sel.id] : [], unlocked });
    toast({ message: (r.with === "atajo" ? `Abriste "${sel.data.node.title}" con atajo (−${r.cost} puntos).` : `Abriste "${sel.data.node.title}" (−${r.cost} punto).`) + branchMessage(unlocked) });
  };


  const prev = num > 1 ? num - 1 : null;
  const next = num < SEED.weeks.length ? num + 1 : null;
  const t = today(now);
  const phase = SEED.phases.find((p) => p.num === week.phase_num)!;

  return (
    <GameShell className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center gap-3">
        <WeekArrow num={prev} dir="prev" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">
            Semana {num} · Fase {phase.num} · {phase.name}
            {t.week?.num === num && <span className="ml-2 rounded-full bg-[#e7b54a] px-2 py-0.5 text-[10px] text-[#0a1530]">Esta semana</span>}
          </p>
          <h1 className="mt-1 text-xl leading-tight font-bold desk:text-3xl">
            {week.eje_codes.length ? `${week.eje_codes.join(" + ")} · ` : ""}
            {week.title}
          </h1>
          <p className="mt-0.5 text-sm text-[#a9bcdb]">
            {fmt(week.date_from, "d 'de' MMMM")} al {fmt(week.date_to, "d 'de' MMMM")} · {week.materias_activas.slice(0, 5).join(" · ")}
            {week.materias_activas.length > 5 ? " · …" : ""}
          </p>
        </div>
        <Link href={`/campaign/briefing?semana=${num}`} className="inline-flex h-11 items-center rounded-full px-4 text-sm font-bold text-[#0a1530]" style={{ background: GOLD }}>
          Briefing
        </Link>
        <WeekArrow num={next} dir="next" />
      </header>

      {revealed ? (
        <>
          <ul aria-label="Temas troncales" className="hidden flex-wrap gap-2 desk:flex">
            {week.troncales.map((tr, i) => (
              <li key={i} className="flex max-w-full items-center gap-2 rounded-xl border border-[#24407a] bg-[#0e1c3b] px-3 py-2 text-[13px] text-[#dbe6f7]">
                <span aria-hidden className="size-3 shrink-0 rotate-45 rounded-[2px]" style={{ background: PRIORITY_DOT[tr.prioridad] }} />
                <span className="sr-only">{PRIORITY_WORD[tr.prioridad]}: </span>
                <span className="line-clamp-2">{tr.texto}</span>
              </li>
            ))}
          </ul>
          <details className="rounded-xl border border-[#24407a] bg-[#0e1c3b] px-3 py-2 desk:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-[#dbe6f7]">{week.troncales.length} temas troncales</summary>
            <ul className="mt-2 flex flex-col gap-2">
              {week.troncales.map((tr, i) => (
                <li key={i} className="flex max-w-full items-center gap-2 rounded-xl border border-[#24407a] bg-[#0e1c3b] px-3 py-2 text-[13px] text-[#dbe6f7]">
                  <span aria-hidden className="size-3 shrink-0 rotate-45 rounded-[2px]" style={{ background: PRIORITY_DOT[tr.prioridad] }} />
                  <span className="sr-only">{PRIORITY_WORD[tr.prioridad]}: </span>
                  <span className="line-clamp-2">{tr.texto}</span>
                </li>
              ))}
            </ul>
          </details>

          {layout.empty && (
            <div className="flex flex-wrap items-center gap-3 rounded-[18px] border border-dashed border-[#24407a] bg-[#0e1c3b] p-4 text-sm text-[#c9d7ee]">
              <p className="min-w-0 flex-1">
                Todavía no cargaste el contenido de esta semana. Por ahora ves solo sus patologías; las habilidades de cada materia llegan con el JSON del lunes, desde el Briefing.
              </p>
              {num === TEST_WEEK && (
                <button type="button" onClick={() => loadCampaignTestWeek()} className="inline-flex h-11 items-center gap-2 rounded-full px-4 font-bold text-[#0a1530]" style={{ background: GOLD }}>
                  <FlaskConical aria-hidden className="size-4" />
                  Cargar contenido de prueba
                </button>
              )}
            </div>
          )}

          <div className="relative grid min-h-[560px] gap-4 desk:h-[calc(100dvh-300px)] wide:grid-cols-[minmax(0,1fr)_380px] wide:grid-rows-[minmax(0,1fr)]">
            <div className="mc-flow relative h-[62dvh] min-h-[420px] overflow-hidden rounded-[22px] border border-[#24407a] bg-[#0a1530] desk:h-full">
              <ReactFlow
                // Se vuelve a encuadrar cuando cambia qué nodos hay (semana nueva o contenido cargado).
                key={`${num}:${layout.nodes.map((n) => n.slug).join(",")}`}
                nodes={flow.nodes}
                edges={flow.edges}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.12, maxZoom: 1.1 }}
                minZoom={0.3}
                maxZoom={1.8}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable
                onNodeClick={(_, n) => n.type !== "label" && setSelected(n.id)}
                onPaneClick={() => setSelected(null)}
                aria-label={`Árbol de habilidades de la semana ${num}`}
              >
                <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="#1b2f5c" />
                <Controls showInteractive={false} position="bottom-left" />
              </ReactFlow>
            </div>
            {sel ? (
              <div className="absolute inset-x-2 bottom-2 max-h-[70%] wide:static wide:max-h-none wide:min-h-0">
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
            ) : (
              <aside className="hidden rounded-[20px] border border-[#24407a] bg-[#12234a] p-5 text-sm text-[#a9bcdb] wide:block">
                <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">Cómo se juega</p>
                <ul className="mt-3 flex flex-col gap-2.5">
                  <li>Tocá un nodo para ver qué es, qué requiere y qué desbloquea.</li>
                  <li>Los dorados que laten están disponibles: se abren por 1 punto.</li>
                  <li>Los grises están bloqueados: dominá sus requisitos o usá un atajo por 2 puntos.</li>
                  <li>Las patologías tienen un anillo de 8 partes: una por faceta DFDCT.</li>
                  <li>Las líneas punteadas unen temas de distintas materias.</li>
                </ul>
              </aside>
            )}
          </div>
        </>
      ) : (
        <FogWeek dateFrom={week.date_from} canAdvance={nextAdvanceable(state, now) === num} points={state.player.skill_points} />
      )}

      <PlayerFooter player={state.player} />
    </GameShell>
  );
}

function WeekArrow({ num, dir }: { num: number | null; dir: "prev" | "next" }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  const label = dir === "prev" ? "Semana anterior" : "Semana siguiente";
  if (!num) return <span className="size-11" aria-hidden />;
  return (
    <Link href={`/campaign/semana/${num}`} aria-label={`${label} (${num})`} className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#24407a] bg-[#12234a] hover:bg-[#1b2f5c]")}>
      <Icon aria-hidden className="size-5" />
    </Link>
  );
}

function FogWeek({ dateFrom, canAdvance, points }: { dateFrom: string; canAdvance: boolean; points: number }) {
  const toast = useToast();
  const enough = points >= ADVANCE_WEEK_COST;
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-[22px] border border-[#1e2c4a] bg-[#0b1630] p-8 text-center">
      <CloudFog aria-hidden className="size-14 text-[#3a4d74]" />
      <p className="text-lg font-semibold text-[#a9bcdb]">Esta semana todavía está en niebla.</p>
      <p className="max-w-md text-sm text-[#7d92b8]">Se revela el {fmt(dateFrom, "EEEE d 'de' MMMM")}. Si querés adelantarte, podés revelarla antes por {ADVANCE_WEEK_COST} puntos.</p>
      {canAdvance ? (
        <button
          type="button"
          disabled={!enough}
          onClick={() => {
            const n = advanceCampaignWeek();
            toast({ message: n ? `Revelaste la semana ${n} (−${ADVANCE_WEEK_COST} puntos).` : "No te alcanzan los puntos." });
          }}
          className="h-12 rounded-full px-6 font-bold text-[#0a1530] disabled:opacity-50"
          style={{ background: GOLD }}
        >
          Adelantar semana · {ADVANCE_WEEK_COST} puntos
        </button>
      ) : (
        <p className="text-[13px] text-[#6f86ad]">Se adelanta de a una semana: primero revelá la anterior.</p>
      )}
    </div>
  );
}
