"use client";

import { levelOf, rankOf } from "@/lib/medicampaign/progression";
import type { McPlayer } from "@/lib/medicampaign/types";
import { GOLD } from "./nodes";

/** Pie fijo: puntos de habilidad al centro, escudo con el nivel y barra de XP. */
export function PlayerFooter({ player }: { player: McPlayer }) {
  const { level, into, need } = levelOf(player.xp);
  const pct = Math.round((into / need) * 100);
  return (
    <footer aria-label="Tu personaje" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[20px] border border-[#24407a] bg-[#0e1c3b] px-5 py-3">
      <div className="flex items-center gap-3">
        <svg width="44" height="50" viewBox="0 0 44 50" aria-hidden>
          <path d="M22 2 40 8v14c0 12-8 21-18 26C12 43 4 34 4 22V8z" fill="#16294f" stroke={GOLD} strokeWidth="2.5" />
          <text x="22" y="31" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f3d27a">
            {level}
          </text>
        </svg>
        <div>
          <p className="text-sm font-bold">
            Nivel {level} · {rankOf(level)}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <div className="h-2 w-40 overflow-hidden rounded-full bg-[#1b2f5c]" role="progressbar" aria-label="Experiencia del nivel" aria-valuemin={0} aria-valuemax={need} aria-valuenow={into}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: GOLD }} />
            </div>
            <span className="text-xs text-[#a9bcdb] tabular-nums">
              {into} / {need} XP
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3" aria-live="polite">
        <span className="flex size-12 items-center justify-center rounded-full border-2 text-2xl font-bold tabular-nums" style={{ borderColor: GOLD, color: "#f3d27a" }}>
          {player.skill_points}
        </span>
        <span className="text-sm leading-tight font-semibold text-[#c9d7ee]">
          puntos de
          <br />
          habilidad
        </span>
      </div>
      <p className="text-sm text-[#a9bcdb]">
        Racha <span className="font-bold text-[#eef5ff]">{player.streak}</span> {player.streak === 1 ? "día" : "días"}
      </p>
    </footer>
  );
}
