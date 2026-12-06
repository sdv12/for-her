import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 7.1: "Tomás, 24 años: le duele la panza desde anoche". Abdomen agudo inflamatorio. Completa: ocho actos. */

export const M71_DEBATES: DebateNode[] = [
  {
    id: "m71-d1-analgesia",
    speaker: "nico",
    claim: "No le demos nada para el dolor hasta que lo vea el cirujano: se enmascara el cuadro.",
    truth: "falsa",
    assesses: [{ concept: "abd-analgesia", level: 4 }],
    rubric: rubric(
      [
        pt("no-enmascara", "La analgesia no aumenta los errores diagnósticos.", "no enmascara", "no aumenta", "no cambia", "persisten"),
        pt("derecho", "Calmar el dolor es parte del tratamiento.", "calmar", "derecho", "sufrir", "analgesia"),
      ],
      [pt("reevaluar", "Se reevalúa después.", "reevalu")],
      [pen("enmascara", "Acepta que enmascara.", { keywords: ["(se )?enmascara (el cuadro|el diagnostico)"], misconception: "abd-analgesia-enmascara" })],
    ),
    replies: {
      concede: [say("nico", "Ok, es un mito viejo: con morfina el Blumberg sigue estando. Le paso analgesia."), say("vega", "Y lo reevaluamos.")],
      askWhy: [say("nico", "¿Y si después no le encuentro nada?")],
      challenge: [say("sofia", "¿Qué dicen los estudios que compararon analgesia contra nada? ¿Hay más errores?")],
      explain: [say("vega", "Los estudios muestran que la analgesia, incluso con opioides, no aumenta los errores diagnósticos en el abdomen agudo: los signos peritoneales persisten. Calmar el dolor es un deber.")],
    },
    citations: [ref("sabiston")],
  },
  {
    id: "m71-d2-esperar",
    speaker: "sofia",
    claim: "Alvarado alto, pero es joven y sano: esperemos 24 horas a ver si se le pasa solo.",
    truth: "falsa",
    assesses: [
      { concept: "abd-apendicitis-fisiopatologia", level: 4 },
      { concept: "abd-tratamiento", level: 4 },
    ],
    rubric: rubric(
      [
        pt("progresa", "La obstrucción progresa a gangrena y perforación.", "progresa", "perfor", "gangren"),
        pt("operar", "Con diagnóstico claro y fecalito, se opera.", "operar", "cirugia", "apendicectomia"),
      ],
      [pt("tiempo", "El riesgo aumenta con el tiempo.", "tiempo", "horas")],
      [],
    ),
    replies: {
      concede: [say("sofia", "Ok: con fecalito y Blumberg, esperar es apostar a que se perfore. Lo llamo al cirujano."), say("vega", "El tiempo en la apendicitis es perforación.")],
      askWhy: [say("sofia", "¿Por qué no esperar? A veces se resuelve.")],
      challenge: [say("nico", "¿Qué le pasa a una víscera hueca obstruida que sigue secretando? ¿Y el fecalito se va solo?")],
      explain: [say("vega", "La apendicitis obstructiva progresa: isquemia, gangrena y perforación. Con diagnóstico claro, signos peritoneales y fecalito, se opera sin demoras innecesarias.")],
    },
    citations: [ref("wses"), ref("sabiston")],
  },
  {
    id: "m71-d3-duracion",
    speaker: "nico",
    claim: "Estaba perforada: antibióticos 14 días por las dudas.",
    truth: "falsa",
    assesses: [{ concept: "abd-tratamiento", level: 5 }],
    rubric: rubric(
      [
        pt("foco", "Con el foco controlado alcanza un curso corto.", "foco", "corto", "controlado"),
        pt("resistencia", "Prolongar no mejora y selecciona resistencias.", "resisten", "no mejora", "efectos"),
      ],
      [pt("elsa", "Lo mismo que con Elsa.", "elsa")],
      [pen("largo", "Acepta 14 días.", { keywords: ["14 dias (esta bien|conviene)"], misconception: "abd-atb-largo" })],
    ),
    replies: {
      concede: [say("nico", "Ok: el foco ya está afuera. Curso corto, como con Elsa después del doble J."), say("vega", "Controlar el foco es lo que cura; el antibiótico ayuda.")],
      askWhy: [say("nico", "¿Y si queda algo?")],
      challenge: [say("sofia", "¿Dónde está la infección ahora? ¿Qué ganás con dos semanas más de antibiótico, además de un Clostridioides?")],
      explain: [say("vega", "En la infección intraabdominal con el foco controlado, un curso antibiótico corto es tan eficaz como uno largo. Prolongarlo no mejora la evolución y suma efectos adversos y resistencias.")],
    },
    citations: [ref("sis-iai")],
  },
];

