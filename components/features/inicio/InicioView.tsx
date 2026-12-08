"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextField } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { saveCarrera } from "@/lib/mock/actions/programa";
import { useDB } from "@/lib/mock/store";
import { CARRERA } from "@/lib/programa/carrera";
import { YEAR_LABEL } from "@/lib/programa/materias";
import { APP } from "@/lib/perfil";

type Paso = "aprobadas" | "rinde";

/** Inicio del modo general: qué materias aprobaste y cuáles estás preparando. Se puede volver a cambiar desde Ajustes. */
export function InicioView() {
  const db = useDB();
  if (!db) return null;
  return <Inicio key={db.profile.carrera ? "editar" : "nuevo"} inicial={db.profile.carrera} examDate={db.profile.exam_date} />;
}

function Inicio({ inicial, examDate }: { inicial?: { aprobadas: string[]; rinde: string[] }; examDate: string | null }) {
  const router = useRouter();
  const toast = useToast();
  const [paso, setPaso] = useState<Paso>("aprobadas");
  const [aprobadas, setAprobadas] = useState<Set<string>>(new Set(inicial?.aprobadas));
  const [rinde, setRinde] = useState<Set<string>>(new Set(inicial?.rinde));
  const [fecha, setFecha] = useState(examDate ?? "");

  const toggle = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  };

  function guardar() {
    const r = saveCarrera([...aprobadas], [...rinde], fecha || null);
    toast({ message: r.rinde.length ? `Listo: armé todo para ${r.rinde.length === 1 ? "tu materia" : `tus ${r.rinde.length} materias`}.` : "Listo. Cuando sepas qué rendís, marcalo desde Ajustes." });
    router.push("/hoy");
  }

  const pendientes = CARRERA.map(({ year, items }) => ({ year, items: items.filter((i) => !aprobadas.has(i.id)) })).filter((y) => y.items.length > 0);

  return (
    <>
      <PageHeader kicker={`Empezá en ${APP.name}`} title={paso === "aprobadas" ? "¿Qué materias ya aprobaste?" : "¿Qué estás rindiendo?"} />
      <div className="flex flex-col gap-6 pb-10">
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
          {paso === "aprobadas"
            ? "Marcá las que ya tenés aprobadas. Con eso te armamos el programa, los casos y el juego a tu medida. Si recién empezás, seguí sin marcar nada."
            : "Elegí las materias que estás preparando ahora. Lo que aparece en Hoy, en el Programa y en los casos va a girar alrededor de estas."}
        </p>

        {paso === "aprobadas"
          ? CARRERA.map(({ year, items }) => {
              const todas = items.every((i) => aprobadas.has(i.id));
              return (
                <Anio key={year} titulo={YEAR_LABEL[year]} accion={{ label: todas ? "Desmarcar el año" : "Marcar todo el año", onClick: () => setAprobadas((s) => { const n = new Set(s); for (const i of items) if (todas) n.delete(i.id); else n.add(i.id); return n; }) }}>
                  {items.map((i) => (
                    <Opcion key={i.id} label={i.name} on={aprobadas.has(i.id)} onClick={() => setAprobadas((s) => toggle(s, i.id))} />
                  ))}
                </Anio>
              );
            })
          : pendientes.map(({ year, items }) => (
              <Anio key={year} titulo={YEAR_LABEL[year]}>
                {items.map((i) => (
                  <Opcion key={i.id} label={i.name} on={rinde.has(i.id)} onClick={() => setRinde((s) => toggle(s, i.id))} nota={i.materia ? undefined : "sin contenido todavía"} />
                ))}
              </Anio>
            ))}

        {paso === "rinde" && (
          <Card className="max-w-sm">
            <TextField label="¿Cuándo rendís? (opcional)" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} hint="Si no lo sabés, dejalo vacío." />
          </Card>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {paso === "aprobadas" ? (
            <Button variant="primary" onClick={() => { setRinde((s) => new Set([...s].filter((id) => !aprobadas.has(id)))); setPaso("rinde"); window.scrollTo(0, 0); }}>
              Seguir · {aprobadas.size} {aprobadas.size === 1 ? "aprobada" : "aprobadas"}
            </Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setPaso("aprobadas")}>
                Volver
              </Button>
              <Button variant="primary" onClick={guardar}>
                Armar mi programa{rinde.size ? ` · ${rinde.size} ${rinde.size === 1 ? "materia" : "materias"}` : ""}
              </Button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Anio({ titulo, accion, children }: { titulo: string; accion?: { label: string; onClick: () => void }; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{titulo}</h2>
        {accion && (
          <button type="button" onClick={accion.onClick} className="min-h-11 text-sm font-semibold text-accent hover:underline">
            {accion.label}
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </section>
  );
}

function Opcion({ label, on, onClick, nota }: { label: string; on: boolean; onClick: () => void; nota?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-btn border px-3.5 text-sm font-semibold transition-colors",
        on ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface text-ink hover:bg-sunken",
      )}
    >
      {on && <Check aria-hidden className="size-4" />}
      {label}
      {nota && <span className={cn("text-xs font-normal", on ? "opacity-80" : "text-muted")}>({nota})</span>}
    </button>
  );
}
