/*
 * MediQuest: tipos del contenido y del progreso.
 *
 * El contenido (campañas, misiones, conceptos, desafíos, debates, fuentes) es estático y vive en
 * lib/mediquest/content. El progreso del jugador (dominio por concepto y nivel, estado de cada misión)
 * es dato de la persona y se guarda aparte.
 *
 * Diseño: docs/mediquest/01-blueprint.md (secciones 2, 4, 5, 6 y 17).
 */

import type { MateriaId } from "@/lib/programa/types";

/* ------------------------------------------------------------------ */
/* Niveles, categorías y calibración                                   */
/* ------------------------------------------------------------------ */

/** Escalera de dominio: 1 reconoce, 2 recuerda, 3 explica, 4 aplica, 5 integra. */
export type Level = 1 | 2 | 3 | 4 | 5;
export const LEVELS: readonly Level[] = [1, 2, 3, 4, 5];
export const LEVEL_NAMES: Record<Level, string> = { 1: "Reconoce", 2: "Recuerda", 3: "Explica", 4: "Aplica", 5: "Integra" };

/** Rúbrica de ocho categorías (blueprint 4.2). Es lo que alimenta el dominio, no un bien/mal. */
export type Category =
  | "correcta-fundamentada"
  | "correcta-sin-fundamento"
  | "parcial"
  | "incompleta"
  | "incorrecta-razonada"
  | "incorrecta"
  | "error-conceptual"
  | "riesgo-clinico";

export const CATEGORY_LABELS: Record<Category, string> = {
  "correcta-fundamentada": "Correcta con fundamento",
  "correcta-sin-fundamento": "Correcta sin fundamento",
  parcial: "Parcialmente correcta",
  incompleta: "Incompleta",
  "incorrecta-razonada": "Incorrecta pero razonada",
  incorrecta: "Incorrecta",
  "error-conceptual": "Error conceptual",
  "riesgo-clinico": "Riesgo clínico",
};

/** Seguridad que marca el jugador antes de confirmar. */
export type Confidence = "seguro" | "dudo" | "adivino";

/** Categorías de contenido (blueprint 4.1). */
export type ContentCategory =
  | "definicion"
  | "clasificacion"
  | "anatomia"
  | "histologia"
  | "fisiologia"
  | "fisiopatologia"
  | "semiologia"
  | "diagnostico"
  | "tratamiento"
  | "farmacologia"
  | "complicaciones"
  | "salud-publica";

/* ------------------------------------------------------------------ */
/* Bibliografía                                                        */
/* ------------------------------------------------------------------ */

export type SourceKind = "libro" | "guia" | "consenso" | "oficial" | "catedra";

export type Source = {
  id: string;
  title: string;
  /** Autor o institución. */
  author: string;
  kind: SourceKind;
  /** Edición o versión, solo si está verificada. */
  edition?: string;
  url?: string;
  /** Qué tipo de contenido cubre (fisiología, criterios, etc.). */
  scope: string;
};

/**
 * Estado de una cita (blueprint 8):
 * verificada = alguien confirmó la sección exacta; referencia-general = la obra es la adecuada pero no se verificó
 * la sección; pendiente = falta fuente. Nunca se inventan páginas, capítulos ni ediciones.
 */
export type CitationStatus = "verificada" | "referencia-general" | "pendiente";
export type Citation = { source: string; section?: string; status: CitationStatus };

/* ------------------------------------------------------------------ */
/* Conceptos                                                           */
/* ------------------------------------------------------------------ */

export type Misconception = { id: string; text: string; correction: string };

export type ConceptRelation = { id: string; kind: "causa" | "parte-de" | "se-confunde-con" | "aplica-en" };

export type Concept = {
  id: string;
  title: string;
  category: ContentCategory;
  materias: MateriaId[];
  /** Elemento de la matriz maestra (docs/mediquest/matriz) al que pertenece, por ejemplo "EN-01". */
  matriz: string;
  /** Capa 1: microconcepto, breve. */
  micro: string;
  /** Capa 2: profundización. */
  deep?: string;
  /** "Por qué importa acá", ligado al caso donde aparece primero. */
  why?: string;
  prereqs: string[];
  related: ConceptRelation[];
  misconceptions: Misconception[];
  citations: Citation[];
  /** Puntos a verificar contra la guía vigente antes de publicar. */
  verify?: string[];
};

/* ------------------------------------------------------------------ */
/* Desafíos: las 12 primitivas (blueprint 4.1)                         */
/* ------------------------------------------------------------------ */

/** Un punto de la rúbrica. `keywords` son expresiones (sin barras) para premarcar en la corrección asistida. */
export type RubricPoint = { id: string; text: string; keywords: string[] };
/** Algo que penaliza. Si apunta a un error conceptual, se registra; si es `risk`, es riesgo clínico. */
export type RubricPenalty = { id: string; text: string; keywords?: string[]; misconception?: string; risk?: boolean };
export type Rubric = { must: RubricPoint[]; nice: RubricPoint[]; penalize: RubricPenalty[] };

