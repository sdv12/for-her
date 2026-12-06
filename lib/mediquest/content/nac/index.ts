import type { ContentPack } from "../../types";
import { NAC_CONCEPTS } from "./concepts";
import { M51_ACTO1, M51_ACTO2, M51_ACTO3, M51_ACTO4, M51_ACTO5, M51_ACTO6, M51_ACTO7, M51_MESA, M51_RONDA1, M51_RONDA2, M51_RONDA3, M51_RONDA4, M51_RONDA5, M51_RONDA6, M51_RONDA7 } from "./items-m51";
import { M51, M51_DEBATES, M51_LADDERS } from "./mission-m51";
import { NAC_SOURCES } from "./sources";

export const NAC: ContentPack = {
  campaign: { id: "nac", matriz: "RE-01", title: "Neumonía aguda de la comunidad", eje: "respiratorio", missions: [M51.id] },
  missions: [M51],
  concepts: NAC_CONCEPTS,
  items: [...M51_ACTO1, ...M51_RONDA1, ...M51_ACTO2, ...M51_RONDA2, ...M51_ACTO3, ...M51_RONDA3, ...M51_ACTO4, ...M51_RONDA4, ...M51_ACTO5, ...M51_RONDA5, ...M51_ACTO6, ...M51_RONDA6, ...M51_ACTO7, ...M51_RONDA7, ...M51_MESA],
  debates: M51_DEBATES,
  ladders: M51_LADDERS,
  sources: NAC_SOURCES,
};
