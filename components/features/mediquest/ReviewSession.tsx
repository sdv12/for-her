"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CONCEPTS, ITEMS } from "@/lib/mediquest/index";
import { LEVEL_NAMES } from "@/lib/mediquest/types";
import { pickReviewItem, reviewQueue, type ReviewTask } from "@/lib/mediquest/mastery";
import { useDB } from "@/lib/mock/store";
import { progressOf, recordAttempt } from "@/lib/mock/actions/mediquest";
import { ItemPlayer } from "./ItemPlayer";
import { Bar, btn, Chip, DarkPanel, GameShell, LightPanel } from "./ui";

const REASON: Record<ReviewTask["reason"], string> = { error: "Error para corregir", vencido: "Vencido", afianzar: "Para afianzar" };

/** Repaso del día: la cola se fija al entrar, así no cambia mientras se responde. */
export function ReviewSession() {
  const db = useDB();
  if (!db) return <GameShell>Cargando…</GameShell>;
  return <ReviewRun initial={reviewQueue(progressOf(db).mastery)} />;
}

function ReviewRun({ initial }: { initial: ReviewTask[] }) {
  const [tasks] = useState(() =>
    initial
      .map((t) => ({ task: t, item: pickReviewItem(Object.values(ITEMS), t) }))
      .filter((x): x is { task: ReviewTask; item: NonNullable<typeof x.item> } => !!x.item),
  );
  const [i, setI] = useState(0);
  const [xp, setXp] = useState(0);

  const back = (
    <Link href="/casos" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#b8c8e6] hover:text-[#ffffff]">
      <ArrowLeft aria-hidden className="size-4" /> MediQuest
    </Link>
  );

  if (!tasks.length || i >= tasks.length)
    return (
      <GameShell>
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          {back}
          <DarkPanel label="Repaso">
            <h1 className="font-display text-2xl font-semibold">{tasks.length ? "Repaso terminado" : "No hay nada para repasar"}</h1>
            <p className="mt-2 text-[#b8c8e6]">
              {tasks.length ? `Repasaste ${tasks.length} concepto${tasks.length > 1 ? "s" : ""} y sumaste ${xp} XP.` : "Jugá una misión: lo que respondas vuelve acá cuando toque repasarlo."}
            </p>
            <Link href="/casos" className={btn("primary", "mt-4")}>
              Volver a MediQuest
            </Link>
          </DarkPanel>
        </div>
      </GameShell>
    );

  const { task, item } = tasks[i];
  return (
    <GameShell>
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {back}
        <DarkPanel label="Repaso del día" className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-display text-xl font-semibold">Repaso del día</h1>
            <span className="text-sm font-bold text-[#b8c8e6]">
              {i + 1} de {tasks.length}
            </span>
          </div>
          <Bar value={i / tasks.length} track="#24407a" label="Avance del repaso" />
          <p className="flex flex-wrap items-center gap-2 text-sm">
            <Chip tone={task.reason === "error" ? "red" : task.reason === "vencido" ? "amber" : "blue"}>{REASON[task.reason]}</Chip>
            {CONCEPTS[task.concept]?.title} · nivel {LEVEL_NAMES[task.level]}
          </p>
        </DarkPanel>
        <LightPanel label="Desafío">
          <ItemPlayer
            key={`${i}-${item.id}`}
            item={item}
            hintsUsed={0}
            onGraded={(r, c) => {
              const out = recordAttempt({ item: item.id, assesses: item.assesses, category: r.category, misconceptions: r.misconceptions, confidence: c, hints: 0, at: new Date() });
              setXp((x) => x + out.xp);
            }}
            onContinue={() => setI(i + 1)}
            continueLabel={i + 1 < tasks.length ? "Siguiente" : "Terminar"}
          />
        </LightPanel>
      </div>
    </GameShell>
  );
}
