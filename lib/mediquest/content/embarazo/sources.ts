import type { Source } from "../../types";

/* Fuentes de la campaña de embarazo normal. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const EMBARAZO_SOURCES: Source[] = [
  { id: "msal-prenatal", title: "Guía para la atención del embarazo, el parto y el puerperio (control prenatal)", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Control prenatal, estudios por trimestre, suplementos y signos de alarma" },
  { id: "oms-prenatal", title: "Recomendaciones sobre atención prenatal para una experiencia positiva del embarazo", author: "Organización Mundial de la Salud", kind: "guia", scope: "Número de contactos, intervenciones y suplementos" },
  { id: "msal-vacunas-emb", title: "Calendario Nacional de Vacunación: embarazadas", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "dTpa, antigripal, VSR, COVID-19 y vacunas contraindicadas" },
  { id: "msal-egb", title: "Recomendaciones para la prevención de la infección perinatal por estreptococo del grupo B", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Tamizaje vaginorrectal y profilaxis intraparto" },
  { id: "sad-dg", title: "Recomendaciones de diabetes gestacional (vigentes)", author: "Sociedad Argentina de Diabetes", kind: "consenso", scope: "Tamizaje, criterios de la PTOG y tratamiento de la diabetes gestacional" },
  { id: "schwarcz", title: "Obstetricia", author: "Schwarcz, Fescina y Duverges", kind: "libro", scope: "Control prenatal, fisiología del embarazo, semiología obstétrica e isoinmunización" },
  { id: "williams", title: "Obstetricia", author: "Williams", kind: "libro", scope: "Fisiología materna, placenta y cuidado prenatal" },
  { id: "guyton-emb", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Fisiología del embarazo, hormonas placentarias y cambios maternos" },
  { id: "goodman-emb", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Fármacos en el embarazo, ácido fólico, hierro y teratogenia" },
  { id: "mandell-emb", title: "Enfermedades infecciosas. Principios y práctica", author: "Mandell, Douglas y Bennett", kind: "libro", scope: "Infecciones perinatales: toxoplasmosis, sífilis, Chagas y estreptococo del grupo B" },
];
