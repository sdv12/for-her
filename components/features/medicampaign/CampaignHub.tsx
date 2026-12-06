"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpenText, BriefcaseMedical, ClipboardList, Coins, Gem, Lock, Mic, Settings, Shirt, Stethoscope, X, Zap } from "lucide-react";
import { cn } from "@/lib/cn";
import { isRevealed, today } from "@/lib/medicampaign/calendar";
import { grimorio } from "@/lib/medicampaign/challenge";
import { buildGraph } from "@/lib/medicampaign/graph";
import { EQUIPMENT, frameOf, HERO_LINES, heroTarget, rankIndex, SCENES, sceneOf } from "@/lib/medicampaign/hero";
import { weekLayout } from "@/lib/medicampaign/layout";
import { levelOf, RANKS, rankOf } from "@/lib/medicampaign/progression";
import { SEED } from "@/lib/medicampaign/seed";
import { dueNodes } from "@/lib/medicampaign/srs";
import { campaignOf } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";
import { RANK_ICONS } from "./Hero";
import { QuickQuiz, Wardrobe } from "./HubPanels";
import { defaultLook, RobotBuddy, VoxelHero, type HeroPose } from "./VoxelHero";
import { ROOM_OBJECTS, VoxelRoom, type RoomObject } from "./VoxelRoom";

const RANK_KEY = "forher:mc:rango-visto";
const HEX = "polygon(6% 0, 94% 0, 100% 50%, 94% 100%, 6% 100%, 0 50%)";
const ROBOT_TIPS = [
  "Te toca el repaso antes de abrir nodos nuevos: lo que se repasa a tiempo sube de metal.",
  "La mesa pregunta por qué. Si llegás al mecanismo, llegás a la conducta.",
  "Hacé el Briefing del lunes: te da puntos para abrir nodos.",
  "Las orales flojas van a Errores: repasalas antes del sábado.",
  "Cada sesión de Foco carga tu energía del día.",
];

