"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { OPEN_COST, SHORTCUT_COST, treeOf } from "@/lib/medicampaign/graph";
import type { LayoutEdge } from "@/lib/medicampaign/layout";
import { FACET_LABEL, FACETS, type McQuestion, type QuestionType } from "@/lib/medicampaign/types";
import { HEX } from "./GameChrome";
import { DfdctRing, METAL_COLOR, METAL_LABEL, type McNodeData } from "./nodes";

const TYPE_LABEL: Record<QuestionType, string> = {
  oral: "Orales",
  opcion_multiple: "Opción múltiple",
  vf: "Verdadero/falso",
  completar: "Completar",
  ordenar: "Ordenar",
  asociar: "Asociar",
  diferenciales: "Diferenciales",
};

const PRIORITY_LABEL = { roja: "Imprescindible", amarilla: "Importante", verde: "Complementaria" } as const;

type Props = {
  data: McNodeData;
  edges: LayoutEdge[];
  titleOf: (slug: string) => string;
  questions: McQuestion[];
  points: number;
  onSelect: (slug: string) => void;
  onOpen: () => void;
  onClose: () => void;
};

function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("rounded-full border-2 border-[#2b4170] bg-[#132a52] px-2.5 py-1 text-xs font-bold text-[#e6efff]", className)}>{children}</span>;
}

