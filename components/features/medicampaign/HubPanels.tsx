"use client";

import { useEffect, useState } from "react";
import { Check, Flame, Gift, Target, X, Zap } from "lucide-react";
import { cn } from "@/lib/cn";
import { EQUIPMENT, rankIndex } from "@/lib/medicampaign/hero";
import { granted, RANKS } from "@/lib/medicampaign/progression";
import { QUICK_PER_DAY, quickPool, quickRef, type QuickQuestion } from "@/lib/medicampaign/quick";
import type { McLook, MedicampaignState } from "@/lib/medicampaign/types";
import { answerQuickQuestion, claimMission, openDailyChest, saveCampaignLook } from "@/lib/mock/actions/medicampaign";
import { chestOpened, chestTier, claimable, dailyMissions, type ChestPrize } from "@/lib/medicampaign/rewards";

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

/** Pregunta rápida del robot: 3 por día y, al terminarlas, retos extra de 3 sin límite. Cada una suma XP una vez. */
export function QuickQuiz({ state, dateKey, onClose, onResult }: { state: MedicampaignState; dateKey: string; onClose: () => void; onResult: (ok: boolean, xp: number) => void }) {
  const [pool, setPool] = useState<QuickQuestion[] | null>(null);
  // Ronda en pantalla (0 = las del día; 1, 2… = retos extra). Se fija al abrir: la primera con preguntas pendientes.
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [xp, setXp] = useState(0);
  // Combo: aciertos seguidos en esta sesión del panel.
  const [combo, setCombo] = useState(0);
  const [gain, setGain] = useState<{ bonus: number; energy: number }>({ bonus: 0, energy: 0 });
  const isDone = (q: QuickQuestion) => granted(state, "pregunta", quickRef(dateKey, q.id));
  useEffect(() => {
    let alive = true;
    import("@/lib/mediquest").then((m) => {
      if (!alive) return;
      const p = quickPool(Object.values(m.ITEMS), dateKey);
      let r = 0;
      while ((r + 1) * QUICK_PER_DAY < p.length && p.slice(r * QUICK_PER_DAY, (r + 1) * QUICK_PER_DAY).every(isDone)) r++;
      setPool(p);
      setRound(r);
    });
    return () => {
      alive = false;
    };
    // Solo al abrir o cambiar de día: si dependiera del estado, saltaría de ronda al responder la última.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateKey]);
  const qs = pool ? pool.slice(round * QUICK_PER_DAY, (round + 1) * QUICK_PER_DAY) : null;
  const hasMore = !!pool && (round + 1) * QUICK_PER_DAY < pool.length;
  const doneCount = qs ? qs.filter(isDone).length : 0;
  // La pregunta en pantalla: la que se acaba de responder (para ver la explicación) o la primera pendiente.
  const [currentId, setCurrentId] = useState<string | null>(null);
  const current = qs ? (qs.find((q) => q.id === currentId) ?? qs.find((q) => !isDone(q)) ?? null) : null;

  const choose = (q: QuickQuestion, optId: string) => {
    if (picked) return;
    const ok = !!q.options.find((o) => o.id === optId)?.correct;
    const nextCombo = ok ? combo + 1 : 0;
    const r = answerQuickQuestion(quickRef(dateKey, q.id), ok, { combo: nextCombo, extra: round > 0 });
    setCombo(nextCombo);
    setGain({ bonus: r.bonus, energy: r.energy });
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
    <Sheet title={`${round === 0 ? "Pregunta rápida" : `Reto extra ${round}`} · ${Math.min(doneCount, QUICK_PER_DAY)}/${QUICK_PER_DAY}`} onClose={onClose}>
      {!qs ? (
        <p className="text-sm font-bold">Buscando una pregunta…</p>
      ) : !current ? (
        <div className="text-center">
          <p className="text-lg font-black">{round === 0 ? "Listas las del día." : `Reto extra ${round} completo.`}</p>
          {hasMore ? (
            <>
              <p className="mt-1 text-sm">¿Venís con ritmo? El robot tiene {QUICK_PER_DAY} más, distintas: suman XP, mantienen el combo y cada acierto carga +3 de energía.</p>
              <button type="button" onClick={() => { setRound(round + 1); next(); }} className="mt-3 h-11 w-full border-[3px] border-[#0a1530] bg-[#ffc44d] font-black uppercase shadow-[0_4px_0_#0a1530]" style={{ clipPath: HEX }}>
                Reto extra: {QUICK_PER_DAY} más
              </button>
            </>
          ) : (
            <p className="mt-1 text-sm">Por hoy el robot no tiene más. La guardia de repaso o un caso suman más.</p>
          )}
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
              {(gain.bonus > 0 || gain.energy > 0) && (
                <p className="mc-pop-in mt-1 flex flex-wrap gap-1.5">
                  {gain.bonus > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#0a1530] bg-[#ff9d4d] px-2 py-0.5 text-xs font-black">
                      <Flame aria-hidden className="size-3.5" /> Combo x{combo} · +{gain.bonus} XP
                    </span>
                  )}
                  {gain.energy > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#0a1530] bg-[#f5d04b] px-2 py-0.5 text-xs font-black">
                      <Zap aria-hidden className="size-3.5" /> +{gain.energy} de energía
                    </span>
                  )}
                </p>
              )}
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

/** Cofre del día: se abre una vez, con premio al azar; con racha de 3 días es de plata y con 7, de oro. */
export function DailyChest({ state, dateKey, onClose, onPrize }: { state: MedicampaignState; dateKey: string; onClose: () => void; onPrize: () => void }) {
  const opened = chestOpened(state, dateKey);
  const tier = chestTier(state.player.streak);
  const [phase, setPhase] = useState<"cerrado" | "abriendo" | "abierto">(opened ? "abierto" : "cerrado");
  const [prize, setPrize] = useState<ChestPrize | null>(null);
  const color = tier === "oro" ? "#ffd35c" : tier === "plata" ? "#d6dde8" : "#e0a26a";
  const open = () => {
    if (phase !== "cerrado") return;
    setPhase("abriendo");
    setTimeout(() => {
      setPrize(openDailyChest(dateKey));
      setPhase("abierto");
      onPrize();
    }, 1100);
  };
  return (
    <Sheet title={`Cofre del día · ${tier}`} onClose={onClose}>
      <div className="relative overflow-hidden text-center">
        {phase === "abierto" && prize && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i} className="mc-confetti absolute top-0 size-2.5" style={{ left: `${(i * 41) % 100}%`, background: ["#ffd35c", "#3b82f6", "#ef5f6c", "#4fd18b", "#c7a6ff"][i % 5], animationDelay: `${(i % 6) * 0.1}s` }} />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={open}
          disabled={phase !== "cerrado"}
          aria-label={phase === "cerrado" ? "Abrir el cofre" : "Cofre"}
          className={cn("mx-auto flex size-28 items-center justify-center rounded-2xl border-4 border-[#0a1530] shadow-[0_6px_0_#0a1530]", phase === "cerrado" && "mc-chest-idle", phase === "abriendo" && "mc-chest-shake", phase === "abierto" && "mc-pop-in")}
          style={{ background: color }}
        >
          <Gift aria-hidden className="size-14 text-[#0a1530]" />
        </button>
        {phase === "cerrado" && (
          <>
            <p className="mt-3 text-lg font-black">¡Tocalo!</p>
            <p className="mt-1 text-sm">
              Racha de {state.player.streak} {state.player.streak === 1 ? "día" : "días"}. {tier === "oro" ? "Cofre de oro: los mejores premios." : tier === "plata" ? "Con 7 días de racha pasa a oro." : "Con 3 días de racha pasa a plata."}
            </p>
          </>
        )}
        {phase === "abriendo" && <p className="mt-3 text-lg font-black">Abriendo…</p>}
        {phase === "abierto" && (
          <>
            {prize ? (
              <p className={cn("mt-3 text-2xl font-black", prize.rare && "text-[#7c3aed]")}>{prize.rare ? "¡Premio raro! " : ""}{prize.label}</p>
            ) : (
              <p className="mt-3 text-lg font-black">Ya abriste el cofre de hoy.</p>
            )}
            <p className="mt-1 text-sm">Mañana hay otro. Si no cortás la racha, mejora.</p>
          </>
        )}
      </div>
    </Sheet>
  );
}

/** Misiones del día: tres metas cortas con barra de progreso y premio para reclamar, más una por completarlas todas. */
export function DailyMissions({ state, dateKey, focusMin, onClose, onClaim }: { state: MedicampaignState; dateKey: string; focusMin: number; onClose: () => void; onClaim: () => void }) {
  const missions = dailyMissions(state, dateKey, focusMin);
  const [justClaimed, setJustClaimed] = useState<string | null>(null);
  return (
    <Sheet title="Misiones del día" onClose={onClose}>
      <ul className="flex flex-col gap-2.5">
        {missions.map((m) => {
          const pct = Math.min(100, Math.round((m.progress / m.goal) * 100));
          const can = claimable(m);
          return (
            <li key={m.id} className={cn("rounded-lg border-2 border-[#0a1530] bg-[#ffffff] p-3 shadow-[0_3px_0_#0a1530]", m.id === "todas" && "bg-[#f3ecff]", justClaimed === m.id && "mc-pop-in")}>
              <div className="flex items-center gap-2">
                <Target aria-hidden className="size-5 shrink-0" />
                <p className="min-w-0 flex-1 text-sm font-black">{m.title}</p>
                <span className="shrink-0 text-xs font-black">{m.reward}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[#0a1530] bg-[#e8edf3]">
                  <span className="block h-full transition-[width] duration-700" style={{ width: `${pct}%`, background: m.claimed ? "#4fd18b" : "#3b82f6" }} />
                </span>
                {m.claimed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-black text-[#1d7a4a]">
                    <Check aria-hidden className="size-4" /> Listo
                  </span>
                ) : can ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (claimMission(dateKey, m.id, focusMin)) {
                        setJustClaimed(m.id);
                        onClaim();
                      }
                    }}
                    className="mc-chest-idle h-8 border-2 border-[#0a1530] bg-[#ffc44d] px-3 text-xs font-black uppercase shadow-[0_3px_0_#0a1530]"
                    style={{ clipPath: HEX }}
                  >
                    Reclamar
                  </button>
                ) : (
                  <span className="text-xs font-black tabular-nums">
                    {Math.min(m.progress, m.goal)}/{m.goal}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-center text-xs font-semibold">Se renuevan a medianoche.</p>
    </Sheet>
  );
}
