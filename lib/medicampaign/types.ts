/*
 * MediCampaign · modelo de datos.
 *
 * Dos capas:
 * - Seed (estático, en código): fases, semanas, ejes, patologías, núcleos y troncos del Plan Maestro (docs/plan-maestro.md).
 *   No se guarda: se recalcula siempre igual y no ocupa localStorage.
 * - Estado del jugador (db.medicampaign): lo importado desde ChatGPT y todo el progreso. Mismos nombres que las tablas
 *   mc_* del documento de diseño, como arrays dentro de la base local (sin user_id: es de una sola persona).
 *
 * MediQuest no se toca: sus datos solo se leen.
 */

import type { ISODate, Timestamp } from "@/lib/data/types";

/* ───────────── Vocabulario ───────────── */

export const TREES = ["bases", "clinica", "comunitaria"] as const;
export type Tree = (typeof TREES)[number];

export const TREE_LABEL: Record<Tree, string> = {
  bases: "Bases",
  clinica: "Clínica y Terapéutica",
  comunitaria: "Salud Comunitaria",
};

/** Troncos (materias) por árbol. Configurable: agregar acá alcanza. */
export const TRUNKS: Record<Tree, readonly string[]> = {
  bases: ["Anatomía", "Fisiología", "Histología", "Bioquímica", "Patología"],
  clinica: [
    "Clínica médica",
    "Semiología",
    "Infectología",
    "Farmacología I",
    "Farmacología II",
    "Cirugía",
    "Traumatología",
    "Pediatría",
    "Ginecología",
    "Dermatología",
    "Oftalmología",
    "Neurología",
    "Salud mental",
  ],
  comunitaria: ["Salud Comunitaria I", "Salud Comunitaria II", "Salud Comunitaria III"],
};

export const ALL_TRUNKS: readonly string[] = TREES.flatMap((t) => TRUNKS[t]);

export function treeOfTrunk(trunk: string): Tree | null {
  return TREES.find((t) => TRUNKS[t].includes(trunk)) ?? null;
}

export const FACETS = ["definicion", "fisiopatologia", "diagnostico", "clinica", "tratamiento", "complicaciones", "prevencion", "integracion"] as const;
export type Facet = (typeof FACETS)[number];

export const FACET_LABEL: Record<Facet, string> = {
  definicion: "Definición",
  fisiopatologia: "Fisiopatología",
  diagnostico: "Diagnóstico",
  clinica: "Clínica",
  tratamiento: "Tratamiento",
  complicaciones: "Complicaciones",
  prevencion: "Prevención",
  integracion: "Integración",
};

/** Prioridad del plan: roja 🔴 = imprescindible, amarilla 🟡, verde 🟢. */
export const PRIORITIES = ["roja", "amarilla", "verde"] as const;
export type Priority = (typeof PRIORITIES)[number];

export type EjeCode = `E${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}`;

export type NodeKind = "habilidad" | "patologia" | "troncal" | "eje";
export type EdgeKind = "requiere" | "integra" | "eje";

export const QUESTION_TYPES = ["oral", "opcion_multiple", "vf", "completar", "ordenar", "asociar", "diferenciales"] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

/* ───────────── Seed (Plan Maestro) ───────────── */

export type McPhase = { num: 1 | 2 | 3 | 4; name: string; week_from: number; week_to: number; outcome: string };

export type McTroncal = { texto: string; prioridad: Priority };

export type McWeek = {
  num: number;
  /** Lunes a viernes (el documento las escribe de martes a sábado; la app usa lunes). */
  date_from: ISODate;
  date_to: ISODate;
  phase_num: 1 | 2 | 3 | 4;
  eje_codes: EjeCode[];
  /** P1 / P2 del plan. */
  priority: "P1" | "P2";
  title: string;
  troncales: McTroncal[];
  /** Slugs de nodos patologia de la semana. */
  patologias: string[];
  materias_activas: string[];
  dfdct_example: string;
  tip: string;
};

export type McEje = {
  code: EjeCode;
  name: string;
  priority: "P1" | "P2";
  /** Troncos de MediCampaign ("Fco I y II" → Farmacología I y II). */
  materias_clave: string[];
  conexion: string;
  /** Slugs de las patologías nivel 1 del eje. */
  nivel1: string[];
};

export type McNucleo = { num: number; title: string; /** Slugs de patologías o habilidades que marca. */ slugs: string[] };

