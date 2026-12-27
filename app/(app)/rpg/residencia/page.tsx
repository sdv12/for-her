import type { Metadata } from "next";
import { ResidenciaLista } from "@/components/features/rpg/Residencia";

export const metadata: Metadata = { title: "Residencia · Medical RPG" };

export default function Page() {
  return <ResidenciaLista />;
}
