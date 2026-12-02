"use client";

import { useEffect, useRef, useState } from "react";
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Check, Flame, GripVertical, Mic, NotebookPen, RotateCcw, Timer, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { buildSession, gradeAsociar, gradeCompletar, gradeOrdenar, loose, seededShuffle, type Payload } from "@/lib/medicampaign/encounter";
import { suggestOral } from "@/lib/medicampaign/progression";
import { QUESTION_TYPES, type AttemptResult, type McQuestion } from "@/lib/medicampaign/types";
import { recordCampaignAnswer } from "@/lib/mock/actions/medicampaign";
import { GOLD } from "./nodes";

const OK = "#4fc28f";
const BAD = "#ef7b6c";

type Done = { ok: boolean; xp: number; mistake?: boolean };

/** Sesión de encuentros de un nodo: todos los tipos, barra de progreso, combo y XP. */
export function Encounter({
  questions,
  solved,
  onLevelUp,
  preset,
  onFinish,
}: {
  questions: McQuestion[];
  solved: Set<string>;
  onLevelUp?: (n: number) => void;
  /** Desafío: preguntas ya elegidas; al terminar llama a onFinish con los aciertos (y no ofrece otra ronda). */
  preset?: McQuestion[];
  onFinish?: (results: boolean[], questions: McQuestion[]) => void;
}) {
  // La sesión se arma una vez (si no, al acertar cambiaría el orden).
  const [session] = useState(() => preset ?? buildSession(questions, solved, [...QUESTION_TYPES]));
  const [results, setResults] = useState<boolean[]>([]);
  const [i, setI] = useState(0);
  const [done, setDone] = useState<Done | null>(null);
  const [combo, setCombo] = useState(0);
  const [stats, setStats] = useState({ ok: 0, xp: 0 });
  const [round, setRound] = useState(0);

  if (!session.length) return <p className="py-8 text-center text-[#a9bcdb]">Este nodo todavía no tiene preguntas cerradas.</p>;

  const finished = i >= session.length;
  const q = session[Math.min(i, session.length - 1)];

  const grade = (result: AttemptResult, checked: number[] | null = null) => {
    if (done) return;
    const ok = result === "ok" || result === "aceptable" || result === "solido";
    const r = recordCampaignAnswer(q.ext_id, result, preset ? "desafio" : "encuentro", checked);
    setResults((x) => [...x, ok]);
    setDone({ ok, xp: r.xp, mistake: r.mistake });
    setCombo((c) => (ok ? c + 1 : 0));
    setStats((s) => ({ ok: s.ok + Number(ok), xp: s.xp + r.xp }));
    if (r.levelsUp) onLevelUp?.(r.levelsUp);
  };
  const answer = (ok: boolean) => grade(ok ? "ok" : "fail");
  const next = () => {
    setDone(null);
    if (onFinish && i + 1 >= session.length) onFinish(results, session);
    setI((n) => n + 1);
  };

  if (finished && onFinish) return null;
  if (finished) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">Encuentro terminado</p>
        <p className="text-4xl font-bold">
          {stats.ok}/{session.length}
        </p>
        <p className="text-[#c9d7ee]">+{stats.xp} XP · el esfuerzo siempre suma</p>
        <button
          type="button"
          onClick={() => {
            setI(0);
            setResults([]);
            setStats({ ok: 0, xp: 0 });
            setCombo(0);
            setRound((r) => r + 1);
          }}
          className="mt-2 inline-flex h-12 items-center gap-2 rounded-full border border-[#24407a] px-5 font-bold hover:bg-[#1b2f5c]"
        >
          <RotateCcw aria-hidden className="size-4" />
          Otra ronda
        </button>
      </div>
    );
  }

  const key = `${q.ext_id}:${round}`;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#1b2f5c]" role="progressbar" aria-label="Avance del encuentro" aria-valuemin={0} aria-valuemax={session.length} aria-valuenow={i}>
          <div className="h-full rounded-full transition-all" style={{ width: `${(i / session.length) * 100}%`, background: GOLD }} />
        </div>
        <span className="text-sm text-[#a9bcdb] tabular-nums">
          {i + 1}/{session.length}
        </span>
        <span aria-live="polite" className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-bold transition", combo >= 2 ? "bg-[#e7b54a] text-[#0a1530]" : "text-transparent")}>
          <Flame aria-hidden className="size-4" />
          {combo >= 2 ? `Combo ×${combo}` : "."}
        </span>
      </div>

      <div className="rounded-[20px] border border-[#24407a] bg-[#12234a] p-5">
        <p className="mb-1 text-xs font-bold tracking-wide text-[#a9bcdb] uppercase">
          {{ vf: "Verdadero o falso", opcion_multiple: "Opción múltiple", completar: "Completá", ordenar: "Ordená", asociar: "Asociá", oral: "Oral", diferenciales: "Diferenciales" }[q.payload.type]}
          {q.priority === "roja" && <span className="ml-2 text-[#ef7b6c]">· imprescindible</span>}
          {q.bank_question_id && <span className="ml-2 rounded-full bg-[#e7b54a] px-2 py-0.5 text-[10px] text-[#0a1530]">La tomaron · XP doble</span>}
        </p>
        <p className={cn("leading-snug font-semibold", q.payload.type === "oral" ? "text-2xl" : "text-lg")}>{q.payload.enunciado}</p>
        <div className="mt-4">
          {q.payload.type === "vf" && <Vf key={key} p={q.payload} done={done} onAnswer={answer} />}
          {q.payload.type === "opcion_multiple" && <Mc key={key} seed={key} p={q.payload} done={done} onAnswer={answer} />}
          {q.payload.type === "completar" && <Completar key={key} p={q.payload} done={done} onAnswer={answer} />}
          {q.payload.type === "ordenar" && <Ordenar key={key} seed={key} p={q.payload} done={done} onAnswer={answer} />}
          {q.payload.type === "asociar" && <Asociar key={key} seed={key} p={q.payload} done={done} onAnswer={answer} />}
          {q.payload.type === "oral" && <Oral key={key} p={q.payload} done={done} onGrade={grade} />}
          {q.payload.type === "diferenciales" && <Diferenciales key={key} p={q.payload} done={done} onGrade={grade} />}
        </div>
      </div>

      {done && (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-[18px] border p-4" style={{ borderColor: done.ok ? OK : "#b57e14", background: done.ok ? "#0f2a24" : "#2a2210" }}>
          <div className="min-w-0 flex-1">
            <p className="font-bold" style={{ color: done.ok ? "#9be7b8" : "#fbefd3" }}>
              {done.ok ? "¡Bien!" : "Casi: mirá la explicación."} <span className="font-normal text-[#c9d7ee]">+{done.xp} XP</span>
            </p>
            {q.explicacion && <p className="mt-1 text-[15px] text-[#dbe6f7]">{q.explicacion}</p>}
            {done.mistake && (
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#fbefd3]">
                <NotebookPen aria-hidden className="size-4" /> Lo anoté en Errores con lo que faltó.
              </p>
            )}
          </div>
          <button type="button" onClick={next} autoFocus className="h-11 rounded-full px-5 font-bold text-[#0a1530]" style={{ background: GOLD }}>
            {i + 1 < session.length ? "Siguiente" : "Ver resultado"}
          </button>
        </div>
      )}
    </div>
  );
}

