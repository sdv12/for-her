import type { Source } from "../../types";

/*
 * Fuentes de la campaña de hipertensión y riesgo cardiovascular. Sin ediciones, capítulos ni páginas mientras no
 * estén verificadas (blueprint 8). Lo que depende del documento vigente va en `verify` de cada concepto o desafío.
 */
export const HTA_SOURCES: Source[] = [
  { id: "consenso-hta-ar", title: "Consenso Argentino de Hipertensión Arterial (versión vigente)", author: "SAC, FAC y SAHA", kind: "consenso", scope: "Definición, medición, clasificación, estudio y tratamiento de la HTA" },
  { id: "msal-hta", title: "Guía de práctica clínica nacional sobre diagnóstico y tratamiento de la hipertensión arterial", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "HTA en el primer nivel de atención" },
  { id: "hearts", title: "Iniciativa HEARTS en las Américas", author: "OPS/OMS", kind: "oficial", scope: "Protocolo estandarizado de tratamiento y estimación del riesgo cardiovascular" },
  { id: "esh", title: "Guía de manejo de la hipertensión arterial (edición vigente)", author: "European Society of Hypertension", kind: "guia", scope: "Medición, daño de órgano, HTA secundaria y crisis hipertensivas" },
  { id: "msal-tabaco", title: "Guía de práctica clínica nacional de tratamiento de la adicción al tabaco", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Consejo breve, tratamiento conductual y farmacológico" },
  { id: "gapa", title: "Guías alimentarias para la población argentina", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Sal, alimentación saludable y alcohol" },
  { id: "guyton-hta", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Regulación de la presión arterial, sistema renina-angiotensina y natriuresis por presión" },
  { id: "robbins-hta", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Arterioloesclerosis, aterosclerosis, hipertrofia ventricular y nefroesclerosis" },
  { id: "goodman-hta", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Antihipertensivos, estatinas y fármacos para dejar de fumar" },
  { id: "argente-hta", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Toma de la presión, examen cardiovascular y fondo de ojo" },
  { id: "ross-hta", title: "Histología", author: "Ross y Pawlina", kind: "libro", scope: "Pared arterial y endotelio" },
  { id: "enfr-hta", title: "Encuesta Nacional de Factores de Riesgo (última edición)", author: "Ministerio de Salud de la Nación e INDEC", kind: "oficial", scope: "Prevalencia de presión elevada, tabaquismo, consumo de sal y alcohol en adultos" },
];
