"use client";

/*
 * Piezas visuales de MediQuest, con el estilo de la maqueta aprobada (fondo azul noche, paneles blancos,
 * encabezados violetas, concepto clave ámbar). Se mantiene igual en tema claro y oscuro: es la "mesa de juego".
 */

import type { Category, Confidence, SpeakerId } from "@/lib/mediquest/types";
import { CATEGORY_LABELS } from "@/lib/mediquest/types";
import { cn } from "@/lib/cn";

export const C = {
  night: "#0a1530",
  panel: "#12234a",
  line: "#24407a",
  violet: "#4a2fb8",
  violetSoft: "#ece6ff",
  amber: "#fff7e3",
  amberHead: "#ffe3a3",
};

/** Botones: primario azul, secundario blanco, fantasma. Mínimo 44 px de alto. */
export function btn(kind: "primary" | "secondary" | "ghost" | "violet" = "primary", extra?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-[14px] px-4 text-[15px] font-bold transition-colors",
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#93c0ff] disabled:cursor-not-allowed disabled:opacity-50",
    kind === "primary" && "bg-[#4787ee] text-[#071731] hover:bg-[#5b95f2]",
    kind === "secondary" && "border border-[#cfd9ea] bg-[#ffffff] text-[#0e1c33] hover:bg-[#eef3fb]",
    kind === "ghost" && "border border-[#cfd9ea] bg-transparent text-[#0e1c33] hover:bg-[#eef3fb]",
    kind === "violet" && "bg-[#ffffff] text-[#4a2fb8] hover:bg-[#f6f3ff]",
    extra,
  );
}

/** Contenedor oscuro de toda la experiencia. */
export function GameShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("-mx-4 min-h-[calc(100dvh-2rem)] bg-[#0a1530] px-3 pt-4 pb-10 text-[#eef5ff] desk:mx-0 desk:rounded-[28px] desk:px-6 desk:pt-6", className)}>
      {children}
    </div>
  );
}

/** Panel blanco (historia clínica, desafío, progreso). */
export function LightPanel({ children, className, label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <section aria-label={label} className={cn("rounded-[18px] bg-[#ffffff] p-4 text-[#0e1c33]", className)}>
      {children}
    </section>
  );
}

/** Panel oscuro. */
export function DarkPanel({ children, className, label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <section aria-label={label} className={cn("rounded-[20px] border border-[#24407a] bg-[#12234a] p-4", className)}>
      {children}
    </section>
  );
}

export function Chip({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "violet" | "green" | "amber" | "red" | "gray" }) {
  const tones = {
    blue: "bg-[#dce9fd] text-[#1e56b8]",
    violet: "bg-[#ece6ff] text-[#4a2fb8]",
    green: "bg-[#dcf5e8] text-[#1f5e43]",
    amber: "bg-[#fff1cf] text-[#6b4a06]",
    red: "bg-[#fbe4e6] text-[#9b2c38]",
    gray: "bg-[#eef3fb] text-[#4a5f7e]",
  };
  return <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-extrabold tracking-wide uppercase", tones[tone])}>{children}</span>;
}

export function categoryTone(c: Category): "green" | "blue" | "amber" | "red" {
  if (c === "correcta-fundamentada") return "green";
  if (c === "correcta-sin-fundamento" || c === "parcial") return "blue";
  if (c === "incompleta" || c === "incorrecta-razonada") return "amber";
  return "red";
}

export function CategoryBadge({ category }: { category: Category }) {
  return <Chip tone={categoryTone(category)}>{CATEGORY_LABELS[category]}</Chip>;
}

const CONF: Array<{ value: Confidence; label: string }> = [
  { value: "seguro", label: "Seguro" },
  { value: "dudo", label: "Dudo" },
  { value: "adivino", label: "Adivino" },
];

