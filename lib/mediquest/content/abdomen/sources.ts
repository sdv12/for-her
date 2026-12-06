import type { Source } from "../../types";

/* Fuentes de la campaña de abdomen agudo. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ABDOMEN_SOURCES: Source[] = [
  { id: "michans", title: "Patología quirúrgica", author: "Michans", kind: "libro", scope: "Abdomen agudo, apendicitis, peritonitis y complicaciones posoperatorias" },
  { id: "sabiston", title: "Tratado de cirugía", author: "Sabiston", kind: "libro", scope: "Apendicitis, infección intraabdominal y cirugía laparoscópica" },
  { id: "wses", title: "Guías de diagnóstico y tratamiento de la apendicitis aguda (vigentes)", author: "World Society of Emergency Surgery", kind: "guia", scope: "Scores, imágenes, tratamiento operatorio y no operatorio" },
  { id: "sis-iai", title: "Guías de manejo de la infección intraabdominal complicada (vigentes)", author: "Surgical Infection Society e Infectious Diseases Society of America", kind: "guia", scope: "Antibióticos, control del foco y duración del tratamiento" },
  { id: "msal-isq", title: "Recomendaciones para la prevención de la infección del sitio quirúrgico", author: "Ministerio de Salud de la Nación (Programa VIHDA)", kind: "oficial", scope: "Profilaxis antibiótica y prevención de la infección del sitio quirúrgico" },
  { id: "latarjet-abd", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Ciego, apéndice, peritoneo e inervación abdominal" },
  { id: "guyton-abd", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Dolor visceral y somático, dolor referido" },
  { id: "argente-abd", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Semiología del abdomen agudo y signos peritoneales" },
  { id: "robbins-abd", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Apendicitis aguda y peritonitis" },
];
