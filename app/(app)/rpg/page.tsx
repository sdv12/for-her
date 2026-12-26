import type { Metadata } from "next";
import { RpgHub } from "@/components/features/rpg/RpgHub";

export const metadata: Metadata = { title: "Medical RPG" };

export default function RpgPage() {
  return <RpgHub />;
}
