"use client";

import Image from "next/image";
import { Backpack, BadgeCheck, ClipboardList, Crown, Shirt, Stethoscope, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { frameOf, portraitOf, rankIndex } from "@/lib/medicampaign/hero";

/** Emblema del rango (abajo de la ficha). */
export const RANK_ICONS: LucideIcon[] = [Backpack, Shirt, Stethoscope, ClipboardList, BadgeCheck, Crown];

/**
 * Ficha de rol del personaje: retrato con marco del material del rango, escudo con el nivel y emblema.
 * `pin` agrega la punta que señala el nodo (en el árbol); `walking` la hace saltar mientras se traslada.
 */
export function HeroToken({ avatar, level, size = 72, pin = false, walking = false, title, className }: { avatar: string; level: number; size?: number; pin?: boolean; walking?: boolean; title?: string; className?: string }) {
  const f = frameOf(level);
  const Emblem = RANK_ICONS[rankIndex(level)];
  const ring = Math.max(3, Math.round(size * 0.07));
  return (
    <div role={title ? "img" : undefined} aria-label={title} aria-hidden={!title} className={cn("mc-token relative inline-flex flex-col items-center", walking && "mc-hopping", className)} style={{ width: size }}>
      <div
        className="relative rounded-full"
        style={{
          width: size,
          height: size,
          padding: ring,
          background: `conic-gradient(from 210deg, ${f.from}, ${f.via}, ${f.to}, ${f.via}, ${f.from})`,
          boxShadow: `0 0 ${Math.round(size * 0.28)}px ${f.glow}, 0 6px 14px rgb(0 0 0 / 0.45)`,
        }}
      >
        <div className="relative size-full overflow-hidden rounded-full border-2 border-[#0a1530] bg-[#bfe3f6]">
          <Image src={portraitOf(avatar).src} alt="" fill sizes={`${size}px`} className="object-cover" />
        </div>
        {/* Escudo con el nivel */}
        <span
          className="absolute -right-1 -bottom-1 flex items-center justify-center font-black text-[#0a1530] tabular-nums"
          style={{ width: size * 0.42, height: size * 0.46, fontSize: Math.max(10, size * 0.19), background: `linear-gradient(160deg, ${f.via}, ${f.from})`, clipPath: "polygon(50% 0, 100% 15%, 100% 60%, 50% 100%, 0 60%, 0 15%)" }}
        >
          {level}
        </span>
        {/* Emblema del rango */}
        <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#0a1530] text-[#0a1530]" style={{ width: size * 0.3, height: size * 0.3, background: f.via }}>
          <Emblem aria-hidden style={{ width: size * 0.17, height: size * 0.17 }} />
        </span>
      </div>
      {pin && <span aria-hidden className="mt-1 h-3 w-3 rotate-45 rounded-[2px]" style={{ background: f.via, boxShadow: `0 0 10px ${f.glow}` }} />}
    </div>
  );
}
