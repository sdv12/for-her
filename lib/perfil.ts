/*
 * Modo del sitio. El mismo código arma dos sitios:
 * - personal (por defecto): For her, con su plan, sus semanas y sus datos de arranque.
 * - general: Antibocha, para cualquier alumno; arranca vacío y se arma con las materias que eligió.
 * Se elige en el build con NEXT_PUBLIC_PERFIL=general (variable del sitio en Netlify).
 */

export type Perfil = "personal" | "general";

export const PERFIL: Perfil = process.env.NEXT_PUBLIC_PERFIL === "general" ? "general" : "personal";

export const IS_GENERAL = PERFIL === "general";

export const APP = IS_GENERAL
  ? {
      name: "Antibocha",
      description: "Estudiá medicina jugando y no te bochen: casos, campañas, tarjetas y simulacro según las materias que te faltan.",
    }
  : {
      name: "For her",
      description: "Estudio activo para el examen oral integrador: plan, tarjetas, simulacro y tribunal.",
    };

/** Rótulo del examen y lo que se muestra mientras no hay fecha. */
export const EXAM = IS_GENERAL ? { label: "Tu próximo examen", sinFecha: "Sin fecha" } : { label: "Examen oral integrador", sinFecha: "Marzo 2027" };
