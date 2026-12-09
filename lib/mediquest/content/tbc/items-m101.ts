import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 10.1 (Javier, 35 años): tuberculosis pulmonar bacilífera, tratamiento, adherencia y contactos. */

/* ---------------- Acto I: el consultorio ---------------- */
export const M101_ACTO1: Item[] = [
  free({
    id: "m101-def",
    speaker: "vega",
    prompt: "¿Qué es la tuberculosis y cómo se contagia?",
    assesses: [{ concept: "tbc-definicion", level: 2 }],
    model: "Es una infeccion por Mycobacterium tuberculosis, un bacilo acido-alcohol resistente de crecimiento lento. Se contagia por via aerea, en nucleos de goticas que elimina una persona con tuberculosis pulmonar bacilifera al toser o hablar.",
    rubric: rubric([pt("bacilo", "Mycobacterium tuberculosis.", "mycobacterium", "bacilo de koch", "micobacteria"), pt("aerea", "Por vía aérea.", "aerea", "aire", "goticas", "gotitas"), pt("pulmonar", "La contagia la forma pulmonar.", "pulmonar", "bacilifer", "tose")]),
    hints: hints("¿Qué germen es?", "Una micobacteria.", "¿Cómo pasa de persona a persona?", "Por el aire, al toser."),
    explanation: "Contagia la tuberculosis pulmonar con bacilos en el esputo, no la infección latente.",
    difficulty: 1,
    citations: [ref("msal-tbc")],
  }),
  free({
    id: "m101-sintomatico",
    speaker: "nico",
    prompt: "Javier tose y escupe hace cinco semanas, tiene fiebre a la tarde, transpira de noche, bajó 7 kilos y escupió con sangre. ¿Qué pensás y qué pedís primero?",
    assesses: [{ concept: "tbc-sintomatico", level: 4 }],
    model: "Es un sintomatico respiratorio, con tos y expectoracion de mas de dos semanas, sindrome de impregnacion y hemoptisis: pienso en una tuberculosis pulmonar. Pido baciloscopia seriada de esputo y radiografia de torax, sin olvidar el cancer de pulmon en un fumador.",
    rubric: rubric(
      [pt("tbc", "Tuberculosis pulmonar.", "tuberculosis", "tbc", "\\btb\\b"), pt("sintomatico", "Sintomático respiratorio: más de dos semanas.", "sintomatico respiratorio", "dos semanas", "15 dias"), pt("baciloscopia", "Baciloscopia de esputo.", "baciloscopia", "esputo", "ziehl")],
      [pt("cancer", "Considera el cáncer de pulmón.", "cancer", "neoplasia", "tumor")],
    ),
    hints: hints("¿Cuánto hace que tose?", "Más de dos semanas.", "¿Qué estudio simple confirma?", "La baciloscopia de esputo."),
    explanation: "Tos de más de dos semanas: baciloscopia. Es la puerta de entrada al diagnóstico.",
    difficulty: 2,
    citations: [ref("msal-tbc"), ref("argente-tbc")],
  }),
  chain({
    id: "m101-cadena-impregnacion",
    prompt: "¿Por qué Javier transpira de noche y bajó 7 kilos? Armá la cadena.",
    assesses: [{ concept: "tbc-impregnacion", level: 3 }],
    start: "Infección crónica por el bacilo en el pulmón",
    end: "Fiebre vespertina, sudoración nocturna y pérdida de peso",
    links: [
      { id: "respuesta", label: "Respuesta inmune sostenida con macrófagos activados" },
      { id: "citoquinas", label: "Liberación de citoquinas: TNF alfa, IL-1 e IL-6" },
      { id: "efectos", label: "Actúan sobre el hipotálamo (fiebre) y aumentan el catabolismo y la anorexia" },
    ],
    traps: [{ id: "tos", label: "Adelgaza porque tose mucho y gasta energía", why: "La tos no explica la pérdida de peso: la explican las citoquinas de la inflamación crónica." }],
    hints: hints("¿Qué libera la inflamación crónica?", "Citoquinas.", "¿Cuál se llamaba «caquectina»?", "El TNF alfa."),
    explanation: "El síndrome de impregnación es la cara sistémica de la inflamación crónica.",
    difficulty: 3,
    citations: [ref("robbins-tbc")],
  }),
];

