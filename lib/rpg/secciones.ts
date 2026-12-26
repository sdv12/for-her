import type { ContentCategory } from "@/lib/mediquest/types";
import type { Competencia, SeccionId } from "./types";

/** Las 34 secciones del expediente, agrupadas en capítulos. */
export const CAPITULOS: Array<{ id: string; titulo: string; secciones: Array<{ id: SeccionId; titulo: string }> }> = [
  {
    id: "que-es",
    titulo: "Qué es",
    secciones: [
      { id: "definicion", titulo: "Definición" },
      { id: "clasificacion", titulo: "Clasificación" },
      { id: "epidemiologia", titulo: "Epidemiología" },
      { id: "etiologia", titulo: "Etiología" },
      { id: "factores", titulo: "Factores de riesgo" },
    ],
  },
  {
    id: "bases",
    titulo: "Bases",
    secciones: [
      { id: "anatomia", titulo: "Anatomía relacionada" },
      { id: "histologia", titulo: "Histología" },
      { id: "fisiologia", titulo: "Fisiología normal" },
      { id: "bioquimica", titulo: "Bioquímica" },
    ],
  },
  {
    id: "mecanismo",
    titulo: "Mecanismo",
    secciones: [
      { id: "fp-molecular", titulo: "Fisiopatología molecular" },
      { id: "fp-sistemica", titulo: "Fisiopatología sistémica" },
      { id: "anatomia-patologica", titulo: "Anatomía patológica" },
    ],
  },
  {
    id: "clinica",
    titulo: "Clínica",
    secciones: [
      { id: "manifestaciones", titulo: "Manifestaciones clínicas" },
      { id: "semiologia", titulo: "Semiología" },
    ],
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico",
    secciones: [
      { id: "diagnostico", titulo: "Enfoque diagnóstico" },
      { id: "criterios", titulo: "Criterios diagnósticos" },
      { id: "laboratorio", titulo: "Laboratorio" },
      { id: "imagenes", titulo: "Diagnóstico por imágenes" },
      { id: "diferenciales", titulo: "Diagnósticos diferenciales" },
    ],
  },
  {
    id: "tratamiento",
    titulo: "Tratamiento",
    secciones: [
      { id: "tto-no-farmacologico", titulo: "Tratamiento no farmacológico" },
      { id: "tto-farmacologico", titulo: "Tratamiento farmacológico" },
      { id: "mecanismos", titulo: "Mecanismos de acción" },
      { id: "indicaciones", titulo: "Indicaciones y contraindicaciones" },
      { id: "adversos", titulo: "Efectos adversos" },
    ],
  },
  {
    id: "evolucion",
    titulo: "Evolución",
    secciones: [
      { id: "comp-agudas", titulo: "Complicaciones agudas" },
      { id: "comp-cronicas", titulo: "Complicaciones crónicas" },
      { id: "pronostico", titulo: "Pronóstico" },
      { id: "prevencion", titulo: "Prevención" },
      { id: "seguimiento", titulo: "Seguimiento" },
    ],
  },
  {
    id: "integracion",
    titulo: "Integración",
    secciones: [
      { id: "comunitaria", titulo: "Salud comunitaria" },
      { id: "integracion", titulo: "Integración con otras materias" },
      { id: "casos", titulo: "Casos clínicos" },
      { id: "preguntas", titulo: "Preguntas de examen oral" },
      { id: "bibliografia", titulo: "Bibliografía" },
    ],
  },
];

export const SECCIONES = CAPITULOS.flatMap((c) => c.secciones);
export const SECCION_TITULO = Object.fromEntries(SECCIONES.map((s) => [s.id, s.titulo])) as Record<SeccionId, string>;

/** Dónde caen los conceptos de las campañas según su categoría. */
export const SECCION_DE_CATEGORIA: Record<ContentCategory, SeccionId> = {
  definicion: "definicion",
  clasificacion: "clasificacion",
  anatomia: "anatomia",
  histologia: "histologia",
  fisiologia: "fisiologia",
  fisiopatologia: "fp-sistemica",
  semiologia: "manifestaciones",
  diagnostico: "diagnostico",
  tratamiento: "tto-farmacologico",
  farmacologia: "mecanismos",
  complicaciones: "comp-agudas",
  "salud-publica": "comunitaria",
};

export const COMPETENCIAS: Array<{ id: Competencia; nombre: string; corto: string; que: string }> = [
  { id: "conocimiento", nombre: "Conocimiento", corto: "Con", que: "Definición, clasificación y bases" },
  { id: "fisiopatologia", nombre: "Fisiopatología", corto: "Fis", que: "Explicar el mecanismo paso a paso" },
  { id: "clinica", nombre: "Clínica", corto: "Clí", que: "Reconocer cómo se presenta y examinar" },
  { id: "diagnostico", nombre: "Diagnóstico", corto: "Dx", que: "Pedir e interpretar estudios" },
  { id: "diferencial", nombre: "Diagnóstico diferencial", corto: "DD", que: "Separarla de lo que se le parece" },
  { id: "terapeutica", nombre: "Terapéutica", corto: "Tto", que: "Elegir y justificar el tratamiento" },
  { id: "integracion", nombre: "Integración", corto: "Int", que: "Unir materias y otras patologías" },
  { id: "defensa", nombre: "Defensa oral", corto: "Oral", que: "Sostenerla ante el tribunal" },
];

export const COMPETENCIA_NOMBRE = Object.fromEntries(COMPETENCIAS.map((c) => [c.id, c.nombre])) as Record<Competencia, string>;
