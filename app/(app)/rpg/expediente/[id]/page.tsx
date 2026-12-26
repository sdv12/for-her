import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExpedienteView } from "@/components/features/rpg/ExpedienteView";
import { EXPEDIENTE, EXPEDIENTES } from "@/lib/rpg/expedientes";

export function generateStaticParams() {
  return EXPEDIENTES.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/rpg/expediente/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: EXPEDIENTE[id] ? `${EXPEDIENTE[id].titulo} · Biblioteca médica` : "Biblioteca médica" };
}

export default async function ExpedientePage({ params }: PageProps<"/rpg/expediente/[id]">) {
  const { id } = await params;
  if (!EXPEDIENTE[id]) notFound();
  return <ExpedienteView id={id} />;
}