export const M101_RONDA1: Item[] = [
  choice({
    id: "m101-r1-factores",
    speaker: "nico",
    prompt: "¿Qué aumenta el riesgo de pasar de infección a enfermedad tuberculosa? Marcá todas.",
    assesses: [{ concept: "tbc-infeccion-enfermedad", level: 2 }],
    multiple: true,
    options: [
      opt("vih", "Infección por VIH", true, "Es el factor de riesgo más fuerte."),
      opt("diabetes", "Diabetes", true, "Altera la inmunidad celular."),
      opt("alcohol", "Alcohol, desnutrición y tabaco", true, "Bajan las defensas del pulmón y del organismo."),
      opt("anti-tnf", "Corticoides o anti-TNF", true, "El TNF es clave para mantener el granuloma."),
      opt("hta", "Hipertensión arterial", false, "No cambia la inmunidad frente al bacilo."),
    ],
    hints: hints("¿Qué sostiene al granuloma?", "La inmunidad celular.", "¿Qué la baja?", "VIH, diabetes, alcohol, fármacos."),
    explanation: "Todo lo que baja la inmunidad celular despierta al bacilo latente.",
    difficulty: 2,
    citations: [ref("mandell-tbc")],
  }),
  choice({
    id: "m101-r1-diferencial",
    speaker: "nico",
    prompt: "Fumador, tos crónica, pérdida de peso y hemoptisis. ¿Qué dos diagnósticos no podés dejar de pensar?",
    assesses: [{ concept: "tbc-sintomatico", level: 3 }],
    options: [
      opt("tbc-cancer", "Tuberculosis y cáncer de pulmón", true, "Comparten tos, hemoptisis y pérdida de peso."),
      opt("bronquitis", "Bronquitis aguda y gripe", false, "No explican cinco semanas con pérdida de peso."),
      opt("asma", "Asma y reflujo", false, "No dan hemoptisis ni consunción."),
    ],
    hints: hints("¿Qué da hemoptisis?", "Lesiones que destruyen tejido.", "¿Y en un fumador?", "También el cáncer."),
    explanation: "La baciloscopia y la radiografía ayudan a separarlos; a veces conviven.",
    difficulty: 2,
    citations: [ref("argente-tbc")],
  }),
];

/* ---------------- Acto II: los estudios ---------------- */
export const M101_ACTO2: Item[] = [
  decision({
    id: "m101-estudios",
    speaker: "sofia",
    prompt: "¿Qué estudios pedís a Javier?",
    assesses: [{ concept: "tbc-diagnostico", level: 3 }],
    options: [
      { id: "baciloscopia", label: "Baciloscopia seriada de esputo (dos muestras) y cultivo", relevance: "clave", why: "Confirma el bacilo; el cultivo permite estudiar la sensibilidad." },
      { id: "molecular", label: "Prueba molecular rápida en esputo", relevance: "clave", why: "Detecta el bacilo y la resistencia a rifampicina en horas." },
      { id: "rx", label: "Radiografía de tórax", relevance: "clave", why: "Muestra la extensión y las cavidades." },
      { id: "vih", label: "Prueba de VIH, glucemia y hepatograma basal", relevance: "util", why: "Factores de riesgo y control antes de los fármacos." },
      { id: "tac", label: "Tomografía de tórax de entrada en lugar del esputo", relevance: "innecesario", why: "No confirma el diagnóstico: lo confirma el esputo." },
    ],
    hints: hints("¿Qué muestra confirma?", "El esputo.", "¿Qué detecta la resistencia rápido?", "La prueba molecular."),
    explanation: "El diagnóstico de la tuberculosis pulmonar es bacteriológico.",
    difficulty: 2,
    citations: [ref("msal-tbc"), ref("oms-tbc")],
    verify: ["Algoritmo diagnóstico vigente."],
  }),
  free({
    id: "m101-baciloscopia",
    speaker: "vega",
    prompt: "¿Qué busca la baciloscopia y por qué se llama «ácido-alcohol resistente» al bacilo?",
    assesses: [{ concept: "tbc-diagnostico", level: 3 }],
    model: "Busca bacilos en el esputo con la tincion de Ziehl-Neelsen. La pared de la micobacteria es rica en lipidos, como los acidos micolicos: retiene la fucsina y no se decolora con acido y alcohol, por eso se ven rojos sobre fondo azul.",
    rubric: rubric([pt("ziehl", "Tinción de Ziehl-Neelsen.", "ziehl"), pt("pared", "Pared rica en lípidos o ácidos micólicos.", "lipidos", "micolicos", "cera", "pared"), pt("no-decolora", "No se decolora con ácido y alcohol.", "no se decolora", "retiene")]),
    hints: hints("¿Qué tinción se usa?", "Ziehl-Neelsen.", "¿Qué tiene de especial la pared?", "Lípidos: ácidos micólicos."),
    explanation: "Esa misma pared lo hace resistente y de crecimiento lento.",
    difficulty: 2,
    citations: [ref("mandell-tbc")],
  }),
];

