"use client";

import { useState } from "react";
import Link from "next/link";
import { formatDistanceStrict } from "date-fns";
import { es } from "date-fns/locale";
import { CheckCircle2 } from "lucide-react";
import { DarkPanel, GameShell } from "@/components/features/mediquest/ui";
import { buildGraph } from "@/lib/medicampaign/graph";
import { dueNodes } from "@/lib/medicampaign/srs";
import { campaignOf } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";
import { METAL_COLOR, METAL_LABEL } from "./nodes";
import { PlayerFooter } from "./PlayerFooter";
import { Review } from "./Review";

/** /campaign/repaso: los nodos con repaso vencido, uno por uno. */
export function ReviewQueue() {
  const db = useDB();
  const state = campaignOf(db);
  const [now] = useState(() => new Date());
  const [active, setActive] = useState<string | null>(null);
  const due = dueNodes(state, now);
  const g = buildGraph(state);

  return (
    <GameShell className="flex flex-col gap-4">
      <header>
        <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">Repaso espaciado · 24 h → 7 → 21 → 30 días</p>
        <h1 className="mt-1 text-2xl font-bold desk:text-3xl">Para repasar</h1>
      </header>
      {active ? (
        <DarkPanel>
          <p className="mb-2 text-center font-bold">{g.nodes.get(active)?.title}</p>
          <Review
            slug={active}
            questions={state.questions.filter((q) => q.node_slug === active)}
            attempts={state.attempts}
            metal={g.progress.get(active)?.metal ?? null}
            onDone={() => setActive(null)}
          />
        </DarkPanel>
      ) : due.length === 0 ? (
        <DarkPanel className="flex flex-col items-center gap-2 py-10 text-center">
          <CheckCircle2 aria-hidden className="size-12 text-[#4fc28f]" />
          <p className="text-lg font-bold">Estás al día.</p>
          <p className="text-sm text-[#a9bcdb]">Cuando a un nodo dominado le toque repaso, aparece acá y en Hoy.</p>
          <Link href="/campaign" className="mt-2 font-bold text-[#93c0ff] underline">
            Volver al árbol
          </Link>
        </DarkPanel>
      ) : (
        <ul className="flex flex-col gap-2">
          {due.map((p) => (
            <li key={p.node_slug}>
              <button type="button" onClick={() => setActive(p.node_slug)} className="flex w-full items-center gap-4 rounded-[18px] border border-[#24407a] bg-[#12234a] p-4 text-left hover:bg-[#1b2f5c]">
                <span className="size-9 shrink-0 rounded-full" style={{ background: METAL_COLOR[p.metal ?? "bronce"] }} aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{g.nodes.get(p.node_slug)?.title ?? p.node_slug}</span>
                  <span className="text-sm text-[#a9bcdb]">
                    {METAL_LABEL[p.metal ?? "bronce"]} · venció hace {formatDistanceStrict(new Date(p.due_at!), now, { locale: es })}
                  </span>
                </span>
                <span className="font-bold text-[#f3d27a]">Repasar</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <PlayerFooter player={state.player} />
    </GameShell>
  );
}
