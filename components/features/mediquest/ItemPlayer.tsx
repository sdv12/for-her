"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Check } from "lucide-react";
import { seededShuffle } from "@/lib/cases/engine";
import { cn } from "@/lib/cn";
import { grade, premark } from "@/lib/mediquest/grade";
import { CONCEPTS } from "@/lib/mediquest/index";
import type { Answer, Confidence, GradeResult, Item, Rubric } from "@/lib/mediquest/types";
import { btn, CategoryBadge, Chip, ConfidencePicker } from "./ui";

/*
 * Reproduce un desafío de cualquiera de las 12 interacciones.
 * Respuestas escritas: escribir → marcar seguridad → revisar la rúbrica premarcada → confirmar → resultado.
 * Interacciones estructuradas: resolver → marcar seguridad → revisar → resultado.
 */

type Props = {
  item: Item;
  /** Pistas usadas (se muestran las primeras N). */
  hintsUsed: number;
  /** Resultado previo, si el desafío ya se resolvió. */
  previous?: GradeResult;
  onGraded: (result: GradeResult, confidence: Confidence) => void;
  onContinue?: () => void;
  continueLabel?: string;
  /** Si el enunciado ya lo muestra otra pieza (la burbuja del compañero en una charla). */
  hidePrompt?: boolean;
};

const textual = (i: Item): Rubric | null =>
  i.primitive === "libre-corta" || i.primitive === "desarrollo" || i.primitive === "interpretar" || i.primitive === "vf" ? i.rubric : i.primitive === "decision" && i.justify ? i.justify.rubric : null;

const PRIMITIVE_LABEL: Record<Item["primitive"], string> = {
  "libre-corta": "Respuesta corta",
  desarrollo: "Desarrollo",
  eleccion: "Elección",
  vf: "Verdadero o falso con justificación",
  clasificar: "Clasificar",
  ordenar: "Ordenar",
  conectar: "Conectar",
  cadena: "Cadena causal",
  interpretar: "Interpretar datos",
  marcar: "Marcar en la imagen",
  "detectar-error": "Detectar el error",
  decision: "Decisión clínica",
};