export const M101_RONDA2: Item[] = [
  choice({
    id: "m101-r2-rx",
    speaker: "sofia",
    prompt: "¿Dónde se ubica típicamente la tuberculosis de reactivación en la radiografía?",
    assesses: [{ concept: "tbc-cavitacion", level: 2 }],
    options: [
      opt("apices", "Segmentos apicales y posteriores de los lóbulos superiores, a menudo con cavidad", true, "Hay más oxígeno para un bacilo aerobio."),
      opt("bases", "Bases pulmonares", false, "Es más propio de la aspiración o de otras neumonías."),
      opt("hilio", "Solo el hilio, sin lesión pulmonar", false, "Es más propio de la primoinfección en niños."),
    ],
    hints: hints("¿El bacilo necesita oxígeno?", "Sí: es aerobio.", "¿Dónde hay más oxígeno en el pulmón?", "En los vértices."),
    explanation: "Vértice y cavidad: pensar en tuberculosis.",
    difficulty: 1,
    citations: [ref("robbins-tbc")],
  }),
  tf({
    id: "m101-r2-ppd",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una PPD positiva confirma que el paciente tiene tuberculosis activa.",
    answer: false,
    assesses: [{ concept: "tbc-ppd", level: 3 }],
    model: "Falso. La PPD indica infeccion, no enfermedad: puede ser positiva en una infeccion latente o por la BCG. La tuberculosis activa se confirma con la bacteriologia.",
    rubric: rubric([pt("infeccion", "Indica infección, no enfermedad.", "infeccion", "no enfermedad", "latente"), pt("bacteriologia", "La activa se confirma con bacteriología.", "baciloscopia", "cultivo", "bacteriolog")], [pt("bcg", "La BCG puede positivizarla.", "bcg")]),
    hints: hints("¿Qué mide la PPD?", "La respuesta inmune al bacilo.", "¿Distingue latente de activa?", "No las distingue."),
    explanation: "La PPD sirve sobre todo para estudiar contactos, no para diagnosticar enfermedad.",
    difficulty: 2,
    citations: [ref("mandell-tbc")],
  }),
];

/* ---------------- Acto III: qué pasa adentro ---------------- */
export const M101_ACTO3: Item[] = [
  chain({
    id: "m101-cadena-granuloma",
    prompt: "El bacilo llega al alvéolo. Armá la cadena hasta el granuloma.",
    assesses: [{ concept: "tbc-granuloma", level: 3 }],
    start: "Bacilo inhalado que llega al alvéolo",
    end: "Granuloma con necrosis caseosa central",
    links: [
      { id: "macrofago", label: "Los macrófagos lo fagocitan pero no lo destruyen" },
      { id: "th1", label: "Los linfocitos T CD4 (Th1) liberan interferón gamma" },
      { id: "activacion", label: "Los macrófagos activados se transforman en células epitelioides y gigantes de Langhans" },
    ],
    traps: [{ id: "neutrofilos", label: "Los neutrófilos lo eliminan y forman un absceso", why: "La defensa frente al bacilo es la inmunidad celular con macrófagos y linfocitos T, que forma granulomas, no abscesos." }],
    hints: hints("¿Qué célula lo come primero?", "El macrófago.", "¿Quién activa al macrófago?", "El linfocito Th1, con interferón gamma."),
    explanation: "El granuloma contiene al bacilo: por eso caer la inmunidad celular lo libera.",
    difficulty: 3,
    citations: [ref("robbins-tbc")],
  }),
  chain({
    id: "m101-cadena-cavidad",
    prompt: "¿Por qué Javier tiene una cavidad en el vértice derecho y por qué eso lo vuelve muy contagioso? Armá la cadena.",
    assesses: [{ concept: "tbc-cavitacion", level: 4 }],
    start: "Reactivación del bacilo en el vértice pulmonar",
    end: "Cavidad con muchos bacilos que salen con la tos",
    links: [
      { id: "oxigeno", label: "El bacilo aerobio se multiplica donde hay más oxígeno" },
      { id: "caseosa", label: "La necrosis caseosa se licúa" },
      { id: "drenaje", label: "El material se vacía por un bronquio y queda una cavidad aireada" },
    ],
    traps: [{ id: "absceso", label: "Es un absceso por anaerobios", why: "El absceso pulmonar por aspiración suele ser declive; la cavidad apical con síndrome de impregnación es tuberculosis hasta demostrar lo contrario." }],
    hints: hints("¿Por qué arriba?", "Más oxígeno.", "¿Qué pasa con el caseum?", "Se licúa y drena por un bronquio."),
    explanation: "La cavidad es un cultivo a cielo abierto: por eso los cavitarios contagian tanto.",
    difficulty: 4,
    citations: [ref("robbins-tbc"), ref("mandell-tbc")],
  }),
];

export const M101_RONDA3: Item[] = [
  connect({
    id: "m101-r3-lesiones",
    speaker: "nico",
    prompt: "Uní cada lesión con su significado.",
    assesses: [{ concept: "tbc-granuloma", level: 2 }],
    left: [
      { id: "ghon", label: "Complejo de Ghon" },
      { id: "cavidad", label: "Cavidad apical" },
      { id: "miliar", label: "Patrón miliar" },
      { id: "langhans", label: "Célula gigante de Langhans" },
    ],
    right: [
      { id: "primo", label: "Primoinfección: foco periférico y ganglio hiliar" },
      { id: "reactivacion", label: "Reactivación con muchos bacilos" },
      { id: "sangre", label: "Diseminación por la sangre" },
      { id: "granuloma", label: "Macrófagos fusionados en el granuloma" },
    ],
    pairs: [
      ["ghon", "primo"],
      ["cavidad", "reactivacion"],
      ["miliar", "sangre"],
      ["langhans", "granuloma"],
    ],
    hints: hints("¿Qué deja la primera infección?", "El complejo de Ghon.", "¿Y la diseminación?", "Granitos de mijo: miliar."),
    explanation: "Primoinfección, reactivación y diseminación: tres momentos de la misma enfermedad.",
    difficulty: 2,
    citations: [ref("robbins-tbc")],
  }),
  tf({
    id: "m101-r3-latente",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una persona con infección tuberculosa latente contagia a sus convivientes.",
    answer: false,
    assesses: [{ concept: "tbc-infeccion-enfermedad", level: 3 }],
    model: "Falso. En la infeccion latente el bacilo esta contenido en granulomas: no hay sintomas ni bacilos en el esputo, asi que no contagia. Contagia la tuberculosis pulmonar activa bacilifera.",
    rubric: rubric([pt("contenido", "El bacilo está contenido.", "contenido", "granuloma"), pt("no-contagia", "No contagia.", "no contagia")], [], [pen("contagia", "Dice que contagia.", { keywords: ["latente contagia"], misconception: "tbc-latente-contagia" })]),
    hints: hints("¿Tiene bacilos en el esputo?", "No los tiene.", "¿Tose?", "No: no tiene síntomas."),
    explanation: "Latente: tratar para que no se active. Activa: tratar y cortar el contagio.",
    difficulty: 2,
    citations: [ref("mandell-tbc")],
  }),
];

