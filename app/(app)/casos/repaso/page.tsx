import type { Metadata } from "next";
import { ReviewSession } from "@/components/features/mediquest/ReviewSession";

export const metadata: Metadata = { title: "Repaso · MediQuest" };

export default function RepasoPage() {
  return <ReviewSession />;
}
