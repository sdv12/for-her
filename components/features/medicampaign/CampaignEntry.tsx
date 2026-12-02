"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { today } from "@/lib/medicampaign/calendar";

/** Redirige a la semana en curso (en la pausa, a la última que empezó). Se calcula en el navegador: la fecha es la del dispositivo. */
export function CampaignEntry() {
  const router = useRouter();
  useEffect(() => {
    const t = today();
    router.replace(`/campaign/semana/${t.week?.num ?? Math.max(1, t.lastStarted)}`);
  }, [router]);
  return <p className="p-6 text-sm text-muted">Abriendo la semana…</p>;
}
