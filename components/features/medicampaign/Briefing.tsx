"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { Check, ClipboardCopy, FileUp, Sparkles } from "lucide-react";
import { DarkPanel, GameShell } from "@/components/features/mediquest/ui";
import { useToast } from "@/components/ui/Toast";
import { suggestBankMatches, type BankMatch } from "@/lib/medicampaign/bank";
import { chatgptData, importedParts, parseImport, previewImport, type ImportPreview, type ParseResult } from "@/lib/medicampaign/briefing";
import { today } from "@/lib/medicampaign/calendar";
import { SEED, seedNode, seedWeek } from "@/lib/medicampaign/seed";
import { FACET_LABEL, type Facet } from "@/lib/medicampaign/types";
import { applyCampaignImport, campaignOf } from "@/lib/mock/actions/medicampaign";
import { CONTEXT_PROMPT, weekPrompt } from "@/lib/medicampaign/prompts";
import { useDB } from "@/lib/mock/store";
import { Fold } from "@/components/ui/Fold";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { GOLD } from "./nodes";
import { PlayerFooter } from "./PlayerFooter";

const DOT = { roja: "#ef7b6c", amarilla: "#f0c24b", verde: "#4fc28f" } as const;
const fmt = (iso: string, p: string) => format(parseISO(iso), p, { locale: es });

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">{children}</h2>;
}

