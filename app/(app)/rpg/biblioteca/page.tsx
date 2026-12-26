import type { Metadata } from "next";
import { Biblioteca } from "@/components/features/rpg/Biblioteca";

export const metadata: Metadata = { title: "Biblioteca médica · Medical RPG" };

export default function BibliotecaPage() {
  return <Biblioteca />;
}
