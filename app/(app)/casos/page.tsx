import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MediquestHome } from "@/components/features/mediquest/MediquestHome";

export const metadata: Metadata = { title: "MediQuest" };

export default async function CasosPage({ searchParams }: PageProps<"/casos">) {
  // Los enlaces viejos con filtro (/casos?eje=… o ?materia=…) eran de la lista de casos: ahora es /casos/rapidos.
  const { eje, materia } = await searchParams;
  if (typeof eje === "string" || typeof materia === "string") {
    const q = new URLSearchParams();
    if (typeof eje === "string") q.set("eje", eje);
    if (typeof materia === "string") q.set("materia", materia);
    redirect(`/casos/rapidos?${q}`);
  }
  return <MediquestHome />;
}
