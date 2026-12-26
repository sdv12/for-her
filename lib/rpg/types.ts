/*
 * Medical RPG: tipos del contenido. El contenido académico vive en lib/rpg/content y en los packs de MediQuest
 * (que se leen, nunca se modifican); los componentes de components/features/rpg solo lo muestran.
 */

/** Profundidad: A comprensión, B profundización médica, C nivel tribunal. */
export type Nivel = "A" | "B" | "C";

export type Competencia =
  | "conocimiento"
  | "fisiopatologia"
  | "clinica"
  | "diagnostico"
  | "diferencial"
  | "terapeutica"
  | "integracion"
  | "defensa";

export type SeccionId =
  | "definicion"
  | "clasificacion"
  | "epidemiologia"
  | "etiologia"
  | "factores"
  | "anatomia"
  | "histologia"
  | "fisiologia"
  | "bioquimica"
  | "fp-molecular"
  | "fp-sistemica"
  | "anatomia-patologica"
  | "manifestaciones"
  | "semiologia"
  | "diagnostico"
  | "criterios"
  | "laboratorio"
  | "imagenes"
  | "diferenciales"
  | "tto-no-farmacologico"
  | "tto-farmacologico"
  | "mecanismos"
  | "indicaciones"
  | "adversos"
  | "comp-agudas"
  | "comp-cronicas"
  | "pronostico"
  | "prevencion"
  | "seguimiento"
  | "comunitaria"
  | "integracion"
  | "casos"
  | "preguntas"
  | "bibliografia";

/** Una etapa de cadena causal. `etapa` es el rótulo corto (Causa, Mecanismo…); `explica` se despliega. */
export type Paso = { etapa: string; titulo: string; explica: string };

export type Opcion = { texto: string; ok: boolean; por: string };

/** Comprobación: pregunta con explicación de cada opción. Es lo único que da experiencia y competencias. */
export type Chequeo = {
  id: string;
  competencia: Competencia;
  dificultad: 1 | 2 | 3;
  pregunta: string;
  opciones: Opcion[];
  explica: string;
};

export type Bloque =
  | { t: "texto"; nivel: Nivel; titulo?: string; texto: string }
  | { t: "cadena"; nivel: Nivel; titulo: string; pasos: Paso[] }
  | { t: "tabla"; nivel: Nivel; titulo: string; columnas: string[]; filas: string[][]; nota?: string }
  | { t: "correlacion"; nivel: Nivel; estructura: string; normal: string; alterada: string; clinica: string }
  | { t: "farmaco"; nivel: Nivel; id: string }
  | { t: "perla"; nivel: Nivel; texto: string }
  | { t: "tribunal"; nivel: Nivel; pregunta: string; respuesta: string }
  | ({ t: "chequeo"; nivel: Nivel } & Chequeo);

export type Seccion = {
  bloques: Bloque[];
  /** Ids de fuentes (obra y autor; sin capítulos ni páginas mientras no estén verificados). */
  fuentes: string[];
  /** Datos que hay que cotejar con la guía vigente. */
  verificar?: string[];
};

/** Un punto que el tribunal espera escuchar. Si falta, repregunta; si sigue faltando, explica el mecanismo. */
export type PuntoOral = { id: string; texto: string; claves: string[]; repregunta: string; explica: string };

/** Pregunta del tribunal oral (defensa oral). `profundiza` es la que sigue si la respuesta fue completa. */
export type PreguntaOral = {
  id: string;
  dificultad: 1 | 2 | 3;
  tema: SeccionId;
  pregunta: string;
  puntos: PuntoOral[];
  modelo: string;
  profundiza?: string;
};

/** Expediente escrito a mano. Las secciones que falten se completan con los conceptos de la campaña. */
export type ExpedienteManual = {
  id: string;
  /** Campaña de MediQuest de la que toma conceptos y misiones. */
  campaign: string;
  resumen: string;
  secciones: Partial<Record<SeccionId, Seccion>>;
  /** Otros expedientes con los que se integra. */
  relacionados?: string[];
  /** Preguntas del tribunal: son las que evalúan la defensa oral. */
  oral?: PreguntaOral[];
};

export type Farmaco = {
  id: string;
  nombre: string;
  grupo: string;
  diana: string;
  mecanismo: string;
  efectos: string;
  indicaciones: string;
  contraindicaciones: string;
  adversos: string;
  interacciones: string;
  eleccion: string;
  fuentes: string[];
  verificar?: string[];
};
