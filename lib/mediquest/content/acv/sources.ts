import type { Source } from "../../types";

/* Fuentes de la campaña de ACV. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ACV_SOURCES: Source[] = [
  { id: "aha-acv", title: "Guías para el manejo temprano del ACV isquémico agudo", author: "American Heart Association / American Stroke Association", kind: "guia", scope: "Evaluación inicial, imágenes, trombolisis, trombectomía y manejo de la presión arterial" },
  { id: "esc-fa", title: "Guías de fibrilación auricular", author: "Sociedad Europea de Cardiología", kind: "guia", scope: "Riesgo embólico (CHA2DS2-VASc), anticoagulación y anticoagulantes orales directos" },
  { id: "harrison-acv", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Enfermedad cerebrovascular isquémica y hemorrágica, AIT y prevención secundaria" },
  { id: "latarjet-acv", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Polígono de Willis, territorios arteriales cerebrales y áreas corticales" },
  { id: "guyton-acv", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Flujo sanguíneo cerebral, autorregulación y metabolismo neuronal" },
  { id: "goodman-acv", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Trombolíticos, antiagregantes y anticoagulantes" },
  { id: "argente-acv", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Examen neurológico, hemiparesia, afasias y defectos del campo visual" },
];