function Links({ title, slugs, titleOf, onSelect }: { title: string; slugs: string[]; titleOf: (s: string) => string; onSelect: (s: string) => void }) {
  if (!slugs.length) return null;
  return (
    <div>
      <p className="mb-1.5 text-xs font-black tracking-wide text-[#8fa6cc] uppercase">{title}</p>
      <ul className="flex flex-wrap gap-1.5">
        {slugs.map((s) => (
          <li key={s}>
            <button type="button" onClick={() => onSelect(s)} className="rounded-lg border-2 border-[#2b4170] bg-[#132a52] px-2.5 py-1.5 text-left text-[13px] font-bold text-[#e6efff] hover:border-[#5ab8ff] hover:bg-[#1a3768]">
              {titleOf(s)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NodePanel({ data, edges, titleOf, questions, points, onSelect, onOpen, onClose }: Props) {
  const { node, view } = data;
  const slug = node.slug;
  const isPat = node.kind === "patologia";
  const requiere = edges.filter((e) => e.kind === "requiere" && e.target === slug).map((e) => e.source);
  const desbloquea = edges.filter((e) => e.kind === "requiere" && e.source === slug).map((e) => e.target);
  const integra = edges.filter((e) => e.kind === "integra" && (e.source === slug || e.target === slug)).map((e) => (e.source === slug ? e.target : e.source));
  const byType = questions.reduce<Partial<Record<QuestionType, number>>>((a, q) => ((a[q.payload.type] = (a[q.payload.type] ?? 0) + 1), a), {});
  const real = questions.filter((q) => q.bank_question_id).length;
  const rojas = questions.filter((q) => q.priority === "roja").length;

  const cost = view.state === "bloqueado" ? SHORTCUT_COST : OPEN_COST;
  const canAfford = points >= cost;

  return (
    <aside aria-label={`Detalle: ${node.title}`} className="flex max-h-full flex-col gap-4 overflow-y-auto rounded-[20px] border-[3px] border-[#24427a] bg-[#0f2142] p-5 text-[#f2f6ff] shadow-[0_0_0_3px_#0a1530,0_10px_30px_rgb(0_0_0/0.4)]">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-black tracking-[0.16em] text-[#ffc24a] uppercase">{isPat ? "Patología" : node.kind === "habilidad" ? node.trunk : node.kind}</p>
          <h2 className="mt-1 text-xl leading-tight font-black">{node.title}</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Cerrar detalle" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-[#1a3768]">
          <X aria-hidden className="size-5" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {node.eje_code && <Chip>{node.eje_code}</Chip>}
        {node.week_num && <Chip>Semana {node.week_num}</Chip>}
        {node.level && <Chip>Nivel {node.level}</Chip>}
        {node.priority && <Chip>{PRIORITY_LABEL[node.priority]}</Chip>}
        {node.is_nucleo && <Chip className="border-[#ffc24a] bg-[#3a2c0c] text-[#ffe7a8]">Núcleo integrador</Chip>}
        <Chip className={cn(view.state === "disponible" && "border-[#ffc24a] bg-[#3a2c0c] text-[#ffe7a8]")}>
          {view.metal ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ background: METAL_COLOR[view.metal] }} />
              {METAL_LABEL[view.metal]}
            </span>
          ) : (
            { niebla: "En niebla", bloqueado: "Bloqueado", disponible: "Disponible", abierto: "Abierto", dominado: "Dominado" }[view.state]
          )}
        </Chip>
        {view.review && <Chip className="border-[#ffc24a] bg-[#ffd35c] text-[#0a1530]">Para repasar</Chip>}
      </div>

      {isPat && (
        <div className="flex items-center gap-4">
          <div className="relative size-[112px] shrink-0">
            <DfdctRing size={112} done={data.facetsDone} withContent={data.facetsWithContent} />
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">
              {data.facetsDone.length}/{FACETS.length}
            </span>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-[13px]">
            {FACETS.map((f) => (
              <li key={f} className={cn(data.facetsDone.includes(f) ? "font-black text-[#ffc24a]" : data.facetsWithContent.includes(f) ? "font-semibold text-[#e6efff]" : "text-[#5d7194]")}>
                {FACET_LABEL[f]}
              </li>
            ))}
          </ul>
        </div>
      )}

      {view.state === "bloqueado" && view.missing.length > 0 && (
        <p className="rounded-xl border-2 border-[#2b4170] bg-[#132a52] p-3 text-[13px] text-[#b9c8e3]">
          Se abre sin atajo cuando domines sus requisitos{node.kind === "habilidad" && treeOf(node) !== "bases" ? " y abras una de sus patologías" : ""}. Falta: {view.missing.map(titleOf).join(", ")}.
        </p>
      )}

      <Links title="Requiere" slugs={requiere} titleOf={titleOf} onSelect={onSelect} />
      <Links title="Desbloquea" slugs={desbloquea} titleOf={titleOf} onSelect={onSelect} />
      <Links title="Se integra con" slugs={integra} titleOf={titleOf} onSelect={onSelect} />

      {questions.length > 0 ? (
        <div>
          <p className="mb-1.5 text-xs font-black tracking-wide text-[#8fa6cc] uppercase">
            {questions.length} preguntas{rojas ? ` · ${rojas} imprescindibles` : ""}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {(Object.keys(byType) as QuestionType[]).map((t) => (
              <li key={t}>
                <Chip>
                  {TYPE_LABEL[t]} · {byType[t]}
                </Chip>
              </li>
            ))}
            {real > 0 && (
              <li>
                <Chip className="border-[#ffc24a] bg-[#3a2c0c] text-[#ffe7a8]">La tomaron ×{real}</Chip>
              </li>
            )}
          </ul>
        </div>
      ) : (
        node.kind !== "eje" && <p className="text-[13px] text-[#9fb3d6]">Todavía no tiene preguntas: llegan con el contenido de la semana.</p>
      )}

      <div className="mt-auto pt-2">
        {data.role === "ghost" && node.week_num ? (
          <Link href={`/campaign/semana/${node.week_num}`} className="flex h-12 items-center justify-center border-[3px] border-[#0a1530] bg-[#3b82f6] font-black text-[#ffffff] uppercase shadow-[0_4px_0_#0a1530]">
            Ir a la semana {node.week_num}
          </Link>
        ) : view.state === "niebla" ? (
          <p className="text-center text-sm font-bold text-[#9fb3d6]">Se revela con su semana.</p>
        ) : view.openable ? (
          <>
            <button
              type="button"
              onClick={onOpen}
              disabled={!canAfford}
              className="h-12 w-full border-[3px] border-[#0a1530] font-black text-[#0a1530] uppercase shadow-[0_4px_0_#0a1530] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: "linear-gradient(180deg, #ffd46b 0%, #f5a425 100%)", clipPath: HEX }}
            >
              {view.state === "bloqueado" ? `Atajo: abrir por ${SHORTCUT_COST} puntos` : `Abrir por ${OPEN_COST} punto`}
            </button>
            {!canAfford && <p className="mt-2 text-center text-[13px] text-[#9fb3d6]">Te faltan puntos: los ganás subiendo de nivel y con el briefing del lunes.</p>}
          </>
        ) : view.state === "abierto" || view.state === "dominado" ? (
          <>
            <Link href={`/campaign/nodo/${slug}${view.review ? "?tab=desafio" : ""}`} className="flex h-12 w-full items-center justify-center border-[3px] border-[#0a1530] font-black text-[#0a1530] uppercase hover:brightness-110" style={{ background: "linear-gradient(180deg, #ffd46b 0%, #f5a425 100%)", clipPath: HEX }}>
              {view.review ? "Repasar" : view.state === "dominado" ? "Ver ficha" : "Estudiar"}
            </Link>
          </>
        ) : null}
      </div>
    </aside>
  );
}
