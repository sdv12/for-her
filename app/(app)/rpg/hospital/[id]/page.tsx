import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HospitalCaso } from "@/components/features/rpg/HospitalCaso";
import { CASO, CASOS } from "@/lib/rpg/hospital";

export function generateStaticParams() {
  return CASOS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/rpg/hospital/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: CASO[id] ? `${CASO[id].titulo} · Hospital` : "Hospital" };
}

export default async function HospitalCasoPage({ params }: PageProps<"/rpg/hospital/[id]">) {
  const { id } = await params;
  if (!CASO[id]) notFound();
  return <HospitalCaso id={id} />;
}
