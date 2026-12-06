import type { Metadata } from "next";
import { CampaignHub } from "@/components/features/medicampaign/CampaignHub";

export const metadata: Metadata = { title: "MediCampaign" };

/** Pantalla principal del juego: tu personaje, el escenario de tu rango y el botón para jugar la semana. */
export default function CampaignPage() {
  return <CampaignHub />;
}
