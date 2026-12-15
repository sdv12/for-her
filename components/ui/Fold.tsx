"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

type Props = {
  title: React.ReactNode;
  /** Bajada corta debajo del título. */
  sub?: React.ReactNode;
  /** Dato a la derecha del título en la compu (en el celular va debajo, recortado). */
  aside?: React.ReactNode;
  /** Número que se muestra en el acordeón cerrado (cuántos elementos tiene). */
  count?: number;
  id?: string;
  children: React.ReactNode;
  className?: string;
  headingClassName?: string;
  /** En el celular: arranca abierta. */
  defaultOpen?: boolean;
  /** "dark" y "white": dentro de las pantallas de juego (MediQuest, campaña), que tienen colores propios. */
  tone?: "light" | "dark" | "white";
};

/**
 * Sección que en el celular se pliega (acordeón, cerrada por defecto) para que la página no sea un scroll eterno,
 * y en la compu se muestra abierta como siempre.
 */
export function Fold({ title, sub, aside, count, id, children, className, headingClassName = "text-xl font-semibold", defaultOpen = false, tone = "light" }: Props) {
  const isDesk = useMediaQuery(DESKTOP_QUERY);
  if (isDesk)
    return (
      <section aria-labelledby={id} className={cn("flex flex-col gap-3", className)}>
        {(sub || aside) ? (
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id={id} className={headingClassName}>
                {title}
              </h2>
              {sub && <p className="text-sm text-muted">{sub}</p>}
            </div>
            {aside && <div className="text-xs text-muted">{aside}</div>}
          </div>
        ) : (
          <h2 id={id} className={headingClassName}>
            {title}
          </h2>
        )}
        {children}
      </section>
    );
  const dark = tone === "dark";
  return (
    <details
      open={defaultOpen || undefined}
      className={cn(
        "group min-w-0 rounded-[18px] border",
        dark ? "border-[#24407a] bg-[#12234a] text-[#eef5ff]" : tone === "white" ? "border-transparent bg-[#ffffff] text-[#0e1c33]" : "border-line bg-surface",
        className,
      )}
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <h2 id={id} className="text-base leading-snug font-semibold">
            {title}
          </h2>
          {(sub || aside) && <p className={cn("line-clamp-1 text-xs", dark ? "text-[#a9bcdb]" : tone === "white" ? "text-[#4a5f7e]" : "text-muted")}>{sub ?? aside}</p>}
        </span>
        {count !== undefined && <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums", dark ? "bg-[#1b2f5c]" : tone === "white" ? "bg-[#e3ebfb]" : "bg-sunken")}>{count}</span>}
        <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className={cn("flex min-w-0 flex-col gap-3 border-t p-3", dark ? "border-[#24407a]" : tone === "white" ? "border-[#e3e9f3]" : "border-line")}>
        {sub && aside && <p className={cn("text-xs", dark ? "text-[#a9bcdb]" : "text-muted")}>{aside}</p>}
        {children}
      </div>
    </details>
  );
}