/** Nodo del seed: patologías del mapa de 440, temas troncales y emblemas de eje. */
export type McSeedNode = {
  slug: string;
  kind: Exclude<NodeKind, "habilidad">;
  title: string;
  tree: Tree | null;
  trunk: string | null;
  eje_code: EjeCode | null;
  week_num: number | null;
  /** Nivel 1/2/3 (solo patologías). */
  level: 1 | 2 | 3 | null;
  priority: Priority | null;
  is_nucleo: boolean;
  /** Grupo del mapa de patologías ("Diabetes", "Cardiopatía isquémica"…). */
  group?: string;
  sistemas?: string[];
  /** Fila del mapa que agrupa varias patologías ("Gonorrea / Chlamydia / EIP"). */
  is_block?: boolean;
};

export type McDaily = { day: "Lun" | "Mar" | "Mié" | "Jue" | "Vie" | "Sáb" | "Dom"; manana: string; noche: string };

export type McSeed = {
  phases: McPhase[];
  weeks: McWeek[];
  ejes: McEje[];
  nodes: McSeedNode[];
  nucleos: McNucleo[];
  /** Distribución diaria (sección 1): mañana comprender, noche recuperar y aplicar. */
  daily: McDaily[];
  /** Pregunta guía de active recall por faceta (sección 6). */
  dfdct_guide: Record<Facet, string>;
  /** Criterios para avanzar de semana (sección 9): base del Jefe de semana. */
  criterios: string[];
};

/* ───────────── Contenido importado ───────────── */

export type Ficha = {
  definicion: string;
  cadena: string[];
  puntos_clave: string[];
  perla_oral: string;
  error_frecuente: string;
  bibliografia: string[];
};

export type DfdctFacet = { contenido: string; pregunta_guia: string };
export type Dfdct = Record<Facet, DfdctFacet>;

export type CasoBreve = { enunciado: string; diferenciales_esperados: string[] };

