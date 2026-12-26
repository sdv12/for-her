import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Tribunal } from "@/components/features/rpg/Tribunal";
import { EXPEDIENTE, EXPEDIENTES } from "@/lib/rpg/expedientes";

export function generateStaticParams() {
  return EXPEDIENTES.filter((e) => e.oral.length).map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/rpg/tribunal/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: EXPEDIENTE[id] ? `Tribunal: ${EXPEDIENTE[id].titulo}` : "Tribunal oral" };
}

export default async function TribunalExpedientePage({ params }: PageProps<"/rpg/tribunal/[id]">) {
  const { id } = await params;
  if (!EXPEDIENTE[id]?.oral.length) notFound();
  return <Tribunal id={id} />;
}
