"use client";

import { useState } from "react";
import { Award, RotateCcw, Swords } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { CHALLENGE_PASS, CHALLENGE_SIZE, FACETS_TO_MASTER, facetsMastered, pickChallenge, REQUIRED_FACETS } from "@/lib/medicampaign/challenge";
import { REWARDS } from "@/lib/medicampaign/progression";
import { FACET_LABEL, FACETS, type Facet, type McAttempt, type McNodeProgress, type McQuestion } from "@/lib/medicampaign/types";
import { finishCampaignChallenge } from "@/lib/mock/actions/medicampaign";
import { isDue } from "@/lib/medicampaign/srs";
import { Encounter } from "./Encounter";
import { Review } from "./Review";
import { GOLD } from "./nodes";

type Outcome = { passed: boolean; mastered: boolean; xp: number; unlocked: string[]; weak: McQuestion[]; total: number; facet: Facet | null };

/** Desafío del nodo: 5 preguntas (2 orales y 1 roja si hay), se aprueba con 4. En patologías, por faceta. */
export function Challenge({ slug, isPat, questions, attempts, progress, titleOf }: { slug: string; isPat: boolean; questions: McQuestion[]; attempts: McAttempt[]; progress: McNodeProgress; titleOf: (s: string) => string }) {
  const toast = useToast();
  const [facet, setFacet] = useState<Facet | null>(null);
  const [run, setRun] = useState<{ qs: McQuestion[]; n: number } | null>(null);
  const [out, setOut] = useState<Outcome | null>(null);

  const start = (f: Facet | null) => {
    setFacet(f);
    setOut(null);
    setRun((r) => ({ qs: pickChallenge(questions, f ? { facet: f } : {}), n: (r?.n ?? 0) + 1 }));
  };

  const finish = (results: boolean[], qs: McQuestion[]) => {
    const r = finishCampaignChallenge(slug, results, facet);
    setOut({ ...r, weak: qs.filter((_, i) => !results[i]), total: qs.length, facet });
    setRun(null);
    if (r.mastered) toast({ message: `¡Dominaste el nodo! Bronce y +${REWARDS.desafio} XP.${r.unlocked.length ? ` Nueva rama: ${r.unlocked.map(titleOf).join(", ")}.` : ""}` });
  };

  if (progress.state === "dominado" && !out && isDue(progress)) {
    return <Review slug={slug} questions={questions} attempts={attempts} metal={progress.metal} />;
  }
  if (progress.state === "dominado" && !out) {
    return (
      <div className="flex flex-col items-center gap-2 py-8 text-center">
        <Award aria-hidden className="size-12 text-[#e7b54a]" />
        <p className="text-lg font-bold">Nodo dominado</p>
        <p className="text-sm text-[#a9bcdb]">Ahora le toca el repaso espaciado: 24 h, 7, 21 y 30 días, y cada repaso a tiempo sube de metal.</p>
      </div>
    );
  }

  if (run) return <Encounter key={run.n} questions={questions} solved={new Set()} preset={run.qs} onFinish={finish} />;

  if (out) {
    const ok = out.total - out.weak.length;
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">{out.facet ? `Desafío · ${FACET_LABEL[out.facet]}` : "Desafío"}</p>
        <p className="text-4xl font-bold">
          {ok}/{out.total}
        </p>
        {out.passed ? (
          <>
            <p className="text-lg font-bold text-[#9be7b8]">{out.mastered ? "¡Nodo dominado!" : out.facet ? `Faceta ${FACET_LABEL[out.facet]} dominada.` : "Aprobado."}</p>
            {out.mastered && <p className="text-sm text-[#c9d7ee]">Bronce, +{REWARDS.desafio} XP{isPat ? "" : " y la perla entró a tu Grimorio"}. Primer repaso en 24 h.</p>}
          </>
        ) : (
          <>
            <p className="text-lg font-bold text-[#fbefd3]">Te faltó poco.</p>
            {out.weak.length > 0 && (
              <div className="w-full max-w-xl rounded-xl bg-[#0e1c3b] p-4 text-left text-sm">
                <p className="mb-1 font-bold">Para reforzar:</p>
                <ul className="list-disc pl-5 text-[#dbe6f7]">
                  {out.weak.map((q) => (
                    <li key={q.ext_id}>{q.payload.enunciado}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
        {(!out.passed || (isPat && !out.mastered)) && (
          <button type="button" onClick={() => (isPat && out.passed ? setOut(null) : start(out.facet))} className="inline-flex h-12 items-center gap-2 rounded-full px-5 font-bold text-[#0a1530]" style={{ background: GOLD }}>
            <RotateCcw aria-hidden className="size-4" />
            {out.passed ? "Elegir otra faceta" : "Reintentar ya"}
          </button>
        )}
      </div>
    );
  }

  if (isPat) {
    const done = progress.facets_done;
    return (
      <div className="flex flex-col gap-4">
        <p className="text-[15px] text-[#c9d7ee]">
          Elegí una faceta. La patología se domina con {FACETS_TO_MASTER} de 8, siempre con {REQUIRED_FACETS.map((f) => FACET_LABEL[f]).join(" y ")}. Llevás {done.length}/8
          {facetsMastered(done) ? "." : `${REQUIRED_FACETS.filter((f) => !done.includes(f)).length ? ` (te falta ${REQUIRED_FACETS.filter((f) => !done.includes(f)).map((f) => FACET_LABEL[f]).join(" y ")})` : ""}.`}
        </p>
        <ul className="grid grid-cols-2 gap-2 desk:grid-cols-4">
          {FACETS.map((f) => {
            const n = questions.filter((q) => q.facet === f).length;
            const isDone = done.includes(f);
            return (
              <li key={f}>
                <button
                  type="button"
                  disabled={!n || isDone}
                  onClick={() => start(f)}
                  className={cn("flex h-20 w-full flex-col items-center justify-center rounded-2xl border-2 text-[15px] font-bold transition enabled:hover:bg-[#1b2f5c] disabled:cursor-not-allowed", isDone ? "border-[#e7b54a] text-[#f3d27a]" : n ? "border-[#24407a]" : "border-[#1b2a48] text-[#5b6b86]")}
                >
                  {FACET_LABEL[f]}
                  <span className="text-xs font-normal">{isDone ? "Dominada" : n ? `${n} ${n === 1 ? "pregunta" : "preguntas"}` : "sin preguntas"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 py-8 text-center">
      <Swords aria-hidden className="size-12 text-[#e7b54a]" />
      <p className="max-w-lg text-[15px] text-[#c9d7ee]">
        {Math.min(CHALLENGE_SIZE, questions.length)} preguntas, con al menos 2 orales y una imprescindible si hay. Se aprueba con {CHALLENGE_PASS} de {CHALLENGE_SIZE}: dominás el nodo, ganás bronce, +{REWARDS.desafio} XP y se abren sus ramas.
      </p>
      <button type="button" disabled={!questions.length} onClick={() => start(null)} className="h-12 rounded-full px-6 font-bold text-[#0a1530] disabled:opacity-50" style={{ background: GOLD }}>
        Empezar el desafío
      </button>
    </div>
  );
}
