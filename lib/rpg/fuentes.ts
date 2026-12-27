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
  "rpg-tokio": { id: "rpg-tokio", title: "Guías de Tokio para el diagnóstico y manejo de la colangitis y la colecistitis agudas (vigentes)", author: "Comité de revisión de las Guías de Tokio", kind: "consenso", scope: "Criterios diagnósticos y de gravedad de colecistitis y colangitis" },
  "rpg-atlanta": { id: "rpg-atlanta", title: "Clasificación de Atlanta revisada de la pancreatitis aguda", author: "Acute Pancreatitis Classification Working Group", kind: "consenso", scope: "Diagnóstico, fases y gravedad de la pancreatitis aguda" },
  "rpg-dsm": { id: "rpg-dsm", title: "Manual diagnóstico y estadístico de los trastornos mentales (edición vigente)", author: "Asociación Estadounidense de Psiquiatría", kind: "consenso", scope: "Criterios diagnósticos del episodio depresivo mayor" },
  "rpg-kaplan": { id: "rpg-kaplan", title: "Sinopsis de psiquiatría", author: "Kaplan y Sadock", kind: "libro", scope: "Trastornos del estado de ánimo: clínica, neurobiología y tratamiento" },
  "rpg-mhgap": { id: "rpg-mhgap", title: "Guía de intervención mhGAP para los trastornos mentales, neurológicos y por consumo de sustancias en el nivel de atención de la salud no especializada", author: "Organización Mundial de la Salud", kind: "oficial", scope: "Depresión y riesgo suicida en el primer nivel" },
  "rpg-ley-26657": { id: "rpg-ley-26657", title: "Ley Nacional de Salud Mental", author: "Congreso de la Nación Argentina", kind: "oficial", scope: "Derechos, abordaje interdisciplinario e internación por riesgo cierto e inminente" },
  "rpg-idsa-itu": { id: "rpg-idsa-itu", title: "Guía internacional para el tratamiento de la cistitis aguda no complicada y la pielonefritis en mujeres", author: "Infectious Diseases Society of America y European Society for Microbiology and Infectious Diseases", kind: "guia", scope: "Antibióticos de primera línea y umbrales de resistencia local" },
};
