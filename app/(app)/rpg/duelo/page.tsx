import type { Metadata } from "next";
import { DueloLista } from "@/components/features/rpg/DueloLista";

export const metadata: Metadata = { title: "Duelo · Medical RPG" };

export default function Page() {
  return <DueloLista />;
}
