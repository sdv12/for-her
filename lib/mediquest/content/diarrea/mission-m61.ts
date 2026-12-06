import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 6.1: "Joaquín, 4 años: diarrea después del cumpleaños". De la diarrea aguda al SUH. Completa: ocho actos. */

export const M61_DEBATES: DebateNode[] = [
  {
    id: "m61-d1-ayuno",
    speaker: "familiar",
    claim: "Mejor lo dejo sin comer un par de días para que se le limpie la panza.",
    truth: "falsa",
    assesses: [{ concept: "dia-alimentacion", level: 4 }],
    rubric: rubric(
      [
        pt("comer", "Tiene que seguir comiendo su comida habitual.", "seguir comiendo", "comida habitual", "alimentacion", "comer"),
        pt("ayuno", "El ayuno no acorta la diarrea y empeora la nutrición.", "no acorta", "desnutr", "nutricion", "empeora"),
      ],
      [pt("liquidos", "Más líquidos y sales.", "sales", "liquidos")],
      [pen("acepta", "Acepta el ayuno.", { keywords: ["(esta bien|conviene) (el ayuno|dejarlo sin comer)"], misconception: "dia-ayuno" })],
    ),
    replies: {
      concede: [say("familiar", "Ah, ¿entonces le doy la comida de siempre? Bueno, eso me tranquiliza."), say("vega", "Comida habitual, sales después de cada deposición y volver si aparece alarma.")],
      askWhy: [say("familiar", "¿Pero comer no le va a dar más diarrea?")],
      challenge: [say("sofia", "Si no come en dos días, ¿de dónde saca energía el intestino para repararse?")],
      explain: [say("vega", "En la diarrea no se ayuna: el intestino se recupera mejor con alimento y el ayuno desnutre. Se mantiene la dieta habitual y la lactancia, con sales para reponer lo que se pierde.")],
    },
    citations: [ref("sap-diarrea")],
  },
  {
    id: "m61-d2-antibiotico",
    speaker: "nico",
    claim: "Tiene sangre en la caca: ciprofloxacina ya, que es bacteriana.",
    truth: "falsa",
    assesses: [{ concept: "dia-antidiarreicos", level: 5 }],
    rubric: rubric(
      [
        pt("stec", "Sangre sin fiebre en un niño: sospecha de E. coli productora de toxina Shiga.", "toxina", "shiga", "e. coli", "stec"),
        pt("suh", "Los antibióticos pueden aumentar la liberación de toxina y el riesgo de SUH.", "suh", "liberacion", "riesgo"),
      ],
      [pt("vigilar", "Hay que vigilar el SUH.", "vigilar", "control", "alarma")],
      [pen("atb", "Acepta dar antibiótico.", { keywords: ["(darle|dar) (el )?antibiotico (esta bien|ya)"], misconception: "dia-atb-sangre" })],
    ),
    replies: {
      concede: [say("nico", "Uh, tenés razón: si es la E. coli de la toxina, el antibiótico puede empeorar. Lo vigilamos todos los días."), say("vega", "Y le explicamos a la mamá los signos de SUH.")],
      askWhy: [say("nico", "¿Por qué no? Es bacteriana.")],
      challenge: [say("sofia", "Comió una hamburguesa, no tiene fiebre y hace sangre. ¿Qué bacteria es? ¿Y qué le pasa a la toxina cuando la matás?")],
      explain: [say("vega", "En un niño con diarrea sanguinolenta sin fiebre se sospecha E. coli productora de toxina Shiga. Los antibióticos no se indican porque pueden aumentar la liberación de toxina y el riesgo de SUH; se vigila.")],
    },
    citations: [ref("sap-suh")],
  },
  {
    id: "m61-d3-plaquetas",
    speaker: "nico",
    claim: "Tiene 45.000 plaquetas: le pasamos plaquetas antes de que sangre.",
    truth: "falsa",
    assesses: [{ concept: "dia-tratamiento-suh", level: 5 }],
    rubric: rubric(
      [
        pt("consumo", "Las plaquetas se consumen en microtrombos.", "microtrombos", "consumen", "consumo"),
        pt("empeora", "Transfundir puede empeorar la microangiopatía; solo ante sangrado.", "empeorar", "sangrado", "solo si"),
      ],
      [],
      [],
    ),
    replies: {
      concede: [say("nico", "Ok: si las plaquetas se van a los trombos, agregar más es echar leña al fuego."), say("vega", "Se transfunde si sangra o antes de un procedimiento.")],
      askWhy: [say("nico", "¿Y si sangra?")],
      challenge: [say("sofia", "¿Dónde están las plaquetas que le faltan? ¿Qué pasa si agregás más a esos microtrombos?")],
      explain: [say("vega", "En el SUH la plaquetopenia es por consumo en microtrombos. Transfundir plaquetas puede empeorar la microangiopatía: se reservan para sangrado activo o procedimientos.")],
    },
    citations: [ref("sap-suh")],
  },
  {
    id: "m61-d4-alta",
    speaker: "sofia",
    claim: "Ya orina y la creatinina está normal: alta y listo, no necesita más controles.",
    truth: "falsa",
    assesses: [{ concept: "dia-tratamiento-suh", level: 4 }],
    rubric: rubric(
      [
        pt("secuelas", "Puede quedar con secuelas renales a largo plazo.", "secuelas", "proteinuria", "hipertension", "cronica"),
        pt("seguimiento", "Necesita seguimiento nefrológico durante años.", "seguimiento", "control", "años"),
      ],
      [],
      [],
    ),
    replies: {
      concede: [say("sofia", "Ok: creatinina normal no es riñón sano. Controles de presión y orina durante años."), say("vega", "Y la familia tiene que saber por qué.")],
      askWhy: [say("sofia", "¿Para qué, si se recuperó?")],
      challenge: [say("nico", "¿Cuántos glomérulos perdió con los microtrombos? ¿Se ve eso en la creatinina?")],
      explain: [say("vega", "Después del SUH una parte de los niños desarrolla proteinuria, hipertensión o enfermedad renal crónica, aunque la creatinina se normalice. El seguimiento nefrológico es de años.")],
    },
    citations: [ref("sap-suh")],
  },
];

