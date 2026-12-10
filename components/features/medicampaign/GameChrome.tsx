"use client";

import Link from "next/link";
import { BriefcaseMedical, ClipboardList, Coins, Gem, Lock, Mic, Stethoscope, Zap } from "lucide-react";
import { cn } from "@/lib/cn";
import type { DB } from "@/lib/data/types";
import { grimorio } from "@/lib/medicampaign/challenge";
import { frameOf } from "@/lib/medicampaign/hero";
import { levelOf, rankOf } from "@/lib/medicampaign/progression";
import { energyBonusToday } from "@/lib/medicampaign/rewards";
import type { MedicampaignState } from "@/lib/medicampaign/types";

/** Forma de botón hexagonal del juego. */
export const HEX = "polygon(6% 0, 94% 0, 100% 50%, 94% 100%, 6% 100%, 0 50%)";
export const INK = "#0a1530";

/** Escenario del juego: misma caja en el hub, el árbol y las demás pantallas de la campaña. */
export function GameStage({ children, wide = false, className }: { children: React.ReactNode; wide?: boolean; className?: string }) {
  return (
    <div className="-mx-4 desk:mx-0">
      <div
        className={cn(
          "relative mx-auto flex h-[calc(100dvh-7.5rem)] min-h-[640px] flex-col overflow-hidden desk:h-[calc(100dvh-3rem)] desk:rounded-[28px] desk:border-4 desk:border-[#0a1530]",
          wide ? "max-w-[1400px]" : "max-w-[1100px] desk:max-w-[600px]",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

function TopStat({ icon: Icon, value, label, color }: { icon: typeof Coins; value: string | number; label: string; color: string }) {
  return (
    <div title={label} className="flex h-10 min-w-0 items-center rounded-md border-2 border-[#0a1530] bg-[#ffffff] pr-1.5 shadow-[0_3px_0_#0a1530]">
      <span className="-ml-3 flex size-10 shrink-0 items-center justify-center rounded-md border-2 border-[#0a1530]" style={{ background: color }}>
        <Icon aria-hidden className="size-5 text-[#0a1530]" />
      </span>
      <span className="ml-1.5 text-[13px] font-black whitespace-nowrap text-[#0a1530] tabular-nums sm:text-[15px]">{value}</span>
      <span className="sr-only">{label}</span>
    </div>
  );
}

/** Minutos de Foco de hoy (la energía del día). */
export function focusMinutesToday(db: DB | null, now: Date): number {
  const todayStr = now.toDateString();
  return Math.round(
    (db?.focus_sessions ?? [])
      .filter((s) => new Date(s.started_at).toDateString() === todayStr)
      .reduce((a, s) => a + ((s.ended_at ? new Date(s.ended_at).getTime() : Math.min(now.getTime(), new Date(s.started_at).getTime() + s.planned_sec * 1000)) - new Date(s.started_at).getTime()) / 60000, 0),
  );
}

/** Barra superior: nivel y XP, energía, puntos y perlas. */
export function GameTopBar({ db, state, now, className }: { db: DB | null; state: MedicampaignState; now: Date; className?: string }) {
  const { level, into, need } = levelOf(state.player.xp);
  const f = frameOf(level);
  const goal = db?.profile.daily_goal_min ?? 120;
  // Energía del día: minutos de Foco más lo ganado en retos extra y el cofre. Sin tope: pasado el objetivo, suma como extra.
  const focusMin = focusMinutesToday(db, now) + energyBonusToday(state, now.toLocaleDateString("sv"));
  return (
    <div className={cn("relative z-10 grid grid-cols-[auto_1.3fr_1fr_1fr] items-center gap-3 bg-[#93a9c4]/40 p-3 pl-4 backdrop-blur-sm desk:gap-5 desk:p-4", className)}>
      <Link href="/campaign/pj" aria-label={`Nivel ${level}, ${rankOf(level)}: ${into} de ${need} XP`} className="flex items-center">
        <span className="z-10 flex size-11 rotate-45 items-center justify-center rounded-md border-2 border-[#0a1530]" style={{ background: `linear-gradient(135deg, ${f.via}, ${f.from})` }}>
          <span className="-rotate-45 text-lg font-black text-[#0a1530]">{level}</span>
        </span>
        <span className="-ml-3 h-7 w-14 overflow-hidden rounded-r-md border-2 border-[#0a1530] bg-[#ffffff] sm:w-20 desk:w-32">
          <span className="block h-full" style={{ width: `${Math.round((into / need) * 100)}%`, background: "#3b82f6" }} />
        </span>
      </Link>
      <TopStat
        icon={Zap}
        value={focusMin > goal ? `${goal}+${focusMin - goal}` : `${focusMin}/${goal}`}
        label={focusMin > goal ? `Objetivo cumplido y ${focusMin - goal} de energía extra hoy` : "Energía de hoy (Foco, retos y cofre) sobre tu objetivo"}
        color={focusMin > goal ? "#ffe27a" : "#f5d04b"}
      />
      <TopStat icon={Coins} value={state.player.skill_points} label="Puntos de habilidad" color="#f0b43c" />
      <TopStat icon={Gem} value={grimorio(state).length} label="Perlas del Grimorio" color="#4fd18b" />
    </div>
  );
}

export type GameTab = "equipo" | "arbol" | "campana" | "tribunal";

/** Barra inferior de la campaña, con la pestaña activa levantada. */
export function GameBottomNav({ active, weekNum }: { active: GameTab; weekNum: number }) {
  const items: Array<{ id: GameTab | "atlas"; href: string | null; icon: typeof Coins; label: string; color: string }> = [
    { id: "equipo", href: "/campaign/pj", icon: BriefcaseMedical, label: "Equipo", color: "#ef5f6c" },
    { id: "arbol", href: `/campaign/semana/${weekNum}`, icon: Stethoscope, label: "Árbol", color: "#4fb29a" },
    { id: "campana", href: "/campaign", icon: ClipboardList, label: "Campaña", color: "#e4504c" },
    { id: "tribunal", href: "/simulacro?modo=tribunal", icon: Mic, label: "Tribunal", color: "#93c0ff" },
    { id: "atlas", href: null, icon: Lock, label: "Atlas (pronto)", color: "#ffffff" },
  ];
  return (
    <nav aria-label="Campaña" className="relative z-10 grid grid-cols-5 border-t-4 border-[#0a1530] bg-[#2b3447]">
      {items.map((x) => {
        const on = x.id === active;
        const inner = (
          <>
            <x.icon aria-hidden className={cn(on ? "size-9" : "size-8")} style={{ color: on && x.id === "arbol" ? "#2f8f7c" : x.color }} />
            {on ? <span className="text-sm font-black tracking-wide text-[#0a1530] uppercase">{x.label}</span> : <span className="sr-only">{x.label}</span>}
          </>
        );
        const cls = cn("flex flex-col items-center justify-center gap-0.5 border-r-2 border-[#0a1530] last:border-r-0", on ? "-mt-4 h-[84px] rounded-t-xl border-x-4 border-t-4 bg-[#e8edf3]" : "h-[68px] hover:bg-[#364158]");
        return x.href ? (
          <Link key={x.label} href={x.href} title={x.label} aria-current={on ? "page" : undefined} className={cls}>
            {inner}
          </Link>
        ) : (
          <span key={x.label} title={x.label} className={cn(cls, "opacity-80")}>
            {inner}
          </span>
        );
      })}
    </nav>
  );
}
