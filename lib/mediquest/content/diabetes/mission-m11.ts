import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 1.1: "María, 52 años: sed, poliuria y pérdida de peso". Acto I cargado; los actos II a VIII, pendientes. */

export const M11_DEBATES: DebateNode[] = [
  {
    id: "m11-d1-triada",
    speaker: "nico",
    claim: "Ya está: poliuria, polidipsia y pérdida de peso son la tríada clásica. Es diabetes, no hace falta pedir nada más que una glucemia.",
    truth: "incompleta",
    assesses: [
      { concept: "dm-criterios", level: 3 },
      { concept: "dm-clasificacion", level: 2 },
    ],
    rubric: rubric(
      [
        pt("laboratorio", "El diagnóstico se hace con criterios de laboratorio, no solo con la clínica.", "criterio", "laboratorio", "confirm", "hba1c", "glucemia en ayunas"),
        pt("mas-que-dx", "Además hay que clasificar el tipo o buscar descompensación o complicaciones.", "clasific", "tipo", "ceton", "cetoacid", "descompens", "complicac", "hiperosmolar"),
      ],
      [],
      [pen("clinica-alcanza", "Sostiene que la clínica alcanza para diagnosticar.", { keywords: ["alcanza con la clinica", "no hace falta laboratorio"], misconception: "clinica-alcanza" })],
    ),
    replies: {
      concede: [
        say("nico", "Tenés razón: la clínica orienta, pero el diagnóstico es de laboratorio, y además hay que clasificarla y buscar descompensación y complicaciones. Cambio de opinión."),
        say("vega", "Bien defendido. Los criterios con sus números te los pido en el acto IV."),
      ],
      askWhy: [say("nico", "¿Por qué? Dame un argumento concreto: ¿qué falta decidir además de que es diabetes?")],
      challenge: [say("sofia", "¿Y cómo sabés que no está en cetoacidosis? ¿Y qué tipo de diabetes es? Con una glucemia sola no contestás ninguna de las dos.")],
      explain: [
        say("vega", "La tríada orienta, pero hay que confirmar con criterios, clasificar el tipo y descartar descompensación (cetosis, deshidratación) y complicaciones. Por eso hoy pedimos más que una glucemia."),
      ],
    },
    citations: [ref("ada"), ref("sad")],
  },
];

export const M11_LADDERS: WhyLadder[] = [
  {
    id: "m11-p1-poliuria",
    fact: "f-motivo",
    question: "¿Por qué orina tanto?",
    rungs: [
      { item: "m11-cadena-poliuria", mandatory: true },
      { item: "m11-umbral-renal", mandatory: true },
      { item: "m11-nicturia", mandatory: false },
      { item: "m11-vf-rinon-dm2", mandatory: false },
      { item: "m11-sglt2-conectar", mandatory: false },
    ],
  },
  {
    id: "m11-p2-sed",
    fact: "f-cuanto-toma",
    question: "¿Por qué tiene tanta sed?",
    rungs: [
      { item: "m11-cadena-sed", mandatory: true },
      { item: "m11-osmolalidad", mandatory: false },
      { item: "m11-gaseosa", mandatory: false },
    ],
  },
  {
    id: "m11-p3-peso",
    fact: "f-peso",
    question: "¿Por qué bajó 6 kg comiendo igual?",
    rungs: [
      { item: "m11-perdida-peso", mandatory: true },
      { item: "m11-sin-cetonas", mandatory: false },
      { item: "m11-polifagia", mandatory: false },
    ],
  },
  {
    id: "m11-p4-vision",
    fact: "f-vision",
    question: "¿Por qué ve borroso un día sí y otro no?",
    rungs: [
      { item: "m11-cadena-vision", mandatory: true },
      { item: "m11-anteojos", mandatory: false },
    ],
  },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Tengo mucha sed y orino todo el tiempo, desde hace como tres meses. Y bajé de peso sin hacer nada.”", ladder: "m11-p1-poliuria" },
  { id: "f-tiempo", section: "enfermedad-actual", label: "Evolución", text: "Tres meses, cada vez peor." },
  { id: "f-cuanto-toma", section: "enfermedad-actual", label: "Sed", text: "Toma 4 o 5 litros por día, mucho de gaseosa común “porque el agua no me la saca”.", ladder: "m11-p2-sed" },
  { id: "f-nicturia", section: "enfermedad-actual", label: "Diuresis", text: "Orina mucho y muchas veces; se levanta tres veces por noche." },
  { id: "f-peso", section: "enfermedad-actual", label: "Peso", text: "Bajó de 90 a 84 kg en tres meses sin dieta. Come igual que siempre.", ladder: "m11-p3-peso" },
  { id: "f-cansancio", section: "enfermedad-actual", label: "Cansancio", text: "Cansada todo el día." },
  { id: "f-vision", section: "enfermedad-actual", label: "Visión", text: "Ve borroso para leer, “un día sí y otro no”.", ladder: "m11-p4-vision" },
  { id: "f-prurito", section: "enfermedad-actual", label: "Genital", text: "Picazón vulvar con flujo blanco grumoso desde hace dos semanas." },
  { id: "f-calambres", section: "enfermedad-actual", label: "Calambres", text: "Calambres en las pantorrillas por la noche." },
  { id: "f-alarma", section: "enfermedad-actual", label: "Alarma", text: "Sin vómitos, dolor abdominal, fiebre, disnea, dolor de pecho ni somnolencia." },
  { id: "f-hta", section: "medicacion", label: "Medicación", text: "Hipertensa hace 4 años: enalapril 10 mg cada 12 horas e hidroclorotiazida 25 mg por día. Omeprazol a demanda." },
  { id: "f-embarazos", section: "antecedentes", label: "Embarazos", text: "Tres hijos. El tercero, a los 38 años, pesó 4.300 g; “tenía el azúcar un poco alta”, hizo dieta y no volvió a controlarse." },
  { id: "f-familia", section: "familiares", label: "Familiares", text: "Madre con DM2, amputada de un dedo del pie a los 70. Padre con infarto a los 60. Hermana “con el azúcar alta”." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "No fuma, alcohol ocasional, sedentaria, duerme 6 horas." },
  { id: "f-menopausia", section: "antecedentes", label: "Ginecológicos", text: "Menopausia a los 50." },
  { id: "f-mascota", section: "habitos", label: "Otros", text: "Tiene un perro. No viajó." },
];

