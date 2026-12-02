"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/** Contenedor principal. MediQuest (inicio, misiones y repaso) usa todo el ancho con 40 px a cada lado; el resto, el ancho de lectura. */
export function MainFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const wide = path === "/casos" || path.startsWith("/casos/mision") || path.startsWith("/casos/repaso") || path.startsWith("/campaign");
  return <main className={cn("px-4 pb-32 desk:px-10 desk:pb-16", !wide && "mx-auto max-w-6xl")}>{children}</main>;
}