export function ItemPlayer({ item, hintsUsed, previous, onGraded, onContinue, continueLabel = "Seguir", hidePrompt = false }: Props) {
  const [phase, setPhase] = useState<"answer" | "check" | "result">(previous ? "result" : "answer");
  const [result, setResult] = useState<GradeResult | null>(previous ?? null);
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [text, setText] = useState("");
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  // Estado de las interacciones estructuradas.
  const [selected, setSelected] = useState<string[]>([]);
  const [vf, setVf] = useState<boolean | null>(null);
  const [chain, setChain] = useState<string[]>([]);
  const [order, setOrder] = useState<string[]>(() => (item.primitive === "ordenar" ? seededShuffle(item.steps, item.id).map((s) => s.id) : []));
  const [pairs, setPairs] = useState<Array<[string, string]>>([]);
  const [leftPick, setLeftPick] = useState<string | null>(null);
  const [placement, setPlacement] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [wroteFirst, setWroteFirst] = useState(false);

  const rubric = textual(item);
  const pool = useMemo(() => (item.primitive === "cadena" ? seededShuffle([...item.links, ...item.traps], item.id) : []), [item]);

  function answer(): Answer {
    switch (item.primitive) {
      case "libre-corta":
      case "desarrollo":
      case "interpretar":
        return { primitive: item.primitive, text, marks };
      case "vf":
        return { primitive: "vf", value: vf ?? false, text, marks };
      case "eleccion":
        return { primitive: "eleccion", selected, wroteFirst };
      case "cadena":
        return { primitive: "cadena", chain };
      case "ordenar":
        return { primitive: "ordenar", order };
      case "conectar":
        return { primitive: "conectar", pairs };
      case "clasificar":
        return { primitive: "clasificar", placement };
      case "detectar-error":
        return { primitive: "detectar-error", flagged };
      case "marcar":
        return { primitive: "marcar", marked: selected };
      case "decision":
        return { primitive: "decision", selected, text, marks: item.justify ? marks : undefined };
    }
  }

  const ready = (() => {
    if (!confidence) return false;
    switch (item.primitive) {
      case "libre-corta":
      case "desarrollo":
      case "interpretar":
        return text.trim().length > 3;
      case "vf":
        return vf !== null && text.trim().length > 3;
      case "eleccion":
        return selected.length > 0;
      case "cadena":
        return chain.length > 0;
      case "conectar":
        return pairs.length > 0;
      case "clasificar":
        return Object.keys(placement).length === item.cards.length;
      case "decision":
        return selected.length > 0 && (!item.justify || text.trim().length > 3);
      default:
        return true;
    }
  })();

  function review() {
    if (rubric) {
      setMarks(premark(text, rubric));
      setPhase("check");
    } else finish();
  }

  function finish() {
    const r = grade(item, answer());
    setResult(r);
    setPhase("result");
    onGraded(r, confidence ?? "dudo");
  }

  function retry() {
    setPhase("answer");
    setResult(null);
    setConfidence(null);
  }

  const hints = item.hints.slice(0, hintsUsed);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Chip tone="violet">{PRIMITIVE_LABEL[item.primitive]}</Chip>
        {item.speaker && <span className="text-xs font-semibold text-[#4a5f7e]">Pregunta {item.speaker === "vega" ? "del Dr. Vega" : item.speaker === "nico" ? "de Nico" : "de Sofía"}</span>}
      </div>
      {!hidePrompt && <h3 className="font-display text-xl leading-snug font-semibold">{item.prompt}</h3>}

      {hints.length > 0 && (
        <ul className="flex flex-col gap-1.5" aria-label="Pistas usadas">
          {hints.map((h, i) => (
            <li key={i} className="rounded-xl bg-[#ece6ff] px-3 py-2 text-sm text-[#3b2596]">
              <strong>Pista {i + 1}:</strong> {h}
            </li>
          ))}
        </ul>
      )}

      {phase === "answer" && (
        <>
          <AnswerArea
            item={item}
            state={{ text, selected, vf, chain, order, pairs, leftPick, placement, flagged, wroteFirst, pool }}
            set={{ setText, setSelected, setVf, setChain, setOrder, setPairs, setLeftPick, setPlacement, setFlagged, setWroteFirst }}
          />
          <ConfidencePicker value={confidence} onChange={setConfidence} />
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn("primary")} disabled={!ready} onClick={review}>
              {rubric ? "Corregir" : "Revisar"}
            </button>
          </div>
        </>
      )}

      {phase === "check" && rubric && (
        <div className="flex flex-col gap-2 border-t border-[#e3e9f3] pt-3">
          <h4 className="font-display text-lg font-semibold">Rúbrica</h4>
          <p className="text-sm text-[#4a5f7e]">Premarqué lo que encontré en tu texto por palabras clave. Revisalo con honestidad: define tu nivel en el concepto.</p>
          <blockquote className="rounded-xl bg-[#f3f6fc] px-3 py-2 text-sm whitespace-pre-wrap">{text}</blockquote>
          {[
            ...rubric.must.map((p) => ({ ...p, kind: "Obligatorio" as const })),
            ...rubric.nice.map((p) => ({ ...p, kind: "Deseable" as const })),
            ...rubric.penalize.map((p) => ({ id: p.id, text: p.text, kind: "Penaliza" as const })),
          ].map((p) => (
            <label key={p.id} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#d8e3f1] px-3 py-2">
              <input type="checkbox" className="mt-1 size-5 accent-[#4a2fb8]" checked={!!marks[p.id]} onChange={() => setMarks({ ...marks, [p.id]: !marks[p.id] })} />
              <span className="flex flex-col gap-1">
                <Chip tone={p.kind === "Obligatorio" ? "blue" : p.kind === "Deseable" ? "green" : "red"}>{p.kind}</Chip>
                <span className="text-sm">{p.text}</span>
              </span>
            </label>
          ))}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn("primary")} onClick={finish}>
              Confirmar
            </button>
            <button type="button" className={btn("ghost")} onClick={() => setPhase("answer")}>
              Volver a mi respuesta
            </button>
          </div>
        </div>
      )}

      {phase === "result" && result && (
        <ResultView item={item} result={result} chain={chain} onRetry={retry} onContinue={onContinue} continueLabel={continueLabel} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

type AreaState = {
  text: string;
  selected: string[];
  vf: boolean | null;
  chain: string[];
  order: string[];
  pairs: Array<[string, string]>;
  leftPick: string | null;
  placement: Record<string, string>;
  flagged: string[];
  wroteFirst: boolean;
  pool: Array<{ id: string; label: string }>;
};
type AreaSet = {
  setText: (v: string) => void;
  setSelected: (v: string[]) => void;
  setVf: (v: boolean) => void;
  setChain: (v: string[]) => void;
  setOrder: (v: string[]) => void;
  setPairs: (v: Array<[string, string]>) => void;
  setLeftPick: (v: string | null) => void;
  setPlacement: (v: Record<string, string>) => void;
  setFlagged: (v: string[]) => void;
  setWroteFirst: (v: boolean) => void;
};

const field = "w-full rounded-xl border border-[#cfd9ea] bg-[#ffffff] px-3 py-2.5 text-[15px] text-[#0e1c33] focus-visible:outline-3 focus-visible:outline-[#93c0ff]";
/** Borde y fondo de cada pareja en «unir». */
const PAIR_COLORS: Array<[string, string]> = [
  ["#2f6fe0", "#e3edff"],
  ["#d9822b", "#fff0dd"],
  ["#2fb36f", "#e0f6ea"],
  ["#c0398a", "#fbe3f1"],
  ["#7a4fd6", "#ece6ff"],
  ["#1a9aa8", "#dcf4f6"],
];

const choice = (on: boolean) =>
  cn("w-full min-h-11 rounded-xl border px-3 py-2 text-left text-[15px]", on ? "border-[#6c4ce0] bg-[#ece6ff] text-[#3b2596]" : "border-[#d8e3f1] bg-[#ffffff] text-[#0e1c33] hover:border-[#6c4ce0]");

function TextBox({ id, label, value, onChange, rows = 4 }: { id: string; label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[#4a5f7e]">
        {label}
      </label>
      <textarea id={id} rows={rows} className={field} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function AnswerArea({ item, state, set }: { item: Item; state: AreaState; set: AreaSet }) {
  const tid = `${item.id}-texto`;
  switch (item.primitive) {
    case "libre-corta":
    case "desarrollo":
      return <TextBox id={tid} label="Escribilo con tus palabras. Acá no hay opciones: primero se produce." value={state.text} onChange={set.setText} rows={item.primitive === "desarrollo" ? 6 : 4} />;
    case "interpretar":
      return (
        <>
          <table className="w-full border-separate border-spacing-y-1 text-sm">
            <tbody>
              {item.data.map((d) => (
                <tr key={d.label}>
                  <th scope="row" className="rounded-l-lg bg-[#f3f6fc] px-3 py-2 text-left font-semibold">
                    {d.label}
                  </th>
                  <td className={cn("rounded-r-lg px-3 py-2 font-bold", d.flag === "alto" ? "bg-[#fbe4e6] text-[#9b2c38]" : d.flag === "bajo" ? "bg-[#fff1cf] text-[#6b4a06]" : "bg-[#f3f6fc]")}>{d.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <TextBox id={tid} label="Tu interpretación" value={state.text} onChange={set.setText} rows={5} />
        </>
      );
    case "vf":
      return (
        <>
          <p className="rounded-xl bg-[#f3f6fc] px-3 py-2 text-[15px] font-semibold">“{item.statement}”</p>
          <div role="group" aria-label="Verdadero o falso" className="flex gap-2">
            {[true, false].map((v) => (
              <button key={String(v)} type="button" aria-pressed={state.vf === v} onClick={() => set.setVf(v)} className={cn(choice(state.vf === v), "w-auto px-5 font-bold")}>
                {v ? "Verdadero" : "Falso"}
              </button>
            ))}
          </div>
          <TextBox id={tid} label="Justificá: sin justificación no cuenta." value={state.text} onChange={set.setText} />
        </>
      );
    case "eleccion":
      if (item.generateFirst && !state.wroteFirst)
        return (
          <>
            <TextBox id={tid} label="Primero escribí tu respuesta; las opciones aparecen después." value={state.text} onChange={set.setText} />
            <button type="button" className={btn("secondary", "self-start")} disabled={state.text.trim().length < 3} onClick={() => set.setWroteFirst(true)}>
              Ver opciones
            </button>
          </>
        );
      return (
        <div role="group" aria-label="Opciones" className="flex flex-col gap-2">
          {seededShuffle(item.options, item.id).map((o) => {
            const on = state.selected.includes(o.id);
            return (
              <button key={o.id} type="button" aria-pressed={on} className={choice(on)} onClick={() => set.setSelected(item.multiple ? (on ? state.selected.filter((x) => x !== o.id) : [...state.selected, o.id]) : [o.id])}>
                {o.label}
              </button>
            );
          })}
        </div>
      );
    case "cadena": {
      const byId = new Map(state.pool.map((p) => [p.id, p]));
      const left = state.pool.filter((p) => !state.chain.includes(p.id));
      return (
        <div className="grid gap-3 desk:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <h4 className="text-sm font-bold">Eslabones disponibles</h4>
            {left.map((p) => (
              <button key={p.id} type="button" className={choice(false)} onClick={() => set.setChain([...state.chain, p.id])}>
                {p.label}
              </button>
            ))}
            {left.length === 0 && <p className="text-sm text-[#4a5f7e]">No quedan eslabones.</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <h4 className="text-sm font-bold">Tu cadena (tocá un eslabón para sacarlo)</h4>
            <div className="rounded-xl bg-[#4a2fb8] px-3 py-2 font-bold text-[#ffffff]">{item.start}</div>
            <ol className="flex flex-col gap-1.5">
              {state.chain.map((id, i) => (
                <li key={id}>
                  <button type="button" className={choice(true)} onClick={() => set.setChain(state.chain.filter((x) => x !== id))}>
                    {i + 1}. {byId.get(id)?.label}
                  </button>
                </li>
              ))}
            </ol>
            <div className="rounded-xl bg-[#4a2fb8] px-3 py-2 font-bold text-[#ffffff]">{item.end}</div>
          </div>
        </div>
      );
    }
    case "ordenar": {
      const byId = new Map(item.steps.map((s) => [s.id, s]));
      const move = (i: number, d: -1 | 1) => {
        const o = [...state.order];
        const j = i + d;
        if (j < 0 || j >= o.length) return;
        [o[i], o[j]] = [o[j], o[i]];
        set.setOrder(o);
      };
      return (
        <ol className="flex flex-col gap-1.5">
          {state.order.map((id, i) => (
            <li key={id} className="flex items-center gap-2 rounded-xl border border-[#d8e3f1] bg-[#ffffff] px-3 py-1.5">
              <span className="w-6 text-sm font-bold text-[#4a5f7e]">{i + 1}</span>
              <span className="flex-1 text-[15px]">{byId.get(id)?.label}</span>
              <button type="button" aria-label={`Subir paso ${i + 1}`} className={btn("ghost", "min-h-10 px-2")} onClick={() => move(i, -1)}>
                <ArrowUp aria-hidden className="size-4" />
              </button>
              <button type="button" aria-label={`Bajar paso ${i + 1}`} className={btn("ghost", "min-h-10 px-2")} onClick={() => move(i, 1)}>
                <ArrowDown aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ol>
      );
    }
    case "conectar": {
      // Dos columnas lado a lado también en el celular. Cada pareja lleva el mismo color y número en los dos lados;
      // tocar un elemento ya unido deshace esa unión.
      const pairOfLeft = new Map(state.pairs.map(([a], i) => [a, i]));
      const pairOfRight = new Map(state.pairs.map(([, b], i) => [b, i]));
      const undo = (i: number) => set.setPairs(state.pairs.filter((_, k) => k !== i));
      const cell = (i: number | undefined, picked: boolean) =>
        cn(
          "flex min-h-12 w-full items-start gap-1.5 rounded-xl border-2 px-2 py-2 text-left text-[14px] leading-snug desk:px-3 desk:text-[15px]",
          i !== undefined ? "" : picked ? "border-[#6c4ce0] bg-[#ece6ff] text-[#3b2596]" : "border-[#d8e3f1] bg-[#ffffff] text-[#0e1c33] hover:border-[#6c4ce0]",
        );
      const tint = (i: number | undefined) => (i === undefined ? undefined : { borderColor: PAIR_COLORS[i % PAIR_COLORS.length][0], background: PAIR_COLORS[i % PAIR_COLORS.length][1], color: "#0e1c33" });
      const badge = (i: number | undefined) =>
        i === undefined ? null : (
          <span aria-hidden className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-[#ffffff]" style={{ background: PAIR_COLORS[i % PAIR_COLORS.length][0] }}>
            {i + 1}
          </span>
        );
      const rightLabel = (id: string) => item.right.find((r) => r.id === id)?.label ?? "";
      return (
        <div className="flex flex-col gap-2.5">
          <p className="text-sm text-[#4a5f7e]">
            {state.leftPick ? "Ahora tocá su pareja en la columna derecha." : "Tocá un elemento de la izquierda y después su pareja de la derecha. Tocá una unión para deshacerla."}
          </p>
          <div className="grid grid-cols-2 items-start gap-2 desk:gap-3">
            <div role="group" aria-label="Columna izquierda" className="flex min-w-0 flex-col gap-1.5">
              {item.left.map((l) => {
                const i = pairOfLeft.get(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={state.leftPick === l.id}
                    aria-label={i !== undefined ? `${l.label}, unido con ${rightLabel(state.pairs[i][1])}. Tocá para deshacer.` : undefined}
                    className={cell(i, state.leftPick === l.id)}
                    style={tint(i)}
                    onClick={() => (i !== undefined ? undo(i) : set.setLeftPick(state.leftPick === l.id ? null : l.id))}
                  >
                    {badge(i)}
                    <span className="min-w-0 break-words">{l.label}</span>
                  </button>
                );
              })}
            </div>
            <div role="group" aria-label="Columna derecha" className="flex min-w-0 flex-col gap-1.5">
              {seededShuffle(item.right, item.id).map((r) => {
                const i = pairOfRight.get(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    disabled={i === undefined && !state.leftPick}
                    className={cn(cell(i, false), i === undefined && !state.leftPick && "opacity-70")}
                    style={tint(i)}
                    onClick={() => {
                      if (i !== undefined) return undo(i);
                      if (!state.leftPick) return;
                      set.setPairs([...state.pairs, [state.leftPick, r.id]]);
                      set.setLeftPick(null);
                    }}
                  >
                    {badge(i)}
                    <span className="min-w-0 break-words">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-xs font-semibold text-[#4a5f7e]" aria-live="polite">
            {state.pairs.length} de {item.left.length} unidas
          </p>
        </div>
      );
    }
    case "clasificar":
      return (
        <ul className="flex flex-col gap-2">
          {item.cards.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-[#d8e3f1] px-3 py-2">
              <span className="min-w-40 flex-1 text-[15px]">{c.label}</span>
              <label className="sr-only" htmlFor={`${item.id}-${c.id}`}>
                Categoría de {c.label}
              </label>
              <select id={`${item.id}-${c.id}`} className={cn(field, "w-auto")} value={state.placement[c.id] ?? ""} onChange={(e) => set.setPlacement({ ...state.placement, [c.id]: e.target.value })}>
                <option value="" disabled>
                  Elegí…
                </option>
                {item.categories.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.label}
                  </option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      );
    case "detectar-error":
      return (
        <div role="group" aria-label="Frases" className="flex flex-col gap-1.5">
          <p className="text-sm text-[#4a5f7e]">Marcá las frases que tienen un error.</p>
          {item.sentences.map((s) => {
            const on = state.flagged.includes(s.id);
            return (
              <button key={s.id} type="button" aria-pressed={on} className={choice(on)} onClick={() => set.setFlagged(on ? state.flagged.filter((x) => x !== s.id) : [...state.flagged, s.id])}>
                {s.text}
              </button>
            );
          })}
        </div>
      );
    case "decision":
      return (
        <>
          <div role="group" aria-label="Opciones" className="flex flex-col gap-1.5">
            {seededShuffle(item.options, item.id).map((o) => {
              const on = state.selected.includes(o.id);
              return (
                <button key={o.id} type="button" aria-pressed={on} className={choice(on)} onClick={() => set.setSelected(on ? state.selected.filter((x) => x !== o.id) : [...state.selected, o.id])}>
                  {o.label}
                </button>
              );
            })}
          </div>
          {item.justify && <TextBox id={tid} label="Justificá tu decisión." value={state.text} onChange={set.setText} />}
        </>
      );
    case "marcar":
      return <p className="rounded-xl bg-[#fff1cf] px-3 py-2 text-sm text-[#6b4a06]">Esta interacción necesita su imagen, que todavía no está cargada.</p>;
  }
}

/* ------------------------------------------------------------------ */

function ResultView({ item, result, chain, onRetry, onContinue, continueLabel }: { item: Item; result: GradeResult; chain: string[]; onRetry: () => void; onContinue?: () => void; continueLabel: string }) {
  const rubric = textual(item);
  const corrections = result.misconceptions
    .map((id) => Object.values(CONCEPTS).flatMap((c) => c.misconceptions).find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => !!m);
  const model = "model" in item ? item.model : item.primitive === "decision" && item.justify ? item.justify.model : null;

  return (
    <div className="flex flex-col gap-3 border-t border-[#e3e9f3] pt-3" aria-live="polite">
      <div className="flex flex-col gap-1.5 rounded-2xl bg-[#12234a] p-3 text-[#eef5ff]">
        <CategoryBadge category={result.category} />
        <strong className="text-lg">{result.feedback}</strong>
      </div>

      {rubric && result.missing && result.missing.length > 0 && (
        <div className="rounded-xl bg-[#f3f6fc] px-3 py-2 text-sm">
          <strong>Te faltó:</strong>
          <ul className="mt-1 list-disc pl-5">
            {rubric.must
              .filter((p) => result.missing!.includes(p.id))
              .map((p) => (
                <li key={p.id}>{p.text}</li>
              ))}
          </ul>
        </div>
      )}

      {item.primitive === "cadena" && (
        <div className="flex flex-col gap-1.5 text-sm">
          <strong>La cadena correcta:</strong>
          <ol className="list-decimal pl-5">
            {item.links.map((l, i) => (
              <li key={l.id} className={chain[i] === l.id ? "text-[#1f5e43]" : ""}>
                {l.label} {chain[i] === l.id && <Check aria-label="en su lugar" className="inline size-4" />}
              </li>
            ))}
          </ol>
          {item.traps
            .filter((t) => chain.includes(t.id))
            .map((t) => (
              <p key={t.id} className="rounded-xl bg-[#fff1cf] px-3 py-2 text-[#5f430a]">
                <strong>“{t.label}”:</strong> {t.why}
              </p>
            ))}
        </div>
      )}

      {item.primitive === "decision" && (
        <ul className="flex flex-col gap-1.5 text-sm">
          {item.options.map((o) => (
            <li key={o.id} className="rounded-xl bg-[#f3f6fc] px-3 py-2">
              <Chip tone={o.relevance === "clave" ? "green" : o.relevance === "riesgoso" ? "red" : o.relevance === "innecesario" ? "amber" : "gray"}>{o.relevance}</Chip> <strong>{o.label}</strong>: {o.why}
            </li>
          ))}
        </ul>
      )}

      {item.primitive === "conectar" && (
        <ul className="flex flex-col gap-1 text-sm">
          {item.pairs.map(([a, b]) => (
            <li key={a}>
              <strong>{item.left.find((x) => x.id === a)?.label}</strong> → {item.right.find((x) => x.id === b)?.label}
            </li>
          ))}
        </ul>
      )}

      {corrections.map((m) => (
        <p key={m.id} className="rounded-xl bg-[#fbe4e6] px-3 py-2 text-sm text-[#7a1f2a]">
          <strong>Error conceptual: “{m.text}”</strong> {m.correction}
        </p>
      ))}

      {model && (
        <details className="rounded-xl bg-[#f3f6fc] px-3 py-2 text-sm" open={result.category !== "correcta-fundamentada"}>
          <summary className="cursor-pointer font-bold">Respuesta modelo</summary>
          <p className="mt-1.5">{model}</p>
        </details>
      )}
      <p className="text-sm text-[#4a5f7e]">{item.explanation}</p>

      <div className="flex flex-wrap gap-2">
        {onContinue && (
          <button type="button" className={btn("primary")} onClick={onContinue}>
            {continueLabel}
          </button>
        )}
        <button type="button" className={btn("ghost")} onClick={onRetry}>
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}
