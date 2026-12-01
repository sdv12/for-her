import { pen, pt, ref, rubric } from "../../build";
import type { Hints, Item } from "../../types";

/* Misión 1.1, acto III: "El examen" (guion: docs/mediquest/03-mision-1-1-maria.md, escenas 7 y 8). */

const RES = "Resolución: mirá la respuesta modelo.";
const H = (a: string, b: string, c: string, d: string): Hints => [a, b, c, d, RES];

export const M11_ACTO3_ITEMS: Item[] = [
  {
    id: "m11-imc",
    primitive: "interpretar",
    prompt: "Calculá e interpretá: ¿cómo clasificás el peso de María y qué agrega la cintura?",
    assesses: [{ concept: "obesidad-imc", level: 4 }],
    data: [
      { label: "Peso", value: "84 kg" },
      { label: "Talla", value: "1,62 m" },
      { label: "IMC", value: "32 kg/m²", flag: "alto" },
      { label: "Cintura", value: "104 cm", flag: "alto" },
    ],
    model: "El IMC es peso sobre talla al cuadrado: 84 / 1,62² = 32. Es obesidad grado I (30 a 34,9). La cintura de 104 cm indica obesidad central (abdominal), que es la que más se asocia a insulinorresistencia y riesgo cardiovascular.",
    rubric: rubric(
      [
        pt("obesidad", "Obesidad grado I.", "obesidad (grado )?(i|1)\\b", "grado (i|1)\\b"),
        pt("central", "La cintura indica obesidad central o abdominal.", "central", "abdominal", "visceral"),
      ],
      [
        pt("formula", "Explica la fórmula del IMC.", "talla al cuadrado", "talla2", "talla²", "/ ?1,62"),
        pt("riesgo", "Relaciona la grasa central con insulinorresistencia o riesgo cardiovascular.", "insulinorresistencia", "riesgo cardiovascular", "metabolic"),
      ],
    ),
    hints: H("IMC = peso / talla².", "30 o más es obesidad.", "¿En qué grado cae 32?", "La cintura habla de dónde está la grasa."),
    explanation: "IMC 32: obesidad grado I. La cintura aumentada dice que la grasa es central, la más ligada a la insulinorresistencia.",
    difficulty: 1,
    citations: [ref("argente")],
    verify: ["Punto de corte de cintura en la guía argentina vigente"],
  },
  {
    id: "m11-cadena-acantosis",
    primitive: "cadena",
    prompt: "¿Por qué tiene la piel oscura y aterciopelada en el cuello? Armá la cadena.",
    assesses: [
      { concept: "acantosis-nigricans", level: 3 },
      { concept: "insulinorresistencia", level: 2 },
    ],
    start: "Insulinorresistencia",
    end: "Placas hiperpigmentadas y aterciopeladas en los pliegues",
    links: [
      { id: "hiperinsulinemia", label: "El páncreas compensa con hiperinsulinemia" },
      { id: "igf1", label: "La insulina alta estimula receptores de IGF-1 en queratinocitos y fibroblastos" },
      { id: "proliferacion", label: "Proliferación de la epidermis y la dermis" },
    ],
    traps: [
      { id: "higiene", label: "Falta de higiene en los pliegues", why: "No se va lavando: es un engrosamiento de la piel. Decirlo así es un error y estigmatiza.", misconception: "acantosis-higiene" },
      { id: "melanina", label: "La glucosa alta estimula a los melanocitos", why: "El mecanismo central es la proliferación por la insulina alta, no la glucosa sobre los melanocitos." },
    ],
    hints: H("¿Qué hormona está alta en la insulinorresistencia?", "A dosis altas, una hormona puede activar receptores parecidos.", "IGF-1.", "Proliferación de la piel."),
    explanation: "La acantosis es la marca en la piel de la hiperinsulinemia: la insulina alta actúa como factor de crecimiento a través del receptor de IGF-1.",
    difficulty: 3,
    citations: [ref("robbins"), ref("argente")],
  },
  {
    id: "m11-vf-resistencia-selectiva",
    primitive: "vf",
    prompt: "Verdadero o falso, y justificá (nivel difícil).",
    statement: "Si María es resistente a la insulina, todas las acciones de la insulina están disminuidas.",
    answer: false,
    assesses: [
      { concept: "insulinorresistencia", level: 4 },
      { concept: "insulina-acciones", level: 4 },
    ],
    model: "Falso. Se altera sobre todo la vía metabólica (PI3K-Akt, que lleva GLUT4 a la membrana), mientras que la vía mitogénica (MAPK) sigue respondiendo a la hiperinsulinemia. Por eso conviven la hiperglucemia con efectos proliferativos como la acantosis. Es la resistencia selectiva.",
    rubric: rubric(
      [
        pt("metabolica", "Se altera sobre todo la vía metabólica (PI3K, GLUT4).", "metabolica", "pi3k", "glut4", "akt"),
        pt("mitogenica", "La vía mitogénica sigue respondiendo.", "mitogenica", "mapk", "prolifera", "acantosis"),
      ],
      [pt("selectiva", "Nombra la resistencia selectiva.", "selectiva")],
      [pen("todas", "Sostiene que todas las acciones caen por igual.", { keywords: ["todas (las acciones )?(estan )?disminuidas por igual"], misconception: "resistencia-total" })],
    ),
    hints: H("Si todo estuviera disminuido, ¿por qué tendría acantosis?", "La insulina tiene dos vías de señalización.", "Una metabólica y otra de crecimiento.", "PI3K-Akt se altera; MAPK sigue respondiendo."),
    explanation: "La resistencia es selectiva: falla la vía que baja la glucosa y sigue funcionando la que estimula el crecimiento. Por eso la insulina alta tiene efectos visibles.",
    difficulty: 4,
    citations: [ref("robbins"), ref("guyton")],
  },
  {
    id: "m11-candidiasis-porque",
    primitive: "desarrollo",
    prompt: "¿Por qué tiene candidiasis vulvar?",
    assesses: [{ concept: "infecciones-dm", level: 3 }],
    model: "La glucosa en la orina y en las secreciones favorece el crecimiento de Candida. Además, la hiperglucemia altera la función de los neutrófilos: quimiotaxis, fagocitosis y destrucción intracelular. Por eso las infecciones son más frecuentes y recurrentes en la diabetes mal controlada.",
    rubric: rubric(
      [
        pt("sustrato", "La glucosa sirve de sustrato al hongo.", "glucosa", "azucar", "sustrato", "glucosuria"),
        pt("neutrofilos", "Alteración inmunitaria: neutrófilos.", "neutrofil", "fagocit", "quimiotax", "inmun", "defensa"),
      ],
      [pt("isglt2", "Lo relaciona con los iSGLT2 (más glucosuria).", "sglt2", "isglt", "gliflozina")],
    ),
    hints: H("El hongo come azúcar.", "¿Dónde hay glucosa de más?", "Y los defensores están lentos.", "Neutrófilos: quimiotaxis y fagocitosis."),
    explanation: "Sustrato más defensas lentas: la diabetes mal controlada favorece las infecciones. Lo vas a necesitar cuando elijas el segundo fármaco.",
    difficulty: 2,
    citations: [ref("robbins")],
  },
  {
    id: "m11-pies-porque",
    primitive: "desarrollo",
    prompt: "¿Por qué percibe el monofilamento pero no la vibración? ¿Y por qué empieza en los pies?",
    assesses: [
      { concept: "neuropatia-diabetica", level: 3 },
      { concept: "pie-diabetico", level: 3 },
    ],
    model: "La neuropatía diabética más frecuente es la polineuropatía distal y simétrica. Empieza por los axones más largos, por eso en los pies, en media: más longitud, más exposición al daño metabólico y microvascular. La vibración (fibras gruesas) puede alterarse temprano. El monofilamento evalúa la sensibilidad protectora: si lo percibe, todavía la conserva, pero la vibración disminuida sugiere neuropatía incipiente.",
    rubric: rubric(
      [
        pt("longitud", "Depende de la longitud del axón.", "largo", "longitud"),
        pt("protectora", "El monofilamento mide la sensibilidad protectora.", "protectora"),
      ],
      [pt("fibras", "Fibras gruesas (vibración) frente a finas.", "gruesas", "finas")],
      [pen("sin-neuropatia", "Afirma que si percibe el monofilamento no tiene neuropatía.", { keywords: ["percibe el monofilamento.{0,20}no tiene neuropatia"], misconception: "monofilamento-normal-sin-neuropatia" })],
    ),
    hints: H("¿Qué nervios son los más largos del cuerpo?", "El daño sigue la longitud del axón.", "Cada prueba evalúa fibras distintas.", "El monofilamento mide si sentiría una lesión."),
    explanation: "Las neuropatías por longitud empiezan en los pies. El monofilamento normal no descarta neuropatía: dice que todavía sentiría una herida.",
    difficulty: 3,
    citations: [ref("argente"), ref("ada")],
  },
  {
    id: "m11-pies-ordenar",
    primitive: "ordenar",
    prompt: "Ordená por prioridad lo que le indicás hoy por sus pies.",
    assesses: [{ concept: "pie-diabetico", level: 4 }],
    steps: [
      { id: "calzado", label: "Calzado adecuado (el ajustado le genera la hiperqueratosis)" },
      { id: "inspeccion", label: "Inspección diaria de los pies" },
      { id: "podologia", label: "Tratamiento de la hiperqueratosis por podología" },
      { id: "descalza", label: "No caminar descalza ni usar calor directo" },
      { id: "control", label: "Control anual del examen de pies, o antes si aparece algo" },
    ],
    hints: H("Empezá por lo que le está haciendo daño hoy.", "Después, lo que ella puede hacer todos los días.", "El callo lo trata un profesional.", "El control periódico va al final."),
    explanation: "El calzado ajustado es la causa de su hiperqueratosis: corregirlo es lo primero. La inspección diaria es la herramienta más útil de prevención.",
    difficulty: 2,
    citations: [ref("ada"), ref("msal-dm2")],
  },
];