/* ---------------- Acto IV: el tratamiento ---------------- */
export const M101_ACTO4: Item[] = [
  decision({
    id: "m101-tratamiento",
    speaker: "vega",
    prompt: "Baciloscopia positiva, prueba molecular sin resistencia a rifampicina, VIH negativo, hepatograma normal. ¿Qué indicás?",
    assesses: [{ concept: "tbc-tratamiento", level: 4 }],
    options: [
      { id: "hrze", label: "Fase intensiva de 2 meses con isoniazida, rifampicina, pirazinamida y etambutol, y luego 4 meses de isoniazida y rifampicina", relevance: "clave", why: "Es el esquema de la tuberculosis sensible." },
      { id: "tdo", label: "Tratamiento directamente observado en el centro de salud", relevance: "clave", why: "Asegura la adherencia." },
      { id: "notificar", label: "Notificar el caso y citar a los convivientes", relevance: "clave", why: "Es obligatorio y protege a la familia." },
      { id: "aislamiento", label: "Ventilar, barbijo al toser y no compartir ambientes cerrados las primeras semanas", relevance: "util", why: "Mientras sea bacilífero puede contagiar." },
      { id: "mono", label: "Isoniazida sola por 6 meses", relevance: "riesgoso", why: "Un solo fármaco en una enfermedad activa selecciona resistencia." },
    ],
    hints: hints("¿Cuántos fármacos en la fase intensiva?", "Cuatro.", "¿Cuánto dura todo?", "Seis meses."),
    explanation: "2HRZE/4HR, observado, notificado y con estudio de contactos.",
    difficulty: 3,
    citations: [ref("msal-tbc"), ref("oms-tbc")],
    verify: ["Esquema vigente."],
  }),
];

export const M101_RONDA4: Item[] = [
  order({
    id: "m101-r4-fases",
    speaker: "sofia",
    prompt: "Ordená el recorrido del tratamiento de Javier.",
    assesses: [{ concept: "tbc-tratamiento", level: 2 }],
    steps: [
      { id: "confirmar", label: "Confirmar el diagnóstico y la sensibilidad" },
      { id: "intensiva", label: "Fase intensiva: 2 meses con cuatro fármacos" },
      { id: "control", label: "Baciloscopia de control al final del segundo mes" },
      { id: "continuacion", label: "Fase de continuación: 4 meses con isoniazida y rifampicina" },
      { id: "alta", label: "Alta con el resultado registrado" },
    ],
    hints: hints("Primero, ¿qué hay que saber?", "Si el bacilo es sensible.", "¿Cuándo se controla el esputo?", "Al terminar la fase intensiva."),
    explanation: "La baciloscopia de control dice si la respuesta va bien.",
    difficulty: 1,
    citations: [ref("msal-tbc")],
  }),
  choice({
    id: "m101-r4-varios",
    speaker: "sofia",
    prompt: "¿Por qué la tuberculosis se trata con varios fármacos a la vez?",
    assesses: [{ concept: "tbc-resistencia", level: 3 }],
    options: [
      opt("resistencia", "Porque en una lesión con millones de bacilos siempre hay mutantes resistentes a un fármaco: varios a la vez evitan seleccionarlos", true, "Es poco probable una mutante resistente a todos a la vez."),
      opt("rapido", "Para que el tratamiento dure menos de un mes", false, "Igual dura seis meses."),
      opt("efectos", "Para tener menos efectos adversos", false, "Varios fármacos suman efectos adversos, no los restan."),
    ],
    hints: hints("¿Cuántos bacilos hay en una cavidad?", "Muchísimos.", "¿Puede haber alguno resistente?", "Sí: mutantes espontáneas."),
    explanation: "Monoterapia en enfermedad activa: fábrica de resistencia.",
    difficulty: 3,
    citations: [ref("goodman-tbc")],
  }),
];

