"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { EQUIPMENT, rankIndex } from "@/lib/medicampaign/hero";
import { granted, RANKS } from "@/lib/medicampaign/progression";
import { QUICK_PER_DAY, quickQuestions, quickRef, type QuickQuestion } from "@/lib/medicampaign/quick";
import type { McLook, MedicampaignState } from "@/lib/medicampaign/types";
import { answerQuickQuestion, saveCampaignLook } from "@/lib/mock/actions/medicampaign";

const HEX = "polygon(6% 0, 94% 0, 100% 50%, 94% 100%, 6% 100%, 0 50%)";

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="absolute inset-x-0 bottom-0 z-30 flex max-h-[78%] flex-col rounded-t-[20px] border-4 border-[#0a1530] bg-[#e8edf3] text-[#0a1530] shadow-[0_-6px_0_#0a1530]/20 desk:inset-x-6 desk:bottom-6 desk:rounded-[20px]">
      <div className="flex items-center justify-between border-b-2 border-[#0a1530]/15 px-4 py-2">
        <p className="text-base font-black uppercase">{title}</p>
        <button type="button" onClick={onClose} aria-label="Cerrar" className="inline-flex size-10 items-center justify-center rounded-full hover:bg-[#d3dbe6]">
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="overflow-y-auto p-4">{children}</div>
    </div>
  );
}

/** Pregunta rápida del robot: 3 por día, suman XP una vez. */
export function QuickQuiz({ state, dateKey, onClose, onResult }: { state: MedicampaignState; dateKey: string; onClose: () => void; onResult: (ok: boolean, xp: number) => void }) {
  const [qs, setQs] = useState<QuickQuestion[] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [xp, setXp] = useState(0);
  useEffect(() => {
    let alive = true;
    import("@/lib/mediquest").then((m) => alive && setQs(quickQuestions(Object.values(m.ITEMS), dateKey)));
    return () => {
      alive = false;
    };
  }, [dateKey]);

  const doneCount = qs ? qs.filter((q) => granted(state, "pregunta", quickRef(dateKey, q.id))).length : 0;
  // La pregunta en pantalla: la que se acaba de responder (para ver la explicación) o la primera pendiente.
  const [currentId, setCurrentId] = useState<string | null>(null);
  const current = qs ? (qs.find((q) => q.id === currentId) ?? qs.find((q) => !granted(state, "pregunta", quickRef(dateKey, q.id))) ?? null) : null;

  const choose = (q: QuickQuestion, optId: string) => {
    if (picked) return;
    const ok = !!q.options.find((o) => o.id === optId)?.correct;
    const r = answerQuickQuestion(quickRef(dateKey, q.id), ok);
    setPicked(optId);
    setCurrentId(q.id);
    setXp(r.xp);
    onResult(ok, r.xp);
  };
  const next = () => {
    setPicked(null);
    setCurrentId(null);
    setXp(0);
  };

  return (
    <Sheet title={`Pregunta rápida · ${Math.min(doneCount, QUICK_PER_DAY)}/${QUICK_PER_DAY}`} onClose={onClose}>
      {!qs ? (
        <p className="text-sm font-bold">Buscando una pregunta…</p>
      ) : !current ? (
        <div className="text-center">
          <p className="text-lg font-black">Listo por hoy.</p>
          <p className="mt-1 text-sm">Mañana el robot trae {QUICK_PER_DAY} preguntas nuevas. Mientras, la guardia de repaso o un caso suman más.</p>
        </div>
      ) : (
        <div>
          <p className="text-[15px] leading-snug font-bold">{current.prompt}</p>
          <ul className="mt-3 flex flex-col gap-2">
            {current.options.map((o) => {
              const show = picked !== null;
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    disabled={show}
                    onClick={() => choose(current, o.id)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg border-2 border-[#0a1530] px-3 py-2.5 text-left text-sm font-bold shadow-[0_3px_0_#0a1530]",
                      !show && "bg-[#ffffff] hover:bg-[#f5f7fa]",
                      show && o.correct && "bg-[#bff0cf]",
                      show && !o.correct && picked === o.id && "bg-[#ffc9cd]",
                      show && !o.correct && picked !== o.id && "bg-[#ffffff] opacity-60",
                    )}
                  >
                    <span className="flex-1">{o.label}</span>
                    {show && o.correct && <Check aria-hidden className="size-5 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </ul>
          {picked && (
            <div role="status" className="mt-3 rounded-lg border-2 border-[#0a1530] bg-[#ffffff] p-3 text-sm">
              <p className="font-black">{current.options.find((o) => o.id === picked)?.correct ? "¡Bien!" : "Casi."} {xp > 0 ? `+${xp} XP` : ""}</p>
              <p className="mt-1 leading-snug">{current.why}</p>
              <button type="button" onClick={next} className="mt-3 h-11 w-full border-[3px] border-[#0a1530] bg-[#ffc44d] font-black uppercase shadow-[0_4px_0_#0a1530]" style={{ clipPath: HEX }}>
                Seguir
              </button>
            </div>
          )}
        </div>
      )}
    </Sheet>
  );
}

const OUTFIT_NAMES = ["Buzo de estudiante", "Ambo celeste", "Ambo azul", "Ambo de jefe", "Guardapolvo largo", "Guardapolvo de profesor"];

/** Vestuario: ropa de cualquier rango alcanzado y accesorios ganados, a la vista o guardados. */
export function Wardrobe({ level, look, onClose }: { level: number; look: McLook; onClose: () => void }) {
  const r = rankIndex(level);
  const set = (l: McLook) => saveCampaignLook(l);
  return (
    <Sheet title="Vestuario" onClose={onClose}>
      <p className="text-xs font-black tracking-wide uppercase">Ropa</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {OUTFIT_NAMES.map((name, i) => {
          const open = i <= r;
          return (
            <button
              key={name}
              type="button"
              disabled={!open}
              aria-pressed={look.outfit === i}
              onClick={() => set({ ...look, outfit: i })}
              className={cn("rounded-lg border-2 border-[#0a1530] px-3 py-2 text-left text-sm font-bold shadow-[0_3px_0_#0a1530]", look.outfit === i ? "bg-[#ffd35c]" : "bg-[#ffffff] hover:bg-[#f5f7fa]", !open && "opacity-50 shadow-none")}
            >
              {name}
              <span className="block text-[11px] font-semibold">{open ? RANKS[i] : `Se gana como ${RANKS[i]}`}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs font-black tracking-wide uppercase">Accesorios</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {EQUIPMENT.filter((e) => e.id !== "guardapolvo").map((e) => {
          const open = e.rank <= r;
          const on = open && !look.hidden.includes(e.id);
          return (
            <button
              key={e.id}
              type="button"
              disabled={!open}
              aria-pressed={on}
              onClick={() => set({ ...look, hidden: on ? [...look.hidden, e.id] : look.hidden.filter((h) => h !== e.id) })}
              className={cn("flex items-center gap-2 rounded-lg border-2 border-[#0a1530] px-3 py-2 text-left text-sm font-bold shadow-[0_3px_0_#0a1530]", on ? "bg-[#bff0cf]" : "bg-[#ffffff] hover:bg-[#f5f7fa]", !open && "opacity-50 shadow-none")}
            >
              <span className={cn("flex size-5 shrink-0 items-center justify-center rounded border-2 border-[#0a1530]", on && "bg-[#0a1530]")}>{on && <Check aria-hidden className="size-3.5 text-[#ffffff]" />}</span>
              <span>
                {e.label}
                {!open && <span className="block text-[11px] font-semibold">Se gana como {RANKS[e.rank]}</span>}
              </span>
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}