export function Briefing({ num: numProp }: { num?: number }) {
  const db = useDB();
  const isDesk = useMediaQuery(DESKTOP_QUERY);
  const toast = useToast();
  const router = useRouter();
  const state = campaignOf(db);
  const [now] = useState(() => new Date());
  const t = today(now);
  const num = numProp ?? t.week?.num ?? Math.max(1, t.lastStarted);
  const week = seedWeek(num)!;
  const phase = SEED.phases.find((p) => p.num === week.phase_num)!;
  const parts = importedParts(state, num);
  const bundled = [...new Set(state.imports.filter((i) => i.week_num === num && i.bundle && i.status === "aplicado").map((i) => i.part))].sort((a, b) => a - b);

  const [text, setText] = useState("");
  const [parsed, setParsed] = useState<ParseResult | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [updateFichas, setUpdateFichas] = useState(false);
  const [createUnknown, setCreateUnknown] = useState(false);
  const preview: ImportPreview | null = parsed?.ok ? previewImport(state, parsed.data) : null;
  // Preguntas reales del banco que parecen de estos nodos: vienen tildadas, se destildan las que no van.
  const [skipBank, setSkipBank] = useState<Set<string>>(new Set());
  const matches: BankMatch[] = parsed?.ok
    ? suggestBankMatches(
        db?.exam_questions ?? [],
        parsed.data.nodos.map((n) => ({ slug: n.slug, title: n.tipo === "habilidad" ? n.titulo : (seedNode(n.slug)?.title ?? n.titulo ?? n.slug) })),
        new Set(state.questions.map((q) => q.bank_question_id).filter((x): x is string => !!x)),
      )
    : [];
  const matchKey = (m: BankMatch) => `${m.bankId}|${m.node}`;

  const copy = async (key: string, value: string, message: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      toast({ message });
    } catch {
      toast({ message: "No se pudo copiar: el navegador no dio permiso." });
    }
  };
  const done = (n: number) => parts.some((p) => p.part === n);

  const loadFile = async (f: File | undefined) => {
    if (!f) return;
    const s = await f.text();
    setText(s);
    setParsed(parseImport(s));
  };

  const confirm = () => {
    if (!parsed?.ok) return;
    const { briefingPoints, report } = applyCampaignImport(parsed.data, parsed.raw, { updateFichas, createUnknown, bank: matches.filter((m) => !skipBank.has(matchKey(m))) });
    toast({ message: `Importaste la parte ${report.part}: ${report.nodesNew.length} nodos nuevos y ${report.questionsNew} preguntas.${briefingPoints ? " +3 puntos por el briefing." : ""}` });
    setText("");
    setParsed(null);
    if (parsed.data.parte.numero >= parsed.data.parte.total) router.push(`/campaign/semana/${parsed.data.semana.numero}`);
  };

  return (
    <GameShell className="flex flex-col gap-4">
      <header className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-[0.16em] text-[#e7b54a] uppercase">
            Briefing de campaña · Semana {num} · Fase {phase.num} · {phase.name}
          </p>
          <h1 className="mt-1 text-2xl leading-tight font-bold desk:text-3xl">
            {week.eje_codes.length ? `${week.eje_codes.join(" + ")} · ` : ""}
            {week.title}
          </h1>
          <p className="mt-0.5 text-sm text-[#a9bcdb]">
            {fmt(week.date_from, "d 'de' MMMM")} al {fmt(week.date_to, "d 'de' MMMM")} · prioridad {week.priority}
          </p>
        </div>
        <Link href={`/campaign/semana/${num}`} className="inline-flex h-11 items-center rounded-full border border-[#24407a] bg-[#12234a] px-4 text-sm font-bold hover:bg-[#1b2f5c]">
          Ver el árbol
        </Link>
      </header>

      <div className="grid gap-4 wide:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        {isDesk ? (
          <div className="flex flex-col gap-4">
          <DarkPanel label="Temas troncales">
            <Title>Temas troncales</Title>
            <ul className="flex flex-col gap-2">
              {week.troncales.map((tr, i) => (
                <li key={i} className="flex gap-2.5 text-[15px] text-[#dbe6f7]">
                  <span aria-hidden className="mt-1.5 size-3 shrink-0 rotate-45 rounded-[2px]" style={{ background: DOT[tr.prioridad] }} />
                  <span>
                    <span className="sr-only">{tr.prioridad}: </span>
                    {tr.texto}
                  </span>
                </li>
              ))}
            </ul>
          </DarkPanel>
          <div className="grid gap-4 desk:grid-cols-2">
            <DarkPanel label="Patologías">
              <Title>Patologías</Title>
              <ul className="flex flex-col gap-1.5 text-[15px]">
                {week.patologias.map((s) => (
                  <li key={s}>
                    {seedNode(s)?.title ?? s}
                    {seedNode(s)?.level && <span className="ml-1.5 text-xs text-[#a9bcdb]">N{seedNode(s)!.level}</span>}
                  </li>
                ))}
              </ul>
            </DarkPanel>
            <DarkPanel label="Materias activas">
              <Title>Materias activas</Title>
              <p className="text-[15px] text-[#dbe6f7]">{week.materias_activas.join(" · ")}</p>
            </DarkPanel>
          </div>
          <DarkPanel label="Plantilla DFDCT">
            <Title>Plantilla DFDCT de la semana</Title>
            <p className="text-[15px] text-[#dbe6f7]">{week.dfdct_example}</p>
          </DarkPanel>
          <DarkPanel label="Misión secundaria" className="border-[#e7b54a]/50">
            <Title>Misión secundaria · Tip ForHer</Title>
            <p className="text-[15px] text-[#dbe6f7]">{week.tip}</p>
          </DarkPanel>
          </div>
        ) : (
          <Fold tone="dark" title="Lo que entra esta semana" sub="Temas troncales, patologías, materias, plantilla y misión secundaria">
            <div className="flex flex-col gap-3">
          <DarkPanel label="Temas troncales">
            <Title>Temas troncales</Title>
            <ul className="flex flex-col gap-2">
              {week.troncales.map((tr, i) => (
                <li key={i} className="flex gap-2.5 text-[15px] text-[#dbe6f7]">
                  <span aria-hidden className="mt-1.5 size-3 shrink-0 rotate-45 rounded-[2px]" style={{ background: DOT[tr.prioridad] }} />
                  <span>
                    <span className="sr-only">{tr.prioridad}: </span>
                    {tr.texto}
                  </span>
                </li>
              ))}
            </ul>
          </DarkPanel>
          <div className="grid gap-4 desk:grid-cols-2">
            <DarkPanel label="Patologías">
              <Title>Patologías</Title>
              <ul className="flex flex-col gap-1.5 text-[15px]">
                {week.patologias.map((s) => (
                  <li key={s}>
                    {seedNode(s)?.title ?? s}
                    {seedNode(s)?.level && <span className="ml-1.5 text-xs text-[#a9bcdb]">N{seedNode(s)!.level}</span>}
                  </li>
                ))}
              </ul>
            </DarkPanel>
            <DarkPanel label="Materias activas">
              <Title>Materias activas</Title>
              <p className="text-[15px] text-[#dbe6f7]">{week.materias_activas.join(" · ")}</p>
            </DarkPanel>
          </div>
          <DarkPanel label="Plantilla DFDCT">
            <Title>Plantilla DFDCT de la semana</Title>
            <p className="text-[15px] text-[#dbe6f7]">{week.dfdct_example}</p>
          </DarkPanel>
          <DarkPanel label="Misión secundaria" className="border-[#e7b54a]/50">
            <Title>Misión secundaria · Tip ForHer</Title>
            <p className="text-[15px] text-[#dbe6f7]">{week.tip}</p>
          </DarkPanel>
            </div>
          </Fold>
        )}

        <div className="flex flex-col gap-4">
          <DarkPanel label="Contenido de la semana">
            <Title>1 · Pedile el contenido a la IA</Title>
            <p className="text-sm text-[#c9d7ee]">Sirve con ChatGPT, Claude, Gemini u otra. Abrí un chat nuevo, pegá primero el prompt de contexto y después cada parte, de a una. Cada parte ya lleva los datos de la semana adentro.</p>
            <button
              type="button"
              onClick={() => copy("contexto", CONTEXT_PROMPT, "Prompt de contexto copiado. Pegalo al empezar el chat: la IA tiene que contestar «Listo».")}
              className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#e7b54a] px-5 font-bold text-[#f3d27a] hover:bg-[#1b2f5c]"
            >
              {copied === "contexto" ? <Check aria-hidden className="size-5" /> : <ClipboardCopy aria-hidden className="size-5" />}
              Copiar prompt de contexto
            </button>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {([1, 2, 3] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => copy(`parte-${n}`, weekPrompt(chatgptData(state, num), n), `Parte ${n} copiada. Pegala en el chat y después importá la respuesta acá abajo.`)}
                  className="inline-flex h-auto min-h-12 flex-col items-center justify-center rounded-2xl px-3 py-2 text-center font-bold text-[#0a1530]"
                  style={{ background: GOLD }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {copied === `parte-${n}` ? <Check aria-hidden className="size-4" /> : <ClipboardCopy aria-hidden className="size-4" />}
                    Parte {n}
                  </span>
                  <span className="text-xs font-semibold">
                    {["Bases", "Clínica y Terapéutica", "Comunitaria e integración"][n - 1]}
                    {done(n) ? " · importada" : ""}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => copy("datos", chatgptData(state, num), "Datos copiados. Van en [DATOS DE LA SEMANA].")}
              className="mt-3 text-sm font-semibold text-[#93c0ff] underline underline-offset-4"
            >
              {copied === "datos" ? "Datos copiados" : "Copiar solo los datos de la semana"}
            </button>
            <p className="mt-2 text-[13px] text-[#a9bcdb]">
              Si la respuesta trae «faltan» con algo adentro, escribile SEGUÍ e importá también esa. Si la app marca errores, mandale CORREGÍ: y pegale los errores.
            </p>
          </DarkPanel>

          <DarkPanel label="Importar contenido">
            <Title>2 · Importar contenido</Title>
            {bundled.length > 0 ? (
              <p className="mb-2 text-sm text-[#9be7b8]">
                Esta semana ya viene incluida en la app ({bundled.map((p) => `parte ${p}`).join(", ")}): se carga sola en todos tus dispositivos y anda sin internet. Pegar o subir un JSON acá es opcional.
              </p>
            ) : (
              parts.length > 0 && (
                <p className="mb-2 text-sm text-[#9be7b8]">
                  Ya importaste: {parts.map((p) => `parte ${p.part} de ${p.total}`).join(", ")}.
                </p>
              )
            )}
            <label htmlFor="mc-json" className="text-sm text-[#c9d7ee]">
              Pegá la respuesta de la IA (aunque traiga texto o ```json alrededor):
            </label>
            <textarea
              id="mc-json"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setParsed(null);
              }}
              rows={8}
              spellCheck={false}
              className="mt-2 w-full rounded-xl border border-[#24407a] bg-[#0a1530] p-3 font-mono text-[13px] text-[#eef5ff] outline-none focus:border-[#93c0ff]"
              placeholder='{ "version": 2, "parte": { … }, "semana": { … }, "nodos": [ … ] }'
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" disabled={!text.trim()} onClick={() => setParsed(parseImport(text))} className="h-11 rounded-full bg-[#93c0ff] px-5 font-bold text-[#0a1530] disabled:opacity-50">
                Revisar
              </button>
              <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#24407a] px-4 text-sm font-bold hover:bg-[#1b2f5c]">
                <FileUp aria-hidden className="size-4" />
                Subir .json
                {/* Sin filtro de tipo: en Android el filtro deja los .json en gris. */}
                <input type="file" className="sr-only" onChange={(e) => (loadFile(e.target.files?.[0]), (e.target.value = ""))} />
              </label>
            </div>

            {parsed && !parsed.ok && (
              <div role="alert" className="mt-3 rounded-xl border border-[#b57e14] bg-[#2a2210] p-3 text-sm text-[#fbefd3]">
                <p className="font-bold">El JSON tiene problemas:</p>
                <ul className="mt-1 list-disc pl-5">
                  {parsed.errors.map((e, i) => (
                    <li key={i} className="break-words">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {preview && matches.length > 0 && (
              <fieldset className="mt-4 rounded-xl border border-[#e7b54a]/60 bg-[#0e1c3b] p-4 text-sm">
                <legend className="px-1 font-bold text-[#f3d27a]">La tomaron: preguntas de tu banco que parecen de estos nodos</legend>
                <p className="mb-2 text-[#a9bcdb]">Se suman como orales del nodo y valen XP doble. Destildá las que no van.</p>
                <ul className="flex flex-col gap-2">
                  {matches.map((m) => (
                    <li key={matchKey(m)}>
                      <label className="flex cursor-pointer items-start gap-2 text-[#dbe6f7]">
                        <input
                          type="checkbox"
                          checked={!skipBank.has(matchKey(m))}
                          onChange={(e) => setSkipBank((s0) => {
                            const s1 = new Set(s0);
                            if (e.target.checked) s1.delete(matchKey(m));
                            else s1.add(matchKey(m));
                            return s1;
                          })}
                          className="mt-1 size-4 accent-[#e7b54a]"
                        />
                        <span>
                          {m.text} <span className="text-[#a9bcdb]">→ {seedNode(m.node)?.title ?? m.node}</span>
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            )}
            {preview && <Preview p={preview} updateFichas={updateFichas} setUpdateFichas={setUpdateFichas} createUnknown={createUnknown} setCreateUnknown={setCreateUnknown} onConfirm={confirm} />}
          </DarkPanel>
        </div>
      </div>

      <PlayerFooter player={state.player} />
    </GameShell>
  );
}

function Preview(props: { p: ImportPreview; updateFichas: boolean; setUpdateFichas: (v: boolean) => void; createUnknown: boolean; setCreateUnknown: (v: boolean) => void; onConfirm: () => void }) {
  const { p } = props;
  const facets = Object.entries(p.byFacet) as Array<[Facet | "sin faceta", number]>;
  return (
    <section aria-label="Vista previa" className="mt-4 flex flex-col gap-3 rounded-xl border border-[#24407a] bg-[#0e1c3b] p-4 text-sm">
      <p className="font-bold text-[#eef5ff]">
        <Sparkles aria-hidden className="mr-1.5 inline size-4 text-[#e7b54a]" />
        Semana {p.week} · parte {p.part}
      </p>
      <ul className="grid grid-cols-2 gap-2 desk:grid-cols-4">
        {[
          ["Nodos nuevos", p.nodesNew.length],
          ["Se fusionan", p.nodesMerged.length],
          ["Preguntas nuevas", p.questionsNew],
          ["Ya estaban", p.questionsSkipped],
        ].map(([k, v]) => (
          <li key={k} className="rounded-lg bg-[#12234a] p-2 text-center">
            <p className="text-xl font-bold text-[#f3d27a] tabular-nums">{v}</p>
            <p className="text-xs text-[#a9bcdb]">{k}</p>
          </li>
        ))}
      </ul>
      {Object.keys(p.byTrunk).length > 0 && (
        <p className="text-[#c9d7ee]">
          <span className="font-semibold text-[#eef5ff]">Por materia:</span>{" "}
          {Object.entries(p.byTrunk)
            .map(([k, v]) => `${k} ${v}`)
            .join(" · ")}
        </p>
      )}
      {facets.length > 0 && (
        <p className="text-[#c9d7ee]">
          <span className="font-semibold text-[#eef5ff]">Por faceta DFDCT:</span> {facets.map(([k, v]) => `${k === "sin faceta" ? "sin faceta" : FACET_LABEL[k]} ${v}`).join(" · ")}
        </p>
      )}
      {p.warnings.length > 0 && (
        <ul className="list-disc pl-5 text-[#fbefd3]">
          {p.warnings.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      )}
      {p.unknownPatologias.length > 0 && (
        <label className="flex items-start gap-2 text-[#fbefd3]">
          <input type="checkbox" checked={props.createUnknown} onChange={(e) => props.setCreateUnknown(e.target.checked)} className="mt-1 size-4 accent-[#e7b54a]" />
          <span>No reconozco estas patologías: {p.unknownPatologias.join(", ")}. Crearlas como nivel 3 (si no, se ignoran).</span>
        </label>
      )}
      {p.fichasChanged.length > 0 && (
        <label className="flex items-start gap-2 text-[#c9d7ee]">
          <input type="checkbox" checked={props.updateFichas} onChange={(e) => props.setUpdateFichas(e.target.checked)} className="mt-1 size-4 accent-[#e7b54a]" />
          <span>Actualizar la ficha de {p.fichasChanged.length} habilidades que ya tenías ({p.fichasChanged.join(", ")}).</span>
        </label>
      )}
      <button type="button" onClick={props.onConfirm} className="h-12 rounded-full font-bold text-[#0a1530]" style={{ background: GOLD }}>
        Confirmar e importar
      </button>
    </section>
  );
}