/* ---------------- Acto V: los efectos adversos ---------------- */
export const M101_ACTO5: Item[] = [
  connect({
    id: "m101-adversos",
    speaker: "vega",
    prompt: "Uní cada fármaco con su efecto adverso característico.",
    assesses: [{ concept: "tbc-farmacos", level: 3 }],
    left: [
      { id: "h", label: "Isoniazida" },
      { id: "r", label: "Rifampicina" },
      { id: "z", label: "Pirazinamida" },
      { id: "e", label: "Etambutol" },
    ],
    right: [
      { id: "neuropatia", label: "Neuropatía periférica (se previene con piridoxina)" },
      { id: "naranja", label: "Orina y lágrimas anaranjadas, inducción enzimática" },
      { id: "urico", label: "Hiperuricemia" },
      { id: "optica", label: "Neuritis óptica" },
    ],
    pairs: [
      ["h", "neuropatia"],
      ["r", "naranja"],
      ["z", "urico"],
      ["e", "optica"],
    ],
    hints: hints("¿Cuál tiñe los fluidos?", "La rifampicina.", "¿Cuál afecta la visión?", "El etambutol (E de eye)."),
    explanation: "Isoniazida, rifampicina y pirazinamida comparten la hepatotoxicidad.",
    difficulty: 2,
    citations: [ref("goodman-tbc")],
  }),
  free({
    id: "m101-hepatitis",
    speaker: "vega",
    prompt: "A las tres semanas Javier tiene náuseas leves y las transaminasas están al doble del valor normal, sin ictericia. ¿Qué hacés y cuándo suspenderías?",
    assesses: [{ concept: "tbc-farmacos", level: 4 }],
    model: "Sigo el tratamiento con controles clinicos y de hepatograma, porque una elevacion leve sin ictericia es frecuente. Suspenderia los farmacos hepatotoxicos si aparece ictericia o si las transaminasas superan unas tres veces el valor normal con sintomas, o unas cinco veces sin sintomas, y despues los reintroduciria de a uno.",
    rubric: rubric(
      [pt("sigue", "Sigue con controles.", "sigo", "continu", "control"), pt("criterio", "Suspende con ictericia o transaminasas muy elevadas.", "ictericia", "tres veces", "cinco veces", "3 veces", "5 veces")],
      [pt("reintroducir", "Reintroduce de a uno.", "reintrodu", "de a uno")],
      [pen("suspende-todo", "Suspende todo ante cualquier elevación leve.", { keywords: ["suspendo todo"] })],
    ),
    hints: hints("¿Es grave una elevación leve sin síntomas?", "No suele serlo.", "¿Qué signo sí preocupa?", "La ictericia."),
    explanation: "Suspender por nada también es un riesgo: interrumpe un tratamiento que cura.",
    difficulty: 4,
    citations: [ref("msal-tbc"), ref("goodman-tbc")],
    verify: ["Umbrales vigentes de suspensión por hepatotoxicidad."],
  }),
];

export const M101_RONDA5: Item[] = [
  tf({
    id: "m101-r5-anticonceptivos",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La rifampicina puede hacer fallar los anticonceptivos orales.",
    answer: true,
    assesses: [{ concept: "tbc-farmacos", level: 3 }],
    model: "Verdadero. La rifampicina es un potente inductor enzimatico hepatico: acelera el metabolismo de los anticonceptivos orales y les baja el efecto, por eso hace falta otro metodo. Tambien interactua con anticoagulantes y antirretrovirales.",
    rubric: rubric([pt("inductor", "Inductor enzimático.", "inductor", "induccion", "citocromo", "cyp"), pt("metodo", "Requiere otro método.", "otro metodo", "preservativo", "barrera")]),
    hints: hints("¿Qué le hace la rifampicina al hígado?", "Induce enzimas.", "¿Qué pasa con otros fármacos?", "Se metabolizan más rápido."),
    explanation: "Siempre revisar la medicación del paciente antes de indicar rifampicina.",
    difficulty: 3,
    citations: [ref("goodman-tbc")],
  }),
  choice({
    id: "m101-r5-piridoxina",
    speaker: "nico",
    prompt: "¿Para qué se da piridoxina (vitamina B6) junto con la isoniazida en personas con riesgo?",
    assesses: [{ concept: "tbc-farmacos", level: 2 }],
    options: [
      opt("neuropatia", "Para prevenir la neuropatía periférica", true, "La isoniazida interfiere con la piridoxina."),
      opt("higado", "Para proteger el hígado", false, "No previene la hepatitis."),
      opt("vision", "Para evitar la neuritis óptica", false, "Eso es del etambutol."),
    ],
    hints: hints("¿Qué nervios afecta la isoniazida?", "Los periféricos.", "¿Qué vitamina interfiere?", "La B6."),
    explanation: "Más riesgo en alcohol, diabetes, desnutrición, embarazo y VIH.",
    difficulty: 1,
    citations: [ref("goodman-tbc")],
  }),
];