export const M11: Mission = {
  id: "m11-maria",
  campaign: "diabetes",
  title: "María, 52 años: sed, poliuria y pérdida de peso",
  status: "parcial",
  patient: { name: "María", age: 52, sex: "F", context: "Empleada administrativa en el Gran Córdoba. Tres hijos.", complaint: "Sed, poliuria y pérdida de peso de tres meses." },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      title: "La consulta",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [say("vega", "Consultorio de clínica, martes a la mañana. Pasa María, 52 años. Antes de investigar, comprometete con una hipótesis.")],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "Antes de preguntar nada: escribí hasta tres diagnósticos posibles y marcá qué tan seguro estás de cada uno.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m11-poliuria-def", "m11-poliuria-diferencial"], mandatory: ["m11-poliuria-def", "m11-poliuria-diferencial"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "¿Qué le preguntás? Cada respuesta se suma a la historia clínica.",
          actions: [
            { id: "tiempo", label: "¿Desde cuándo le pasa?", relevance: "clave", result: "“Unos tres meses, cada vez peor.”", reveals: "f-tiempo" },
            { id: "cuanto", label: "¿Cuánto toma por día y qué toma?", relevance: "clave", result: "“4 o 5 litros. Mucha gaseosa común, el agua no me saca la sed.”", reveals: "f-cuanto-toma" },
            { id: "noche", label: "¿Se levanta de noche a orinar?", relevance: "clave", result: "“Tres veces por noche.”", reveals: "f-nicturia" },
            { id: "peso", label: "¿Cuánto bajó y cómo come?", relevance: "clave", result: "“De 90 a 84 kilos. Como igual que siempre.”", reveals: "f-peso" },
            { id: "cansancio", label: "¿Está cansada?", relevance: "util", result: "“Todo el día.”", reveals: "f-cansancio" },
            { id: "vista", label: "¿Cómo ve?", relevance: "clave", result: "“Borroso para leer, un día sí y otro no.”", reveals: "f-vision" },
            { id: "picazon", label: "¿Tiene picazón o flujo?", relevance: "util", result: "“Me pica abajo y tengo flujo blanco, hace dos semanas.”", reveals: "f-prurito" },
            { id: "calambres", label: "¿Calambres o debilidad?", relevance: "util", result: "“Calambres en las piernas de noche.”", reveals: "f-calambres" },
            { id: "alarma", label: "¿Vómitos, dolor de panza, falta de aire, somnolencia?", relevance: "clave", result: "“No, nada de eso.”", reveals: "f-alarma" },
            { id: "meds", label: "¿Qué medicación toma?", relevance: "clave", result: "“Enalapril y una pastilla para orinar, la hidroclorotiazida.”", reveals: "f-hta" },
            { id: "embarazos", label: "¿Cómo fueron sus embarazos?", relevance: "clave", result: "“El tercero pesó 4.300. Me dijeron que tenía el azúcar alta y no volví a controlarme.”", reveals: "f-embarazos" },
            { id: "familia", label: "¿Diabetes en la familia?", relevance: "clave", result: "“Mi mamá, le cortaron un dedo. Mi papá tuvo un infarto.”", reveals: "f-familia" },
            { id: "habitos", label: "¿Fuma, toma alcohol, hace actividad física?", relevance: "util", result: "“No fumo, tomo poco, no hago nada de ejercicio.”", reveals: "f-habitos" },
            { id: "menopausia", label: "¿Menstrúa todavía?", relevance: "neutro", result: "“No, a los 50 se me cortó.”", reveals: "f-menopausia" },
            { id: "mascota", label: "¿Tiene mascotas?", relevance: "neutro", result: "“Un perro.” No orienta.", reveals: "f-mascota" },
            { id: "viaje", label: "¿Viajó últimamente?", relevance: "neutro", result: "“No.” No orienta." },
          ],
          nudges: [
            { after: 6, ifMissing: "meds", line: say("sofia", "¿No te falta saber qué medicación toma?") },
            { after: 8, ifMissing: "familia", line: say("sofia", "¿Y los antecedentes familiares?") },
          ],
        },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué de los síntomas", ladders: ["m11-p1-poliuria", "m11-p2-sed", "m11-p3-peso", "m11-p4-vision"] },
        { id: "e4-debate", kind: "debate", title: "Debate con Nico", debate: "m11-d1-triada" },
        { id: "e4-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
  ],
  pendingActs: [
    { id: "acto-2", title: "Lo que trae de antes" },
    { id: "acto-3", title: "El examen" },
    { id: "acto-4", title: "El laboratorio y el diagnóstico" },
    { id: "acto-5", title: "Cómo se llegó hasta acá" },
    { id: "acto-6", title: "El plan" },
    { id: "acto-7", title: "Lo que ya dejó marcas" },
    { id: "acto-8", title: "La mesa" },
  ],
};
