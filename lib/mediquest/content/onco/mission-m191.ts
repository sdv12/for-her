import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 19.1: "Carlos, 74 años: tos, sangre y 8 kilos menos". Carcinoma escamoso de pulmón con hipercalcemia. Completa: ocho actos. */

export const M191_DEBATES: DebateNode[] = [
  {
    id: "m191-d1-marcadores",
    speaker: "nico",
    claim: "Pedimos marcadores tumorales: si dan normales, no es cáncer y nos ahorramos la broncoscopía.",
    truth: "falsa",
    assesses: [{ concept: "onco-diagnostico", level: 5 }],
    rubric: rubric(
      [
        pt("sensibilidad", "Tienen baja sensibilidad y especificidad.", "sensibilidad", "especificidad", "no descartan"),
        pt("biopsia", "El diagnóstico es por biopsia.", "biopsia", "anatomia patologica"),
      ],
      [pt("seguimiento", "Sirven para el seguimiento de algunos tumores.", "seguimiento")],
      [pen("normales", "Acepta descartar con marcadores.", { keywords: ["si dan normales"], misconception: "onco-marcadores" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: broncoscopía con biopsia."), say("vega", "Un marcador normal no descarta nada.")],
      askWhy: [say("nico", "¿Para qué existen entonces?")],
      challenge: [say("sofia", "¿Cuántos cánceres de pulmón tienen marcadores normales? ¿Qué otras cosas los suben?")],
      explain: [say("vega", "Los marcadores tumorales tienen baja sensibilidad y especificidad: pueden ser normales con cáncer y altos por inflamación, cirrosis o tabaco. El diagnóstico lo da la biopsia, que además define el tipo y las mutaciones. Los marcadores sirven para seguir a algunos tumores ya conocidos.")],
    },
    citations: [ref("harrison-onco")],
  },
  {
    id: "m191-d2-ocultar",
    speaker: "familiar",
    claim: "Doctor, no le diga a mi papá que tiene cáncer. No lo va a soportar.",
    truth: "falsa",
    assesses: [{ concept: "onco-malas-noticias", level: 5 }],
    rubric: rubric(
      [
        pt("derecho", "El derecho a saber es del paciente.", "derecho", "paciente"),
        pt("preguntar", "Se explora qué quiere saber él.", "que quiere saber", "preguntar", "cuanto quiere"),
      ],
      [pt("acompanar", "Se acompaña a la familia y se entiende su miedo.", "acompan", "miedo", "familia")],
      [pen("ocultar", "Acepta ocultar el diagnóstico.", { keywords: ["no le diga"], misconception: "onco-ocultar" })],
    ),
    replies: {
      concede: [say("familiar", "Está bien. Pero quiero estar presente."), say("vega", "Claro. Primero le preguntamos a él qué quiere saber.")],
      askWhy: [say("familiar", "¿Y si se deprime?")],
      challenge: [say("sofia", "¿De quién es la información? ¿Qué pasa si él ya sospecha algo?")],
      explain: [say("vega", "Entiendo el miedo, viene del cariño. Pero la información es de él: tiene derecho a saber y a decidir sobre su tratamiento. No vamos a soltarle todo de golpe: le vamos a preguntar qué sabe y cuánto quiere saber, y ustedes van a estar con él. Ocultarlo suele aislarlo más.")],
    },
    citations: [ref("baile-spikes")],
  },
  {
    id: "m191-d3-morfina",
    speaker: "nico",
    claim: "Morfina todavía no: eso es para el final y lo vamos a acelerar.",
    truth: "falsa",
    assesses: [{ concept: "onco-paliativos", level: 5 }],
    rubric: rubric(
      [
        pt("dolor", "Se indica según el dolor, no según el pronóstico.", "dolor", "escalera"),
        pt("noacorta", "Bien titulada no acorta la vida.", "no acorta", "titul"),
      ],
      [pt("laxante", "Con laxante y rescates.", "laxante", "rescate")],
      [pen("final", "Acepta que la morfina es para el final.", { keywords: ["para el final"], misconception: "onco-morfina" })],
    ),
    replies: {
      concede: [say("nico", "Ok: morfina oral en dosis baja, por reloj, con laxante."), say("vega", "Y lo volvemos a evaluar mañana.")],
      askWhy: [say("nico", "¿No deprime la respiración?")],
      challenge: [say("sofia", "¿Qué dice la escalera de la OMS para un dolor 7 de 10?")],
      explain: [say("vega", "El opioide se indica por la intensidad del dolor, no por el pronóstico. Empezando con dosis bajas y titulando, la depresión respiratoria es rara porque el dolor la contrarresta, y no acorta la vida. El dolor no tratado sí empeora todo.")],
    },
    citations: [ref("oms-dolor")],
  },
  {
    id: "m191-d4-tarde",
    speaker: "paciente",
    claim: "Si ya tengo cáncer, ¿qué sentido tiene no volver a fumar?",
    truth: "falsa",
    assesses: [{ concept: "onco-tabaco", level: 5 }],
    rubric: rubric(
      [
        pt("tratamiento", "Mejora la respuesta y la tolerancia al tratamiento.", "tratamiento", "respuesta"),
        pt("complicaciones", "Menos complicaciones e infecciones.", "complicacion", "infeccion", "cicatriz"),
      ],
      [pt("ayuda", "Ofrecer ayuda.", "ayuda")],
      [pen("tarde", "Acepta que ya no sirve.", { keywords: ["que sentido tiene"], misconception: "onco-tarde" })],
    ),
    replies: {
      concede: [say("paciente", "Bueno, no vuelvo. ¿Me ayudan si me tienta?"), say("vega", "Sí: tenemos con qué.")],
      askWhy: [say("paciente", "¿De verdad cambia algo?")],
      challenge: [say("sofia", "¿Cómo le va al pulmón con la radioterapia y la quimio si sigue fumando?")],
      explain: [say("vega", "Volver a fumar empeora la respuesta a la radioterapia y la quimioterapia, aumenta las infecciones y las complicaciones, y le quita aire. No fumar es parte del tratamiento, a cualquier edad y en cualquier estadio.")],
    },
    citations: [ref("harrison-onco")],
  },
];

export const M191_LADDERS: WhyLadder[] = [
  { id: "m191-p1-tabaco", fact: "f-antecedentes", question: "¿Cómo pasó del cigarrillo al tumor?", rungs: [{ item: "m191-cadena-tabaco", mandatory: true }] },
  { id: "m191-p2-calcio", fact: "f-calcio", question: "¿Por qué está confuso?", rungs: [{ item: "m191-cadena-calcio", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Escupí sangre dos veces y estoy flaco. Mi hija me obligó a venir.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Hace 3 meses la tos de siempre cambió: más seca y constante. Dos episodios de esputo con hilos de sangre. Bajó 8 kg sin dieta, sin ganas de comer y cansado." },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Fumó un atado por día durante 40 años; dejó hace 5. Trabajó en una fábrica de frenos. Hipertenso con enalapril.", ladder: "m191-p1-tabaco" },
  { id: "f-familiares", section: "familiares", label: "Familia", text: "Viudo. Vive con la hija. El hijo, de 50 años, fuma." },
  { id: "f-ex", section: "examen", label: "Examen", text: "Adelgazado, dedos en palillo de tambor. Hipoventilación en la base derecha. Adenopatía supraclavicular derecha dura." },
  { id: "f-rx", section: "estudios", label: "Radiografía", text: "Masa hiliar derecha de bordes irregulares." },
  { id: "f-calcio", section: "estudios", label: "Laboratorio", text: "Calcio 14,2 mg/dl, PTH baja, creatinina 1,6, sodio 138. Hemoglobina 11,5.", ladder: "m191-p2-calcio" },
  { id: "f-biopsia", section: "estudios", label: "Biopsia", text: "Carcinoma escamoso infiltrante, moderadamente diferenciado. Baciloscopías negativas." },
  { id: "f-tc", section: "estudios", label: "Tomografía", text: "Tumor hiliar derecho de 5 cm, ganglios mediastinales homolaterales y lesión suprarrenal izquierda; la biopsia confirma metástasis." },
  { id: "f-fiebre", section: "enfermedad-actual", label: "Día 10 de la quimio", text: "Fiebre de 38,6. Neutrófilos 300/mm3. Tensión 110/70. Mucositis leve." },
];

export const M191: Mission = {
  id: "m191-carlos",
  campaign: "onco",
  code: "19.1",
  dx: { pattern: "cancer|carcinoma|tumor|neoplasia|oncolog", name: "El cáncer de pulmón", miss: "Volvé al motivo: fumador de 74 años con tos que cambió, hemoptisis y pérdida de peso. Pensá en un tumor." },
  title: "Carlos, 74 años: tos, sangre y 8 kilos menos",
  status: "completa",
  patient: { name: "Carlos", age: 74, sex: "M", context: "Jubilado, ex fumador. Viene con la hija.", complaint: "Escupió sangre y adelgazó.", look: "mayor", avatar: "carlos-74" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "El fumador que adelgaza",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Consultorio de clínica. Carlos entra serio; la hija detrás, con una carpeta."),
            say("paciente", "Seguro es la tos del cigarrillo, doctor. Pero ella se asustó."),
            say("nico", "Fumó 40 años: bronquitis crónica, ¿no?"),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Carlos? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m191-def"], mandatory: ["m191-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio y examen",
          prompt: "Preguntá y examiná.",
          actions: [
            { id: "curso", label: "¿Cómo es la tos? ¿Cuánta sangre? ¿Bajó de peso?", relevance: "clave", result: "“Cambió hace 3 meses. Dos veces hilos de sangre. Bajé 8 kilos.”", reveals: "f-curso" },
            { id: "tabaco", label: "¿Cuánto fumó? ¿En qué trabajó?", relevance: "clave", result: "“Un atado por día, 40 años. Dejé hace 5. Trabajé en una fábrica de frenos.”", reveals: "f-antecedentes" },
            { id: "examen", label: "Examen: dedos, tórax, ganglios", relevance: "clave", result: "Dedos en palillo de tambor, hipoventilación basal derecha y un ganglio supraclavicular duro.", reveals: "f-ex" },
            { id: "familia", label: "¿Con quién vive? ¿Alguien más fuma?", relevance: "util", result: "“Con mi hija. Mi hijo fuma, como yo.”", reveals: "f-familiares" },
            { id: "futbol", label: "¿De qué cuadro es?", relevance: "neutro", result: "“De Talleres, toda la vida.” Sonríe un poco; no aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "examen", line: say("sofia", "Revisale los dedos y el cuello.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué sospechás?", items: ["m191-sospecha"], mandatory: ["m191-sospecha"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué del tumor", ladders: ["m191-p1-tabaco"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los carcinógenos", speaker: "nico", intro: "Agentes y genes.", items: ["m191-r1-agentes", "m191-r1-genes"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "El calcio",
      scenes: [
        {
          id: "e4-giro",
          kind: "giro",
          title: "Tres días después",
          lines: [say("familiar", "Está confundido, toma agua todo el día y no va de cuerpo."), say("enfermeria", "Llegó el laboratorio: calcio 14,2.")],
          reveals: ["f-calcio"],
        },
        { id: "e4-desafio", kind: "desafio", title: "El calcio alto", items: ["m191-hipercalcemia"], mandatory: ["m191-hipercalcemia"] },
        { id: "e4-porques", kind: "porque", title: "Escalera del porqué de la confusión", ladders: ["m191-p2-calcio"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y los paraneoplásicos", speaker: "sofia", intro: "Síndromes y PTH.", items: ["m191-r2-paraneo", "m191-r2-pth"] },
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
          title: "La radiografía",
          lines: [say("vega", "La placa muestra una masa hiliar derecha.")],
          reveals: ["f-rx"],
        },
        { id: "e6-desafio", kind: "desafio", title: "Qué pedís", items: ["m191-diagnostico"], mandatory: ["m191-diagnostico"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Nico: ¿alcanzan los marcadores?", debate: "m191-d1-marcadores" },
        {
          id: "e7-giro",
          kind: "giro",
          title: "Anatomía patológica",
          lines: [say("enfermeria", "Llegó el informe de la biopsia.")],
          reveals: ["f-biopsia"],
        },
        { id: "e7-desafio", kind: "desafio", title: "El informe", items: ["m191-histologia"], mandatory: ["m191-histologia"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la histología", speaker: "nico", intro: "Progresión y malignidad.", items: ["m191-r3-pasos", "m191-r3-malignidad"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "El estadio",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "La tomografía",
          lines: [say("vega", "Ateneo de oncología. Llegó la tomografía de estadificación.")],
          reveals: ["f-tc"],
        },
        { id: "e8-desafio", kind: "desafio", title: "TNM y tratamiento", items: ["m191-tnm", "m191-pilares"], mandatory: ["m191-tnm", "m191-pilares"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y el pulmón", speaker: "sofia", intro: "Metástasis y tipos.", items: ["m191-r4-metastasis", "m191-r4-pulmon"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "La noticia",
      scenes: [
        { id: "e10-debate", kind: "debate", title: "En el pasillo, la hija", debate: "m191-d2-ocultar" },
        { id: "e10-desafio", kind: "desafio", title: "La conversación", items: ["m191-spikes"], mandatory: ["m191-spikes"] },
        {
          id: "e10-relato",
          kind: "relato",
          title: "Después",
          lines: [say("paciente", "Lo sospechaba. Gracias por no darme vueltas."), say("vega", "Vamos a estar en cada paso.")],
        },
        { id: "e11-ronda", kind: "ronda", title: "Nico y SPIKES", speaker: "nico", intro: "Pasos y derechos.", items: ["m191-r5-spikes", "m191-r5-derecho"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La fiebre",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "Día 10",
          lines: [say("enfermeria", "Carlos en la guardia: 38,6 y neutrófilos 300."), say("nico", "¿Esperamos los cultivos?")],
          reveals: ["f-fiebre"],
        },
        { id: "e12-desafio", kind: "desafio", title: "Neutropenia febril", items: ["m191-neutropenia", "m191-emergencias"], mandatory: ["m191-neutropenia", "m191-emergencias"] },
        { id: "e13-ronda", kind: "ronda", title: "Nico y la quimio", speaker: "nico", intro: "Toxicidades y antieméticos.", items: ["m191-r6-toxicidad", "m191-r6-ondansetron"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "Lo que importa",
      scenes: [
        { id: "e14-desafio", kind: "desafio", title: "Dolor y prevención", items: ["m191-dolor", "m191-tamizaje"], mandatory: ["m191-dolor", "m191-tamizaje"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Nico: ¿morfina ya?", debate: "m191-d3-morfina" },
        { id: "e14-debate2", kind: "debate", title: "Carlos: ¿para qué no fumar?", debate: "m191-d4-tarde" },
        { id: "e15-ronda", kind: "ronda", title: "Sofía y los tamizajes", speaker: "sofia", intro: "Tamizajes y paliativos.", items: ["m191-r7-tamizajes", "m191-r7-paliativos"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Javier, Fernando y Gabriel.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m191-o-carcinogenesis", "m191-o-paraneo", "m191-o-emergencias", "m191-o-tamizaje", "m191-o-paliativos", "m191-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