export const M61_LADDERS: WhyLadder[] = [
  { id: "m61-p1-sed", fact: "f-motivo", question: "¿Por qué está irritable y con tanta sed?", rungs: [{ item: "m61-cadena-sed", mandatory: true }] },
  { id: "m61-p2-hamburguesa", fact: "f-cumple", question: "¿Por qué importa la hamburguesa del cumpleaños?", rungs: [{ item: "m61-cadena-stec", mandatory: true }] },
  { id: "m61-p3-palidez", fact: "f-ex-palidez", question: "¿Por qué está pálido, con petequias y orina tan poco?", rungs: [{ item: "m61-cadena-microangiopatia", mandatory: true }, { item: "m61-r5-esquistocito", mandatory: false }] },
  { id: "m61-p4-potasio", fact: "f-lab-quimica", question: "¿Por qué tiene el potasio alto?", rungs: [{ item: "m61-cadena-potasio", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "La mamá: “Hace dos días que tiene diarrea, como agua, seis o siete veces por día, y vomitó tres veces. Está muy molesto y pide agua todo el tiempo.”", ladder: "m61-p1-sed" },
  { id: "f-cumple", section: "enfermedad-actual", label: "Antecedente alimentario", text: "Hace 4 días fue a un cumpleaños: comió hamburguesas a la parrilla «medio jugosas». Otro nene del cumpleaños también tiene diarrea.", ladder: "m61-p2-hamburguesa" },
  { id: "f-diuresis", section: "enfermedad-actual", label: "Diuresis", text: "Orinó poco hoy, pañal de la noche casi seco." },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Sano. Vacunas completas, incluida la de rotavirus. Peso hace un mes: 16 kg." },
  { id: "f-familia", section: "familiares", label: "Familia", text: "Vive con la mamá, el papá y un hermanito de 2 años que va al jardín." },
  { id: "f-meds", section: "medicacion", label: "Medicación", text: "La abuela le quiere dar loperamida. No tomó nada todavía." },
  { id: "f-ex-hidratacion", section: "examen", label: "Hidratación", text: "Irritable, ojos hundidos, bebe ávidamente, mucosas secas, pliegue que se recupera lentamente. Relleno capilar 2 segundos. Peso 15,2 kg." },
  { id: "f-ex-vitales", section: "examen", label: "Vitales", text: "T 37,4 °C, FC 128, FR 26, TA 96/58." },
  { id: "f-ex-abdomen", section: "examen", label: "Abdomen", text: "Blando, ruidos hidroaéreos aumentados, sin defensa." },
  { id: "f-dia4", section: "enfermedad-actual", label: "Día 4", text: "La diarrea ahora tiene sangre y le duele la panza en cólicos. Sin fiebre. Toma bien y orina." },
  { id: "f-dia7", section: "enfermedad-actual", label: "Día 7", text: "La diarrea mejoró, pero la mamá lo ve muy pálido, decaído, con la cara hinchada y casi no orina desde ayer." },
  { id: "f-ex-palidez", section: "examen", label: "Día 7: examen", text: "Palidez marcada, petequias en las piernas, edema palpebral. TA 118/76 (alta para su edad). Sin sangrado activo.", ladder: "m61-p3-palidez" },
  { id: "f-lab-hemato", section: "estudios", label: "Hemograma", text: "Hb 7,2 g/dl con esquistocitos en el frotis. Reticulocitos 6 %. Plaquetas 45.000. Leucocitos 15.000." },
  { id: "f-lab-quimica", section: "estudios", label: "Química", text: "Urea 140 mg/dl, creatinina 2,4 mg/dl. Na 132, K 6,1 mEq/l. LDH muy elevada. Coombs directo negativo.", ladder: "m61-p4-potasio" },
  { id: "f-lab-orina", section: "estudios", label: "Orina", text: "Hematuria y proteinuria. Escasa." },
  { id: "f-coprocultivo", section: "estudios", label: "Materia fecal", text: "Se detectó toxina Shiga; aislamiento de Escherichia coli O157:H7." },
  { id: "f-evolucion", section: "enfermedad-actual", label: "Evolución", text: "Requirió diálisis peritoneal 6 días y una transfusión de glóbulos rojos. Recuperó la diuresis; creatinina al alta 0,6 mg/dl, con proteinuria leve." },
];

export const M61: Mission = {
  id: "m61-joaquin",
  campaign: "diarrea",
  code: "6.1",
  dx: { pattern: "diarrea|gastroenteritis|deshidrat|suh|uremico", name: "La diarrea aguda con deshidratación", miss: "Volvé al motivo: diarrea acuosa y vómitos en un niño de 4 años que pide agua todo el tiempo." },
  title: "Joaquín, 4 años: diarrea después del cumpleaños",
  status: "completa",
  patient: { name: "Joaquín", age: 4, sex: "M", context: "Va al jardín en Córdoba. Lo trae su mamá.", complaint: "Diarrea acuosa y vómitos de dos días; pide agua todo el tiempo.", look: "hombre", avatar: "joaquin-4" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La guardia pediátrica",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Guardia de pediatría, domingo a la tarde. Entra Joaquín en brazos de su mamá, llorando y con los labios secos."),
            say("familiar", "No para de hacer caca líquida y vomitó. Pide agua todo el tiempo."),
            say("nico", "Una gastroenteritis. Debe haber diez en la sala de espera."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Joaquín y qué te preocupa? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m61-def"], mandatory: ["m61-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio (a la mamá)",
          prompt: "Preguntale a la mamá. Cada respuesta se suma a la historia clínica.",
          actions: [
            { id: "comida", label: "¿Comió algo distinto estos días? ¿Alguien más con diarrea?", relevance: "clave", result: "“Fue a un cumpleaños, comió hamburguesas medio jugosas. Otro nene también está con diarrea.”", reveals: "f-cumple" },
            { id: "pis", label: "¿Cuánto orinó?", relevance: "clave", result: "“Poco. El pañal de la noche estaba casi seco.”", reveals: "f-diuresis" },
            { id: "antecedentes", label: "¿Está sano? ¿Vacunas? ¿Cuánto pesaba?", relevance: "clave", result: "“Sanito, con todas las vacunas. Hace un mes pesaba 16 kilos.”", reveals: "f-antecedentes" },
            { id: "meds", label: "¿Le dieron algo?", relevance: "clave", result: "“Nada. Mi mamá le quiere dar loperamida.”", reveals: "f-meds" },
            { id: "familia", label: "¿Con quién vive? ¿Hay otros chicos en la casa?", relevance: "util", result: "“Con nosotros y el hermanito de 2, que va al jardín.”", reveals: "f-familia" },
            { id: "dibujos", label: "¿Qué dibujitos mira?", relevance: "neutro", result: "“Bluey.” No aporta a la historia." },
            { id: "parto", label: "¿Cómo fue el parto?", relevance: "neutro", result: "“Normal, a término.” No cambia lo de hoy." },
          ],
          nudges: [{ after: 3, ifMissing: "comida", line: say("sofia", "¿No le preguntás qué comió? En una diarrea es clave.") }],
        },
        {
          id: "e2-examen",
          kind: "historia",
          title: "Examen",
          prompt: "¿Qué examinás? Lo más importante es la hidratación.",
          actions: [
            { id: "hidratacion", label: "Estado general, ojos, sed, mucosas, pliegue, relleno capilar y peso", relevance: "clave", result: "Irritable, ojos hundidos, bebe con avidez, mucosas secas, pliegue lento. Pesa 15,2 kg.", reveals: "f-ex-hidratacion" },
            { id: "vitales", label: "Signos vitales", relevance: "clave", result: "37,4 °C, FC 128, TA 96/58.", reveals: "f-ex-vitales" },
            { id: "abdomen", label: "Abdomen", relevance: "util", result: "Blando, ruidos aumentados, sin defensa.", reveals: "f-ex-abdomen" },
            { id: "otoscopia", label: "Otoscopia", relevance: "neutro", result: "Normal. No orienta." },
          ],
        },
        { id: "e2-desafio", kind: "desafio", title: "Clasificar", items: ["m61-evaluar"], mandatory: ["m61-evaluar"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué", ladders: ["m61-p1-sed"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y la diarrea", speaker: "nico", intro: "Causas, vacuna y planes. Rápido.", items: ["m61-r1-viral", "m61-r1-rotavirus", "m61-r1-signos"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "La rehidratación",
      scenes: [
        {
          id: "e4-relato",
          kind: "relato",
          title: "Cuatro horas de sales",
          lines: [say("enfermeria", "Joaquín tomó las sales de a cucharaditas y ya orinó."), say("familiar", "¿Y ahora qué le doy de comer? Yo pensaba dejarlo sin comer.")],
        },
        { id: "e4-desafio", kind: "desafio", title: "Las sales y el hogar", items: ["m61-cadena-sro", "m61-pautas"], mandatory: ["m61-cadena-sro", "m61-pautas"] },
        { id: "e4-debate", kind: "debate", title: "Debate con la mamá: ¿ayuno?", debate: "m61-d1-ayuno" },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y lo que no se da", speaker: "sofia", intro: "Gaseosa, loperamida y zinc.", items: ["m61-r2-gaseosa", "m61-r2-loperamida", "m61-r2-zinc"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "La sangre",
      scenes: [
        {
          id: "e6-giro",
          kind: "giro",
          title: "Día 4",
          lines: [say("familiar", "Volvimos porque ahora hace caca con sangre y le duele la panza."), say("vega", "Sin fiebre, hidratado. ¿Qué hacés y qué no hacés?")],
          reveals: ["f-dia4"],
        },
        { id: "e6-desafio", kind: "desafio", title: "La sangre", items: ["m61-sangre"], mandatory: ["m61-sangre"] },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué de la hamburguesa", ladders: ["m61-p2-hamburguesa"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Nico: ¿ciprofloxacina?", debate: "m61-d2-antibiotico" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la E. coli", speaker: "nico", intro: "Transmisión y fiebre.", items: ["m61-r3-transmision", "m61-r3-fiebre"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "Día 7: la palidez",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "Vuelven",
          lines: [say("familiar", "La diarrea casi se le pasó, pero está blanco como un papel y no hace pis."), say("vega", "Esto es lo que vigilábamos. Examinalo.")],
          reveals: ["f-dia7"],
        },
        {
          id: "e8-examen",
          kind: "historia",
          title: "Examen del día 7",
          prompt: "¿Qué buscás?",
          actions: [
            { id: "palidez", label: "Piel, mucosas, petequias, edemas y presión", relevance: "clave", result: "Palidez marcada, petequias en las piernas, edema palpebral, TA 118/76.", reveals: "f-ex-palidez" },
            { id: "sonda", label: "Medir la diuresis", relevance: "util", result: "Casi no orina." },
            { id: "garganta", label: "Fauces", relevance: "neutro", result: "Normales. No orientan." },
          ],
        },
        {
          id: "e8-labs",
          kind: "giro",
          title: "El laboratorio",
          lines: [say("enfermeria", "Llegó el laboratorio de Joaquín. El bioquímico dice que hay esquistocitos.")],
          reveals: ["f-lab-hemato", "f-lab-quimica", "f-lab-orina"],
        },
        { id: "e8-desafio", kind: "desafio", title: "El diagnóstico", items: ["m61-lab", "m61-triada"], mandatory: ["m61-lab"] },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué de la palidez", ladders: ["m61-p3-palidez"] },
        { id: "e9-ronda", kind: "ronda", title: "Nico y el laboratorio", speaker: "nico", intro: "Coombs y epidemiología.", items: ["m61-r4-coombs", "m61-r4-argentina"] },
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
          lines: [say("vega", "Una toxina del colon le rompe los glóbulos rojos y le tapa el riñón. ¿Cómo?"), say("sofia", "Patología: microangiopatía trombótica.")],
        },
        { id: "e10-porques", kind: "porque", title: "Escalera del porqué del potasio", ladders: ["m61-p4-potasio"] },
        { id: "e10-ronda", kind: "ronda", title: "Nico y la historia natural", speaker: "nico", intro: "Esquistocitos y el orden de los hechos.", items: ["m61-r5-esquistocito", "m61-r5-orden"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "El tratamiento",
      scenes: [
        { id: "e11-desafio", kind: "desafio", title: "El manejo", items: ["m61-manejo", "m61-dialisis"], mandatory: ["m61-manejo"] },
        { id: "e11-debate", kind: "debate", title: "Debate con Nico: ¿plaquetas?", debate: "m61-d3-plaquetas" },
        {
          id: "e12-giro",
          kind: "giro",
          title: "Dos semanas después",
          lines: [say("enfermeria", "Joaquín dejó la diálisis y está orinando."), say("vega", "Llegó también la materia fecal.")],
          reveals: ["f-coprocultivo", "f-evolucion"],
        },
        { id: "e12-ronda", kind: "ronda", title: "Sofía y el sostén", speaker: "sofia", intro: "Plaquetas y presión.", items: ["m61-r6-plaquetas", "m61-r6-hta"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "Después",
      scenes: [
        { id: "e13-desafio", kind: "desafio", title: "El alta y la prevención", items: ["m61-seguimiento", "m61-prevencion"], mandatory: ["m61-seguimiento", "m61-prevencion"] },
        { id: "e13-debate", kind: "debate", title: "Debate con Sofía: ¿alta sin controles?", debate: "m61-d4-alta" },
        { id: "e14-ronda", kind: "ronda", title: "Sofía y la familia", speaker: "sofia", intro: "Notificación y el hermanito.", items: ["m61-r7-notificacion", "m61-r7-hermano"] },
        { id: "a7-cierre", kind: "cierre", title: "Cierre del acto VII" },
      ],
    },
    {
      id: "acto-8",
      n: 8,
      title: "La mesa",
      scenes: [
        {
          id: "e15-relato",
          kind: "relato",
          title: "La mesa",
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("nico", "La última cruza con Elsa: los dos riñones.")],
        },
        {
          id: "e15-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m61-o-deshidratacion", "m61-o-sro", "m61-o-suh", "m61-o-tto", "m61-o-prevencion", "m61-o-integracion"],
        },
        { id: "e16-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