/** Antes de confirmar, el jugador marca qué tan seguro está (calibración). */
export function ConfidencePicker({ value, onChange, label = "¿Qué tan seguro estás?" }: { value: Confidence | null; onChange: (c: Confidence) => void; label?: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-[#4a5f7e]">{label}</span>
      {CONF.map((c) => (
        <button
          key={c.value}
          type="button"
          aria-pressed={value === c.value}
          onClick={() => onChange(c.value)}
          className={cn(
            "min-h-10 rounded-full border px-4 text-sm font-bold",
            value === c.value ? "border-[#6c4ce0] bg-[#ece6ff] text-[#4a2fb8]" : "border-[#d8e3f1] bg-[#ffffff] text-[#0e1c33] hover:bg-[#f6f3ff]",
          )}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Personajes                                                          */
/* ------------------------------------------------------------------ */

export const SPEAKERS: Record<SpeakerId, { name: string; role: string; color: string }> = {
  nico: { name: "Nico", role: "Compañero", color: "#1e56b8" },
  sofia: { name: "Sofía", role: "Compañera", color: "#6c3fc9" },
  vega: { name: "Dr. Vega", role: "Tutor", color: "#157a70" },
  paciente: { name: "Paciente", role: "", color: "#9b2c38" },
  familiar: { name: "Familiar", role: "", color: "#6b4a06" },
  enfermeria: { name: "Enfermería", role: "", color: "#4a5f7e" },
};

export function Portrait({ who, size = 56 }: { who: SpeakerId; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 64 64", role: "img" as const, "aria-label": SPEAKERS[who].name, className: "shrink-0" };
  if (who === "sofia")
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="32" fill="#8a62d8" />
        <path d="M14 46c-4-30 40-34 37 0z" fill="#4a2a1a" />
        <path d="M12 64c2-14 38-14 40 0z" fill="#fff" />
        <circle cx="32" cy="29" r="13" fill="#f3cdb0" />
        <path d="M19 27c0-12 26-14 27-1-6-1-12-5-14-9-2 5-7 9-13 10z" fill="#4a2a1a" />
        <circle cx="27" cy="30" r="4" fill="none" stroke="#2b1a12" strokeWidth="1.6" />
        <circle cx="37" cy="30" r="4" fill="none" stroke="#2b1a12" strokeWidth="1.6" />
        <circle cx="27" cy="30" r="1.4" fill="#2b1a12" />
        <circle cx="37" cy="30" r="1.4" fill="#2b1a12" />
        <path d="M29 36c2 1.5 4 1.5 6 0" stroke="#a35a4a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (who === "vega")
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="32" fill="#2bb5a8" />
        <path d="M12 64c2-14 38-14 40 0z" fill="#fff" />
        <path d="M28 52l4 8 4-8z" fill="#1e56b8" />
        <circle cx="32" cy="29" r="13" fill="#eec0a0" />
        <path d="M19 26c0-10 26-12 27 0-3-3-6-4-6-4-6 2-14 1-21 4z" fill="#c9ced6" />
        <rect x="22" y="27" width="8" height="6" rx="2" fill="none" stroke="#2b1a12" strokeWidth="1.6" />
        <rect x="34" y="27" width="8" height="6" rx="2" fill="none" stroke="#2b1a12" strokeWidth="1.6" />
        <path d="M30 30h4" stroke="#2b1a12" strokeWidth="1.6" />
        <path d="M27 37c3 2 7 2 10 0" stroke="#8c4a3a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (who === "nico")
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="32" fill="#2f6fe0" />
        <path d="M12 64c2-14 38-14 40 0z" fill="#fff" />
        <circle cx="32" cy="28" r="13" fill="#f2c7a5" />
        <path d="M18 26c-2-14 26-18 29-4-4-4-9-5-14-2-4-3-10-2-15 6z" fill="#6b3a24" />
        <circle cx="27" cy="29" r="1.8" fill="#2b1a12" />
        <circle cx="37" cy="29" r="1.8" fill="#2b1a12" />
        <path d="M28 35c3 2 6 2 8 0" stroke="#a35a4a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="32" cy="32" r="32" fill="#cfe0f5" />
      <circle cx="32" cy="28" r="13" fill="#f2c7a5" />
    </svg>
  );
}

/** Ilustración de la paciente (María). */
export function PatientIllustration({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 220 260" className="block h-auto w-full">
      <rect width="220" height="260" fill="#cfe0f5" />
      <rect x="14" y="18" width="70" height="84" rx="6" fill="#b5cdeb" />
      <path d="M30 260c4-56 34-78 80-78s76 22 80 78z" fill="#e9785f" />
      <path d="M58 128c-14-62 24-104 58-104 40 0 66 34 56 92-4 26-10 50-22 60l-80 4c-8-12-10-32-12-52z" fill="#6b3a24" />
      <ellipse cx="110" cy="122" rx="40" ry="48" fill="#f2c7a5" />
      <path d="M70 104c6-36 30-52 56-50 24 2 38 18 42 42-18-8-34-24-42-34-12 18-32 34-56 42z" fill="#7a4329" />
      <path d="M86 112c4-4 10-5 16-3M118 109c6-2 12-1 16 3" stroke="#5a3020" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="95" cy="122" rx="4" ry="5" fill="#2b1a12" />
      <ellipse cx="126" cy="122" rx="4" ry="5" fill="#2b1a12" />
      <path d="M98 152c8-5 18-5 26 0" stroke="#a35a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M138 184c10-6 22-18 24-34 2-10 12-12 16-4 4 10-2 30-14 44z" fill="#f2c7a5" />
    </svg>
  );
}

export function Bubble({ who, text }: { who: SpeakerId; text: string }) {
  const s = SPEAKERS[who];
  return (
    <div className="flex items-start gap-2.5">
      <Portrait who={who} size={48} />
      <div className="min-w-0 flex-1 rounded-2xl bg-[#ffffff] px-3 py-2 text-[#0e1c33]">
        <strong className="text-sm" style={{ color: s.color }}>
          {s.name}
        </strong>
        <p className="mt-0.5 text-sm">{text}</p>
      </div>
    </div>
  );
}

export function Bar({ value, color = "#4787ee", track = "#e3e9f3", label }: { value: number; color?: string; track?: string; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-2.5 overflow-hidden rounded-full" style={{ background: track }}>
      <div className="h-2.5 rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}
