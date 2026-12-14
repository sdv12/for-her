import type { Source } from "../../types";

/* Fuentes de la campaña de cánceres de la mujer. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const MUJER_SOURCES: Source[] = [
  { id: "inc-cervicouterino", title: "Programa Nacional de Prevención de Cáncer Cervicouterino", author: "Instituto Nacional del Cáncer (Argentina)", kind: "guia", scope: "Test de VPH, PAP, colposcopía y tratamiento de lesiones precursoras" },
  { id: "inc-mama", title: "Programa Nacional de Cáncer de Mama", author: "Instituto Nacional del Cáncer (Argentina)", kind: "guia", scope: "Tamizaje mamográfico, BI-RADS y circuito diagnóstico" },
  { id: "msal-vacuna-vph", title: "Calendario Nacional de Vacunación", author: "Ministerio de Salud de la Nación", kind: "guia", scope: "Vacuna contra el VPH" },
  { id: "williams-mujer", title: "Williams Ginecología", author: "Hoffman y colaboradores", kind: "libro", scope: "Lesiones preinvasoras y cáncer de cuello uterino; enfermedad mamaria" },
  { id: "robbins-mujer", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "VPH y carcinogénesis cervical; carcinoma de mama" },
  { id: "goodman-mujer", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Tamoxifeno, inhibidores de aromatasa y trastuzumab" },
  { id: "harrison-mujer", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Cáncer de mama: subtipos, estadificación y tratamiento" },
];
