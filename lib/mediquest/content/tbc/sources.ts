import type { Source } from "../../types";

/* Fuentes de la campaña de tuberculosis. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const TBC_SOURCES: Source[] = [
  { id: "msal-tbc", title: "Guía práctica para el diagnóstico y tratamiento de las personas con tuberculosis en el primer nivel de atención (vigente)", author: "Ministerio de Salud de la Nación (Dirección de Respuesta al VIH, ITS, Hepatitis Virales y Tuberculosis)", kind: "oficial", scope: "Sintomático respiratorio, baciloscopia, cultivo, esquemas, tratamiento directamente observado, contactos y notificación" },
  { id: "oms-tbc", title: "Directrices consolidadas sobre tuberculosis (vigentes)", author: "Organización Mundial de la Salud", kind: "guia", scope: "Pruebas moleculares rápidas, tratamiento de la tuberculosis sensible y resistente, tratamiento preventivo" },
  { id: "msal-vacunas-bcg", title: "Calendario Nacional de Vacunación: BCG", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Indicación de la BCG al nacer y qué formas de tuberculosis previene" },
  { id: "mandell-tbc", title: "Enfermedades infecciosas. Principios y práctica", author: "Mandell, Douglas y Bennett", kind: "libro", scope: "Mycobacterium tuberculosis, infección latente, formas pulmonares y extrapulmonares" },
  { id: "robbins-tbc", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Granuloma, necrosis caseosa, complejo de Ghon, cavitación y diseminación miliar" },
  { id: "goodman-tbc", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Isoniazida, rifampicina, pirazinamida y etambutol: mecanismos, efectos adversos e interacciones" },
  { id: "argente-tbc", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Tos crónica, hemoptisis, síndrome de impregnación y examen respiratorio" },
];
