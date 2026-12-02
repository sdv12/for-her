import type { Metadata } from "next";
import { CampaignEntry } from "@/components/features/medicampaign/CampaignEntry";

export const metadata: Metadata = { title: "MediCampaign" };

/** Por ahora lleva directo al árbol de la semana en curso; el hub llega con la Misión del día. */
export default function CampaignPage() {
  return <CampaignEntry />;
}