export type Hints = [string, string, string, string, string];

export type Assessment = { concept: string; level: Level };

export type Primitive =
  | "libre-corta"
  | "desarrollo"
  | "eleccion"
  | "vf"
  | "clasificar"
  | "ordenar"
  | "conectar"
  | "cadena"
  | "interpretar"
  | "marcar"
  | "detectar-error"
  | "decision";

type ItemBase = {
  id: string;
  assesses: Assessment[];
  prompt: string;
  /** Quién plantea el desafío en la escena (opcional). */
  speaker?: SpeakerId;
  hints: Hints;
  /** Explicación que se muestra al resolver (respuesta modelo comentada). */
  explanation: string;
  difficulty: 1 | 2 | 3 | 4;
  citations: Citation[];
  verify?: string[];
};

export type ChoiceOption = { id: string; label: string; correct: boolean; why: string; misconception?: string };

export type FreeItem = ItemBase & { primitive: "libre-corta" | "desarrollo"; model: string; rubric: Rubric };
export type ChoiceItem = ItemBase & {
  primitive: "eleccion";
  multiple: boolean;
  options: ChoiceOption[];
  /** Si es true, primero hay que escribir; las opciones aparecen después y valen menos (efecto de generación). */
  generateFirst?: boolean;
};
export type TrueFalseItem = ItemBase & { primitive: "vf"; statement: string; answer: boolean; model: string; rubric: Rubric };
export type ClassifyItem = ItemBase & {
  primitive: "clasificar";
  categories: Array<{ id: string; label: string }>;
  cards: Array<{ id: string; label: string; category: string; why?: string; misconception?: string }>;
};
export type OrderItem = ItemBase & { primitive: "ordenar"; steps: Array<{ id: string; label: string }> };
export type ConnectItem = ItemBase & {
  primitive: "conectar";
  left: Array<{ id: string; label: string }>;
  right: Array<{ id: string; label: string }>;
  pairs: Array<[string, string]>;
};
export type ChainItem = ItemBase & {
  primitive: "cadena";
  start: string;
  end: string;
  /** Eslabones correctos, en orden. */
  links: Array<{ id: string; label: string }>;
  traps: Array<{ id: string; label: string; why: string; misconception?: string }>;
};
export type DataRow = { label: string; value: string; flag?: "alto" | "bajo" | "normal" };
export type InterpretItem = ItemBase & { primitive: "interpretar"; data: DataRow[]; model: string; rubric: Rubric };
export type MarkItem = ItemBase & {
  primitive: "marcar";
  /** Ruta de la imagen o del esquema, a producir. */
  image: string;
  regions: Array<{ id: string; label: string }>;
  targets: string[];
};
export type DetectItem = ItemBase & {
  primitive: "detectar-error";
  sentences: Array<{ id: string; text: string; wrong: boolean; correction?: string; misconception?: string }>;
};
export type DecisionOption = {
  id: string;
  label: string;
  relevance: "clave" | "util" | "neutro" | "innecesario" | "riesgoso";
  why: string;
  /** Qué le pasa al caso si se elige (para las ramas). */
  consequence?: string;
};
export type DecisionItem = ItemBase & {
  primitive: "decision";
  options: DecisionOption[];
  /** Si se pide justificar por escrito, rúbrica de la justificación. */
  justify?: { model: string; rubric: Rubric };
};

export type Item =
  | FreeItem
  | ChoiceItem
  | TrueFalseItem
  | ClassifyItem
  | OrderItem
  | ConnectItem
  | ChainItem
  | InterpretItem
  | MarkItem
  | DetectItem
  | DecisionItem;

/* ------------------------------------------------------------------ */
/* Respuestas y corrección                                             */
/* ------------------------------------------------------------------ */

export type Answer =
  | { primitive: "libre-corta" | "desarrollo" | "interpretar"; text: string; marks?: Record<string, boolean> }
  | { primitive: "eleccion"; selected: string[]; wroteFirst?: boolean }
  | { primitive: "vf"; value: boolean; text: string; marks?: Record<string, boolean> }
  | { primitive: "clasificar"; placement: Record<string, string> }
  | { primitive: "ordenar"; order: string[] }
  | { primitive: "conectar"; pairs: Array<[string, string]> }
  | { primitive: "cadena"; chain: string[] }
  | { primitive: "marcar"; marked: string[] }
  | { primitive: "detectar-error"; flagged: string[] }
  | { primitive: "decision"; selected: string[]; text?: string; marks?: Record<string, boolean> };

export type GradeResult = {
  category: Category;
  /** 0 a 1, para barras y puntajes. */
  score: number;
  /** Errores conceptuales detectados (ids de Misconception). */
  misconceptions: string[];
  /** Puntos de la rúbrica cubiertos, si hubo rúbrica. */
  covered?: string[];
  /** Puntos obligatorios que faltaron. */
  missing?: string[];
  /** Devolución breve, en voseo. */
  feedback: string;
};

/** Cómo se corrigió: asistida (palabras clave + autoevaluación) o con IA (paso 6). */
export type GraderKind = "asistida" | "ia";

