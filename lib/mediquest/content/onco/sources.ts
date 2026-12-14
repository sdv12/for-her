import type { Source } from "../../types";

/* Fuentes de la campaña de bases de oncología. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ONCO_SOURCES: Source[] = [
  { id: "harrison-onco", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Cáncer de pulmón, síndromes paraneoplásicos, emergencias oncológicas y tratamiento" },
  { id: "robbins-onco", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Neoplasias: nomenclatura, carcinogénesis, oncogenes, supresores e invasión" },
  { id: "goodman-onco", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Quimioterápicos, bifosfonatos, opioides y antieméticos" },
  { id: "argente-onco", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Síndrome de impregnación, hemoptisis y examen del paciente oncológico" },
  { id: "inc-tamizaje", title: "Programas de prevención y detección temprana del cáncer", author: "Instituto Nacional del Cáncer (Argentina)", kind: "guia", scope: "Tamizaje de cáncer colorrectal, de mama, cervicouterino y de pulmón" },
  { id: "baile-spikes", title: "SPIKES: un protocolo de seis pasos para comunicar malas noticias", author: "Baile y colaboradores", kind: "guia", scope: "Comunicación de malas noticias al paciente con cáncer" },
  { id: "oms-dolor", title: "Alivio del dolor en el cáncer", author: "Organización Mundial de la Salud", kind: "guia", scope: "Escalera analgésica y uso de opioides" },
];
