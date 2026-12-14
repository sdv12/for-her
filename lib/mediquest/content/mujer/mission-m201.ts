import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 20.1: "Laura, 42 años: un bulto en la mama". Carcinoma ductal luminal y lesión de alto grado por VPH. Completa: ocho actos. */

export const M201_DEBATES: DebateNode[] = [
  {
    id: "m201-d1-joven",
    speaker: "nico",
    claim: "Tiene 42: seguro es un fibroadenoma. Control en 6 meses.",
    truth: "falsa",
    assesses: [{ concept: "mujer-mama-semiologia", level: 5 }],
    rubric: rubric(
      [
        pt("caracteristicas", "Es duro, irregular y adherido: sospechoso.", "duro", "irregular", "adherid", "sospechos"),
        pt("estudiar", "Se estudia ya con imágenes y biopsia.", "biopsia", "mamografia", "ya"),
      ],
      [pt("edad", "La edad no descarta.", "edad")],
      [pen("control", "Acepta el control en 6 meses.", { keywords: ["seguro es un fibroadenoma"], misconception: "mujer-joven-benigno" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: un fibroadenoma no retrae la piel."), say("vega", "Mamografía, ecografía y biopsia esta semana.")],
      askWhy: [say("nico", "¿No es muy joven para un cáncer?")],
      challenge: [say("sofia", "¿Cómo es un fibroadenoma al tacto? ¿Y este nódulo?")],
      explain: [say("vega", "El fibroadenoma es liso, elástico y móvil. Este nódulo es duro, irregular, adherido y retrae la piel: es sospechoso a cualquier edad. Esperar 6 meses puede cambiar el estadio. Se estudia ya con imágenes y biopsia.")],
    },
    citations: [ref("williams-mujer")],
  },
  {
    id: "m201-d2-infidelidad",
    speaker: "paciente",
    claim: "Si tengo VPH es que mi marido me engañó.",
    truth: "falsa",
    assesses: [{ concept: "mujer-vph", level: 5 }],
    rubric: rubric(
      [
        pt("frecuente", "El VPH es muy frecuente.", "frecuente", "comun"),
        pt("latente", "Puede quedar latente años.", "latente", "anos", "persist"),
      ],
      [pt("noindica", "No indica cuándo ni de quién.", "no indica", "no se puede saber")],
      [pen("engano", "Acepta que indica infidelidad.", { keywords: ["me engano"], misconception: "mujer-vph-infidelidad" })],
    ),
    replies: {
      concede: [say("paciente", "Entonces no tiene sentido pelear por eso."), say("vega", "Lo que importa ahora es tratar la lesión.")],
      askWhy: [say("paciente", "¿Y entonces de dónde salió?")],
      challenge: [say("sofia", "¿Cuántas personas tienen VPH alguna vez en su vida? ¿Cuánto puede quedar sin dar señales?")],
      explain: [say("vega", "La gran mayoría de las personas sexualmente activas tiene VPH en algún momento. Puede quedar latente o persistir durante años sin síntomas, así que un resultado positivo hoy no dice cuándo ni de quién vino la infección.")],
    },
    citations: [ref("robbins-mujer")],
  },
  {
    id: "m201-d3-vacuna",
    speaker: "familiar",
    claim: "A la nena no la vacunen contra el VPH: es muy chica y la van a incentivar.",
    truth: "falsa",
    assesses: [{ concept: "mujer-vacuna", level: 5 }],
    rubric: rubric(
      [
        pt("antes", "Es más eficaz antes del inicio sexual.", "antes", "inicio"),
        pt("noincentiva", "No adelanta la iniciación sexual.", "no adelanta", "no incentiva", "no cambia"),
      ],
      [pt("cancer", "Previene un cáncer.", "cancer")],
      [pen("incentivar", "Acepta el mito.", { keywords: ["la van a incentivar"], misconception: "mujer-vacuna-sexualidad" })],
    ),
    replies: {
      concede: [say("familiar", "Bueno… si es para que no le pase lo de la madre, que se la den."), say("vega", "Es exactamente para eso.")],
      askWhy: [say("familiar", "¿Por qué tan chica?")],
      challenge: [say("sofia", "¿Cuándo funciona mejor una vacuna, antes o después de la exposición?")],
      explain: [say("vega", "La vacuna funciona mejor antes de cualquier contacto con el virus, por eso se da a los 11 años. Los estudios no muestran que adelante la iniciación sexual. Previene las lesiones que hoy tiene la madre.")],
    },
    citations: [ref("msal-vacuna-vph")],
  },
  {
    id: "m201-d4-sangrado",
    speaker: "sofia",
    claim: "Si con el tamoxifeno tiene algún sangrado, es esperable: no hace falta estudiarlo.",
    truth: "falsa",
    assesses: [{ concept: "mujer-tamoxifeno", level: 5 }],
    rubric: rubric(
      [
        pt("agonista", "El tamoxifeno es agonista en el endometrio.", "agonista", "endometrio"),
        pt("estudiar", "Todo sangrado anormal se estudia.", "estudi", "ecografia", "biopsia"),
      ],
      [pt("cancer", "Riesgo de hiperplasia o cáncer de endometrio.", "hiperplasia", "cancer")],
      [pen("esperable", "Acepta no estudiar.", { keywords: ["no hace falta estudiarlo"], misconception: "mujer-tamoxifeno-sangrado" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: se lo explico para que consulte si sangra."), say("vega", "Pauta de alarma escrita en la epicrisis.")],
      askWhy: [say("sofia", "¿No es por los cambios hormonales?")],
      challenge: [say("nico", "¿Qué hace el tamoxifeno en el endometrio?")],
      explain: [say("vega", "En el endometrio el tamoxifeno estimula como un estrógeno: aumenta el riesgo de pólipos, hiperplasia y cáncer de endometrio. Todo sangrado anormal se estudia con ecografía y, si corresponde, biopsia.")],
    },
    citations: [ref("goodman-mujer")],
  },
];

export const M201_LADDERS: WhyLadder[] = [
  { id: "m201-p1-receptores", fact: "f-biopsia", question: "¿Por qué los receptores definen el tratamiento?", rungs: [{ item: "m201-cadena-receptores", mandatory: true }] },
  { id: "m201-p2-vph", fact: "f-pap", question: "¿Cómo llegó el VPH a una lesión de alto grado?", rungs: [{ item: "m201-cadena-vph", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Me toqué un bulto en el pecho bañándome. Hace tres semanas que no se va.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Lo notó hace 3 semanas; no duele y no cambia con el ciclo. Sin secreción por el pezón." },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Menarca a los 11. Primer y único hijo a los 34; amamantó 2 meses. Anticonceptivos orales por 10 años. Toma vino casi todos los días. Nunca se hizo un PAP: “me daba vergüenza”." },
  { id: "f-familiares", section: "familiares", label: "Familia", text: "Su madre tuvo cáncer de mama a los 65. Tiene una hija de 11 años. No hay cánceres de ovario en la familia." },
  { id: "f-ex", section: "examen", label: "Examen mamario", text: "Nódulo de 2 cm en el cuadrante superoexterno derecho, duro, irregular, poco móvil, con leve retracción de la piel. Axila sin ganglios palpables. Mama izquierda normal." },
  { id: "f-imagenes", section: "estudios", label: "Imágenes", text: "Mamografía y ecografía: nódulo espiculado de 2 cm, BI-RADS 5. Axila ecográficamente normal." },
  { id: "f-biopsia", section: "estudios", label: "Biopsia core", text: "Carcinoma ductal infiltrante. Receptores de estrógeno 90 % y de progesterona 70 %, HER2 negativo, Ki-67 10 %.", ladder: "m201-p1-receptores" },
  { id: "f-pap", section: "estudios", label: "Tamizaje de cuello", text: "Test de VPH positivo para el tipo 16. Citología: lesión intraepitelial de alto grado.", ladder: "m201-p2-vph" },
  { id: "f-colpo", section: "estudios", label: "Colposcopía", text: "Zona acetoblanca densa; biopsia: CIN 3. Se trata con escisión por asa." },
];

export const M201: Mission = {
  id: "m201-laura",
  campaign: "mujer",
  code: "20.1",
  dx: { pattern: "cancer de mama|carcinoma|tumor de mama|neoplasia de mama|nodulo maligno", name: "El cáncer de mama", miss: "Volvé al examen: nódulo duro, irregular, adherido y con retracción de la piel. Pensá en un cáncer de mama." },
  title: "Laura, 42 años: un bulto en la mama",
  status: "completa",
  patient: { name: "Laura", age: 42, sex: "F", context: "Docente, una hija de 11 años. Viene sola.", complaint: "Se tocó un bulto en la mama derecha.", look: "mujer", avatar: "laura-42" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "El bulto",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Consultorio de ginecología. Laura llega puntual, con las manos apretadas."),
            say("paciente", "Seguro no es nada, pero no me puedo sacar la idea de la cabeza."),
            say("nico", "Con 42, casi siempre es benigno."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué puede ser el nódulo de Laura? Escribí hasta tres hipótesis.", max: 3 },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio y examen",
          prompt: "Preguntá y examiná.",
          actions: [
            { id: "curso", label: "¿Cuándo lo notó? ¿Duele? ¿Cambia con el ciclo?", relevance: "clave", result: "“Hace 3 semanas. No duele y no cambia.”", reveals: "f-curso" },
            { id: "examen", label: "Examen de ambas mamas y axilas", relevance: "clave", result: "Nódulo duro, irregular, adherido, con retracción de la piel. Axila libre.", reveals: "f-ex" },
            { id: "antecedentes", label: "Menarca, embarazos, lactancia, hormonas, alcohol, PAP", relevance: "clave", result: "“Menarca a los 11, mi hija a los 34. Nunca me hice un PAP.”", reveals: "f-antecedentes" },
            { id: "familia", label: "¿Hay cáncer en la familia?", relevance: "util", result: "“Mi mamá tuvo de mama a los 65.”", reveals: "f-familiares" },
            { id: "trabajo", label: "¿En qué escuela da clases?", relevance: "neutro", result: "“En una primaria de barrio.” No aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "antecedentes", line: say("sofia", "Preguntale por el PAP. ¿Cuándo fue el último?") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "El nódulo", items: ["m201-semiologia", "m201-anatomia"], mandatory: ["m201-semiologia", "m201-anatomia"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los riesgos", speaker: "nico", intro: "Riesgo y signos.", items: ["m201-r1-riesgo", "m201-r1-signos"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "Las imágenes",
      scenes: [
        { id: "e4-debate", kind: "debate", title: "Debate con Nico: ¿fibroadenoma y control?", debate: "m201-d1-joven" },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m201-imagenes"], mandatory: ["m201-imagenes"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "El informe",
          lines: [say("enfermeria", "Llegó el informe de la mamografía y la ecografía."), say("vega", "BI-RADS 5.")],
          reveals: ["f-imagenes"],
        },
        { id: "e5-desafio", kind: "desafio", title: "El BI-RADS", items: ["m201-birads"], mandatory: ["m201-birads"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y las categorías", speaker: "sofia", intro: "BI-RADS y radiación.", items: ["m201-r2-birads", "m201-r2-radiacion"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "La biopsia",
      scenes: [
        {
          id: "e6-giro",
          kind: "giro",
          title: "Anatomía patológica",
          lines: [say("vega", "Llegó la biopsia core."), say("sofia", "Carcinoma, pero con receptores muy positivos.")],
          reveals: ["f-biopsia"],
        },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué de los receptores", ladders: ["m201-p1-receptores"] },
        { id: "e6-desafio", kind: "desafio", title: "El subtipo", items: ["m201-subtipos"], mandatory: ["m201-subtipos"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y los subtipos", speaker: "nico", intro: "Subtipos e histología.", items: ["m201-r3-subtipos", "m201-r3-ductal"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "El tratamiento",
      scenes: [
        { id: "e8-desafio", kind: "desafio", title: "El plan", items: ["m201-tratamiento", "m201-tamoxifeno"], mandatory: ["m201-tratamiento", "m201-tamoxifeno"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y la hormonoterapia", speaker: "sofia", intro: "Efectos e inhibidores.", items: ["m201-r4-efectos", "m201-r4-ia"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "El PAP que nunca se hizo",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "Otro resultado",
          lines: [say("enfermeria", "Volvió el tamizaje de cuello que le hicieron el primer día."), say("vega", "VPH 16 positivo y lesión de alto grado.")],
          reveals: ["f-pap"],
        },
        { id: "e10-porques", kind: "porque", title: "Escalera del porqué del VPH", ladders: ["m201-p2-vph"] },
        { id: "e10-desafio", kind: "desafio", title: "Qué hacés", items: ["m201-lesiones"], mandatory: ["m201-lesiones"] },
        {
          id: "e10-giro2",
          kind: "giro",
          title: "La colposcopía",
          lines: [say("sofia", "Biopsia: CIN 3. Se resolvió con escisión por asa.")],
          reveals: ["f-colpo"],
        },
        { id: "e10-debate", kind: "debate", title: "Laura y el VPH", debate: "m201-d2-infidelidad" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y la historia natural", speaker: "nico", intro: "Progresión y regresión.", items: ["m201-r5-historia", "m201-r5-regresa"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "El tamizaje",
      scenes: [
        { id: "e12-desafio", kind: "desafio", title: "Lo que faltó", items: ["m201-tamizaje"], mandatory: ["m201-tamizaje"] },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y la herencia", speaker: "sofia", intro: "Hereditario y síntomas.", items: ["m201-r6-hereditario", "m201-r6-sintomas"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "La hija",
      scenes: [
        { id: "e14-desafio", kind: "desafio", title: "La vacuna", items: ["m201-vacuna"], mandatory: ["m201-vacuna"] },
        { id: "e14-debate", kind: "debate", title: "La abuela y la vacuna", debate: "m201-d3-vacuna" },
        { id: "e14-debate2", kind: "debate", title: "Debate con Sofía: ¿el sangrado es esperable?", debate: "m201-d4-sangrado" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y la vacuna", speaker: "nico", intro: "Vacuna y tamizaje.", items: ["m201-r7-vacuna", "m201-r7-vacunadas"] },
        { id: "a7-cierre", kind: "cierre", title: "Cierre del acto VII" },
      ],
    },
    {
      id: "acto-8",
      n: 8,
      title: "La mesa",
      scenes: [
        {
          id: "e16-relato",
          kind: "relato",
          title: "La mesa",
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Agustina, Florencia y Carlos.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m201-o-nodulo", "m201-o-subtipos", "m201-o-vph", "m201-o-tamizaje", "m201-o-hormono", "m201-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
