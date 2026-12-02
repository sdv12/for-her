import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WeekTree } from "@/components/features/medicampaign/WeekTree";
import { SEED } from "@/lib/medicampaign/seed";

export function generateStaticParams() {
  return SEED.weeks.map((w) => ({ n: String(w.num) }));
}

export async function generateMetadata({ params }: PageProps<"/campaign/semana/[n]">): Promise<Metadata> {
  const { n } = await params;
  return { title: `MediCampaign · Semana ${n}` };
}

export default async function SemanaPage({ params }: PageProps<"/campaign/semana/[n]">) {
  const { n } = await params;
  const num = Number(n);
  if (!SEED.weeks.some((w) => w.num === num)) notFound();
  return <WeekTree num={num} />;
}
