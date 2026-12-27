import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RotacionView } from "@/components/features/rpg/Residencia";
import { ROTACION, ROTACIONES } from "@/lib/rpg/residencia";

export function generateStaticParams() {
  return ROTACIONES.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: PageProps<"/rpg/residencia/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: ROTACION[id] ? `${ROTACION[id].servicio} · Residencia` : "Residencia" };
}

export default async function Page({ params }: PageProps<"/rpg/residencia/[id]">) {
  const { id } = await params;
  if (!ROTACION[id]) notFound();
  return <RotacionView id={id} />;
}
