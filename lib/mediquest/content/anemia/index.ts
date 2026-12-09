import type { ContentPack } from "../../types";
import { ANEMIA_CONCEPTS } from "./concepts";
import { M131_ACTO1, M131_ACTO2, M131_ACTO3, M131_ACTO4, M131_ACTO5, M131_ACTO6, M131_ACTO7, M131_MESA, M131_RONDA1, M131_RONDA2, M131_RONDA3, M131_RONDA4, M131_RONDA5, M131_RONDA6, M131_RONDA7 } from "./items-m131";
import { M131, M131_DEBATES, M131_LADDERS } from "./mission-m131";
import { ANEMIA_SOURCES } from "./sources";

export const ANEMIA: ContentPack = {
  campaign: { id: "anemia", matriz: "HE-01", title: "Anemias", eje: "hematologia", missions: [M131.id] },
  missions: [M131],
  concepts: ANEMIA_CONCEPTS,
  items: [...M131_ACTO1, ...M131_RONDA1, ...M131_ACTO2, ...M131_RONDA2, ...M131_ACTO3, ...M131_RONDA3, ...M131_ACTO4, ...M131_RONDA4, ...M131_ACTO5, ...M131_RONDA5, ...M131_ACTO6, ...M131_RONDA6, ...M131_ACTO7, ...M131_RONDA7, ...M131_MESA],
  debates: M131_DEBATES,
  ladders: M131_LADDERS,
  sources: ANEMIA_SOURCES,
};
