import type { Metadata } from "next";
import { TribunalLista } from "@/components/features/rpg/TribunalLista";

export const metadata: Metadata = { title: "Tribunal oral · Medical RPG" };

export default function TribunalPage() {
  return <TribunalLista />;
}
