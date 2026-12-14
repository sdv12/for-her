import type { Source } from "../../types";

/* Fuentes de la campaña de infecciones respiratorias en pediatría. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const IRA_SOURCES: Source[] = [
  { id: "sap-ira", title: "Recomendaciones para el manejo de las infecciones respiratorias agudas bajas en menores de 2 años", author: "Sociedad Argentina de Pediatría", kind: "guia", scope: "Bronquiolitis y neumonía: gravedad, internación, oxígeno y tratamiento" },
  { id: "aap-bronquiolitis", title: "Guía de práctica clínica: diagnóstico, manejo y prevención de la bronquiolitis", author: "American Academy of Pediatrics", kind: "guia", scope: "Qué no indicar de rutina en la bronquiolitis" },
  { id: "nelson-ira", title: "Tratado de pediatría", author: "Nelson", kind: "libro", scope: "Infecciones respiratorias altas y bajas del niño: laringitis, faringitis, otitis, neumonía" },
  { id: "msal-vacunas-ira", title: "Calendario Nacional de Vacunación", author: "Ministerio de Salud de la Nación", kind: "guia", scope: "Vacunas contra neumococo, Haemophilus, tos convulsa, gripe y virus sincicial respiratorio" },
  { id: "guyton-ira", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Resistencia de la vía aérea, ventilación y gases" },
  { id: "goodman-ira", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Amoxicilina, corticoides, adrenalina y broncodilatadores" },
];
