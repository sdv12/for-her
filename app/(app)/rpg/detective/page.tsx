import type { Metadata } from "next";
import { DetectiveLista } from "@/components/features/rpg/DetectiveLista";

export const metadata: Metadata = { title: "Detective · Medical RPG" };

export default function Page() {
  return <DetectiveLista />;
}
