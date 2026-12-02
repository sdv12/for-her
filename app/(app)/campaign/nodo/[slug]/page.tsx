import type { Metadata } from "next";
import { NodeStudy } from "@/components/features/medicampaign/NodeStudy";

export const metadata: Metadata = { title: "MediCampaign · Nodo" };

/** Dinámica: los nodos de habilidad llegan con cada import, no se conocen al compilar. */
export default async function NodoPage({ params, searchParams }: PageProps<"/campaign/nodo/[slug]">) {
  const { slug } = await params;
  const { tab } = await searchParams;
  return <NodeStudy slug={decodeURIComponent(slug)} initialTab={tab === "desafio" || tab === "encuentros" ? tab : "ficha"} />;
}
