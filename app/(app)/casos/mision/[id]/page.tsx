import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MissionPlayer } from "@/components/features/mediquest/MissionPlayer";
import { MISSIONS } from "@/lib/mediquest/index";

export function generateStaticParams() {
  return Object.keys(MISSIONS).map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/casos/mision/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: MISSIONS[id] ? `MediQuest · ${MISSIONS[id].patient.name}` : "MediQuest" };
}

export default async function MisionPage({ params }: PageProps<"/casos/mision/[id]">) {
  const { id } = await params;
  if (!MISSIONS[id]) notFound();
  return <MissionPlayer id={id} />;
}
