import type { Metadata } from "next";
import { HospitalLista } from "@/components/features/rpg/HospitalLista";

export const metadata: Metadata = { title: "Hospital · Medical RPG" };

export default function HospitalPage() {
  return <HospitalLista />;
}