/* ---------------- Acto VI: la familia ---------------- */
export const M101_ACTO6: Item[] = [
  decision({
    id: "m101-contactos",
    speaker: "sofia",
    prompt: "Javier vive con su pareja y su hijo de 4 años en dos ambientes. ¿Qué hacés con ellos?",
    assesses: [{ concept: "tbc-contactos", level: 4 }],
    options: [
      { id: "evaluar", label: "Evaluarlos: síntomas, examen, radiografía de tórax y PPD", relevance: "clave", why: "Buscar enfermedad activa e infección." },
      { id: "descartar", label: "Descartar tuberculosis activa antes de cualquier tratamiento preventivo", relevance: "clave", why: "Tratar una activa con un solo fármaco genera resistencia." },
      { id: "nene", label: "Al nene, descartada la enfermedad, tratamiento de la infección latente aunque la PPD sea negativa", relevance: "clave", why: "Los menores de 5 años tienen más riesgo de formas graves." },
      { id: "nada", label: "Esperar a que tengan síntomas", relevance: "riesgoso", why: "El nene puede hacer una forma grave en poco tiempo." },
    ],
    hints: hints("¿Quién tiene más riesgo de formas graves?", "Los menores de 5 años.", "¿Qué se descarta primero?", "La enfermedad activa."),
    explanation: "El estudio de contactos es la mejor oportunidad de prevención.",
    difficulty: 3,
    citations: [ref("msal-tbc")],
    verify: ["Esquema vigente de tratamiento de la infección latente."],
  }),
  free({
    id: "m101-nene",
    speaker: "vega",
    prompt: "La pareja pregunta: «Si a mi hijo le dio negativa la PPD, ¿por qué tiene que tomar pastillas?».",
    assesses: [{ concept: "tbc-contactos", level: 4 }],
    model: "Porque convive con un caso bacilifero y la PPD puede tardar semanas en positivizarse despues del contagio. En menores de 5 anos la infeccion puede avanzar rapido a formas graves como la meningitis, asi que, descartada la enfermedad, se le indica tratamiento preventivo con isoniazida y se repite la evaluacion.",
    rubric: rubric(
      [pt("ventana", "La PPD puede tardar en positivizarse.", "tardar", "ventana", "semanas"), pt("graves", "Riesgo de formas graves en menores de 5.", "grave", "meningitis", "miliar", "menor de 5", "menores de 5"), pt("preventivo", "Tratamiento preventivo.", "preventiv", "isoniazida", "latente")],
      [],
      [pen("nada", "Dice que no necesita nada.", { keywords: ["no necesita"], misconception: "tbc-ppd-negativa-nene" })],
    ),
    hints: hints("¿La PPD se positiviza enseguida?", "No: tarda semanas.", "¿Qué forma grave temés en un nene?", "La meningitis tuberculosa."),
    explanation: "En el chico conviviente, el tratamiento preventivo no espera a la PPD.",
    difficulty: 3,
    citations: [ref("msal-tbc")],
  }),
];

export const M101_RONDA6: Item[] = [
  tf({
    id: "m101-r6-bcg",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Como Javier tiene la cicatriz de la BCG, no debería haberse enfermado de tuberculosis.",
    answer: false,
    assesses: [{ concept: "tbc-bcg", level: 2 }],
    model: "Falso. La BCG protege a los ninos de las formas graves, como la meningitis y la tuberculosis miliar, pero no evita la infeccion ni la tuberculosis pulmonar del adulto.",
    rubric: rubric([pt("graves", "Protege de formas graves en niños.", "graves", "meningitis", "miliar"), pt("adulto", "No evita la pulmonar del adulto.", "adulto", "no evita", "pulmonar")]),
    hints: hints("¿Cuándo se aplica la BCG?", "Al nacer.", "¿De qué protege?", "De las formas graves en chicos."),
    explanation: "La BCG se sigue aplicando por lo que protege en la infancia.",
    difficulty: 1,
    citations: [ref("msal-vacunas-bcg")],
  }),
  choice({
    id: "m101-r6-contagio",
    speaker: "sofia",
    prompt: "¿Qué medidas reducen el contagio en la casa mientras Javier es bacilífero? Marcá todas.",
    assesses: [{ concept: "tbc-definicion", level: 3 }],
    multiple: true,
    options: [
      opt("tratamiento", "Empezar y sostener el tratamiento", true, "Es la medida que más rápido baja el contagio."),
      opt("ventilar", "Ventilar y dejar entrar el sol", true, "Diluye y elimina los núcleos de gotitas."),
      opt("barbijo", "Cubrirse al toser o usar barbijo en ambientes compartidos", true, "Retiene las gotitas en la fuente."),
      opt("platos", "Separar platos, vasos y ropa", false, "No se contagia por objetos: se contagia por el aire."),
    ],
    hints: hints("¿Por dónde se contagia?", "Por el aire.", "¿Y por los platos?", "Por los objetos no."),
    explanation: "La transmisión es aérea: los objetos no contagian.",
    difficulty: 2,
    citations: [ref("msal-tbc")],
  }),
];