function remaining(to: Date, now: Date): string {
  const m = Math.max(0, Math.floor((to.getTime() - now.getTime()) / 60000));
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${d}D ${h}H` : `${h}H ${m % 60}M`;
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

function EventCard({ href, title, time, tone, icon: Icon, badge }: { href: string; title: string; time: string; tone: string; icon: typeof Coins; badge?: number }) {
  return (
    <Link href={href} className="relative flex w-[86px] flex-col items-center overflow-hidden rounded-xl border-[3px] border-[#0a1530] text-center shadow-[0_4px_0_#0a1530] transition hover:-translate-y-0.5" style={{ background: tone }}>
      <span className="absolute top-1 -left-5 w-16 -rotate-45 bg-[#ef5f6c] text-center text-[8px] font-black text-[#ffffff]">EVENTO</span>
      <Icon aria-hidden className="mt-3 size-9 text-[#0a1530]" />
      <span className="mt-1 text-xs font-black text-[#0a1530] uppercase">{title}</span>
      <span className="w-full bg-[#4a2f8a] py-0.5 text-[11px] font-black text-[#ffffff] tabular-nums">{time}</span>
      {badge ? <span className="absolute top-1 right-1 flex min-w-5 items-center justify-center rounded-full bg-[#ef5f6c] px-1 text-[11px] font-black text-[#ffffff]">{badge}</span> : null}
    </Link>
  );
}

export function CampaignHub() {
  const db = useDB();
  const state = campaignOf(db);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const { level, into, need } = levelOf(state.player.xp);
  const r = rankIndex(level);
  const f = frameOf(level);
  const scene = sceneOf(level);
  const t = today(now);
  const weekNum = t.week?.num ?? Math.max(1, t.lastStarted);
  const week = SEED.weeks.find((w) => w.num === weekNum)!;
  const due = dueNodes(state, now).length;
  const perlas = grimorio(state);

  // Energía del día: minutos de Foco de hoy contra el objetivo diario (no bloquea nada).
  const goal = db?.profile.daily_goal_min ?? 120;
  const todayStr = now.toDateString();
  const focusMin = Math.round(
    (db?.focus_sessions ?? []).filter((s) => new Date(s.started_at).toDateString() === todayStr).reduce((a, s) => a + ((s.ended_at ? new Date(s.ended_at).getTime() : Math.min(now.getTime(), new Date(s.started_at).getTime() + s.planned_sec * 1000)) - new Date(s.started_at).getTime()) / 60000, 0),
  );

  // Próximo caso: el nodo donde está parado el personaje en la semana.
  const graph = buildGraph(state);
  const layout = weekLayout(state, weekNum, now, graph);
  const target = heroTarget(layout.nodes, graph.progress);
  const targetNode = target ? graph.nodes.get(target) : null;
  const playHref = target && graph.progress.get(target) ? `/campaign/nodo/${target}` : `/campaign/semana/${weekNum}`;

  // Eventos con cuenta regresiva: la guardia termina a medianoche, el tribunal el sábado a la noche.
  const midnight = new Date(now);
  midnight.setHours(23, 59, 59, 999);
  const saturday = new Date(now);
  saturday.setDate(now.getDate() + ((6 - now.getDay() + 7) % 7));
  saturday.setHours(23, 59, 59, 999);

  // Celebración al subir de rango.
  const [seenRank, setSeenRank] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    const v = localStorage.getItem(RANK_KEY);
    return v === null ? -1 : Number(v);
  });
  const celebrate = db !== null && seenRank !== null && seenRank >= 0 && r > seenRank;
  useEffect(() => {
    if (db && seenRank === -1) localStorage.setItem(RANK_KEY, String(r));
  }, [db, seenRank, r]);
  const closeCelebration = () => {
    localStorage.setItem(RANK_KEY, String(r));
    setSeenRank(r);
  };

  const router = useRouter();
  const look = state.player.look ?? defaultLook(level);
  const dateKey = now.toLocaleDateString("sv");

  // Personaje: posición en la sala (% del ancho), hacia dónde mira, si camina y qué pose hace.
  const [hero, setHero] = useState<{ x: number; facing: 1 | -1; walking: boolean; pose: HeroPose }>({ x: 50, facing: 1, walking: false, pose: "idle" });
  const heroRef = useRef(hero);
  useEffect(() => {
    heroRef.current = hero;
  }, [hero]);
  const [jump, setJump] = useState(false);
  const [bubble, setBubble] = useState<{ who: "hero" | "robot"; text: string } | null>(null);
  const [panel, setPanel] = useState<"quiz" | "ropa" | null>(null);
  const [roomsOpen, setRoomsOpen] = useState(false);
  const idx = useRef({ hero: 0, robot: 0 });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const busy = panel !== null || roomsOpen || celebrate;

  const walkTo = useCallback((x: number, then?: () => void) => {
    const from = heroRef.current.x;
    if (Math.abs(x - from) < 3) {
      then?.();
      return;
    }
    setHero({ x, facing: x < from ? -1 : 1, walking: true, pose: "idle" });
    timers.current.push(
      setTimeout(() => {
        setHero((h) => ({ ...h, walking: false }));
        then?.();
      }, 1650),
    );
  }, []);
  const strike = useCallback((pose: HeroPose, ms = 2600) => {
    setHero((h) => ({ ...h, pose }));
    timers.current.push(setTimeout(() => setHero((h) => ({ ...h, pose: "idle" })), ms));
  }, []);

  // Vida propia: cada tanto camina, saluda, mira alrededor o lee la planilla.
  useEffect(() => {
    if (busy) return;
    const id = setInterval(() => {
      if (heroRef.current.walking || heroRef.current.pose !== "idle") return;
      const roll = Math.random();
      if (roll < 0.4) walkTo(30 + Math.round(Math.random() * 40));
      else if (roll < 0.6) strike("look");
      else if (roll < 0.8 && !look.hidden.includes("planilla") && r >= 3) strike("read", 3200);
      else strike("wave", 1800);
    }, 6500);
    return () => clearInterval(id);
  }, [busy, walkTo, strike, look.hidden, r]);

  const speak = (who: "hero" | "robot") => {
    const lines = who === "hero" ? [...perlas.map((p) => p.perla), ...HERO_LINES] : ROBOT_TIPS;
    setBubble({ who, text: lines[idx.current[who] % lines.length] });
    idx.current[who]++;
    if (who === "hero") {
      setJump(false);
      requestAnimationFrame(() => setJump(true));
      later(() => setJump(false), 800);
      strike("wave", 1800);
    }
  };

  const pick = (o: RoomObject) => {
    setBubble(null);
    walkTo(ROOM_OBJECTS[o].x, () => {
      if (o === "monitor" || o === "pizarron" || o === "pantalla") setPanel("quiz");
      else if (o === "armario") setPanel("ropa");
      else if (o === "cortina") setRoomsOpen(true);
      else if (o === "camilla") router.push(playHref);
      else if (o === "suero") router.push("/campaign/repaso");
      else if (o === "escritorio") router.push(`/campaign/briefing?semana=${weekNum}`);
    });
  };

  const RankIcon = RANK_ICONS[r];

  if (!db) return <div className="h-[70dvh] rounded-[28px] bg-[#cfe3ee]" />;

  return (
    <div className="-mx-4 desk:mx-0">
      <div className="relative mx-auto flex h-[calc(100dvh-7.5rem)] min-h-[640px] max-w-[1100px] flex-col overflow-hidden desk:h-[calc(100dvh-3rem)] desk:max-w-[600px] desk:rounded-[28px] desk:border-4 desk:border-[#0a1530]">
        <VoxelRoom scene={scene} onPick={pick} />

        {/* Barra superior */}
        <div className="relative z-10 grid grid-cols-[auto_1.3fr_1fr_1fr] items-center gap-3 bg-[#93a9c4]/40 p-3 pl-4 backdrop-blur-sm desk:gap-5 desk:p-4">
          <Link href="/campaign/pj" aria-label={`Nivel ${level}, ${rankOf(level)}: ${into} de ${need} XP`} className="flex items-center">
            <span className="z-10 flex size-11 rotate-45 items-center justify-center rounded-md border-2 border-[#0a1530]" style={{ background: `linear-gradient(135deg, ${f.via}, ${f.from})` }}>
              <span className="-rotate-45 text-lg font-black text-[#0a1530]">{level}</span>
            </span>
            <span className="-ml-3 h-7 w-14 overflow-hidden rounded-r-md sm:w-20 border-2 border-[#0a1530] bg-[#ffffff] desk:w-32">
              <span className="block h-full" style={{ width: `${Math.round((into / need) * 100)}%`, background: "#3b82f6" }} />
            </span>
          </Link>
          <TopStat icon={Zap} value={`${Math.min(focusMin, goal)}/${goal}`} label="Minutos de foco de hoy sobre tu objetivo" color="#f5d04b" />
          <TopStat icon={Coins} value={state.player.skill_points} label="Puntos de habilidad" color="#f0b43c" />
          <TopStat icon={Gem} value={perlas.length} label="Perlas del Grimorio" color="#4fd18b" />
        </div>

        {/* Eventos (izquierda) */}
        <div className="absolute top-20 left-3 z-10 flex flex-col gap-3 desk:top-24 desk:left-5">
          <Link href="/campaign/pj" className="flex w-[86px] flex-col items-center rounded-xl border-[3px] border-[#0a1530] bg-[#33405a] py-2 shadow-[0_4px_0_#0a1530]" aria-label={`Rango: ${rankOf(level)}`}>
            <RankIcon aria-hidden className="size-10" style={{ color: f.via }} />
            <span className="mt-1 text-[10px] font-black text-[#ffffff] uppercase">{rankOf(level)}</span>
          </Link>
          <EventCard href="/campaign/repaso" title="Guardia" time={remaining(midnight, now)} tone="#ffb25c" icon={BriefcaseMedical} badge={due || undefined} />
          <EventCard href="/simulacro?modo=tribunal" title="Tribunal" time={remaining(saturday, now)} tone="#ffd35c" icon={Mic} />
        </div>

        {/* Atajos (derecha) */}
        <div className="absolute top-20 right-3 z-10 flex flex-col gap-3 desk:top-24 desk:right-5">
          {[
            { href: "/ajustes", icon: Settings, label: "Ajustes" },
            { href: `/campaign/briefing?semana=${weekNum}`, icon: ClipboardList, label: "Briefing de la semana" },
            { href: "/campaign/pj", icon: BookOpenText, label: "Grimorio y equipo" },
          ].map((x) => (
            <Link key={x.label} href={x.href} aria-label={x.label} title={x.label} className="flex size-12 items-center justify-center rounded-lg bg-[#5b6475]/85 text-[#ffffff] shadow-md hover:bg-[#46505f]">
              <x.icon aria-hidden className="size-6" />
            </Link>
          ))}
        </div>

        {/* Personaje y robot: la capa deja pasar los toques a la sala */}
        <div className="pointer-events-none relative z-10 flex-1">
          {bubble && (
            <div role="status" className={cn("pointer-events-auto absolute z-20 w-[min(300px,72%)] rounded-2xl border-[3px] border-[#0a1530] bg-[#ffffff] py-3 pr-9 pl-4 text-center text-[15px] leading-snug font-bold text-[#0a1530] shadow-[0_4px_0_#0a1530]", bubble.who === "hero" ? "top-[2%] left-1/2 -translate-x-1/2" : "bottom-[40%] left-[4%]")}>
              {bubble.text}
              <button type="button" onClick={() => setBubble(null)} aria-label="Cerrar" className="absolute top-1.5 right-1.5 inline-flex size-7 items-center justify-center rounded-full hover:bg-[#e8edf3]">
                <X aria-hidden className="size-4" />
              </button>
            </div>
          )}
          <div className="pointer-events-auto absolute bottom-0 left-[3%] desk:left-[6%]">
            <RobotBuddy
              size={96}
              onClick={() => {
                setBubble(null);
                setPanel("quiz");
              }}
            />
          </div>
          <button type="button" onClick={() => setPanel("ropa")} aria-label="Vestuario" title="Vestuario" className="pointer-events-auto absolute right-3 bottom-3 flex size-12 items-center justify-center rounded-lg border-2 border-[#0a1530] bg-[#ffd35c] text-[#0a1530] shadow-[0_3px_0_#0a1530] desk:right-5">
            <Shirt aria-hidden className="size-6" />
          </button>
          <div className="mc-hero-slot pointer-events-auto absolute bottom-0 -translate-x-1/2" style={{ left: `${hero.x}%` }}>
            <div className="origin-bottom desk:scale-[1.15]">
              <VoxelHero level={level} height={Math.round(300 + Math.min(level, 30) * 2)} jumping={jump} cheering={celebrate} walking={hero.walking} facing={hero.facing} pose={hero.pose} look={look} onClick={() => speak("hero")} label={`Tu personaje, ${rankOf(level)}. Tocalo para que te diga algo`} />
            </div>
          </div>
        </div>

        {/* Elegir sala y jugar */}
        <div className="relative z-10 flex flex-col items-center gap-3 px-4 pt-2 pb-3">
          <button type="button" onClick={() => setRoomsOpen(true)} className="border-[3px] border-[#0a1530] bg-[#3b82f6] px-6 py-1.5 text-base font-black tracking-wide text-[#ffffff] uppercase shadow-[0_4px_0_#0a1530]" style={{ clipPath: HEX }}>
            Elegir sala
          </button>
          <Link href={playHref} className="mc-play relative w-full max-w-[400px]">
            <span className="absolute inset-0 translate-y-2 bg-[#0a1530]" style={{ clipPath: HEX }} aria-hidden />
            <span className="relative flex flex-col items-center px-8 py-3" style={{ clipPath: HEX, background: "linear-gradient(180deg, #ffc44d 0%, #f5a425 55%, #e58a12 100%)" }}>
              <span className="text-3xl font-black tracking-wide text-[#ffffff] uppercase [text-shadow:0_3px_0_#0a1530,2px_0_0_#0a1530,-2px_0_0_#0a1530,0_-2px_0_#0a1530]">Jugar caso</span>
              <span className="max-w-full truncate text-sm font-black text-[#5a3206]">
                Semana {weekNum}
                {targetNode ? ` · ${targetNode.title}` : ""}
              </span>
            </span>
          </Link>
        </div>

        {/* Barra inferior */}
        <nav aria-label="Campaña" className="relative z-10 grid grid-cols-5 border-t-4 border-[#0a1530] bg-[#2b3447]">
          {[
            { href: "/campaign/pj", icon: BriefcaseMedical, label: "Equipo", color: "#ef5f6c" },
            { href: `/campaign/semana/${weekNum}`, icon: Stethoscope, label: "Árbol", color: "#9fb3c8" },
            { href: "/campaign", icon: ClipboardList, label: "Campaña", active: true, color: "#e4504c" },
            { href: "/simulacro?modo=tribunal", icon: Mic, label: "Tribunal", color: "#93c0ff" },
            { href: null, icon: Lock, label: "Atlas (pronto)", color: "#ffffff" },
          ].map((x) => {
            const inner = (
              <>
                <x.icon aria-hidden className={cn(x.active ? "size-9" : "size-8")} style={{ color: x.color }} />
                {x.active ? <span className="text-sm font-black tracking-wide text-[#0a1530] uppercase">{x.label}</span> : <span className="sr-only">{x.label}</span>}
              </>
            );
            const cls = cn("flex flex-col items-center justify-center gap-0.5 border-r-2 border-[#0a1530] last:border-r-0", x.active ? "-mt-4 h-[84px] rounded-t-xl border-x-4 border-t-4 bg-[#e8edf3]" : "h-[68px] hover:bg-[#364158]");
            return x.href ? (
              <Link key={x.label} href={x.href} title={x.label} aria-current={x.active ? "page" : undefined} className={cls}>
                {inner}
              </Link>
            ) : (
              <span key={x.label} title={x.label} className={cn(cls, "opacity-80")}>
                {inner}
              </span>
            );
          })}
        </nav>

        {panel === "quiz" && (
          <QuickQuiz
            state={state}
            dateKey={dateKey}
            onClose={() => setPanel(null)}
            onResult={(ok) => {
              if (ok) {
                setJump(false);
                requestAnimationFrame(() => setJump(true));
                later(() => setJump(false), 800);
              }
            }}
          />
        )}
        {panel === "ropa" && <Wardrobe level={level} look={look} onClose={() => setPanel(null)} />}

        {/* Elegir sala (semana) */}
        {roomsOpen && (
          <div role="dialog" aria-modal="true" aria-label="Elegir sala" className="absolute inset-0 z-30 flex items-end bg-[#050b18]/60 backdrop-blur-sm desk:items-center desk:justify-center">
            <div className="max-h-[80%] w-full overflow-y-auto rounded-t-[20px] border-4 border-[#0a1530] bg-[#e8edf3] p-4 text-[#0a1530] desk:max-w-lg desk:rounded-[20px]">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-lg font-black uppercase">Elegí la sala</p>
                <button type="button" onClick={() => setRoomsOpen(false)} aria-label="Cerrar" className="inline-flex size-10 items-center justify-center rounded-full hover:bg-[#d3dbe6]">
                  <X aria-hidden className="size-5" />
                </button>
              </div>
              <p className="mb-3 text-sm">Cada sala es una semana del plan. Adentro, tocá los objetos: el monitor pregunta, el armario te viste, la camilla abre el caso.</p>
              <ul className="flex flex-col gap-2">
                {SEED.weeks.map((w) => {
                  const open = isRevealed(w.num, state, now);
                  return (
                    <li key={w.num}>
                      <Link href={`/campaign/semana/${w.num}`} className={cn("flex items-center gap-3 rounded-lg border-2 border-[#0a1530] p-3 shadow-[0_3px_0_#0a1530]", w.num === weekNum ? "bg-[#ffd35c]" : "bg-[#ffffff] hover:bg-[#f5f7fa]", !open && "opacity-60")}>
                        <span className="w-8 text-center text-lg font-black tabular-nums">{w.num}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-black">{w.title}</span>
                          <span className="text-xs font-semibold">{w.eje_codes.join("+") || "Integración"}</span>
                        </span>
                        {!open && <Lock aria-hidden className="size-4" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        {/* Celebración de rango */}
        {celebrate && (
          <div role="dialog" aria-modal="true" aria-label="Nuevo rango" className="absolute inset-0 z-40 flex items-center justify-center overflow-hidden bg-[#050b18]/60 p-4">
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} aria-hidden className="mc-confetti absolute top-0 size-3" style={{ left: `${(i * 37) % 100}%`, background: ["#ffd35c", "#3b82f6", "#ef5f6c", "#4fd18b", "#c7a6ff"][i % 5], animationDelay: `${(i % 7) * 0.12}s` }} />
            ))}
            <div className="relative w-full max-w-sm rounded-[18px] border-4 border-[#0a1530] bg-[#e8edf3] p-6 text-center text-[#0a1530] shadow-[0_6px_0_#0a1530]">
              <RankIcon aria-hidden className="mx-auto size-12" style={{ color: f.from }} />
              <p className="mt-2 text-xs font-black tracking-[0.2em] uppercase">¡Ascendiste!</p>
              <p className="mt-1 text-3xl font-black">{RANKS[r]}</p>
              <ul className="mt-4 flex flex-col gap-2 text-left text-sm">
                {EQUIPMENT.filter((e) => e.rank === r).map((e) => (
                  <li key={e.id} className="rounded-lg border-2 border-[#0a1530] bg-[#ffffff] p-3">
                    <span className="font-black">Equipo nuevo: {e.label}.</span> {e.desc}
                  </li>
                ))}
                {SCENES.filter((s) => s.rank === r).map((s) => (
                  <li key={s.id} className="rounded-lg border-2 border-[#0a1530] bg-[#ffffff] p-3">
                    <span className="font-black">Sala nueva:</span> {s.name}.
                  </li>
                ))}
              </ul>
              <button type="button" onClick={closeCelebration} className="mt-5 h-12 w-full border-[3px] border-[#0a1530] bg-[#ffc44d] font-black uppercase shadow-[0_4px_0_#0a1530]" style={{ clipPath: HEX }}>
                Seguir
              </button>
            </div>
          </div>
        )}
      </div>
      <p className="sr-only">
        {week.title}. {scene.name}.
      </p>
    </div>
  );
}
