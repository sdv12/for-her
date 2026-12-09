import type { Source } from "../../types";

/* Fuentes de la campaña de anemias. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ANEMIA_SOURCES: Source[] = [
  { id: "sah-guias", title: "Guías de diagnóstico y tratamiento (vigentes)", author: "Sociedad Argentina de Hematología", kind: "guia", scope: "Anemia ferropénica, anemias megaloblásticas, anemias hemolíticas y transfusión" },
  { id: "harrison-anemia", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Enfoque de la anemia, metabolismo del hierro, déficit de B12 y folato, hemólisis" },
  { id: "guyton-anemia", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Eritropoyesis, eritropoyetina, absorción del hierro y respuesta cardiovascular a la anemia" },
  { id: "robbins-anemia", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Clasificación morfológica de las anemias, talasemias y hemólisis" },
  { id: "goodman-anemia", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Sales de hierro oral, hierro intravenoso, vitamina B12 y ácido fólico" },
  { id: "williams-gine", title: "Williams. Ginecología", author: "Hoffman y colaboradores", kind: "libro", scope: "Leiomiomas uterinos y sangrado uterino anormal" },
  { id: "argente-anemia", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Síndrome anémico, palidez, soplos funcionales, coiloniquia y glositis" },
];
