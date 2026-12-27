import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DueloView } from "@/components/features/rpg/DueloView";
import { DUELO, DUELOS } from "@/lib/rpg/duelo";

export function generateStaticParams() {
  return DUELOS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/rpg/duelo/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: DUELO[id] ? `${DUELO[id].titulo} · Duelo` : "Duelo" };
}

export default async function Page({ params }: PageProps<"/rpg/duelo/[id]">) {
  const { id } = await params;
  if (!DUELO[id]) notFound();
  return <DueloView id={id} />;
}
