import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 17.1: "Camila, 21 años: no le alcanza el aire". Crisis asmática grave. Completa: ocho actos. */

export const M171_DEBATES: DebateNode[] = [
  {
    id: "m171-d1-ansiedad",
    speaker: "nico",
    claim: "Está rindiendo finales: esto es un ataque de ansiedad. Que respire en una bolsa.",
    truth: "falsa",
    assesses: [{ concept: "asma-definicion", level: 5 }],
    rubric: rubric(
      [
        pt("sibilancias", "Tiene sibilancias y tiraje: obstrucción real.", "sibilancia", "tiraje"),
        pt("pico", "El pico flujo de 45 % mide la obstrucción.", "pico flujo", "45"),
      ],
      [pt("saturacion", "Satura 92 %.", "saturacion", "92")],
      [pen("ansiedad", "Acepta que es ansiedad.", { keywords: ["es un ataque de ansiedad"], misconception: "asma-ansiedad" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: con sibilancias, 92 % y pico flujo a la mitad, es una crisis."), say("vega", "Y la bolsa en un asmático en crisis puede ser peligrosa.")],
      askWhy: [say("nico", "¿Y cómo sabés que no es ansiedad?")],
      challenge: [say("sofia", "¿La ansiedad da sibilancias? ¿Baja el pico flujo? ¿Y la saturación?")],
      explain: [say("vega", "La ansiedad no da sibilancias, ni baja la saturación, ni reduce el pico flujo. Camila tiene obstrucción medible. El estrés puede ser un desencadenante, pero la crisis se trata como crisis.")],
    },
    citations: [ref("gina-asma")],
  },
  {
    id: "m171-d2-pco2",
    speaker: "sofia",
    claim: "La PCO2 dio 42, normal: no está tan mal.",
    truth: "falsa",
    assesses: [{ concept: "asma-fisiologia", level: 5 }],
    rubric: rubric(
      [
        pt("baja", "Con taquipnea debería estar baja.", "baja", "hiperventila"),
        pt("fatiga", "Normal indica fatiga y riesgo de falla.", "fatiga", "agota", "falla"),
      ],
      [pt("uti", "Avisar a terapia intensiva.", "terapia intensiva", "uti")],
      [pen("tranquila", "Acepta que está bien.", { keywords: ["no esta tan mal"], misconception: "asma-pco2-normal" })],
    ),
    replies: {
      concede: [say("sofia", "Cierto: con 28 respiraciones por minuto debería estar en 30. Llamo a terapia."), say("vega", "Una PCO2 normal en esta crisis es una mala noticia.")],
      askWhy: [say("sofia", "¿Cómo va a ser malo un valor normal?")],
      challenge: [say("nico", "¿Qué le hace la taquipnea a la PCO2? ¿Por qué ahora no baja?")],
      explain: [say("vega", "Con la taquipnea, la PCO2 debería estar baja. Si se normaliza mientras los signos empeoran, la ventilación alveolar está cayendo por fatiga: es un signo de riesgo vital y hay que preparar la terapia intensiva.")],
    },
    citations: [ref("gina-asma"), ref("guyton-asma")],
  },
  {
    id: "m171-d3-salbutamol",
    speaker: "nico",
    claim: "Al alta, que siga como antes: salbutamol cuando le falte el aire.",
    truth: "falsa",
    assesses: [{ concept: "asma-escalonado", level: 5 }],
    rubric: rubric(
      [
        pt("inflamacion", "El salbutamol no trata la inflamación.", "inflamacion"),
        pt("corticoide", "Necesita corticoide inhalado.", "corticoide"),
      ],
      [pt("riesgo", "Salbutamol solo aumenta el riesgo de crisis graves.", "riesgo", "muerte")],
      [pen("solo", "Acepta salbutamol solo.", { keywords: ["que siga como antes"], misconception: "asma-saba-solo" })],
    ),
    replies: {
      concede: [say("nico", "Ok: budesonida-formoterol, de fondo y de rescate."), say("vega", "Con salbutamol solo llegó así a la guardia.")],
      askWhy: [say("nico", "¿Si el salbutamol la mejora, para qué más?")],
      challenge: [say("sofia", "¿Qué trata el salbutamol? ¿Y qué tiene Camila en los bronquios todo el tiempo?")],
      explain: [say("vega", "El salbutamol alivia la broncoconstricción, pero no trata la inflamación. Usarlo solo se asocia a más crisis graves y muertes. Todo adolescente o adulto con asma recibe corticoide inhalado; la opción preferida combina budesonida con formoterol.")],
    },
    citations: [ref("gina-asma")],
  },
  {
    id: "m171-d4-corticoide",
    speaker: "sofia",
    claim: "Corticoide todos los días a una chica de 21 años: le va a hacer mal a los huesos y la va a hinchar.",
    truth: "falsa",
    assesses: [{ concept: "asma-farmacologia", level: 5 }],
    rubric: rubric(
      [
        pt("dosis", "En dosis inhaladas habituales los efectos sistémicos son mínimos.", "minimo", "inhalad", "poca dosis", "dosis baja"),
        pt("beneficio", "El riesgo de una crisis grave es mayor.", "crisis", "beneficio"),
      ],
      [pt("locales", "Los efectos locales se previenen con enjuague o aerocámara.", "enjuag", "aerocamara", "candidiasis")],
      [pen("miedo", "Acepta no darlo por miedo.", { keywords: ["le va a hacer mal"], misconception: "asma-corticoide-miedo" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: inhalado no es lo mismo que en pastillas. Enjuague y aerocámara."), say("vega", "Los corticoides en pastillas que vas a evitar son los de cada crisis.")],
      askWhy: [say("sofia", "¿No son todos los corticoides iguales?")],
      challenge: [say("nico", "¿Cuánto llega a la sangre de una dosis inhalada? ¿Cuántos corticoides orales necesita si sigue teniendo crisis?")],
      explain: [say("vega", "Los corticoides inhalados actúan donde está la inflamación y en dosis habituales casi no pasan a la sangre. Sus efectos son locales, como la candidiasis, y se previenen enjuagándose. El riesgo real es no usarlos: más crisis y más corticoides orales.")],
    },
    citations: [ref("goodman-asma")],
  },
];

export const M171_LADDERS: WhyLadder[] = [
  { id: "m171-p1-virus", fact: "f-curso", question: "¿Por qué el resfrío la descompensó?", rungs: [{ item: "m171-cadena-virus", mandatory: true }] },
  { id: "m171-p2-pco2", fact: "f-gases", question: "¿Por qué preocupa una PCO2 normal?", rungs: [{ item: "m171-cadena-pco2", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“No me… alcanza… el aire.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Resfrío desde hace 4 días. Desde ayer, tos y silbidos; anoche no durmió. Usó el salbutamol unas 12 veces desde ayer y ya no le hace efecto.", ladder: "m171-p1-virus" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Asma desde los 6 años. Rinitis alérgica. Una internación a los 15 por una crisis. Nunca hizo control desde que dejó la pediatra." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Solo salbutamol en aerosol, sin aerocámara, unas 4 veces por semana. Le recetaron un corticoide inhalado hace años y lo dejó «porque engorda»." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Estudia arquitectura, rinde finales. Vapea los fines de semana. La novia tiene un gato." },
  { id: "f-ex-general", section: "examen", label: "Signos vitales", text: "Sentada inclinada hacia adelante, habla con frases cortas. Frecuencia respiratoria 28, pulso 118, saturación 92 % al aire, afebril. Pico flujo 45 % de su mejor valor." },
  { id: "f-ex-torax", section: "examen", label: "Tórax", text: "Tiraje intercostal y uso de esternocleidomastoideos. Sibilancias espiratorias en ambos campos, espiración prolongada." },
  { id: "f-gases", section: "estudios", label: "Gases a la hora", text: "Con oxígeno: saturación 90 %. pH 7,36, PCO2 42 mmHg, PO2 62 mmHg. Habla con palabras sueltas.", ladder: "m171-p2-pco2" },
  { id: "f-evolucion", section: "enfermedad-actual", label: "A las 6 horas", text: "Con magnesio, salbutamol, ipratropio y corticoide: habla en oraciones, satura 95 % con poco oxígeno, pico flujo 70 %. No necesitó terapia intensiva." },
  { id: "f-espirometria", section: "estudios", label: "Espirometría al mes", text: "VEF1/CVF 0,65, VEF1 68 % del predicho. Después del broncodilatador, el VEF1 sube 18 % y 400 ml." },
];

export const M171: Mission = {
  id: "m171-camila",
  campaign: "asma",
  code: "17.1",
  dx: { pattern: "asma|crisis asmatica|broncoespasmo", name: "La crisis asmática grave", miss: "Volvé al motivo: una asmática que habla con frases, con sibilancias, saturación de 92 % y pico flujo de 45 %, está en una crisis asmática grave." },
  title: "Camila, 21 años: no le alcanza el aire",
  status: "completa",
  patient: { name: "Camila", age: 21, sex: "F", context: "Estudiante de arquitectura, rinde finales.", complaint: "Falta de aire y silbidos desde ayer, después de un resfrío.", look: "mujer", avatar: "camila-21" },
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
            say("vega", "Guardia, 3 de la mañana. Camila entra con la novia, inclinada hacia adelante, apoyada en las rodillas."),
            say("paciente", "No… me alcanza… el aire."),
            say("nico", "Mirá cómo respira de rápido. Está nerviosa por los finales."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Camila? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m171-def"], mandatory: ["m171-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá a Camila, de a poco, y a la novia.",
          actions: [
            { id: "curso", label: "¿Desde cuándo? ¿Cuántas veces usó el salbutamol?", relevance: "clave", result: "La novia: “Está resfriada hace 4 días. Desde ayer usó el aerosol como 12 veces y ya no le hace nada.”", reveals: "f-curso" },
            { id: "antecedentes", label: "¿Desde cuándo es asmática? ¿Alguna vez se internó?", relevance: "clave", result: "“Desde los 6. Me internaron a los 15.” La novia agrega: “Tiene rinitis también.”", reveals: "f-antecedentes" },
            { id: "medicacion", label: "¿Qué usa todos los días? ¿Tiene aerocámara?", relevance: "clave", result: "“Solo el salbutamol. Sin aerocámara. Tenía otro, pero lo dejé porque engorda.”", reveals: "f-medicacion" },
            { id: "habitos", label: "¿Fuma o vapea? ¿Animales?", relevance: "util", result: "“Vapeo el finde.” La novia: “Y yo tengo un gato.”", reveals: "f-habitos" },
            { id: "carrera", label: "¿Qué materia rinde?", relevance: "neutro", result: "“Estructuras.” Le cuesta hablar y no aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "medicacion", line: say("sofia", "¿Qué usa de fondo? Esa respuesta explica por qué está acá.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m171-sospecha"], mandatory: ["m171-sospecha"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿ansiedad?", debate: "m171-d1-ansiedad" },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué del resfrío", ladders: ["m171-p1-virus"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los signos", speaker: "nico", intro: "Signos y desencadenantes.", items: ["m171-r1-signos", "m171-r1-desencadenantes"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "La primera hora",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen rápido",
          prompt: "¿Qué examinás mientras preparan el salbutamol?",
          actions: [
            { id: "vitales", label: "Signos vitales, saturación y pico flujo", relevance: "clave", result: "28 respiraciones, 118 de pulso, 92 %, pico flujo 45 %.", reveals: "f-ex-general" },
            { id: "torax", label: "Inspección y auscultación del tórax", relevance: "clave", result: "Tiraje, músculos accesorios, sibilancias en ambos campos.", reveals: "f-ex-torax" },
            { id: "pies", label: "Pulsos pedios", relevance: "neutro", result: "Presentes. No aporta a esta crisis." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Los primeros minutos", items: ["m171-tratamiento", "m171-salbutamol"], mandatory: ["m171-tratamiento", "m171-salbutamol"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y los fármacos", speaker: "sofia", intro: "Corticoide y efectos del salbutamol.", items: ["m171-r2-corticoide", "m171-r2-adversos"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "La reevaluación",
      scenes: [
        {
          id: "e6-giro",
          kind: "giro",
          title: "Una hora después",
          lines: [say("enfermeria", "Doctor, Camila está peor. Habla con palabras sueltas."), say("vega", "Gases: PCO2 42. ¿Qué me dice ese número?")],
          reveals: ["f-gases"],
        },
        { id: "e6-desafio", kind: "desafio", title: "Escalar", items: ["m171-escalar", "m171-pco2"], mandatory: ["m171-escalar", "m171-pco2"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Sofía: ¿PCO2 normal?", debate: "m171-d2-pco2" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y las alarmas", speaker: "nico", intro: "Riesgo vital y radiografía.", items: ["m171-r3-riesgo-vital", "m171-r3-rx"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "A las 6 horas",
          lines: [say("enfermeria", "Camila respondió al magnesio. Ya habla de corrido."), say("vega", "Mientras se recupera: ¿qué pasó adentro de sus bronquios?")],
          reveals: ["f-evolucion"],
        },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué de la PCO2", ladders: ["m171-p2-pco2"] },
        { id: "e8-desafio", kind: "desafio", title: "La inflamación tipo 2", items: ["m171-tipo2"], mandatory: ["m171-tipo2"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y la inmunología", speaker: "sofia", intro: "Alergia e histología.", items: ["m171-r4-alergia", "m171-r4-histologia"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "El diagnóstico",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "Un mes después",
          lines: [say("paciente", "Me hicieron la espirometría. ¿Qué dice?")],
          reveals: ["f-espirometria"],
        },
        { id: "e10-desafio", kind: "desafio", title: "Espirometría y control", items: ["m171-espirometria", "m171-control"], mandatory: ["m171-espirometria", "m171-control"] },
        { id: "e11-ronda", kind: "ronda", title: "Nico y los diferenciales", speaker: "nico", intro: "Espirometría normal y EPOC.", items: ["m171-r5-espiro-normal", "m171-r5-epoc"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "El tratamiento de fondo",
      scenes: [
        { id: "e12-desafio", kind: "desafio", title: "El fondo", items: ["m171-fondo"], mandatory: ["m171-fondo"] },
        { id: "e12-debate", kind: "debate", title: "Debate con Nico: ¿salbutamol solo?", debate: "m171-d3-salbutamol" },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y los inhaladores", speaker: "sofia", intro: "Mecanismos y enjuague.", items: ["m171-r6-farmacos", "m171-r6-enjuague"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El alta",
      scenes: [
        { id: "e14-desafio", kind: "desafio", title: "El plan de acción", items: ["m171-plan"], mandatory: ["m171-plan"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Sofía: ¿corticoide todos los días?", debate: "m171-d4-corticoide" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y la técnica", speaker: "nico", intro: "Aerocámara y propranolol.", items: ["m171-r7-tecnica", "m171-r7-propranolol"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Fernando, Raúl y Florencia.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m171-o-fisiopato", "m171-o-diagnostico", "m171-o-crisis", "m171-o-fondo", "m171-o-farmacos", "m171-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