type Props<T extends McQuestion["payload"]["type"]> = { p: Payload<T>; done: Done | null; onAnswer: (ok: boolean) => void; seed?: string };

/* ───────────── Verdadero / falso (swipe en el celular) ───────────── */

function Vf({ p, done, onAnswer }: Props<"vf">) {
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const pick = (v: boolean) => onAnswer(v === p.correcta);
  return (
    <div
      className="touch-pan-y select-none"
      onPointerDown={(e) => {
        if (!done && e.pointerType !== "mouse") start.current = e.clientX;
      }}
      onPointerMove={(e) => start.current !== null && setDx(e.clientX - start.current)}
      onPointerUp={() => {
        if (start.current !== null && Math.abs(dx) > 80) pick(dx > 0);
        start.current = null;
        setDx(0);
      }}
      onPointerCancel={() => {
        start.current = null;
        setDx(0);
      }}
      style={{ transform: `translateX(${dx * 0.4}px) rotate(${dx * 0.02}deg)` }}
    >
      <div className="grid grid-cols-2 gap-3">
        {[false, true].map((v) => {
          const right = done && v === p.correcta;
          return (
            <button
              key={String(v)}
              type="button"
              disabled={!!done}
              onClick={() => pick(v)}
              className={cn("h-14 rounded-2xl border-2 text-lg font-bold transition", !done && "hover:bg-[#1b2f5c]")}
              style={{ borderColor: right ? OK : "#24407a", background: right ? "#0f2a24" : undefined }}
            >
              {v ? "Verdadero →" : "← Falso"}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-center text-xs text-[#6f86ad] desk:hidden">En el celular podés deslizar: derecha verdadero, izquierda falso.</p>
    </div>
  );
}

/* ───────────── Opción múltiple ───────────── */

function Mc({ p, done, onAnswer, seed }: Props<"opcion_multiple">) {
  const [order] = useState(() => seededShuffle(p.opciones.map((_, i) => i), seed!));
  const [chosen, setChosen] = useState<number | null>(null);
  return (
    <ul className="flex flex-col gap-2">
      {order.map((idx) => {
        const o = p.opciones[idx];
        const show = !!done && (o.correcta || chosen === idx);
        return (
          <li key={idx}>
            <button
              type="button"
              disabled={!!done}
              onClick={() => {
                setChosen(idx);
                onAnswer(o.correcta);
              }}
              className={cn("flex w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left text-[15px] transition", !done && "hover:bg-[#1b2f5c]")}
              style={{ borderColor: show ? (o.correcta ? OK : BAD) : "#24407a" }}
            >
              {show ? o.correcta ? <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-[#4fc28f]" /> : <X aria-hidden className="mt-0.5 size-5 shrink-0 text-[#ef7b6c]" /> : <span className="mt-1 size-3.5 shrink-0 rounded-full border-2 border-[#4d6390]" />}
              <span className="flex-1">
                {o.texto}
                {done && o.explicacion && <span className="mt-1 block text-[13px] text-[#a9bcdb]">{o.explicacion}</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────── Completar ───────────── */

function Completar({ p, done, onAnswer }: Props<"completar">) {
  const [v, setV] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (v.trim()) onAnswer(gradeCompletar(v, p.respuestas_aceptadas));
      }}
      className="flex flex-col gap-2"
    >
      <div className="flex gap-2">
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          disabled={!!done}
          autoFocus
          aria-label="Tu respuesta"
          className="h-12 min-w-0 flex-1 rounded-xl border border-[#24407a] bg-[#0a1530] px-4 text-[15px] outline-none focus:border-[#93c0ff]"
        />
        <button type="submit" disabled={!!done || !v.trim()} className="h-12 rounded-full bg-[#93c0ff] px-5 font-bold text-[#0a1530] disabled:opacity-50">
          Comprobar
        </button>
      </div>
      {done && (
        <p className="text-sm text-[#c9d7ee]">
          Se acepta: <span className="font-semibold text-[#eef5ff]">{p.respuestas_aceptadas.join(" · ")}</span>
        </p>
      )}
    </form>
  );
}

/* ───────────── Ordenar (arrastrar, también con teclado) ───────────── */

function SortRow({ id, text, n, state }: { id: number; text: string; n: number; state: "ok" | "bad" | null }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: state !== null });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, borderColor: state === "ok" ? OK : state === "bad" ? BAD : "#24407a" }}
      className={cn("flex items-center gap-3 rounded-2xl border-2 bg-[#0e1c3b] p-3 text-[15px]", isDragging && "z-10 shadow-xl")}
    >
      <span className="w-6 text-center font-bold text-[#a9bcdb] tabular-nums">{n}</span>
      <span className="flex-1">{text}</span>
      {state === null && (
        <button type="button" {...attributes} {...listeners} aria-label={`Mover: ${text}`} className="inline-flex size-10 cursor-grab touch-none items-center justify-center rounded-lg hover:bg-[#1b2f5c]">
          <GripVertical aria-hidden className="size-5" />
        </button>
      )}
    </li>
  );
}

function Ordenar({ p, done, onAnswer, seed }: Props<"ordenar">) {
  const [order, setOrder] = useState(() => seededShuffle(p.pasos.map((_, i) => i), seed!));
  const sensors = useSensors(useSensor(PointerSensor), useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const onEnd = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    setOrder((o) => arrayMove(o, o.indexOf(Number(e.active.id)), o.indexOf(Number(e.over!.id))));
  };
  return (
    <div className="flex flex-col gap-3">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onEnd}
        accessibility={{
          screenReaderInstructions: { draggable: "Para mover un paso, apretá espacio, movelo con las flechas y apretá espacio para soltarlo. Escape cancela." },
          announcements: {
            onDragStart: ({ active }) => `Agarraste: ${p.pasos[Number(active.id)]}.`,
            onDragOver: ({ over }) => (over ? `Posición ${order.indexOf(Number(over.id)) + 1}.` : "Fuera de la lista."),
            onDragEnd: ({ over }) => (over ? `Soltaste en la posición ${order.indexOf(Number(over.id)) + 1}.` : "Soltaste fuera de la lista."),
            onDragCancel: () => "Movimiento cancelado.",
          },
        }}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ol className="flex flex-col gap-2">
            {order.map((idx, pos) => (
              <SortRow key={idx} id={idx} n={pos + 1} text={p.pasos[idx]} state={done ? (idx === pos ? "ok" : "bad") : null} />
            ))}
          </ol>
        </SortableContext>
      </DndContext>
      {!done ? (
        <button type="button" onClick={() => onAnswer(gradeOrdenar(order))} className="h-12 self-start rounded-full bg-[#93c0ff] px-5 font-bold text-[#0a1530]">
          Comprobar
        </button>
      ) : (
        !done.ok && (
          <p className="text-sm text-[#c9d7ee]">
            Orden correcto: <span className="text-[#eef5ff]">{p.pasos.join(" → ")}</span>
          </p>
        )
      )}
    </div>
  );
}

/* ───────────── Asociar (tocar uno de cada lado) ───────────── */

const PAIR_COLORS = ["#93c0ff", "#f3d27a", "#c7a6ff", "#7fe0c8", "#ffb38a", "#f59ac0"];

function Asociar({ p, done, onAnswer, seed }: Props<"asociar">) {
  const [right] = useState(() => seededShuffle(p.pares.map((_, i) => i), seed!));
  const [picks, setPicks] = useState<Array<number | null>>(() => p.pares.map(() => null));
  const [left, setLeft] = useState<number | null>(0);
  const pairOf = (r: number) => picks.indexOf(r);
  const choose = (r: number) => {
    if (done || left === null) return;
    const next = picks.map((v) => (v === r ? null : v));
    next[left] = r;
    setPicks(next);
    const free = next.findIndex((v) => v === null);
    setLeft(free >= 0 ? free : null);
  };
  const complete = picks.every((v) => v !== null);
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13px] text-[#a9bcdb]">Tocá un elemento de la izquierda y después su pareja de la derecha.</p>
      <div className="grid grid-cols-2 gap-3">
        <ul className="flex flex-col gap-2">
          {p.pares.map(([a], i) => {
            const color = picks[i] !== null ? PAIR_COLORS[i % PAIR_COLORS.length] : undefined;
            return (
              <li key={i}>
                <button
                  type="button"
                  disabled={!!done}
                  onClick={() => setLeft(i)}
                  aria-pressed={left === i}
                  className={cn("w-full rounded-2xl border-2 p-3 text-left text-[15px]", left === i && !done && "ring-2 ring-[#93c0ff]")}
                  style={{ borderColor: done ? (picks[i] === i ? OK : BAD) : (color ?? "#24407a") }}
                >
                  {a}
                </button>
              </li>
            );
          })}
        </ul>
        <ul className="flex flex-col gap-2">
          {right.map((r) => {
            const owner = pairOf(r);
            const color = owner >= 0 ? PAIR_COLORS[owner % PAIR_COLORS.length] : undefined;
            return (
              <li key={r}>
                <button type="button" disabled={!!done} onClick={() => choose(r)} className="w-full rounded-2xl border-2 p-3 text-left text-[15px]" style={{ borderColor: color ?? "#24407a" }}>
                  {p.pares[r][1]}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {!done ? (
        <button type="button" disabled={!complete} onClick={() => onAnswer(gradeAsociar(picks))} className="h-12 self-start rounded-full bg-[#93c0ff] px-5 font-bold text-[#0a1530] disabled:opacity-50">
          Comprobar
        </button>
      ) : (
        !done.ok && (
          <ul className="text-sm text-[#c9d7ee]">
            {p.pares.map(([a, b], i) => (
              <li key={i}>
                {a} ↔ <span className="text-[#eef5ff]">{b}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

/* ───────────── Oral: en voz alta, checklist y autoevaluación ───────────── */

const GRADES: Array<["flojo" | "aceptable" | "solido", string]> = [
  ["flojo", "Flojo"],
  ["aceptable", "Aceptable"],
  ["solido", "Sólido"],
];

function Oral({ p, done, onGrade }: { p: Payload<"oral">; done: Done | null; onGrade: (r: AttemptResult, checked: number[]) => void }) {
  const [shown, setShown] = useState(false);
  const [checked, setChecked] = useState<number[]>([]);
  const [secs, setSecs] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => void (timer.current && clearInterval(timer.current)), []);
  const toggleTimer = () => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
      setSecs(null);
      return;
    }
    setSecs(120);
    timer.current = setInterval(() => setSecs((s) => (s && s > 1 ? s - 1 : (clearInterval(timer.current!), (timer.current = null), 0))), 1000);
  };
  const suggested = p.puntos_clave.length ? suggestOral(checked.length, p.puntos_clave.length) : null;

  if (!shown) {
    return (
      <div className="flex flex-col gap-3">
        <p className="inline-flex items-center gap-2 text-[15px] text-[#c9d7ee]">
          <Mic aria-hidden className="size-5 text-[#e7b54a]" /> Respondé en voz alta, como frente a la mesa: definición → mecanismo → consecuencia → conducta.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={toggleTimer} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#24407a] px-4 text-sm font-bold hover:bg-[#1b2f5c]">
            <Timer aria-hidden className="size-4" />
            {secs === null ? "Cronómetro 2 min" : secs > 0 ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")} · parar` : "¡Tiempo!"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (timer.current) clearInterval(timer.current);
              setShown(true);
            }}
            className="h-11 rounded-full bg-[#93c0ff] px-5 font-bold text-[#0a1530]"
          >
            Mostrar respuesta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-[#0e1c3b] p-4">
        <p className="mb-1 text-xs font-bold tracking-wide text-[#a9bcdb] uppercase">Respuesta modelo</p>
        <p className="text-[15px] leading-relaxed whitespace-pre-line text-[#dbe6f7]">{p.respuesta_modelo}</p>
      </div>
      {p.puntos_clave.length > 0 && (
        <fieldset disabled={!!done}>
          <legend className="mb-2 text-sm font-bold text-[#eef5ff]">Tildá lo que dijiste</legend>
          <ul className="flex flex-col gap-2">
            {p.puntos_clave.map((k, i) => (
              <li key={i}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#24407a] p-3 text-[15px] has-checked:border-[#4fc28f] has-checked:bg-[#0f2a24]">
                  <input type="checkbox" checked={checked.includes(i)} onChange={(e) => setChecked((c) => (e.target.checked ? [...c, i] : c.filter((x) => x !== i)))} className="mt-1 size-4 accent-[#4fc28f]" />
                  {k}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}
      {!done && (
        <div>
          <p className="mb-2 text-sm text-[#c9d7ee]">¿Cómo te salió?{suggested && " Te sugiero según lo que tildaste; podés cambiarlo."}</p>
          <div className="grid grid-cols-3 gap-2">
            {GRADES.map(([g, label]) => (
              <button
                key={g}
                type="button"
                onClick={() => onGrade(g, checked)}
                className={cn("h-14 rounded-2xl border-2 font-bold hover:bg-[#1b2f5c]", suggested === g ? "border-[#e7b54a] text-[#f3d27a]" : "border-[#24407a]")}
              >
                {label}
                {suggested === g && <span className="block text-[11px] font-normal">sugerido</span>}
              </button>
            ))}
          </div>
        </div>
      )}
      {done && p.repregunta && (
        <div className="rounded-2xl border-2 border-dashed border-[#e7b54a] p-4">
          <p className="text-xs font-bold tracking-wide text-[#e7b54a] uppercase">El tribunal repregunta…</p>
          <p className="mt-1 text-lg font-semibold">{p.repregunta}</p>
          <p className="mt-1 text-[13px] text-[#a9bcdb]">Respondela en voz alta antes de seguir.</p>
        </div>
      )}
    </div>
  );
}

/* ───────────── Diferenciales: hasta 3 hipótesis y después las esperadas ───────────── */

function Diferenciales({ p, done, onGrade }: { p: Payload<"diferenciales">; done: Done | null; onGrade: (r: AttemptResult, checked: number[]) => void }) {
  const [hyp, setHyp] = useState(["", "", ""]);
  const [shown, setShown] = useState(false);
  const [hits, setHits] = useState<number[]>([]);
  const reveal = () => {
    // Pretilda las esperadas que se parecen a lo que escribió (se puede corregir).
    const words = hyp.map(loose).filter(Boolean);
    setHits(p.esperados.map((e, i) => (words.some((w) => loose(e).includes(w) || w.includes(loose(e).split(" ")[0])) ? i : -1)).filter((i) => i >= 0));
    setShown(true);
  };
  const need = Math.min(2, p.esperados.length);
  return (
    <div className="flex flex-col gap-3">
      {hyp.map((h, i) => (
        <input
          key={i}
          value={h}
          disabled={shown}
          onChange={(e) => setHyp((x) => x.map((v, j) => (j === i ? e.target.value : v)))}
          aria-label={`Hipótesis ${i + 1}`}
          placeholder={`Hipótesis ${i + 1}`}
          className="h-12 rounded-xl border border-[#24407a] bg-[#0a1530] px-4 text-[15px] outline-none focus:border-[#93c0ff] disabled:opacity-70"
        />
      ))}
      {!shown ? (
        <button type="button" onClick={reveal} disabled={!hyp.some((h) => h.trim())} className="h-12 self-start rounded-full bg-[#93c0ff] px-5 font-bold text-[#0a1530] disabled:opacity-50">
          Ver las esperadas
        </button>
      ) : (
        <>
          <fieldset disabled={!!done}>
            <legend className="mb-2 text-sm font-bold">Marcá las que pensaste</legend>
            <ul className="flex flex-col gap-2">
              {p.esperados.map((e, i) => (
                <li key={i}>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#24407a] p-3 text-[15px] has-checked:border-[#4fc28f] has-checked:bg-[#0f2a24]">
                    <input type="checkbox" checked={hits.includes(i)} onChange={(ev) => setHits((c) => (ev.target.checked ? [...c, i] : c.filter((x) => x !== i)))} className="size-4 accent-[#4fc28f]" />
                    {e}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
          {!done && (
            <button type="button" onClick={() => onGrade(hits.length >= need ? "ok" : "fail", hits)} className="h-12 self-start rounded-full px-5 font-bold text-[#0a1530]" style={{ background: GOLD }}>
              Listo ({hits.length}/{p.esperados.length})
            </button>
          )}
        </>
      )}
    </div>
  );
}
