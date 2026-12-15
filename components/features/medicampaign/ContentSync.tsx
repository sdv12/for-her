"use client";

import { useEffect } from "react";
import { useToast } from "@/components/ui/Toast";
import { syncCampaignContent } from "@/lib/mock/actions/medicampaign";
import { useDB } from "@/lib/mock/store";

let started = false;

/** Al abrir la app aplica el contenido de campaña incluido (public/contenido/campaign) que falte. Una vez por sesión. */
export function ContentSync() {
  const db = useDB();
  const toast = useToast();
  const ready = db !== null;
  useEffect(() => {
    if (!ready || started) return;
    started = true;
    syncCampaignContent().then((r) => {
      if (r.weeks.length) {
        const ws = r.weeks.sort((a, b) => a - b);
        toast({ message: `Contenido de campaña listo: ${ws.length === 1 ? `semana ${ws[0]}` : `semanas ${ws.join(", ")}`}${r.questions ? ` (${r.questions} preguntas nuevas)` : ""}.` });
      }
      if (r.errors.length) console.warn("Contenido de campaña con errores:", r.errors);
    });
  }, [ready, toast]);
  return null;
}