/* ---------------- Acto III · charla con Nico: definiciones del examen ---------------- */
export const M11_RONDA_ACTO3: Item[] = [
  {
    id: "m11-r3-neuropatia-def",
    primitive: "libre-corta",
    speaker: "nico",
    prompt: "¿Cuál es la forma más frecuente de neuropatía diabética y cómo se distribuye?",
    assesses: [{ concept: "neuropatia-diabetica", level: 2 }],
    model: "La polineuropatía sensitivo-motora distal y simétrica, con distribución en media y guante: empieza en los pies.",
    rubric: rubric(
      [
        pt("poli", "Polineuropatía distal y simétrica.", "polineuropatia", "distal", "simetrica"),
        pt("media", "En media y guante, desde los pies.", "media", "guante", "pies"),
      ],
      [pt("sensitivo", "Sensitivo-motora.", "sensitiv")],
    ),
    hints: H("Es poli, no mono.", "Empieza lejos del centro.", "En los dos lados igual.", "Distal, simétrica, en media y guante."),
    explanation: "Polineuropatía distal y simétrica, en media y guante. Hay otras formas (autonómica, focales), pero esta es la que se busca en cada control.",
    difficulty: 1,
    citations: [ref("argente")],
  },
  {
    id: "m11-r3-pie-triada",
    primitive: "eleccion",
    speaker: "nico",
    prompt: "¿Cuáles son los tres mecanismos que llevan al pie diabético?",
    multiple: true,
    assesses: [{ concept: "pie-diabetico", level: 2 }],
    options: [
      { id: "neuropatia", label: "Neuropatía (no siente la lesión)", correct: true, why: "Es el factor principal: la herida pasa inadvertida." },
      { id: "isquemia", label: "Enfermedad vascular (no cicatriza)", correct: true, why: "La macroangiopatía reduce el flujo y la cicatrización." },
      { id: "infeccion", label: "Infección", correct: true, why: "Complica la úlcera y lleva a la amputación." },
      { id: "obesidad", label: "Obesidad", correct: false, why: "Suma presión, pero no es uno de los tres mecanismos." },
      { id: "acantosis", label: "Acantosis nigricans", correct: false, why: "Es un marcador de insulinorresistencia, no un mecanismo del pie diabético." },
    ],
    hints: H("Uno es del nervio.", "Otro de los vasos.", "Y el tercero complica todo.", "Neuropatía, isquemia e infección."),
    explanation: "Neuropatía, enfermedad vascular e infección: por eso el examen de pies mira sensibilidad, pulsos y piel.",
    difficulty: 1,
    citations: [ref("ada")],
  },
  {
    id: "m11-r3-candidiasis-its",
    primitive: "vf",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La candidiasis vulvovaginal es una infección de transmisión sexual: hay que tratar también a la pareja.",
    answer: false,
    assesses: [{ concept: "candidiasis-vulvovaginal", level: 3 }],
    model: "Falso. Es una proliferación de un hongo que forma parte de la flora propia, favorecida por la diabetes, los antibióticos, el embarazo o los corticoides. No es una infección de transmisión sexual y no se trata a la pareja de rutina.",
    rubric: rubric(
      [
        pt("flora", "Es un hongo de la flora propia que prolifera.", "flora", "propia", "comensal", "prolifera"),
        pt("pareja", "No se trata a la pareja de rutina.", "no se trata a la pareja", "pareja"),
      ],
      [pt("factores", "Nombra factores que la favorecen.", "diabetes", "antibiotic", "embarazo", "corticoid")],
      [pen("its", "Afirma que es una ITS.", { keywords: ["^(es )?(una )?its", "(?<!no )es una infeccion de transmision sexual"], misconception: "candidiasis-its" })],
    ),
    hints: H("¿De dónde sale la Candida?", "Vive en nosotros.", "La favorece el terreno, no el contagio.", "No es ITS: no se trata a la pareja de rutina."),
    explanation: "La candidiasis es una infección endógena favorecida por el terreno. En María, el terreno es la glucosa alta.",
    difficulty: 2,
    citations: [ref("goodman")],
  },
  {
    id: "m11-r3-acantosis-paraneoplasica",
    primitive: "eleccion",
    speaker: "nico",
    prompt: "¿Cuándo la acantosis nigricans te tiene que hacer pensar en otra cosa además de insulinorresistencia?",
    multiple: false,
    generateFirst: true,
    assesses: [{ concept: "acantosis-nigricans", level: 4 }],
    options: [
      { id: "paraneo", label: "Si aparece de golpe, extensa, en un adulto sin obesidad: buscar un cáncer (sobre todo gástrico)", correct: true, why: "Es la acantosis paraneoplásica." },
      { id: "nino", label: "Si aparece en un niño obeso", correct: false, why: "En niños con obesidad es típicamente por insulinorresistencia." },
      { id: "cuello", label: "Si está solo en el cuello", correct: false, why: "El cuello es la localización más común en la forma por insulinorresistencia." },
      { id: "nunca", label: "Nunca: siempre es insulinorresistencia", correct: false, why: "Existe la forma paraneoplásica." },
    ],
    hints: H("Pensá en un paciente que no encaja con el perfil metabólico.", "Aparición brusca.", "Hay una forma ligada a tumores.", "Adenocarcinoma gástrico."),
    explanation: "Acantosis brusca, extensa y sin obesidad: pensar en la forma paraneoplásica. En María encaja con la insulinorresistencia.",
    difficulty: 3,
    citations: [ref("argente"), ref("robbins")],
  },
];
