import type { Metadata } from "next";
import { Briefing } from "@/components/features/medicampaign/Briefing";
import { SEED } from "@/lib/medicampaign/seed";

export const metadata: Metadata = { title: "MediCampaign · Briefing" };

export default async function BriefingPage({ searchParams }: PageProps<"/campaign/briefing">) {
  const { semana } = await searchParams;
  const n = Number(semana);
  return <Briefing num={SEED.weeks.some((w) => w.num === n) ? n : undefined} />;
}
