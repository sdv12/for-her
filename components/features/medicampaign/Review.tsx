"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { RotateCcw } from "lucide-react";
import { reviewQuestions } from "@/lib/medicampaign/srs";
import type { McAttempt, McQuestion, Metal } from "@/lib/medicampaign/types";
import { finishCampaignReview } from "@/lib/mock/actions/medicampaign";
import { Encounter } from "./Encounter";
import { GOLD, METAL_COLOR, METAL_LABEL } from "./nodes";

/** Repaso de un nodo: 3 preguntas (las flojas primero); 2 de 3 a tiempo sube el metal. */
export function Review({ slug, questions, attempts, metal, onDone }: { slug: string; questions: McQuestion[]; attempts: McAttempt[]; metal: Metal | null; onDone?: () => void }) {
  const [run, setRun] = useState<{ qs: McQuestion[]; n: number } | null>(null);
  const [out, setOut] = useState<{ passed: boolean; before: Metal | null; metal: Metal | null; due: string | null } | null>(null);

  if (run) {
    return (
      <Encounter
        key={run.n}
        questions={questions}
        solved={new Set()}
        preset={run.qs}
        onFinish={(results) => {
          const r = finishCampaignReview(slug, results);
          setOut({ ...r, before: metal });
          setRun(null);
        }}
      />
    );
  }

  if (out) {
    const up = out.passed && out.metal !== out.before;
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        {out.metal && <span className="size-14 rounded-full shadow-[0_0_24px]" style={{ background: METAL_COLOR[out.metal], color: METAL_COLOR[out.metal] }} />}
        <p className="text-lg font-bold">{up ? `¡Subiste a ${METAL_LABEL[out.metal!]}!` : out.passed ? "Repaso aprobado." : "Repaso flojo: lo vemos antes."}</p>
        <p className="text-sm text-[#a9bcdb]">
          {out.passed ? "" : "El metal no baja. "}Próximo repaso: {out.due ? format(new Date(out.due), "EEEE d 'de' MMMM", { locale: es }) : "—"}.
        </p>
        {onDone && (
          <button type="button" onClick={onDone} className="h-11 rounded-full px-5 font-bold text-[#0a1530]" style={{ background: GOLD }}>
            Seguir
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center">
      <RotateCcw aria-hidden className="size-10 text-[#e7b54a]" />
      <p className="max-w-md text-[15px] text-[#c9d7ee]">3 preguntas, primero las que te costaron. Con 2 de 3 sube el metal{metal ? ` (hoy: ${METAL_LABEL[metal]})` : ""}.</p>
      <button type="button" disabled={!questions.length} onClick={() => setRun({ qs: reviewQuestions(questions, attempts), n: Date.now() })} className="h-12 rounded-full px-6 font-bold text-[#0a1530] disabled:opacity-50" style={{ background: GOLD }}>
        Repasar ahora
      </button>
    </div>
  );
}
