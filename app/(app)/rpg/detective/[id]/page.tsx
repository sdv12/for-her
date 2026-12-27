import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetectiveCaso } from "@/components/features/rpg/DetectiveCaso";
import { DETECTIVE, DETECTIVES } from "@/lib/rpg/detective";

export function generateStaticParams() {
  return DETECTIVES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/rpg/detective/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: DETECTIVE[id] ? `${DETECTIVE[id].titulo} · Detective` : "Detective" };
}

export default async function Page({ params }: PageProps<"/rpg/detective/[id]">) {
  const { id } = await params;
  if (!DETECTIVE[id]) notFound();
  return <DetectiveCaso id={id} />;
}