/* ------------------------------------------------------------------ */
/* Personajes, debates y escalera del porqué                           */
/* ------------------------------------------------------------------ */

export type SpeakerId = "nico" | "sofia" | "vega" | "paciente" | "familiar" | "enfermeria";

export type Line = { speaker: SpeakerId; text: string };

export type Stance = "acuerdo" | "desacuerdo" | "depende";
export type Truth = "correcta" | "falsa" | "incompleta" | "discutible";

export type DebateNode = {
  id: string;
  speaker: SpeakerId;
  claim: string;
  truth: Truth;
  /** Rúbrica del argumento: `must` son los puntos clave que hacen cambiar de opinión al compañero. */
  rubric: Rubric;
  assesses: Assessment[];
  /** Respuestas según el resultado (blueprint 5). */
  replies: {
    /** Postura correcta y punto clave cubierto: el compañero concede. */
    concede: Line[];
    /** Postura correcta sin fundamento suficiente: le piden el argumento. */
    askWhy: Line[];
    /** Postura incorrecta: aporta el dato que falta y se repite la ronda. */
    challenge: Line[];
    /** Segunda ronda fallida: el tutor explica. */
    explain: Line[];
  };
  citations: Citation[];
};

export type WhyRung = { item: string; mandatory: boolean };
/** Escalera del porqué de un dato de la historia clínica (blueprint 17). */
export type WhyLadder = { id: string; fact: string; question: string; rungs: WhyRung[] };

/* ------------------------------------------------------------------ */
/* Historia clínica, escenas, misiones y campañas                      */
/* ------------------------------------------------------------------ */

export type FactSection = "motivo" | "enfermedad-actual" | "antecedentes" | "familiares" | "medicacion" | "habitos" | "examen" | "estudios";

export type Fact = { id: string; section: FactSection; label: string; text: string; ladder?: string };

export type HCAction = {
  id: string;
  label: string;
  relevance: "clave" | "util" | "neutro";
  /** Respuesta o hallazgo que se muestra. */
  result: string;
  /** Dato que se suma a la historia clínica. */
  reveals?: string;
};

export type Scene =
  | { id: string; kind: "relato"; title: string; lines: Line[] }
  | { id: string; kind: "hipotesis"; title: string; prompt: string; max: number }
  | { id: string; kind: "historia"; title: string; prompt: string; actions: HCAction[]; nudges?: Array<{ after: number; ifMissing: string; line: Line }> }
  | { id: string; kind: "desafio"; title: string; items: string[]; mandatory: string[] }
  | { id: string; kind: "porque"; title: string; ladders: string[] }
  | { id: string; kind: "debate"; title: string; debate: string }
  | { id: string; kind: "concepto"; title: string; concept: string }
  | { id: string; kind: "giro"; title: string; lines: Line[]; reveals?: string[] }
  /** Ronda de preguntas de un compañero: charla corta, una pregunta atrás de otra (definiciones, diferenciales, métodos). */
  | { id: string; kind: "ronda"; title: string; speaker: SpeakerId; intro: string; items: string[]; /** Modo examen (la mesa): sin pistas. */ exam?: boolean }
  | { id: string; kind: "cierre"; title: string };

/** `n` es el número del acto en el guion (los actos se cargan de a uno y pueden quedar huecos). */
export type Act = { id: string; n?: number; title: string; scenes: Scene[] };

/** `look` elige la ilustración: mujer adulta, hombre adulto o persona mayor (pelo canoso). */
export type Patient = { name: string; age: number; sex: "F" | "M"; context: string; complaint: string; look?: "mujer" | "hombre" | "mayor"; /** Retrato de la galería de pacientes (public/pacientes/<avatar>.webp). */ avatar?: string };

/** Diagnóstico principal, para calibrar las hipótesis iniciales del jugador. `pattern` es una expresión sin barras (sin tildes, en minúsculas). */
export type MissionDx = { pattern: string; name: string; miss: string };

export type Mission = {
  id: string;
  campaign: string;
  /** Número del caso que se muestra ("1.1", "2.1"). */
  code: string;
  title: string;
  dx: MissionDx;
  /** "completa" si todos los actos tienen escenas; "parcial" mientras se carga el contenido. */
  status: "completa" | "parcial";
  patient: Patient;
  /** Conceptos y nivel que hacen falta para desbloquearla. */
  prereqs: Assessment[];
  facts: Fact[];
  acts: Act[];
  /** Actos anunciados que todavía no tienen escenas cargadas. */
  pendingActs: Array<{ id: string; n?: number; title: string }>;
};

export type Campaign = {
  id: string;
  /** Elemento de la matriz maestra. */
  matriz: string;
  title: string;
  /** Eje del Programa integrado. */
  eje: string;
  missions: string[];
};

/** Todo el contenido de una campaña, para registrarlo de una vez. */
export type ContentPack = {
  campaign: Campaign;
  missions: Mission[];
  concepts: Concept[];
  items: Item[];
  debates: DebateNode[];
  ladders: WhyLadder[];
  sources: Source[];
};
