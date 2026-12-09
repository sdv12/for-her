import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 10.1: "Javier, 35 años: la tos que no se va". Tuberculosis pulmonar bacilífera. Completa: ocho actos. */

export const M101_DEBATES: DebateNode[] = [
  {
    id: "m101-d1-fumador",
    speaker: "nico",
    claim: "Fuma desde los 18: es la bronquitis del fumador. Un jarabe y que deje el cigarrillo.",
    truth: "falsa",
    assesses: [{ concept: "tbc-sintomatico", level: 4 }],
    rubric: rubric(
      [
        pt("dos-semanas", "Tos y expectoración de más de dos semanas: sintomático respiratorio.", "dos semanas", "sintomatico respiratorio", "15 dias"),
        pt("alarma", "Tiene pérdida de peso, sudoración nocturna y hemoptisis.", "peso", "sudor", "hemoptisis", "sangre"),
      ],
      [pt("baciloscopia", "Pedir baciloscopia.", "baciloscopia", "esputo")],
      [pen("bronquitis", "Acepta que es bronquitis del fumador.", { keywords: ["es bronquitis"], misconception: "tbc-tos-fumador" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: cinco semanas, siete kilos menos y sangre en el esputo no son una bronquitis. Pido baciloscopia."), say("vega", "Fumar no explica todo: un fumador también se enferma de tuberculosis, y de cáncer.")],
      askWhy: [say("nico", "¿Por qué no? Todos los fumadores tosen.")],
      challenge: [say("sofia", "¿Cuánto hace que tose? ¿Bajó de peso? ¿Viste que escupió con sangre?")],
      explain: [say("vega", "Toda persona con tos y expectoración de más de dos semanas es un sintomático respiratorio y se le pide baciloscopia. Con síndrome de impregnación y hemoptisis, la tuberculosis es la primera sospecha.")],
    },
    citations: [ref("msal-tbc")],
  },
  {
    id: "m101-d2-naranja",
    speaker: "nico",
    claim: "Tiene la orina naranja: es una hepatitis por los fármacos. Hay que suspender todo.",
    truth: "falsa",
    assesses: [{ concept: "tbc-farmacos", level: 4 }],
    rubric: rubric(
      [
        pt("rifampicina", "La rifampicina tiñe de naranja la orina y es esperable.", "rifampicina"),
        pt("hepatitis", "La hepatitis se busca con clínica e ictericia y con transaminasas.", "ictericia", "transaminasas", "hepatograma"),
      ],
      [pt("avisar", "Avisarle al paciente desde el inicio.", "avisar", "explicar")],
      [pen("suspender", "Acepta suspender todo por la orina.", { keywords: ["suspender todo"], misconception: "tbc-orina-naranja" })],
    ),
    replies: {
      concede: [say("nico", "Ok: la rifampicina tiñe la orina, las lágrimas y el sudor. Miro el hepatograma y lo pregunto por la ictericia."), say("vega", "Y avisalo desde el primer día, así no abandona del susto.")],
      askWhy: [say("nico", "¿Cómo que no? Orina oscura es hepatitis.")],
      challenge: [say("sofia", "¿Es oscura como coluria o naranja? ¿Qué fármaco tiñe los fluidos? ¿Cómo están las transaminasas?")],
      explain: [say("vega", "La orina anaranjada es un efecto esperado de la rifampicina y no es dañina. La hepatotoxicidad se sospecha con náuseas, vómitos, dolor abdominal o ictericia y se confirma con las transaminasas; ahí se decide si suspender.")],
    },
    citations: [ref("goodman-tbc")],
  },
  {
    id: "m101-d3-ppd",
    speaker: "sofia",
    claim: "El nene está sano y la PPD le dio negativa: no necesita nada.",
    truth: "falsa",
    assesses: [{ concept: "tbc-contactos", level: 5 }],
    rubric: rubric(
      [
        pt("ventana", "La PPD puede tardar semanas en positivizarse.", "ventana", "tardar", "semanas"),
        pt("preventivo", "En menores de 5 convivientes, descartada la enfermedad, tratamiento preventivo.", "preventiv", "isoniazida", "latente"),
      ],
      [pt("graves", "Riesgo de meningitis o miliar.", "meningitis", "miliar", "grave")],
      [pen("nada", "Acepta no hacer nada.", { keywords: ["no necesita nada"], misconception: "tbc-ppd-negativa-nene" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: convive con un bacilífero y tiene 4 años. Descartada la enfermedad, isoniazida y repetimos la evaluación."), say("vega", "En los chicos, la tuberculosis no avisa: se previene.")],
      askWhy: [say("sofia", "¿Por qué tratar si la prueba es negativa?")],
      challenge: [say("nico", "¿Cuánto tarda en positivizarse la PPD después del contagio? ¿Qué forma de tuberculosis temés en un nene de 4 años?")],
      explain: [say("vega", "La PPD tarda semanas en positivizarse. A los menores de 5 años que conviven con un caso bacilífero, descartada la enfermedad activa, se les indica tratamiento de la infección latente aunque la PPD sea negativa, porque pueden hacer formas graves.")],
    },
    citations: [ref("msal-tbc")],
  },
  {
    id: "m101-d4-dejar",
    speaker: "sofia",
    claim: "Ya no tose y engordó: con un mes de tratamiento alcanza, que vuelva a trabajar sin pastillas.",
    truth: "falsa",
    assesses: [{ concept: "tbc-tratamiento", level: 5 }],
    rubric: rubric(
      [
        pt("quedan", "Mejorar no es curarse: quedan bacilos.", "quedan bacilos", "no esta curado", "todavia"),
        pt("resistencia", "Suspender produce recaída y resistencia.", "reca", "resisten"),
      ],
      [pt("seis", "El tratamiento dura seis meses.", "seis meses", "6 meses")],
      [pen("alcanza", "Acepta suspender.", { keywords: ["con un mes alcanza"], misconception: "tbc-suspender-mejoria" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: mejora porque los fármacos funcionan, pero quedan bacilos. Seis meses, y le buscamos un horario compatible con la obra."), say("vega", "El abandono es la fábrica de la tuberculosis resistente.")],
      askWhy: [say("sofia", "¿Para qué seguir si está bien?")],
      challenge: [say("nico", "¿Cuánto dura el esquema? ¿Qué pasa con los bacilos que quedan si cortás al mes?")],
      explain: [say("vega", "Los síntomas mejoran en pocas semanas, pero la esterilización de las lesiones lleva meses. Cortar antes produce recaídas y selecciona bacilos resistentes. El tratamiento dura seis meses y conviene que sea directamente observado.")],
    },
    citations: [ref("msal-tbc"), ref("oms-tbc")],
  },
];

export const M101_LADDERS: WhyLadder[] = [
  { id: "m101-p1-peso", fact: "f-curso", question: "¿Por qué transpira de noche y bajó 7 kilos?", rungs: [{ item: "m101-cadena-impregnacion", mandatory: true }] },
  { id: "m101-p2-cavidad", fact: "f-rx", question: "¿Por qué la lesión está arriba y tiene una cavidad?", rungs: [{ item: "m101-cadena-cavidad", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Hace más de un mes que toso y escupo. La semana pasada escupí con sangre y me asusté.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Tos con expectoración amarillenta desde hace cinco semanas. Fiebre a la tarde, se despierta empapado de sudor y bajó 7 kilos sin proponérselo. Hace una semana, esputo con estrías de sangre.", ladder: "m101-p1-peso" },
  { id: "f-habitos", section: "habitos", label: "Hábitos y trabajo", text: "Albañil. Fuma diez cigarrillos por día desde los 18 años. Toma alcohol los fines de semana." },
  { id: "f-casa", section: "habitos", label: "Vivienda y contactos", text: "Vive con su pareja y su hijo de 4 años en dos ambientes, con poca ventilación. Un compañero de la obra «estuvo tratado por los pulmones» el año pasado." },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Sano. Nunca se hizo la prueba de VIH. No toma medicación." },
  { id: "f-ex-general", section: "examen", label: "Examen general", text: "Delgado, pálido. Temperatura 37,9 °C, frecuencia respiratoria 20, saturación 95 % al aire. Cicatriz de BCG en el brazo derecho." },
  { id: "f-ex-torax", section: "examen", label: "Tórax", text: "Estertores en el tercio superior del hemitórax derecho. Sin signos de derrame." },
  { id: "f-ex-ganglios", section: "examen", label: "Ganglios", text: "Sin adenopatías palpables." },
  { id: "f-rx", section: "estudios", label: "Radiografía de tórax", text: "Opacidades heterogéneas en el lóbulo superior derecho con una cavidad de paredes gruesas.", ladder: "m101-p2-cavidad" },
  { id: "f-labs", section: "estudios", label: "Bacteriología y laboratorio", text: "Baciloscopia positiva en las dos muestras. Prueba molecular: Mycobacterium tuberculosis detectado, sin resistencia a rifampicina. VIH negativo. Glucemia y hepatograma normales." },
  { id: "f-semana3", section: "enfermedad-actual", label: "A las tres semanas", text: "Orina anaranjada desde el inicio. Náuseas leves, sin vómitos ni ictericia. Transaminasas al doble del valor normal." },
  { id: "f-familia", section: "familiares", label: "Los convivientes", text: "Pareja sin síntomas, radiografía normal. Hijo de 4 años sin síntomas, examen y radiografía normales, PPD 0 mm." },
  { id: "f-mes", section: "enfermedad-actual", label: "Al mes", text: "Ya no tose y aumentó 3 kilos. Dice que se siente curado y que no puede seguir faltando a la obra." },
  { id: "f-control", section: "estudios", label: "Control", text: "Baciloscopia al final del segundo mes: negativa. Pasa a la fase de continuación." },
];

export const M101: Mission = {
  id: "m101-javier",
  campaign: "tbc",
  code: "10.1",
  dx: { pattern: "tuberculosis|\\btbc\\b|\\btb\\b|bacilo de koch|micobacteri|mycobacterium", name: "La tuberculosis pulmonar", miss: "Volvé al motivo: tos de más de dos semanas, sudoración nocturna, pérdida de peso y hemoptisis en un sintomático respiratorio es tuberculosis hasta que la baciloscopia diga otra cosa." },
  title: "Javier, 35 años: la tos que no se va",
  status: "completa",
  patient: { name: "Javier", age: 35, sex: "M", context: "Albañil, vive con su pareja y su hijo de 4 años.", complaint: "Tos y expectoración desde hace más de un mes, con sangre la última semana.", look: "hombre", avatar: "javier-35" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "El consultorio",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Centro de salud, lunes a la mañana. Javier entra con barbijo, tosiendo, más flaco que la ropa que lleva."),
            say("paciente", "Hace más de un mes que toso, doctor. Y la semana pasada escupí sangre."),
            say("nico", "Fuma, ¿no? Bronquitis del fumador."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Javier? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m101-def"], mandatory: ["m101-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá. Cada respuesta se suma a la historia clínica.",
          actions: [
            { id: "curso", label: "¿Tuvo fiebre, sudoración de noche o bajó de peso?", relevance: "clave", result: "“A la tarde levanto fiebre y me despierto empapado. Bajé como siete kilos.”", reveals: "f-curso" },
            { id: "casa", label: "¿Con quién vive? ¿Alguien cerca tuvo tuberculosis o tos?", relevance: "clave", result: "“Con mi señora y el nene de 4, en dos piezas. Un compañero de la obra estuvo tratado de los pulmones.”", reveals: "f-casa" },
            { id: "habitos", label: "¿Fuma? ¿Toma alcohol? ¿En qué trabaja?", relevance: "clave", result: "“Diez por día desde los 18. Unas cervezas el finde. Soy albañil.”", reveals: "f-habitos" },
            { id: "antecedentes", label: "¿Alguna enfermedad? ¿Se hizo la prueba de VIH?", relevance: "util", result: "“Nunca estuve enfermo. La de VIH no me la hice.”", reveals: "f-antecedentes" },
            { id: "futbol", label: "¿De qué cuadro es?", relevance: "neutro", result: "“De Talleres.” Rompe el hielo, pero no aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "casa", line: say("sofia", "¿Le preguntaste con quién vive? Si es tuberculosis, hay que pensar en la familia.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m101-sintomatico"], mandatory: ["m101-sintomatico"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué", ladders: ["m101-p1-peso"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿bronquitis del fumador?", debate: "m101-d1-fumador" },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los factores de riesgo", speaker: "nico", intro: "Quién se enferma y qué más pensar.", items: ["m101-r1-factores", "m101-r1-diferencial"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "Los estudios",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué examinás?",
          actions: [
            { id: "general", label: "Signos vitales y aspecto general", relevance: "clave", result: "Delgado, febril, saturación 95 %. Cicatriz de BCG.", reveals: "f-ex-general" },
            { id: "torax", label: "Auscultación del tórax", relevance: "clave", result: "Estertores en el tercio superior derecho.", reveals: "f-ex-torax" },
            { id: "ganglios", label: "Ganglios", relevance: "util", result: "Sin adenopatías.", reveals: "f-ex-ganglios" },
            { id: "abdomen", label: "Palpación abdominal", relevance: "neutro", result: "Blando e indoloro. No aporta." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís y qué busca", items: ["m101-estudios", "m101-baciloscopia"], mandatory: ["m101-estudios", "m101-baciloscopia"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y las imágenes", speaker: "sofia", intro: "Radiografía y PPD.", items: ["m101-r2-rx", "m101-r2-ppd"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e6-giro",
          kind: "giro",
          title: "La radiografía",
          lines: [say("enfermeria", "Llegó la radiografía de Javier."), say("vega", "Miren el vértice derecho. ¿Qué es ese agujero?")],
          reveals: ["f-rx"],
        },
        { id: "e6-desafio", kind: "desafio", title: "Del alvéolo al granuloma", items: ["m101-cadena-granuloma"], mandatory: ["m101-cadena-granuloma"] },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué de la cavidad", ladders: ["m101-p2-cavidad"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y las lesiones", speaker: "nico", intro: "Patología de tercero, sin miedo.", items: ["m101-r3-lesiones", "m101-r3-latente"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "El tratamiento",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "Los resultados",
          lines: [say("enfermeria", "Baciloscopia positiva en las dos muestras."), say("vega", "Y la prueba molecular, sin resistencia a rifampicina. ¿Qué indicás?")],
          reveals: ["f-labs"],
        },
        { id: "e8-desafio", kind: "desafio", title: "El esquema", items: ["m101-tratamiento"], mandatory: ["m101-tratamiento"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y las fases", speaker: "sofia", intro: "Fases y por qué tantos fármacos.", items: ["m101-r4-fases", "m101-r4-varios"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Los efectos adversos",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "Tres semanas después",
          lines: [say("paciente", "Doctor, hago pis naranja y tengo un poco de asco. ¿Me estoy envenenando?")],
          reveals: ["f-semana3"],
        },
        { id: "e10-desafio", kind: "desafio", title: "Fármacos y efectos", items: ["m101-adversos", "m101-hepatitis"], mandatory: ["m101-adversos", "m101-hepatitis"] },
        { id: "e10-debate", kind: "debate", title: "Debate con Nico: ¿suspender todo?", debate: "m101-d2-naranja" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y las interacciones", speaker: "nico", intro: "Rifampicina y piridoxina.", items: ["m101-r5-anticonceptivos", "m101-r5-piridoxina"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La familia",
      scenes: [
        {
          id: "e12-relato",
          kind: "relato",
          title: "En la sala de espera",
          lines: [say("familiar", "Soy la pareja de Javier. Vine con el nene. ¿Nos contagió?"), say("vega", "Vamos a revisarlos a los dos.")],
        },
        { id: "e12-desafio", kind: "desafio", title: "Los convivientes", items: ["m101-contactos"], mandatory: ["m101-contactos"] },
        {
          id: "e13-giro",
          kind: "giro",
          title: "Los resultados de la familia",
          lines: [say("enfermeria", "La pareja y el nene, sin síntomas y con radiografías normales. Al nene la PPD le dio 0 mm.")],
          reveals: ["f-familia"],
        },
        { id: "e13-desafio", kind: "desafio", title: "La pregunta de la mamá", items: ["m101-nene"], mandatory: ["m101-nene"] },
        { id: "e13-debate", kind: "debate", title: "Debate con Sofía: ¿el nene no necesita nada?", debate: "m101-d3-ppd" },
        { id: "e14-ronda", kind: "ronda", title: "Sofía y el contagio", speaker: "sofia", intro: "BCG y medidas en la casa.", items: ["m101-r6-bcg", "m101-r6-contagio"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "La adherencia",
      scenes: [
        {
          id: "e15-giro",
          kind: "giro",
          title: "Al mes",
          lines: [say("paciente", "Ya estoy bien, doctor. No toso más. Y si sigo faltando a la obra me echan.")],
          reveals: ["f-mes"],
        },
        { id: "e15-desafio", kind: "desafio", title: "Que no abandone", items: ["m101-adherencia", "m101-estrategias"], mandatory: ["m101-adherencia", "m101-estrategias"] },
        { id: "e15-debate", kind: "debate", title: "Debate con Sofía: ¿alcanza con un mes?", debate: "m101-d4-dejar" },
        {
          id: "e16-giro",
          kind: "giro",
          title: "El control",
          lines: [say("enfermeria", "Javier vino todos los días a las 7, antes de la obra. Baciloscopia del segundo mes: negativa.")],
          reveals: ["f-control"],
        },
        { id: "e16-ronda", kind: "ronda", title: "Nico y la resistencia", speaker: "nico", intro: "Multirresistencia y VIH.", items: ["m101-r7-mdr", "m101-r7-vih"] },
        { id: "a7-cierre", kind: "cierre", title: "Cierre del acto VII" },
      ],
    },
    {
      id: "acto-8",
      n: 8,
      title: "La mesa",
      scenes: [
        {
          id: "e17-relato",
          kind: "relato",
          title: "La mesa",
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última pregunta cruza el pulmón con el barrio.")],
        },
        {
          id: "e17-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m101-o-patogenia", "m101-o-diagnostico", "m101-o-tratamiento", "m101-o-adversos", "m101-o-contactos", "m101-o-integracion"],
        },
        { id: "e18-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
