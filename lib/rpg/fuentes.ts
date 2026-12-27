import type { Source } from "@/lib/mediquest/types";

/*
 * Fuentes que suma Medical RPG a las de las campañas. Solo obra y autor: la edición, el año y el capítulo se agregan
 * cuando estén verificados contra el ejemplar que se usa.
 */
export const FUENTES_RPG: Record<string, Source> = {
  "rpg-harper": { id: "rpg-harper", title: "Bioquímica ilustrada", author: "Harper", kind: "libro", scope: "Metabolismo de hidratos de carbono, lípidos y cuerpos cetónicos" },
  "rpg-farreras": { id: "rpg-farreras", title: "Medicina interna", author: "Farreras y Rozman", kind: "libro", scope: "Diabetes mellitus: clínica, diagnóstico y tratamiento" },
  "rpg-oms-dm": { id: "rpg-oms-dm", title: "Definición, diagnóstico y clasificación de la diabetes mellitus", author: "Organización Mundial de la Salud", kind: "oficial", scope: "Criterios diagnósticos y categorías de glucemia intermedia" },
  "rpg-idf": { id: "rpg-idf", title: "Atlas de la diabetes (edición vigente)", author: "Federación Internacional de Diabetes", kind: "consenso", scope: "Prevalencia mundial y proporción sin diagnóstico" },
  "rpg-ley-23753": { id: "rpg-ley-23753", title: "Ley nacional de diabetes y sus modificatorias", author: "Congreso de la Nación Argentina", kind: "oficial", scope: "Cobertura de medicamentos e insumos para personas con diabetes" },
  "rpg-ley-27642": { id: "rpg-ley-27642", title: "Ley de promoción de la alimentación saludable", author: "Congreso de la Nación Argentina", kind: "oficial", scope: "Etiquetado frontal de advertencias y restricciones de publicidad" },
  "rpg-oms-pe": { id: "rpg-oms-pe", title: "Recomendaciones para la prevención y el tratamiento de la preeclampsia y la eclampsia", author: "Organización Mundial de la Salud", kind: "oficial", scope: "Aspirina y calcio preventivos, sulfato de magnesio y antihipertensivos en el embarazo" },
  "rpg-msal-the": { id: "rpg-msal-the", title: "Guía para el diagnóstico y tratamiento de la hipertensión en el embarazo", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Clasificación, criterios de gravedad y conducta en los trastornos hipertensivos del embarazo" },
};