/* ---------------- Acto VII: la adherencia ---------------- */
export const M101_ACTO7: Item[] = [
  free({
    id: "m101-adherencia",
    speaker: "vega",
    prompt: "Al mes Javier ya no tose, aumentó 3 kilos y dice: «Ya estoy curado; además no puedo faltar a la obra». ¿Qué le decís y qué le ofrecés?",
    assesses: [{ concept: "tbc-adherencia", level: 4 }],
    model: "Le explico que se siente bien porque los farmacos estan funcionando, pero todavia quedan bacilos: si deja ahora puede recaer y el bacilo puede volverse resistente, con un tratamiento mucho mas largo. Le ofrezco tratamiento directamente observado con horarios compatibles con el trabajo, en el centro de salud o cerca de la obra, certificado laboral y acompanamiento social.",
    rubric: rubric(
      [pt("quedan", "Todavía quedan bacilos.", "quedan bacilos", "todavia hay", "no esta curado"), pt("recaida", "Riesgo de recaída y resistencia.", "reca", "resisten"), pt("facilitar", "Facilita el tratamiento (horarios, observado, certificado).", "horario", "observado", "certificado", "cerca")],
      [pt("social", "Acompañamiento social.", "social", "acompan")],
      [pen("dejar", "Acepta que deje.", { keywords: ["puede dejar"], misconception: "tbc-suspender-mejoria" })],
    ),
    hints: hints("¿Que no tosa significa que no hay bacilos?", "No: todavía quedan.", "¿Qué pasa si deja?", "Recaída y resistencia."),
    explanation: "La adherencia se construye: sacar las barreras vale más que repetir la indicación.",
    difficulty: 3,
    citations: [ref("msal-tbc")],
  }),
  choice({
    id: "m101-estrategias",
    speaker: "sofia",
    prompt: "¿Qué mejora la adherencia al tratamiento? Marcá todas.",
    assesses: [{ concept: "tbc-adherencia", level: 3 }],
    multiple: true,
    options: [
      opt("tdo", "Tratamiento directamente observado", true, "Alguien del equipo ve tomar la dosis."),
      opt("dosis-fijas", "Comprimidos de dosis fijas combinadas", true, "Menos pastillas por día."),
      opt("gratis", "Medicación gratuita y apoyo social", true, "Saca barreras económicas."),
      opt("retar", "Retarlo cada vez que falta", false, "El reto aleja: el acompañamiento acerca."),
    ],
    hints: hints("¿Quién ve la toma?", "El equipo.", "¿Cuántas pastillas?", "Las menos posibles."),
    explanation: "El abandono es la principal causa de resistencia.",
    difficulty: 1,
    citations: [ref("msal-tbc")],
  }),
];

export const M101_RONDA7: Item[] = [
  choice({
    id: "m101-r7-mdr",
    speaker: "nico",
    prompt: "¿Qué es una tuberculosis multirresistente?",
    assesses: [{ concept: "tbc-resistencia", level: 2 }],
    options: [
      opt("hr", "Resistente al menos a isoniazida y rifampicina", true, "Pierde los dos fármacos más potentes."),
      opt("cuatro", "Resistente a los cuatro fármacos de primera línea, sin excepción", false, "Basta con isoniazida y rifampicina."),
      opt("recaida", "Cualquier recaída", false, "Una recaída puede ser sensible."),
    ],
    hints: hints("¿Cuáles son los dos fármacos clave?", "Isoniazida y rifampicina.", "¿Y si falla uno solo?", "No es multirresistente."),
    explanation: "Por eso la prueba molecular busca la resistencia a rifampicina desde el inicio.",
    difficulty: 2,
    citations: [ref("oms-tbc")],
  }),
  tf({
    id: "m101-r7-vih",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "A toda persona con tuberculosis se le ofrece la prueba de VIH.",
    answer: true,
    assesses: [{ concept: "tbc-vih", level: 2 }],
    model: "Verdadero. El VIH es el mayor factor de riesgo para enfermar de tuberculosis y cambia el tratamiento, por las interacciones de la rifampicina con los antirretrovirales y la necesidad de iniciar el tratamiento del VIH.",
    rubric: rubric([pt("riesgo", "Mayor factor de riesgo.", "factor de riesgo", "riesgo"), pt("cambia", "Cambia el tratamiento.", "cambia", "interacci", "antirretroviral")]),
    hints: hints("¿Qué infección baja más la inmunidad celular?", "El VIH.", "¿Cambia algo saberlo?", "Sí, el tratamiento."),
    explanation: "Tuberculosis y VIH se buscan siempre juntas.",
    difficulty: 1,
    citations: [ref("msal-tbc"), ref("oms-tbc")],
  }),
];

/* ---------------- Acto VIII: la mesa ---------------- */
const mesa = (id: string, prompt: string, concept: string, model: string, must: ReturnType<typeof pt>[], cite: string) =>
  free({
    id,
    speaker: "vega",
    prompt,
    long: true,
    assesses: [{ concept, level: 5 }],
    model,
    rubric: rubric(must),
    hints: hints("Ordená la respuesta.", "Definición primero.", "Después el mecanismo.", "Cerrá con la conducta."),
    explanation: "Respuesta de oral: definición, mecanismo, consecuencia y conducta.",
    difficulty: 4,
    citations: [ref(cite)],
  });

