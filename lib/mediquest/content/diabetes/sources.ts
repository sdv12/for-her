import type { Source } from "../../types";

/*
 * Fuentes de la campaña de diabetes. Sin ediciones, capítulos ni páginas mientras no estén verificadas
 * (blueprint 8). Las guías con URL se verifican leyendo el documento antes de marcar una cita como "verificada".
 */
export const DIABETES_SOURCES: Source[] = [
  { id: "guyton", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Fisiología renal, endocrina y de la regulación de la glucemia" },
  { id: "ganong", title: "Fisiología médica", author: "Ganong", kind: "libro", scope: "Fisiología endocrina y renal" },
  { id: "argente", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Semiología de síntomas y signos" },
  { id: "robbins", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Patología de la diabetes y sus complicaciones" },
  { id: "goodman", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Farmacología de antidiabéticos" },
  { id: "bioquimica-fcm", title: "Bibliografía de Bioquímica de la cátedra", author: "FCM-UNC", kind: "catedra", scope: "Metabolismo de hidratos de carbono y lípidos, cetogénesis" },
  { id: "sad", title: "Guías y consensos de la Sociedad Argentina de Diabetes", author: "Sociedad Argentina de Diabetes", kind: "consenso", scope: "Criterios, clasificación y tratamiento" },
  { id: "msal-dm2", title: "Guía de práctica clínica nacional sobre prevención, diagnóstico y tratamiento de la diabetes mellitus tipo 2", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Diagnóstico y tratamiento de la DM2 en el primer nivel" },
  { id: "latarjet", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Anatomía del páncreas y su irrigación" },
  { id: "ross", title: "Histología", author: "Ross y Pawlina", kind: "libro", scope: "Histología del páncreas endocrino" },
  { id: "kdigo", title: "Guía de diabetes en la enfermedad renal crónica", author: "KDIGO", kind: "guia", scope: "Albuminuria, estadios y nefroprotección" },
  { id: "enfr", title: "Encuesta Nacional de Factores de Riesgo (última edición)", author: "Ministerio de Salud de la Nación e INDEC", kind: "oficial", scope: "Prevalencia de glucemia elevada y factores de riesgo en adultos" },
  { id: "ada", title: "Standards of Care in Diabetes (edición vigente)", author: "American Diabetes Association", kind: "guia", scope: "Criterios, clasificación, tratamiento y tamizaje" },
];