export const M71_LADDERS: WhyLadder[] = [
  { id: "m71-p1-migracion", fact: "f-curso", question: "¿Por qué el dolor empezó en el ombligo y se fue abajo a la derecha?", rungs: [{ item: "m71-cadena-migracion", mandatory: true }] },
  { id: "m71-p2-rebote", fact: "f-ex-abdomen", question: "¿Por qué le duele más al soltar que al apretar?", rungs: [{ item: "m71-cadena-blumberg", mandatory: true }] },
  { id: "m71-p3-fecalito", fact: "f-eco", question: "¿Por qué importa el fecalito?", rungs: [{ item: "m71-cadena-fisiopato", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Me duele la panza desde anoche. Primero acá en el medio, ahora abajo a la derecha. No tengo hambre.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución del dolor", text: "Empezó hace 14 horas, alrededor del ombligo, sordo. Hace 4 horas se corrió a la fosa ilíaca derecha y es más intenso; empeora al caminar y al toser.", ladder: "m71-p1-migracion" },
  { id: "f-sintomas", section: "enfermedad-actual", label: "Síntomas acompañantes", text: "Anorexia, náuseas y un vómito después del dolor. Sin diarrea. Última deposición ayer, normal." },
  { id: "f-urinario", section: "enfermedad-actual", label: "Urinario", text: "Sin ardor, sin sangre en la orina, sin dolor lumbar." },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Sano. Sin cirugías. Sin enfermedad inflamatoria intestinal en la familia." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Tomó un ibuprofeno a la madrugada; le alivió un poco." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Estudiante de ingeniería. No fuma. Come afuera seguido." },
  { id: "f-ex-vitales", section: "examen", label: "Vitales", text: "T 37,8 °C, FC 98, TA 124/78, FR 18." },
  { id: "f-ex-abdomen", section: "examen", label: "Abdomen", text: "Camina encorvado. Dolor en el punto de McBurney con defensa localizada. Blumberg positivo, Rovsing positivo, psoas positivo.", ladder: "m71-p2-rebote" },
  { id: "f-ex-otros", section: "examen", label: "Otros", text: "Puñopercusión negativa. Testículos sin dolor ni masas. Hernias negativas." },
  { id: "f-lab", section: "estudios", label: "Laboratorio", text: "Leucocitos 14.500 (neutrófilos 84 %). PCR 62 mg/l. Sedimento urinario normal." },
  { id: "f-eco", section: "estudios", label: "Ecografía", text: "Apéndice no compresible de 10 mm, con un fecalito en la base y escaso líquido libre en la fosa ilíaca derecha.", ladder: "m71-p3-fecalito" },
  { id: "f-cirugia", section: "estudios", label: "Cirugía", text: "Apendicectomía laparoscópica: apéndice gangrenoso con una perforación pequeña y pus localizado en la fosa ilíaca derecha; se aspiró y lavó." },
  { id: "f-dia4", section: "enfermedad-actual", label: "Día 4", text: "Afebril, come y camina. La herida del puerto umbilical está roja, caliente y supura un poco." },
];

export const M71: Mission = {
  id: "m71-tomas",
  campaign: "abdomen",
  code: "7.1",
  dx: { pattern: "apendic|abdomen agudo|peritonit", name: "La apendicitis aguda", miss: "Volvé al motivo: dolor periumbilical que migra a la fosa ilíaca derecha con anorexia es una apendicitis hasta que se demuestre lo contrario." },
  title: "Tomás, 24 años: le duele la panza desde anoche",
  status: "completa",
  patient: { name: "Tomás", age: 24, sex: "M", context: "Estudiante de ingeniería en Córdoba.", complaint: "Dolor abdominal de 14 horas que empezó en el ombligo y se corrió abajo a la derecha.", look: "hombre", avatar: "tomas-24" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La guardia",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Guardia, lunes a las 11 de la mañana. Entra Tomás caminando encorvado, agarrándose el costado derecho."),
            say("paciente", "Me duele la panza desde anoche. No tengo nada de hambre."),
            say("nico", "Debe ser algo que comió. ¿Le doy un antiespasmódico y a casa?"),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Tomás? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m71-def"], mandatory: ["m71-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Armá la historia del dolor. Cada respuesta se suma a la historia clínica.",
          actions: [
            { id: "curso", label: "¿Dónde empezó el dolor y cómo fue cambiando?", relevance: "clave", result: "“Arrancó acá, en el ombligo, sordo. Hace unas horas se fue abajo a la derecha y es peor. Me duele al caminar.”", reveals: "f-curso" },
            { id: "sintomas", label: "¿Náuseas, vómitos, apetito, deposiciones?", relevance: "clave", result: "“No tengo hambre. Vomité una vez, después del dolor. Diarrea no.”", reveals: "f-sintomas" },
            { id: "urinario", label: "¿Ardor al orinar, sangre, dolor de espalda?", relevance: "clave", result: "“Nada de eso.”", reveals: "f-urinario" },
            { id: "antecedentes", label: "¿Enfermedades o cirugías?", relevance: "util", result: "“Nunca me operé. Sano.”", reveals: "f-antecedentes" },
            { id: "meds", label: "¿Tomaste algo?", relevance: "util", result: "“Un ibuprofeno a la madrugada.”", reveals: "f-medicacion" },
            { id: "habitos", label: "¿Qué hacés? ¿Fumás?", relevance: "util", result: "“Estudio ingeniería. No fumo.”", reveals: "f-habitos" },
            { id: "musica", label: "¿Qué música escuchás?", relevance: "neutro", result: "“Rock nacional.” No aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "curso", line: say("sofia", "¿Dónde empezó el dolor? La migración es el dato más valioso.") }],
        },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué", ladders: ["m71-p1-migracion"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿analgesia o no?", debate: "m71-d1-analgesia" },
        { id: "e3-ronda", kind: "ronda", title: "Nico y la clasificación", speaker: "nico", intro: "Tipos de abdomen agudo y dolor visceral.", items: ["m71-r1-tipos", "m71-r1-visceral"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "El diferencial",
      scenes: [
        {
          id: "e4-relato",
          kind: "relato",
          title: "El diferencial",
          lines: [say("vega", "Antes de examinarlo: ¿qué más puede doler en la fosa ilíaca derecha?"), say("sofia", "Si fuera una mujer, la lista sería más larga.")],
        },
        { id: "e4-desafio", kind: "desafio", title: "Pensar el diferencial", items: ["m71-diferencial"], mandatory: ["m71-diferencial"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y los otros pacientes", speaker: "sofia", intro: "¿Y si fuera una mujer? ¿Y si tuviera 72 años?", items: ["m71-r2-mujer", "m71-r2-mayor"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "El examen",
      scenes: [
        {
          id: "e6-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué le examinás?",
          actions: [
            { id: "vitales", label: "Signos vitales", relevance: "clave", result: "37,8 °C, FC 98, TA 124/78.", reveals: "f-ex-vitales" },
            { id: "abdomen", label: "Palpación del abdomen y maniobras (Blumberg, Rovsing, psoas, obturador)", relevance: "clave", result: "Dolor en McBurney con defensa. Blumberg, Rovsing y psoas positivos.", reveals: "f-ex-abdomen" },
            { id: "otros", label: "Puñopercusión, testículos y orificios herniarios", relevance: "clave", result: "Todo negativo.", reveals: "f-ex-otros" },
            { id: "fondo", label: "Fondo de ojo", relevance: "neutro", result: "Normal. No aporta." },
          ],
          nudges: [{ after: 2, ifMissing: "otros", line: say("vega", "En un hombre joven con dolor abdominal: testículos y hernias, siempre.") }],
        },
        { id: "e6-desafio", kind: "desafio", title: "Los signos", items: ["m71-signos"], mandatory: ["m71-signos"] },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué del examen", ladders: ["m71-p2-rebote"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la anatomía", speaker: "nico", intro: "McBurney y las posiciones del apéndice.", items: ["m71-r3-mcburney", "m71-r3-retrocecal"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "Los estudios",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "Llegan los estudios",
          lines: [say("enfermeria", "Llegaron el laboratorio y la ecografía de Tomás."), say("vega", "Sumá el score.")],
          reveals: ["f-lab", "f-eco"],
        },
        { id: "e8-desafio", kind: "desafio", title: "Score e imágenes", items: ["m71-alvarado", "m71-imagen"], mandatory: ["m71-alvarado"] },
        { id: "e8-debate", kind: "debate", title: "Debate con Sofía: ¿esperar 24 horas?", debate: "m71-d2-esperar" },
        { id: "e9-ronda", kind: "ronda", title: "Nico y los estudios", speaker: "nico", intro: "Ecografía y analgesia.", items: ["m71-r4-eco", "m71-r4-analgesia"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e10-relato",
          kind: "relato",
          title: "Qué pasa adentro",
          lines: [say("vega", "Un fecalito de un centímetro. ¿Cómo termina eso en una perforación?"), say("nico", "Patología de tercero: catarral, flemonosa…")],
        },
        { id: "e10-porques", kind: "porque", title: "Escalera del porqué del fecalito", ladders: ["m71-p3-fecalito"] },
        { id: "e10-desafio", kind: "desafio", title: "Las fases", items: ["m71-fases"], mandatory: ["m71-fases"] },
        { id: "e11-ronda", kind: "ronda", title: "Sofía y el quirófano", speaker: "sofia", intro: "La base del apéndice y los extremos de la vida.", items: ["m71-r5-base", "m71-r5-ninos"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "El quirófano",
      scenes: [
        { id: "e12-desafio", kind: "desafio", title: "Antes de entrar", items: ["m71-tratamiento"], mandatory: ["m71-tratamiento"] },
        {
          id: "e12-giro",
          kind: "giro",
          title: "Lo que encontraron",
          lines: [say("enfermeria", "Salió de quirófano. El cirujano dice que estaba gangrenoso y con una perforación chiquita."), say("vega", "¿Qué cambia eso?")],
          reveals: ["f-cirugia"],
        },
        { id: "e12-hallazgo", kind: "desafio", title: "Apendicitis complicada", items: ["m71-hallazgo"], mandatory: ["m71-hallazgo"] },
        { id: "e13-debate", kind: "debate", title: "Debate con Nico: ¿14 días de antibiótico?", debate: "m71-d3-duracion" },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y la técnica", speaker: "sofia", intro: "Profilaxis y laparoscopia.", items: ["m71-r6-profilaxis", "m71-r6-laparoscopia"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El posoperatorio",
      scenes: [
        {
          id: "e14-giro",
          kind: "giro",
          title: "Día 4",
          lines: [say("paciente", "Me siento bien, pero la herida del ombligo está colorada y me mancha la remera."), say("vega", "Mirala.")],
          reveals: ["f-dia4"],
        },
        { id: "e14-desafio", kind: "desafio", title: "La herida", items: ["m71-isq"], mandatory: ["m71-isq"] },
        { id: "e15-ronda", kind: "ronda", title: "Sofía y el alta", speaker: "sofia", intro: "Prevención de la infección y signos de alarma.", items: ["m71-r7-prevencion", "m71-r7-alarma"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Elsa: dos obstrucciones.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m71-o-abdomen", "m71-o-dolor", "m71-o-fisiopato", "m71-o-diagnostico", "m71-o-tto", "m71-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
