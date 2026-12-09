import type { Source } from "../../types";

/* Fuentes de la campaña de cirrosis. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const CIRROSIS_SOURCES: Source[] = [
  { id: "easl-cirrosis", title: "Guías de práctica clínica para el manejo de la cirrosis descompensada", author: "European Association for the Study of the Liver (EASL)", kind: "guia", scope: "Ascitis, peritonitis bacteriana espontánea, síndrome hepatorrenal, várices y encefalopatía" },
  { id: "harrison-cirrosis", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Cirrosis, hipertensión portal, ascitis, encefalopatía hepática y hepatopatía alcohólica" },
  { id: "robbins-cirrosis", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Fibrosis, nódulos de regeneración, hepatopatía alcohólica y carcinoma hepatocelular" },
  { id: "guyton-cirrosis", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Circulación portal, presión oncótica y metabolismo del amoníaco" },
  { id: "goodman-cirrosis", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Diuréticos, betabloqueantes no selectivos, lactulosa, rifaximina y fármacos en la insuficiencia hepática" },
  { id: "argente-cirrosis", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Estigmas de hepatopatía crónica, ascitis, asterixis y circulación colateral" },
];
