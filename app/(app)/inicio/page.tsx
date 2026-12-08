import type { Metadata } from "next";
import { InicioView } from "@/components/features/inicio/InicioView";

export const metadata: Metadata = { title: "Tus materias" };

export default function InicioPage() {
  return <InicioView />;
}
