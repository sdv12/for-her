import type { Metadata } from "next";
import { ReviewQueue } from "@/components/features/medicampaign/ReviewQueue";

export const metadata: Metadata = { title: "MediCampaign · Repaso" };

export default function RepasoPage() {
  return <ReviewQueue />;
}