export const M101_MESA: Item[] = [
  mesa("m101-o-patogenia", "Contame la patogenia de la tuberculosis, de la infección a la cavidad.", "tbc-granuloma",
    "El bacilo inhalado llega al alveolo, lo fagocitan los macrofagos sin destruirlo y los linfocitos Th1 con interferon gamma organizan un granuloma con necrosis caseosa: la primoinfeccion deja el complejo de Ghon. La mayoria queda en infeccion latente. Si baja la inmunidad, se reactiva en los vertices, el caseum se licua, drena por un bronquio y deja una cavidad llena de bacilos.",
    [pt("macrofago", "Macrófagos y Th1.", "macrofago", "th1", "interferon"), pt("granuloma", "Granuloma caseoso.", "granuloma", "caseos"), pt("latente", "Infección latente.", "latente"), pt("cavidad", "Reactivación y cavidad.", "cavidad", "cavita")], "robbins-tbc"),
  mesa("m101-o-diagnostico", "¿Cómo diagnosticás una tuberculosis pulmonar?", "tbc-diagnostico",
    "Busco al sintomatico respiratorio, con tos y expectoracion de mas de dos semanas, y pido baciloscopia seriada de esputo con Ziehl-Neelsen, cultivo con prueba de sensibilidad y una prueba molecular rapida que detecta el bacilo y la resistencia a rifampicina. La radiografia orienta, y ofrezco la prueba de VIH.",
    [pt("sintomatico", "Sintomático respiratorio.", "sintomatico", "dos semanas"), pt("baciloscopia", "Baciloscopia.", "baciloscopia"), pt("cultivo", "Cultivo.", "cultivo"), pt("molecular", "Prueba molecular.", "molecular", "xpert")], "msal-tbc"),
  mesa("m101-o-tratamiento", "¿Cómo tratás una tuberculosis sensible y por qué así?", "tbc-tratamiento",
    "Seis meses: dos de fase intensiva con isoniazida, rifampicina, pirazinamida y etambutol, y cuatro de continuacion con isoniazida y rifampicina. Varios farmacos para no seleccionar mutantes resistentes, con dosis fijas combinadas, tratamiento directamente observado, baciloscopia de control al segundo mes y vigilancia de la hepatotoxicidad.",
    [pt("intensiva", "Fase intensiva HRZE.", "pirazinamida", "etambutol", "intensiva"), pt("continuacion", "Continuación HR.", "continuacion", "cuatro meses"), pt("resistencia", "Varios fármacos por la resistencia.", "resisten"), pt("observado", "Directamente observado.", "observado")], "msal-tbc"),
  mesa("m101-o-adversos", "Contame los efectos adversos de los antituberculosos de primera línea.", "tbc-farmacos",
    "Isoniazida, rifampicina y pirazinamida pueden dar hepatitis. La isoniazida da neuropatia periferica, que se previene con piridoxina. La rifampicina tine de naranja la orina y es un inductor enzimatico con muchas interacciones. La pirazinamida da hiperuricemia y el etambutol, neuritis optica.",
    [pt("hepatitis", "Hepatotoxicidad.", "hepat"), pt("neuropatia", "Neuropatía e isoniazida.", "neuropatia"), pt("rifampicina", "Rifampicina: naranja e inducción.", "naranja", "inductor"), pt("etambutol", "Etambutol y visión.", "optica", "vision")], "goodman-tbc"),
  mesa("m101-o-contactos", "¿Qué hacés con los convivientes de un paciente bacilífero?", "tbc-contactos",
    "Los evaluo a todos con sintomas, examen, radiografia y PPD. Primero descarto tuberculosis activa; si alguno la tiene, lo trato completo. A los menores de 5 anos y a las personas con VIH les indico tratamiento de la infeccion latente aunque la PPD sea negativa, y a los demas segun la PPD. Notifico y sigo a la familia.",
    [pt("evaluar", "Evaluación con radiografía y PPD.", "radiografia", "ppd"), pt("descartar", "Descartar activa primero.", "descart"), pt("menores", "Menores de 5 años: preventivo.", "menores de 5", "menor de 5", "chicos"), pt("latente", "Tratamiento de la latente.", "latente", "preventiv", "isoniazida")], "msal-tbc"),
  mesa("m101-o-integracion", "Integrá: ¿por qué la tuberculosis es un problema social y no solo de un pulmón?", "tbc-notificacion",
    "Porque se asocia a la pobreza, el hacinamiento, la desnutricion, el alcohol y el VIH, y porque un caso bacilifero contagia a su casa y a su trabajo. Curarla requiere seis meses de adherencia, que dependen de horarios, trabajo y apoyo social. Por eso el programa ofrece medicacion gratuita, tratamiento observado, estudio de contactos y notificacion obligatoria.",
    [pt("pobreza", "Pobreza y hacinamiento.", "pobreza", "hacinamiento"), pt("contagio", "Contagia a la comunidad.", "contagia", "convivientes", "comunidad"), pt("adherencia", "Adherencia de seis meses.", "adherencia", "seis meses"), pt("programa", "Programa: gratuidad, notificación.", "gratuit", "notific", "programa")], "msal-tbc"),
];
