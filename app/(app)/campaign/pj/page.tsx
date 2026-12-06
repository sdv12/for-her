import type { Metadata } from "next";
import { CharacterSheet } from "@/components/features/medicampaign/CharacterSheet";

export const metadata: Metadata = { title: "MediCampaign · Tu personaje" };

export default function PjPage() {
  return <CharacterSheet />;
}
