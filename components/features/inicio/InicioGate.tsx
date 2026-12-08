"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDB } from "@/lib/mock/store";
import { IS_GENERAL } from "@/lib/perfil";

/** Modo general: quien todavía no eligió sus materias va primero al inicio. */
export function InicioGate() {
  const db = useDB();
  const pathname = usePathname();
  const router = useRouter();
  const pendiente = IS_GENERAL && db !== null && !db.profile.carrera && pathname !== "/inicio";
  useEffect(() => {
    if (pendiente) router.replace("/inicio");
  }, [pendiente, router]);
  return null;
}
