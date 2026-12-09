import type { ContentPack } from "../../types";
import { TRAUMA_CONCEPTS } from "./concepts";
import { M111_ACTO1, M111_ACTO2, M111_ACTO3, M111_ACTO4, M111_ACTO5, M111_ACTO6, M111_ACTO7, M111_MESA, M111_RONDA1, M111_RONDA2, M111_RONDA3, M111_RONDA4, M111_RONDA5, M111_RONDA6, M111_RONDA7 } from "./items-m111";
import { M111, M111_DEBATES, M111_LADDERS } from "./mission-m111";
import { TRAUMA_SOURCES } from "./sources";

export const TRAUMA: ContentPack = {
  campaign: { id: "trauma", matriz: "TR-02", title: "Politraumatismo", eje: "trauma", missions: [M111.id] },
  missions: [M111],
  concepts: TRAUMA_CONCEPTS,
  items: [...M111_ACTO1, ...M111_RONDA1, ...M111_ACTO2, ...M111_RONDA2, ...M111_ACTO3, ...M111_RONDA3, ...M111_ACTO4, ...M111_RONDA4, ...M111_ACTO5, ...M111_RONDA5, ...M111_ACTO6, ...M111_RONDA6, ...M111_ACTO7, ...M111_RONDA7, ...M111_MESA],
  debates: M111_DEBATES,
  ladders: M111_LADDERS,
  sources: TRAUMA_SOURCES,
};
