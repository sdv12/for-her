"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Flame, Lock, Sparkles } from "lucide-react";
import { GameShell } from "@/components/features/mediquest/ui";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { attributes } from "@/lib/medicampaign/graph";
import { EQUIPMENT, FRAMES, frameOf, heroScale, identity, PORTRAITS, rankIndex } from "@/lib/medicampaign/hero";
import { levelOf, RANKS, rankOf } from "@/lib/medicampaign/progression";
import { TREE_LABEL, TREES, TRUNKS } from "@/lib/medicampaign/types";
import { campaignOf, saveCampaignCharacter } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";
import { HeroToken, RANK_ICONS } from "./Hero";
import { GOLD } from "./nodes";

const PANEL = "rounded-[22px] border border-[#2a4680] bg-[linear-gradient(180deg,#14284f,#0e1c3b)] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]";

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn(PANEL, className)}>
      <h2 className="mb-3 flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#e7b54a] uppercase">
        <span aria-hidden className="h-px w-5 bg-[#e7b54a]" />
        {title}
      </h2>
      {children}
    </section>
  );
}

/** /campaign/pj: hoja de personaje estilo rol. */
export function CharacterSheet() {
  const db = useDB();
  const toast = useToast();
  const state = campaignOf(db);
  const p = state.player;
  const { level, into, need } = levelOf(p.xp);
  const r = rankIndex(level);
  const f = frameOf(level);
  const me = identity(p);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(me.name);
  const [avatar, setAvatar] = useState(me.portrait.id);
  if (!db) return <GameShell>{null}</GameShell>;

  const attrs = attributes(state);
  const byTree = TREES.map((t) => {
    const vals = TRUNKS[t].map((k) => attrs[k]).filter((v): v is number => v !== undefined);
    return { t, value: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0, trunks: TRUNKS[t].filter((k) => attrs[k] !== undefined).map((k) => [k, attrs[k]] as const) };
  });
  const nextRankLevel = r < RANKS.length - 1 ? (r + 1) * 5 + 1 : null;

  return (
    <GameShell className="flex flex-col gap-4">
      <header className="flex items-center gap-3">
        <Link href="/campaign" aria-label="Volver a la campaña" className="inline-flex size-11 items-center justify-center rounded-full border border-[#24407a] bg-[#12234a] hover:bg-[#1b2f5c]">
          <ArrowLeft aria-hidden className="size-5" />
        </Link>
        <p className="text-xs font-black tracking-[0.2em] text-[#e7b54a] uppercase">Hoja de personaje</p>
      </header>

      <div className="grid gap-4 wide:grid-cols-[380px_minmax(0,1fr)]">
        {/* Retrato */}
        <section className={cn(PANEL, "relative flex flex-col items-center gap-3 overflow-hidden py-8 text-center")} style={{ boxShadow: `inset 0 0 120px ${f.glow}` }}>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60" style={{ background: `radial-gradient(circle at 50% 30%, ${f.glow}, transparent 70%)` }} />
          <HeroToken avatar={me.portrait.id} level={level} size={Math.round(170 * heroScale(level))} title={`${me.name}, ${rankOf(level)} nivel ${level}`} />
          <div className="relative mt-3">
            <h1 className="text-3xl font-black tracking-tight">{me.name}</h1>
            <p className="mt-1 text-sm font-bold tracking-[0.18em] uppercase" style={{ color: f.via }}>
              {rankOf(level)} · Marco de {f.name.toLowerCase()}
            </p>
          </div>
          <div className="relative w-full max-w-xs">
            <div className="flex justify-between text-xs text-[#a9bcdb]">
              <span>Nivel {level}</span>
              <span className="tabular-nums">
                {into} / {need} XP
              </span>
            </div>
            <div className="mt-1 h-3 overflow-hidden rounded-full border border-[#2a4680] bg-[#0a1530]">
              <div className="h-full rounded-full" style={{ width: `${Math.round((into / need) * 100)}%`, background: `linear-gradient(90deg, ${f.from}, ${f.via})` }} />
            </div>
            {nextRankLevel && <p className="mt-2 text-xs text-[#a9bcdb]">Próximo rango: {RANKS[r + 1]} en el nivel {nextRankLevel}</p>}
          </div>
          <dl className="relative mt-2 grid w-full grid-cols-3 gap-2">
            {[
              ["XP total", p.xp, Sparkles],
              ["Puntos", p.skill_points, null],
              ["Racha", `${p.streak} d`, Flame],
            ].map(([k, v]) => (
              <div key={k as string} className="rounded-xl border border-[#2a4680] bg-[#0a1530]/70 p-2">
                <dt className="text-[11px] tracking-wide text-[#a9bcdb] uppercase">{k as string}</dt>
                <dd className="text-xl font-black text-[#f3d27a] tabular-nums">{v as string}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={() => setEditing((e) => !e)} className="relative mt-1 text-sm font-bold text-[#93c0ff] underline-offset-4 hover:underline">
            {editing ? "Cerrar" : "Cambiar nombre o retrato"}
          </button>
        </section>

        <div className="flex flex-col gap-4">
          {editing && (
            <Section title="Apariencia">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCampaignCharacter(name, avatar);
                  setEditing(false);
                  toast({ message: "Personaje guardado." });
                }}
                className="flex flex-col gap-4"
              >
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-bold">Nombre</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} className="h-12 rounded-xl border border-[#24407a] bg-[#0a1530] px-4 outline-none focus:border-[#93c0ff]" />
                </label>
                <fieldset>
                  <legend className="mb-2 text-sm font-bold">Retrato</legend>
                  <div className="flex flex-wrap gap-3">
                    {PORTRAITS.map((pt) => (
                      <label key={pt.id} className={cn("flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 p-2", avatar === pt.id ? "border-[#e7b54a] bg-[#1b2f5c]" : "border-transparent hover:bg-[#1b2f5c]")}>
                        <input type="radio" name="retrato" checked={avatar === pt.id} onChange={() => setAvatar(pt.id)} className="sr-only" />
                        <span className="relative size-16 overflow-hidden rounded-full">
                          <Image src={pt.src} alt="" fill sizes="64px" className="object-cover" />
                        </span>
                        <span className="text-xs">{pt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button type="submit" className="h-12 self-start rounded-full px-6 font-bold text-[#0a1530]" style={{ background: GOLD }}>
                  Guardar
                </button>
              </form>
            </Section>
          )}

          <Section title="Atributos">
            <ul className="flex flex-col gap-4">
              {byTree.map(({ t, value, trunks }) => (
                <li key={t}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold">{TREE_LABEL[t]}</span>
                    <span className="text-2xl font-black text-[#f3d27a] tabular-nums">{value}</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[#0a1530]">
                    <div className="h-full rounded-full bg-[linear-gradient(90deg,#9a6b12,#ffe08a)]" style={{ width: `${value}%` }} />
                  </div>
                  {trunks.length > 0 && (
                    <p className="mt-1.5 text-xs text-[#a9bcdb]">
                      {trunks.map(([k, v]) => `${k} ${v}`).join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Equipo">
            <ul className="grid grid-cols-2 gap-3 desk:grid-cols-3">
              {EQUIPMENT.map((e) => {
                const Icon = RANK_ICONS[e.rank];
                const on = r >= e.rank;
                const fr = FRAMES[e.rank];
                return (
                  <li key={e.id} className={cn("relative flex items-center gap-3 rounded-2xl border p-3", on ? "border-[#3a5a98] bg-[#16294f]" : "border-dashed border-[#24375e] bg-[#0b1630]")}>
                    <span
                      className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                      style={on ? { background: `linear-gradient(150deg, ${fr.via}, ${fr.from})`, boxShadow: `0 0 14px ${fr.glow}` } : { background: "#121f3d" }}
                    >
                      {on ? <Icon aria-hidden className="size-6 text-[#0a1530]" /> : <Lock aria-hidden className="size-5 text-[#4b5f86]" />}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("block text-sm font-bold", !on && "text-[#6f86ad]")}>{e.label}</span>
                      <span className="block text-xs text-[#a9bcdb]">{on ? e.desc : `${RANKS[e.rank]} · nivel ${e.rank * 5 + 1}`}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Section>
        </div>
      </div>
    </GameShell>
  );
}