/** Nodo creado o completado por un import. Para patologia/troncal/eje solo trae el contenido (el resto es del seed). */
export type McNode = {
  slug: string;
  kind: NodeKind;
  title: string;
  tree: Tree | null;
  trunk: string | null;
  eje_code: EjeCode | null;
  week_num: number | null;
  level: 1 | 2 | 3 | null;
  priority: Priority | null;
  is_nucleo: boolean;
  /** Slugs de patologías que sostiene (habilidad). */
  patologias: string[];
  ficha: Ficha | null;
  /** Puede venir incompleto: cada parte del import suma facetas. */
  dfdct: Partial<Dfdct> | null;
  caso: CasoBreve | null;
  /** true si no estaba en el seed y se creó desde un import (patología desconocida → N3). */
  created_by_import: boolean;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type McEdge = {
  from_slug: string;
  to_slug: string;
  kind: EdgeKind;
  /** El destino todavía no existe: se resuelve cuando aparezca. */
  pending: boolean;
};

type QBase = {
  /** id del JSON ("slug-q3"). Único en toda la campaña. */
  ext_id: string;
  node_slug: string;
  trunk: string;
  facet: Facet | null;
  priority: Priority;
  difficulty: 1 | 2 | 3;
  explicacion: string;
  source: "gpt" | "banco" | "seed";
  /** Pregunta real del banco de For her vinculada ("La tomaron"). */
  bank_question_id: string | null;
};

export type QuestionPayload =
  | { type: "oral"; enunciado: string; respuesta_modelo: string; puntos_clave: string[]; repregunta?: string }
  | { type: "opcion_multiple"; enunciado: string; opciones: Array<{ texto: string; correcta: boolean; explicacion: string }> }
  | { type: "vf"; enunciado: string; correcta: boolean }
  | { type: "completar"; enunciado: string; respuestas_aceptadas: string[] }
  | { type: "ordenar"; enunciado: string; pasos: string[] }
  | { type: "asociar"; enunciado: string; pares: Array<[string, string]> }
  | { type: "diferenciales"; enunciado: string; esperados: string[] };

export type McQuestion = QBase & { payload: QuestionPayload };

/* ───────────── Progreso ───────────── */

/** Calidad de una respuesta. Las cerradas usan ok/fail; orales y diferenciales, la autoevaluación. */
export type AttemptResult = "ok" | "fail" | "flojo" | "aceptable" | "solido";

export type McAttempt = {
  id: string;
  question_id: string;
  result: AttemptResult;
  /** Índices de puntos clave tildados (orales) o diferenciales acertados. */
  checked_points: number[] | null;
  /** Contexto: encuentro, desafío, repaso o jefe de semana. */
  context: "encuentro" | "desafio" | "repaso" | "jefe";
  xp: number;
  created_at: Timestamp;
};

/** Solo se guardan abierto y dominado: bloqueado/disponible se derivan del grafo. */
export type NodeState = "bloqueado" | "disponible" | "abierto" | "dominado";
export type Metal = "bronce" | "plata" | "oro" | "diamante";

export type McNodeProgress = {
  node_slug: string;
  state: "abierto" | "dominado";
  metal: Metal | null;
  facets_done: Facet[];
  /** 0–100: base de los atributos del PJ. */
  mastery: number;
  opened_with: "punto" | "atajo" | null;
  /** Escalón del repaso espaciado: 0 = 24 h, 1 = 7 d, 2 = 21 d, 3 = 30 d. */
  step: 0 | 1 | 2 | 3;
  due_at: Timestamp | null;
  last_review_at: Timestamp | null;
  /** "Lo leí" ya dio XP. */
  read_at: Timestamp | null;
  /** Cuándo se dominó (para saber dónde está parado el personaje). */
  mastered_at?: Timestamp | null;
  opened_at: Timestamp;
};

export type McWeekProgress = {
  week_num: number;
  revealed_at: Timestamp | null;
  /** Revelada antes de tiempo ("Adelantar semana", 3 puntos). */
  advanced: boolean;
  briefing_at: Timestamp | null;
  boss_attempts: number;
  conquered_at: Timestamp | null;
};

export type McPlayer = {
  name: string;
  /** Retrato de la galería de avatares (por defecto "sergio", el personaje de MediQuest). */
  avatar: string;
  xp: number;
  level: number;
  skill_points: number;
  streak: number;
  /** Último día con actividad (para la racha). */
  last_active: ISODate | null;
  /** Comodín extra de la semana (el domingo es automático). */
  freezes_left: number;
  sound_on: boolean;
  /** Vestuario elegido en el hub (ropa de un rango ya alcanzado y accesorios a la vista). Sin esto, el del rango. */
  look?: McLook;
};

export type McLook = { outfit: number; hidden: string[] };

export type XpSource = "pregunta" | "lectura" | "desafio" | "repaso" | "jefe" | "briefing" | "nivel" | "conquista" | "gasto" | "cofre" | "mision";

/** Libro de XP y puntos: auditable y recalculable. amount es XP; points son puntos de habilidad (+/-). */
/** `energy`: minutos de energía extra del día (retos y cofre), que se suman a los de Foco. */
export type McXpEvent = { id: string; source: XpSource; ref: string; amount: number; points: number; energy?: number; created_at: Timestamp };

export type McAchievement = { code: string; unlocked_at: Timestamp };

export type McImportReport = {
  nodes_new: string[];
  nodes_merged: string[];
  questions_new: number;
  questions_skipped: number;
  warnings: string[];
};

export type McImport = {
  id: string;
  week_num: number;
  part: number;
  total_parts: number;
  /** JSON tal cual se pegó (ya reparado). Vacío si vino incluido en la app (se vuelve a leer del archivo). */
  raw: string;
  /** Si vino de public/contenido/campaign: ruta del archivo y hash del contenido aplicado. */
  bundle?: string;
  bundle_hash?: string;
  status: "aplicado" | "descartado";
  report: McImportReport;
  created_at: Timestamp;
};

/** Todo lo de MediCampaign dentro de la base local (db.medicampaign). */
export type MedicampaignState = {
  version: 1;
  nodes: McNode[];
  edges: McEdge[];
  questions: McQuestion[];
  attempts: McAttempt[];
  node_progress: McNodeProgress[];
  week_progress: McWeekProgress[];
  player: McPlayer;
  xp_events: McXpEvent[];
  achievements: McAchievement[];
  imports: McImport[];
};

export function emptyCampaign(): MedicampaignState {
  return {
    version: 1,
    nodes: [],
    edges: [],
    questions: [],
    attempts: [],
    node_progress: [],
    week_progress: [],
    player: { name: "", avatar: "sergio", xp: 0, level: 1, skill_points: 3, streak: 0, last_active: null, freezes_left: 1, sound_on: false },
    xp_events: [],
    achievements: [],
    imports: [],
  };
}
