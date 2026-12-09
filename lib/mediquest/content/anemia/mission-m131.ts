import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 13.1: "Patricia, 47 años: siempre cansada". Anemia ferropénica por miomas, con colon a estudiar. Completa: ocho actos. */

export const M131_DEBATES: DebateNode[] = [
  {
    id: "m131-d1-transfundir",
    speaker: "nico",
    claim: "Tiene 8 de hemoglobina: transfundámosla y que se vaya mejor.",
    truth: "falsa",
    assesses: [{ concept: "anemia-transfusion", level: 5 }],
    rubric: rubric(
      [
        pt("estable", "Está estable y la anemia es crónica, bien tolerada.", "estable", "cronica", "tolera"),
        pt("hierro", "Se trata con hierro y buscando la causa.", "hierro"),
      ],
      [pt("riesgos", "La transfusión tiene riesgos.", "riesgo", "reaccion", "sobrecarga")],
      [pen("transfundir", "Acepta transfundirla.", { keywords: ["hay que transfundir"], misconception: "anemia-transfundir-8" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: está estable, se adaptó en meses. Hierro y a buscar la causa."), say("vega", "Se transfunde a la paciente, no al número.")],
      askWhy: [say("nico", "¿Por qué no? Se sentiría mejor mañana.")],
      challenge: [say("sofia", "¿Está inestable? ¿Sangra ahora? ¿Le duele el pecho?")],
      explain: [say("vega", "La transfusión se decide por la clínica: inestabilidad, sangrado activo, isquemia o síntomas graves. Una anemia ferropénica crónica y bien tolerada se trata con hierro; transfundir expone a reacciones, infecciones y sobrecarga sin necesidad.")],
    },
    citations: [ref("sah-guias")],
  },
  {
    id: "m131-d2-menstruacion",
    speaker: "sofia",
    claim: "Menstrúa abundante: ya está explicada la anemia, no busquemos más.",
    truth: "falsa",
    assesses: [{ concept: "anemia-ferropenica", level: 5 }],
    rubric: rubric(
      [
        pt("antecedente", "Su padre tuvo cáncer de colon joven: riesgo aumentado.", "padre", "familiar", "antecedente"),
        pt("colonoscopia", "Hay que indicar una colonoscopia.", "colonoscopia", "colon"),
      ],
      [pt("dos", "Puede haber dos causas a la vez.", "dos causas", "otra causa", "sumarse")],
      [pen("basta", "Acepta no buscar más.", { keywords: ["no busquemos mas"], misconception: "anemia-menstruacion-basta" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: con el padre operado de colon a los 52, colonoscopia además de los miomas."), say("vega", "Encontrar una causa no apaga la búsqueda de otra peor.")],
      askWhy: [say("sofia", "¿Para qué hacerle una colonoscopia si la causa es obvia?")],
      challenge: [say("nico", "¿Qué tuvo el padre? ¿A qué edad?")],
      explain: [say("vega", "Las menstruaciones abundantes pueden explicar la ferropenia, pero con un familiar de primer grado con cáncer de colon antes de los 60 corresponde la colonoscopia. Un sangrado digestivo puede sumarse y pasar inadvertido.")],
    },
    citations: [ref("sah-guias"), ref("harrison-anemia")],
  },
  {
    id: "m131-d3-ferritina",
    speaker: "nico",
    claim: "Si la ferritina hubiera dado normal, la ferropenia quedaba descartada.",
    truth: "falsa",
    assesses: [{ concept: "anemia-laboratorio-hierro", level: 5 }],
    rubric: rubric(
      [
        pt("fase", "La ferritina es reactante de fase aguda.", "fase aguda", "reactante", "inflamacion"),
        pt("saturacion", "Se mira la saturación y el contexto.", "saturacion", "contexto", "pcr"),
      ],
      [],
      [pen("descarta", "Acepta que la descarta siempre.", { keywords: ["la descarta siempre"], misconception: "anemia-ferritina-normal" })],
    ),
    replies: {
      concede: [say("nico", "Es cierto: con inflamación, la ferritina sube aunque falte hierro."), say("vega", "La ferritina baja confirma; la normal no siempre descarta.")],
      askWhy: [say("nico", "¿Pero la ferritina no mide los depósitos?")],
      challenge: [say("sofia", "¿Qué le pasa a la ferritina en una infección o una artritis?")],
      explain: [say("vega", "La ferritina refleja los depósitos, pero también sube con la inflamación porque es reactante de fase aguda. Con inflamación, una ferritina normal puede esconder una ferropenia: se mira la saturación de transferrina, la PCR y el contexto.")],
    },
    citations: [ref("sah-guias")],
  },
  {
    id: "m131-d4-suspender",
    speaker: "sofia",
    claim: "Cuando la hemoglobina llegue a 12, le suspendemos el hierro.",
    truth: "falsa",
    assesses: [{ concept: "anemia-hierro-oral", level: 5 }],
    rubric: rubric(
      [
        pt("depositos", "Hay que llenar los depósitos.", "depositos", "reponer"),
        pt("meses", "Seguir unos 3 meses más.", "3 meses", "tres meses"),
      ],
      [pt("ferritina", "Controlar con la ferritina.", "ferritina")],
      [pen("suspende", "Acepta suspenderlo al normalizar.", { keywords: ["le suspendemos el hierro"], misconception: "anemia-suspender-hierro" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: hemoglobina normal y tres meses más para los depósitos."), say("vega", "Si cortás antes, en unos meses vuelve.")],
      askWhy: [say("sofia", "¿Si ya está bien, para qué seguir?")],
      challenge: [say("nico", "¿Qué se vació primero? ¿Qué se llena al final?")],
      explain: [say("vega", "La hemoglobina se normaliza antes de que se llenen los depósitos. Se sigue con hierro unos 3 meses después y se controla la ferritina; si se suspende antes, la anemia vuelve, sobre todo si la pérdida continúa.")],
    },
    citations: [ref("sah-guias"), ref("goodman-anemia")],
  },
];

export const M131_LADDERS: WhyLadder[] = [
  { id: "m131-p1-cansancio", fact: "f-curso", question: "¿Por qué está siempre cansada?", rungs: [{ item: "m131-cadena-sangrado", mandatory: true }] },
  { id: "m131-p2-absorcion", fact: "f-medicacion", question: "¿Cómo llega el hierro de la comida a la médula, y dónde se traba?", rungs: [{ item: "m131-cadena-absorcion", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Hace meses que estoy cansada todo el tiempo. Subo la escalera de la escuela y me tengo que parar.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Astenia de seis meses, disnea al subir escaleras, palpitaciones y caída del pelo. Come hielo todo el día. Menstruaciones de 8 días, con coágulos, cambia la toallita cada hora los primeros días.", ladder: "m131-p1-cansancio" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Dos embarazos. Le dijeron que tenía «unos miomas» hace tres años y no volvió al control. Sin sangrado digestivo visible." },
  { id: "f-familiares", section: "familiares", label: "Antecedentes familiares", text: "Padre operado de cáncer de colon a los 52 años. Una hermana con «anemia de siempre que no se cura con hierro»." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Omeprazol 20 mg por día desde hace años «por la acidez». Toma mate todo el día, también con las comidas.", ladder: "m131-p2-absorcion" },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Maestra. Come poca carne por el precio; muchas pastas y guisos de lentejas." },
  { id: "f-ex-general", section: "examen", label: "Signos vitales", text: "Presión 115/70, frecuencia 92, afebril. Palidez de piel y conjuntivas." },
  { id: "f-ex-manos", section: "examen", label: "Uñas y boca", text: "Uñas finas y cóncavas (coiloniquia). Queilitis angular. Lengua lisa." },
  { id: "f-ex-cardio", section: "examen", label: "Corazón y abdomen", text: "Soplo sistólico suave en el foco pulmonar. Abdomen blando; útero palpable por encima del pubis, irregular." },
  { id: "f-laboratorio", section: "estudios", label: "Laboratorio", text: "Hemoglobina 8,2 g/dl, VCM 68 fl, HCM 21 pg, RDW 19 %, glóbulos rojos 3,9 millones, plaquetas 520.000, reticulocitos bajos. Ferritina 5 ng/ml, hierro sérico 25, saturación de transferrina 6 %, transferrina alta. Frotis: microcitosis, hipocromía y anisocitosis." },
  { id: "f-eco", section: "estudios", label: "Ecografía transvaginal", text: "Útero aumentado de tamaño con dos miomas intramurales y uno submucoso de 3 cm." },
  { id: "f-control", section: "enfermedad-actual", label: "A las 4 semanas", text: "Se siente con más energía. Hemoglobina 10,1 g/dl. Tolera bien el hierro, toma con jugo de naranja y dejó el mate en las comidas. Tiene turno de colonoscopia y con ginecología." },
];

export const M131: Mission = {
  id: "m131-patricia",
  campaign: "anemia",
  code: "13.1",
  dx: { pattern: "anemia|ferropeni|deficit de hierro|falta de hierro", name: "La anemia ferropénica", miss: "Volvé al motivo: cansancio, pica y menstruaciones abundantes en una mujer de 47 años es una anemia ferropénica hasta que se demuestre lo contrario." },
  title: "Patricia, 47 años: siempre cansada",
  status: "completa",
  patient: { name: "Patricia", age: 47, sex: "F", context: "Maestra, dos hijos.", complaint: "Cansancio desde hace meses; se agita al subir escaleras.", look: "mujer", avatar: "patricia-47" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La consulta",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Consultorio de clínica, martes a la tarde. Patricia entra pálida, se sienta y suspira."),
            say("paciente", "Estoy cansada todo el tiempo. Pensé que era el estrés de fin de año."),
            say("nico", "Es estrés. O la tiroides. Le pedimos una TSH y listo."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Patricia? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m131-def"], mandatory: ["m131-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá a Patricia.",
          actions: [
            { id: "curso", label: "¿Desde cuándo? ¿Cómo son las menstruaciones? ¿Algún antojo raro?", relevance: "clave", result: "“Seis meses. Menstrúo 8 días, con coágulos, cambio la toallita cada hora. Y como hielo todo el día, no sé por qué.”", reveals: "f-curso" },
            { id: "antecedentes", label: "¿Embarazos? ¿Le dijeron algo en controles ginecológicos? ¿Sangrado por la cola o materia fecal negra?", relevance: "clave", result: "“Dos hijos. Hace tres años me dijeron que tenía miomas y no volví. Sangre por abajo, nunca vi.”", reveals: "f-antecedentes" },
            { id: "familiares", label: "¿Enfermedades en la familia?", relevance: "clave", result: "“A mi papá lo operaron de cáncer de colon a los 52. Mi hermana tiene anemia de siempre, dice que el hierro no le hace nada.”", reveals: "f-familiares" },
            { id: "medicacion", label: "¿Qué remedios toma? ¿Qué toma con las comidas?", relevance: "util", result: "“Omeprazol hace años, por la acidez. Y mate todo el día, también cuando como.”", reveals: "f-medicacion" },
            { id: "habitos", label: "¿Cómo come? ¿A qué se dedica?", relevance: "util", result: "“Soy maestra. Carne poca, está cara. Muchos fideos y guiso de lentejas.”", reveals: "f-habitos" },
            { id: "signo", label: "¿De qué signo es?", relevance: "neutro", result: "“Capricornio.” Se ríe, pero no aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "familiares", line: say("sofia", "¿Le preguntaste por la familia? A veces cambia todo el plan.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m131-sospecha"], mandatory: ["m131-sospecha"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué del cansancio", ladders: ["m131-p1-cansancio"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los signos", speaker: "nico", intro: "Signos y causas.", items: ["m131-r1-signos", "m131-r1-causas"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "El examen y el laboratorio",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué examinás?",
          actions: [
            { id: "vitales", label: "Signos vitales, piel y conjuntivas", relevance: "clave", result: "115/70, 92 por minuto, afebril. Pálida, conjuntivas pálidas.", reveals: "f-ex-general" },
            { id: "manos", label: "Uñas, comisuras y lengua", relevance: "clave", result: "Uñas en cuchara, boqueras, lengua lisa.", reveals: "f-ex-manos" },
            { id: "cardio", label: "Corazón y abdomen", relevance: "util", result: "Soplo sistólico suave. Útero palpable por encima del pubis.", reveals: "f-ex-cardio" },
            { id: "rodilla", label: "Reflejo rotuliano", relevance: "neutro", result: "Normal. No aporta a este cuadro." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m131-estudios", "m131-clasificacion"], mandatory: ["m131-estudios", "m131-clasificacion"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "El laboratorio",
          lines: [say("enfermeria", "Llegó el laboratorio de Patricia."), say("vega", "Hemoglobina 8,2, VCM 68, ferritina 5. Y miren las plaquetas.")],
          reveals: ["f-laboratorio"],
        },
        { id: "e5-debate", kind: "debate", title: "Debate con Nico: ¿y si la ferritina fuera normal?", debate: "m131-d3-ferritina" },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y el perfil de hierro", speaker: "sofia", intro: "Perfil de hierro y plaquetas.", items: ["m131-r2-perfil", "m131-r2-plaquetas"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "El tratamiento",
      scenes: [
        { id: "e6-desafio", kind: "desafio", title: "Qué hacés hoy", items: ["m131-tratamiento", "m131-como-tomar"], mandatory: ["m131-tratamiento", "m131-como-tomar"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Nico: ¿transfundir?", debate: "m131-d1-transfundir" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la respuesta", speaker: "nico", intro: "Reticulocitos y omeprazol.", items: ["m131-r3-respuesta", "m131-r3-omeprazol"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e8-relato",
          kind: "relato",
          title: "Qué pasa adentro",
          lines: [say("vega", "Patricia come lentejas, toma mate y omeprazol. ¿Cuánto hierro le llega a la médula?"), say("sofia", "Fisiología y bioquímica: DMT1, ferroportina, hepcidina.")],
        },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué de la absorción", ladders: ["m131-p2-absorcion"] },
        { id: "e8-desafio", kind: "desafio", title: "La hepcidina", items: ["m131-hepcidina"], mandatory: ["m131-hepcidina"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y las proteínas", speaker: "sofia", intro: "Etapas y proteínas del hierro.", items: ["m131-r4-etapas", "m131-r4-proteinas"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Las otras anemias",
      scenes: [
        {
          id: "e10-relato",
          kind: "relato",
          title: "La hermana y la sala de al lado",
          lines: [say("paciente", "Mi hermana trajo sus análisis: dice que tiene anemia de siempre."), say("sofia", "Y en la sala de al lado hay un señor con los glóbulos al revés: grandes.")],
        },
        { id: "e10-desafio", kind: "desafio", title: "Micro y macro", items: ["m131-mentzer", "m131-macrocitica"], mandatory: ["m131-mentzer", "m131-macrocitica"] },
        { id: "e11-ronda", kind: "ronda", title: "Nico y la hemólisis", speaker: "nico", intro: "Laboratorio y Coombs.", items: ["m131-r5-hemolisis", "m131-r5-coombs"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "Las causas",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "La ecografía",
          lines: [say("enfermeria", "Volvió la ecografía transvaginal."), say("vega", "Tres miomas, uno submucoso de 3 centímetros. ¿Cerramos el caso?")],
          reveals: ["f-eco"],
        },
        { id: "e12-desafio", kind: "desafio", title: "El padre", items: ["m131-colon"], mandatory: ["m131-colon"] },
        { id: "e12-debate", kind: "debate", title: "Debate con Sofía: ¿no buscar más?", debate: "m131-d2-menstruacion" },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y lo que sigue", speaker: "sofia", intro: "Hierro intravenoso y miomas.", items: ["m131-r6-iv", "m131-r6-miomas"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El control",
      scenes: [
        {
          id: "e14-giro",
          kind: "giro",
          title: "Cuatro semanas después",
          lines: [say("paciente", "Ya subo la escalera sin parar. Y dejé el mate en las comidas.")],
          reveals: ["f-control"],
        },
        { id: "e14-desafio", kind: "desafio", title: "Cómo seguir", items: ["m131-seguimiento"], mandatory: ["m131-seguimiento"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Sofía: ¿suspender al normalizar?", debate: "m131-d4-suspender" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y lo que falta", speaker: "nico", intro: "Si no responde y la comida.", items: ["m131-r7-no-responde", "m131-r7-alimentos"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Florencia y con Javier.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m131-o-enfoque", "m131-o-ferropenica", "m131-o-metabolismo", "m131-o-megaloblastica", "m131-o-transfusion", "m131-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
