"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, ChevronDown, Layers, Lock, Quote, TriangleAlert } from "lucide-react";
import { DarkPanel, GameShell } from "@/components/features/mediquest/ui";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { buildGraph, viewOf } from "@/lib/medicampaign/graph";
import { REWARDS } from "@/lib/medicampaign/progression";
import { SEED } from "@/lib/medicampaign/seed";
import { FACET_LABEL, FACETS, type Facet } from "@/lib/medicampaign/types";
import { campaignOf, cardFromCampaign, markNodeRead, openCampaignNode } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";
import { DfdctRing, GOLD, METAL_COLOR, METAL_LABEL } from "./nodes";
import { Challenge } from "./Challenge";
import { Encounter } from "./Encounter";
import { PlayerFooter } from "./PlayerFooter";

type Tab = "ficha" | "encuentros" | "desafio";

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-2 text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">{children}</h2>;
}

function ToCard({ onClick, label = "Pasar a tarjeta" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#24407a] px-3 text-xs font-bold text-[#c9d7ee] hover:bg-[#1b2f5c]">
      <Layers aria-hidden className="size-3.5" />
      {label}
    </button>
  );
}

export function NodeStudy({ slug, initialTab = "ficha" }: { slug: string; initialTab?: "ficha" | "encuentros" | "desafio" }) {
  const db = useDB();
  const toast = useToast();
  const state = campaignOf(db);
  const [now] = useState(() => new Date());
  const [tab, setTab] = useState<Tab>(initialTab);
  const [facet, setFacet] = useState<Facet | null>("definicion");
  const g = buildGraph(state);
  const node = g.nodes.get(slug);

  if (!db) return <GameShell>{null}</GameShell>;
  if (!node) {
    return (
      <GameShell>
        <p className="p-6 text-[#c9d7ee]">No encontré este nodo. Puede que su contenido todavía no esté importado.</p>
        <Link href="/campaign" className="px-6 font-bold text-[#93c0ff] underline">
          Volver a la campaña
        </Link>
      </GameShell>
    );
  }

  const view = viewOf(g, state, slug, now);
  const p = g.progress.get(slug);
  const isPat = node.kind === "patologia";
  const back = node.week_num ? `/campaign/semana/${node.week_num}` : "/campaign";
  const toCard = (front: string, backText: string) => {
    cardFromCampaign(front, backText, node.trunk, slug);
    toast({ message: "Listo: la tenés en Tarjetas para repasar." });
  };
  const read = () => {
    if (markNodeRead(slug)) toast({ message: `+${REWARDS.lectura} XP por leer la ficha.` });
  };

  const header = (
    <header className="flex flex-wrap items-start gap-3">
      <Link href={back} aria-label="Volver al árbol" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#24407a] bg-[#12234a] hover:bg-[#1b2f5c]">
        <ArrowLeft aria-hidden className="size-5" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">
          {isPat ? `Patología${node.level ? ` · nivel ${node.level}` : ""}` : node.trunk}
          {node.eje_code ? ` · ${node.eje_code}` : ""}
          {node.week_num ? ` · Semana ${node.week_num}` : ""}
        </p>
        <h1 className="mt-1 text-2xl leading-tight font-bold desk:text-3xl">{node.title}</h1>
      </div>
      {view.metal && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#24407a] bg-[#0e1c3b] px-3 py-1.5 text-sm font-bold">
          <span className="size-3 rounded-full" style={{ background: METAL_COLOR[view.metal] }} />
          {METAL_LABEL[view.metal]}
        </span>
      )}
    </header>
  );

  // Sin abrir: se ve qué es y cómo abrirlo, no la ficha.
  if (!p) {
    return (
      <GameShell className="flex flex-col gap-4">
        {header}
        <DarkPanel className="flex flex-col items-center gap-3 py-10 text-center">
          <Lock aria-hidden className="size-10 text-[#5b6b86]" />
          <p className="text-lg font-semibold">{view.state === "niebla" ? "Este nodo todavía está en niebla." : "Abrilo para estudiarlo."}</p>
          {view.openable && (view.state === "disponible" || view.state === "bloqueado") && (
            <button
              type="button"
              onClick={() => {
                const { result } = openCampaignNode(slug);
                toast({ message: result.ok ? `Abierto (−${result.cost} ${result.cost === 1 ? "punto" : "puntos"}).` : "No te alcanzan los puntos." });
              }}
              className="h-12 rounded-full px-6 font-bold text-[#0a1530]"
              style={{ background: GOLD }}
            >
              {view.state === "bloqueado" ? "Atajo: abrir por 2 puntos" : "Abrir por 1 punto"}
            </button>
          )}
        </DarkPanel>
        <PlayerFooter player={state.player} />
      </GameShell>
    );
  }

  const ficha = node.ficha;
  const tabs: Array<[Tab, string]> = [
    ["ficha", "Ficha"],
    ["encuentros", "Encuentros"],
    ["desafio", "Desafío"],
  ];

  return (
    <GameShell className="flex flex-col gap-4">
      {header}

      <div role="tablist" aria-label="Partes del nodo" className="flex gap-2">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn("h-11 rounded-full px-5 text-sm font-bold", tab === k ? "text-[#0a1530]" : "border border-[#24407a] text-[#c9d7ee] hover:bg-[#1b2f5c]")}
            style={tab === k ? { background: GOLD } : undefined}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "encuentros" ? (
        <DarkPanel>
          <Encounter
            questions={state.questions.filter((q) => q.node_slug === slug)}
            solved={new Set(state.attempts.filter((a) => a.result === "ok").map((a) => a.question_id))}
            onLevelUp={(n) => toast({ message: `¡Subiste de nivel! +${n} ${n === 1 ? "punto" : "puntos"} de habilidad.` })}
          />
        </DarkPanel>
      ) : tab === "desafio" ? (
        <DarkPanel>
          <Challenge slug={slug} isPat={isPat} questions={state.questions.filter((q) => q.node_slug === slug)} attempts={state.attempts} progress={p} titleOf={(s) => g.nodes.get(s)?.title ?? s} />
        </DarkPanel>
      ) : isPat ? (
        <div className="grid gap-4 wide:grid-cols-[300px_minmax(0,1fr)]">
          <DarkPanel className="flex flex-col items-center gap-3 self-start">
            <div className="relative size-[220px]">
              <DfdctRing size={220} done={p.facets_done} withContent={FACETS.filter((f) => node.dfdct?.[f])} onSegment={setFacet} active={facet} />
              <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">
                  {p.facets_done.length}/{FACETS.length}
                </span>
                <span className="text-xs text-[#a9bcdb]">facetas dominadas</span>
              </span>
            </div>
            <p className="text-center text-[13px] text-[#a9bcdb]">Tocá una parte del anillo para ir a esa faceta. Se domina con 6 de 8, siempre con Fisiopatología y Tratamiento.</p>
          </DarkPanel>
          <div className="flex flex-col gap-2">
            {FACETS.map((f) => {
              const c = node.dfdct?.[f];
              const open = facet === f;
              const done = p.facets_done.includes(f);
              return (
                <section key={f} className="rounded-[18px] border border-[#24407a] bg-[#12234a]">
                  <h2>
                    <button type="button" aria-expanded={open} onClick={() => setFacet(open ? null : f)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                      <span className="size-3 shrink-0 rounded-full" style={{ background: done ? GOLD : c ? "#4d6390" : "#26365a" }} />
                      <span className="flex-1 text-base font-bold">{FACET_LABEL[f]}</span>
                      {done && <span className="text-xs font-bold text-[#f3d27a]">Dominada</span>}
                      <ChevronDown aria-hidden className={cn("size-5 transition", open && "rotate-180")} />
                    </button>
                  </h2>
                  {open && (
                    <div className="flex flex-col gap-3 px-4 pb-4">
                      <p className="rounded-xl bg-[#0e1c3b] p-3 text-[15px] text-[#f3d27a]">
                        <span className="font-bold">Pregunta guía: </span>
                        {c?.pregunta_guia ?? SEED.dfdct_guide[f]}
                      </p>
                      {c ? <p className="text-[15px] leading-relaxed whitespace-pre-line text-[#dbe6f7]">{c.contenido}</p> : <p className="text-sm text-[#a9bcdb]">Todavía sin contenido: llega con el JSON de la semana (parte 2).</p>}
                      {c && (
                        <div>
                          <ToCard onClick={() => toCard(`${node.title} · ${FACET_LABEL[f]}: ${c.pregunta_guia}`, c.contenido)} />
                        </div>
                      )}
                    </div>
                  )}
                </section>
              );
            })}
            {node.caso && (
              <DarkPanel>
                <Title>Caso breve</Title>
                <p className="text-[15px] text-[#dbe6f7]">{node.caso.enunciado}</p>
                <p className="mt-2 text-[13px] text-[#a9bcdb]">Pensá 3 diferenciales antes de seguir: se juegan en los encuentros.</p>
              </DarkPanel>
            )}
          </div>
        </div>
      ) : ficha ? (
        <div className="grid gap-4 wide:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            <DarkPanel>
              <Title>Definición</Title>
              <p className="text-[15px] leading-relaxed text-[#dbe6f7]">{ficha.definicion}</p>
            </DarkPanel>
            <DarkPanel label="Cadena causa, mecanismo y consecuencia">
              <Title>La cadena</Title>
              <ol className="flex flex-col gap-0 desk:flex-row desk:items-stretch">
                {ficha.cadena.map((c, i) => {
                  const [k, ...rest] = c.split(":");
                  const has = rest.length > 0;
                  return (
                    <li key={i} className="flex flex-col items-center desk:flex-1 desk:flex-row">
                      <div className="w-full flex-1 self-stretch rounded-2xl border-2 p-3" style={{ borderColor: GOLD }}>
                        <p className="text-xs font-bold tracking-wide text-[#e7b54a] uppercase">{has ? k : ["Causa", "Mecanismo", "Consecuencia"][i] ?? `Paso ${i + 1}`}</p>
                        <p className="mt-1 text-[15px] text-[#eef5ff]">{has ? rest.join(":").trim() : c}</p>
                      </div>
                      {i < ficha.cadena.length - 1 && (
                        <span aria-hidden className="my-1 h-5 w-1 rounded bg-[#e7b54a] desk:mx-1 desk:my-0 desk:h-1 desk:w-5 desk:self-center" />
                      )}
                    </li>
                  );
                })}
              </ol>
            </DarkPanel>
            <DarkPanel>
              <Title>Puntos clave</Title>
              <ul className="flex flex-col gap-2">
                {ficha.puntos_clave.map((k, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl bg-[#0e1c3b] p-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full" style={{ background: GOLD }} />
                    <span className="flex-1 text-[15px] text-[#dbe6f7]">{k}</span>
                    <ToCard label="Tarjeta" onClick={() => toCard(`${node.title}: punto clave ${i + 1}`, k)} />
                  </li>
                ))}
              </ul>
            </DarkPanel>
          </div>
          <div className="flex flex-col gap-4">
            <DarkPanel className="border-[#e7b54a]/60">
              <Title>Perla para el oral</Title>
              <p className="flex gap-2 text-[17px] leading-snug font-semibold text-[#f3d27a]">
                <Quote aria-hidden className="mt-1 size-5 shrink-0" />
                {ficha.perla_oral}
              </p>
              <div className="mt-3">
                <ToCard onClick={() => toCard(`Perla para el oral: ${node.title}`, ficha.perla_oral)} />
              </div>
            </DarkPanel>
            {ficha.error_frecuente && (
              <DarkPanel>
                <Title>Error frecuente</Title>
                <p className="flex gap-2 text-[15px] text-[#fbefd3]">
                  <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-[#e7b54a]" />
                  {ficha.error_frecuente}
                </p>
              </DarkPanel>
            )}
            {ficha.bibliografia.length > 0 && (
              <DarkPanel>
                <Title>Bibliografía</Title>
                <ul className="list-disc pl-5 text-sm text-[#c9d7ee]">
                  {ficha.bibliografia.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </DarkPanel>
            )}
          </div>
        </div>
      ) : (
        <DarkPanel className="py-10 text-center text-[#a9bcdb]">Este nodo todavía no tiene ficha.</DarkPanel>
      )}

      {tab === "ficha" && (
        <button
          type="button"
          onClick={read}
          disabled={!!p.read_at}
          className="inline-flex h-12 items-center justify-center gap-2 self-center rounded-full px-6 font-bold text-[#0a1530] disabled:bg-[#1b2f5c]! disabled:text-[#9be7b8]"
          style={{ background: GOLD }}
        >
          <BookOpenCheck aria-hidden className="size-5" />
          {p.read_at ? "Leída" : `Lo leí · +${REWARDS.lectura} XP`}
        </button>
      )}

      <PlayerFooter player={state.player} />
    </GameShell>
  );
}
