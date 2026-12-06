import type { Source } from "../../types";

/* Fuentes de la campaña de ITS y sífilis. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ITS_SOURCES: Source[] = [
  { id: "msal-sifilis", title: "Guía de diagnóstico, tratamiento y seguimiento de la sífilis", author: "Ministerio de Salud de la Nación (Dirección de Respuesta al VIH, ITS, Hepatitis Virales y Tuberculosis)", kind: "oficial", scope: "Pruebas, tratamiento con penicilina benzatínica, seguimiento y parejas" },
  { id: "msal-its", title: "Guía para el manejo de las infecciones de transmisión sexual", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Abordaje sindrómico, uretritis, cervicitis, úlceras genitales y prevención" },
  { id: "cdc-its", title: "Sexually Transmitted Infections Treatment Guidelines (vigentes)", author: "Centers for Disease Control and Prevention", kind: "guia", scope: "Esquemas de tratamiento de sífilis, gonorrea, clamidia y herpes" },
  { id: "msal-vacunas-its", title: "Calendario Nacional de Vacunación: VPH y hepatitis B", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Indicaciones de vacunación contra VPH y hepatitis B" },
  { id: "mandell-its", title: "Enfermedades infecciosas. Principios y práctica", author: "Mandell, Douglas y Bennett", kind: "libro", scope: "Treponema pallidum, gonococo, Chlamydia trachomatis, herpes simple y VPH" },
  { id: "robbins-its", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Lesiones de la sífilis, endarteritis y gomas" },
  { id: "goodman-its", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Penicilinas, cefalosporinas y doxiciclina" },
  { id: "fitzpatrick", title: "Dermatología en medicina general", author: "Fitzpatrick", kind: "libro", scope: "Manifestaciones cutáneas de la sífilis y de otras ITS" },
];
