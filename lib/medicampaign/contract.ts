import { z } from "zod";
import { FACETS, PRIORITIES } from "./types";

/*
 * Contrato del JSON semanal que llega de ChatGPT (versión 2, ver la plantilla en el Briefing).
 * Solo describe la forma: la reparación tolerante, la fusión y la vista previa son del paso del Briefing.
 */

const text = z.string().trim().min(1, "No puede estar vacío.");
const slug = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "El slug va en minúscula, sin acentos ni ñ y con guiones.");

const facet = z.enum(FACETS).nullable();
const priority = z.enum(PRIORITIES);

const questionBase = {
  id: text,
  tronco: text,
  faceta: facet,
  prioridad: priority,
  dificultad: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  explicacion: z.string().default(""),
};

export const questionSchema = z.discriminatedUnion("tipo", [
  z.object({
    ...questionBase,
    tipo: z.literal("oral"),
    enunciado: text,
    respuesta_modelo: text,
    puntos_clave: z.array(text).min(1, "Una oral necesita puntos clave."),
    repregunta: z.string().optional(),
  }),
  z.object({
    ...questionBase,
    tipo: z.literal("opcion_multiple"),
    enunciado: text,
    opciones: z
      .array(z.object({ texto: text, correcta: z.boolean(), explicacion: z.string().default("") }))
      .length(4, "Tienen que ser exactamente 4 opciones.")
      .refine((o) => o.filter((x) => x.correcta).length === 1, "Tiene que haber exactamente 1 opción correcta."),
  }),
  z.object({ ...questionBase, tipo: z.literal("vf"), enunciado: text, correcta: z.boolean() }),
  z.object({
    ...questionBase,
    tipo: z.literal("completar"),
    enunciado: text.refine((s) => s.includes("___"), "El enunciado tiene que tener el hueco ____."),
    respuestas_aceptadas: z.array(text).min(1),
  }),
  z.object({ ...questionBase, tipo: z.literal("ordenar"), enunciado: text, pasos: z.array(text).min(2) }),
  z.object({ ...questionBase, tipo: z.literal("asociar"), enunciado: text, pares: z.array(z.tuple([text, text])).min(2) }),
  z.object({ ...questionBase, tipo: z.literal("diferenciales"), enunciado: text, esperados: z.array(text).min(1) }),
]);

const fichaSchema = z.object({
  definicion: text,
  cadena: z.array(text).min(1),
  puntos_clave: z.array(text).min(1),
  perla_oral: text,
  error_frecuente: z.string().default(""),
  bibliografia: z.array(z.string()).default([]),
});

const facetContent = z.object({ contenido: text, pregunta_guia: text });

const habilidadSchema = z.object({
  slug,
  tipo: z.literal("habilidad"),
  titulo: text,
  tronco: text,
  patologias: z.array(slug).default([]),
  requiere: z.array(slug).default([]),
  integra: z.array(slug).default([]),
  ficha: fichaSchema,
  preguntas: z.array(questionSchema).default([]),
});

const patologiaSchema = z.object({
  slug,
  tipo: z.literal("patologia"),
  titulo: z.string().optional(),
  /** Todas las facetas son opcionales: una parte puede traer solo algunas y la app fusiona. */
  dfdct: z.partialRecord(z.enum(FACETS), facetContent).default({}),
  caso_breve: z.object({ enunciado: text, diferenciales_esperados: z.array(text).min(1) }).optional(),
  requiere: z.array(slug).default([]),
  integra: z.array(slug).default([]),
  preguntas: z.array(questionSchema).default([]),
});

export const importSchema = z.object({
  version: z.literal(2, "La plantilla es de otra versión: tiene que decir \"version\": 2."),
  parte: z
    .object({
      numero: z.number().int().min(1),
      total: z.number().int().min(1),
      bloque: z.string().default(""),
    })
    .default({ numero: 1, total: 1, bloque: "" }),
  semana: z.object({
    numero: z.number().int().min(1).max(24),
    eje: z.string().regex(/^E(10|[1-9])$/, "El eje va de E1 a E10."),
    titulo: z.string().default(""),
  }),
  nodos: z.array(z.discriminatedUnion("tipo", [habilidadSchema, patologiaSchema])).min(1, "No trae nodos."),
});

export type ImportJson = z.infer<typeof importSchema>;
export type ImportQuestion = z.infer<typeof questionSchema>;
export type ImportHabilidad = z.infer<typeof habilidadSchema>;
export type ImportPatologia = z.infer<typeof patologiaSchema>;
