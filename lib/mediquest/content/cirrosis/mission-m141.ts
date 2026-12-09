import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 14.1: "Gabriel, 54 años: la panza que crece". Cirrosis alcohólica descompensada. Completa: ocho actos. */

export const M141_DEBATES: DebateNode[] = [
  {
    id: "m141-d1-rin",
    speaker: "nico",
    claim: "Con un RIN de 1,7 no lo punzo: primero plasma y después vemos.",
    truth: "falsa",
    assesses: [{ concept: "cirrosis-paracentesis", level: 5 }],
    rubric: rubric(
      [
        pt("riesgo", "El riesgo de sangrado es muy bajo.", "riesgo", "bajo", "sangrado"),
        pt("punzar", "No se posterga la paracentesis.", "punz", "paracentesis", "no se posterga"),
      ],
      [pt("plasma", "No se transfunde plasma de rutina.", "plasma")],
      [pen("posterga", "Acepta no punzar.", { keywords: ["no lo punzo"], misconception: "cirrosis-rin-paracentesis" })],
    ),
    replies: {
      concede: [say("nico", "Ok: lo punzo hoy, sin plasma."), say("vega", "Postergar la punción es postergar el diagnóstico de una PBE.")],
      askWhy: [say("nico", "¿Y si sangra?")],
      challenge: [say("sofia", "¿El RIN del cirrótico refleja el riesgo real de sangrar? ¿Qué pasa si tiene una PBE y no la buscamos?")],
      explain: [say("vega", "En la cirrosis bajan los factores procoagulantes y también los anticoagulantes: el RIN no mide bien el riesgo. La paracentesis tiene un riesgo de sangrado muy bajo y no se corrige el RIN de rutina; postergarla puede dejar sin diagnóstico una peritonitis.")],
    },
    citations: [ref("easl-cirrosis")],
  },
  {
    id: "m141-d2-fiebre",
    speaker: "sofia",
    claim: "No tiene fiebre ni le duele la panza: no puede ser una peritonitis.",
    truth: "falsa",
    assesses: [{ concept: "cirrosis-pbe", level: 5 }],
    rubric: rubric(
      [
        pt("silente", "La PBE puede no dar fiebre ni dolor.", "sin fiebre", "silente", "no dar", "asintomatica"),
        pt("neutrofilos", "Se diagnostica con 250 neutrófilos o más.", "250", "neutrofil"),
      ],
      [pt("otras", "Puede dar solo encefalopatía o falla renal.", "encefalopatia", "renal")],
      [pen("descarta", "Acepta que no es peritonitis.", { keywords: ["no puede ser una peritonitis"], misconception: "cirrosis-pbe-fiebre" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: 420 neutrófilos es PBE, tenga o no fiebre."), say("vega", "En el cirrótico, el líquido habla más que la clínica.")],
      askWhy: [say("sofia", "¿Una peritonitis sin dolor?")],
      challenge: [say("nico", "¿Cuántos neutrófilos tiene el líquido? ¿Cuál es el corte?")],
      explain: [say("vega", "La peritonitis bacteriana espontánea puede ser silente o dar solo encefalopatía o empeoramiento renal. El diagnóstico es el recuento: 250 o más neutrófilos por mm³. Por eso se punza a todo cirrótico con ascitis que se interna.")],
    },
    citations: [ref("easl-cirrosis")],
  },
  {
    id: "m141-d3-proteinas",
    speaker: "nico",
    claim: "Está con encefalopatía: dieta sin proteínas hasta que se despierte.",
    truth: "falsa",
    assesses: [{ concept: "cirrosis-encefalopatia", level: 5 }],
    rubric: rubric(
      [
        pt("desnutricion", "La desnutrición empeora el pronóstico y la encefalopatía.", "desnutricion", "musculo"),
        pt("mantener", "Se mantienen las proteínas.", "mantener", "no se restringen", "no restringir"),
      ],
      [pt("tratamiento", "Se trata con lactulosa y el desencadenante.", "lactulosa", "desencadenante")],
      [pen("sinproteinas", "Acepta la dieta sin proteínas.", { keywords: ["dieta sin proteinas"], misconception: "cirrosis-proteinas" })],
    ),
    replies: {
      concede: [say("nico", "Ok: proteínas normales, lactulosa y sacar el clonazepam."), say("vega", "El músculo también elimina amoníaco: no lo desnutramos.")],
      askWhy: [say("nico", "¿Si las proteínas dan amoníaco, por qué no sacarlas?")],
      challenge: [say("sofia", "¿Cómo está nutrido Gabriel? ¿Qué tejido ayuda a captar amoníaco?")],
      explain: [say("vega", "El cirrótico suele estar desnutrido y la pérdida de músculo empeora la encefalopatía, porque el músculo también capta amoníaco. Las guías no recomiendan restringir proteínas: se trata el desencadenante y se da lactulosa.")],
    },
    citations: [ref("easl-cirrosis")],
  },
  {
    id: "m141-d4-paracetamol",
    speaker: "sofia",
    claim: "Para el dolor de espalda, ibuprofeno: el paracetamol le destruye el hígado.",
    truth: "falsa",
    assesses: [{ concept: "cirrosis-farmacos", level: 5 }],
    rubric: rubric(
      [
        pt("aine", "Los AINE están contraindicados: falla renal, retención de sodio y sangrado.", "aine", "ibuprofeno", "renal", "sangrado"),
        pt("paracetamol", "Paracetamol en dosis bajas es de elección.", "paracetamol", "2 g", "dosis baja"),
      ],
      [],
      [pen("ibuprofeno", "Acepta el ibuprofeno.", { keywords: ["ibuprofeno es mejor"], misconception: "cirrosis-paracetamol" })],
    ),
    replies: {
      concede: [say("sofia", "Al revés entonces: paracetamol en dosis bajas, nada de AINE."), say("vega", "El hígado cirrótico tolera el paracetamol moderado; el riñón del cirrótico no tolera los AINE.")],
      askWhy: [say("sofia", "¿No era que el paracetamol es hepatotóxico?")],
      challenge: [say("nico", "¿Qué le hacen los AINE al riñón de alguien con ascitis? ¿Y a las várices?")],
      explain: [say("vega", "Los AINE retienen sodio, pueden precipitar falla renal y hemorragia digestiva: están contraindicados en la cirrosis. El paracetamol es hepatotóxico en sobredosis, pero en dosis reducidas, de hasta unos 2 g por día, es el analgésico de elección.")],
    },
    citations: [ref("goodman-cirrosis")],
  },
];

export const M141_LADDERS: WhyLadder[] = [
  { id: "m141-p1-ascitis", fact: "f-curso", question: "¿Por qué le crece la panza?", rungs: [{ item: "m141-cadena-ascitis", mandatory: true }] },
  { id: "m141-p2-plaquetas", fact: "f-laboratorio", question: "¿Por qué tiene las plaquetas bajas?", rungs: [{ item: "m141-cadena-plaquetas", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Se me hinchó la panza en un mes, no me entran los pantalones y mi hermana dice que estoy amarillo.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Aumento progresivo del abdomen en un mes, con piernas hinchadas, cansancio y falta de apetito. Orina oscura. Sin fiebre ni dolor abdominal. Sin vómitos con sangre ni materia fecal negra.", ladder: "m141-p1-ascitis" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Nunca se hizo controles. Una «úlcera» hace años. No sabe si tuvo hepatitis; se tatuó a los 20." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Toma ibuprofeno «de vez en cuando» por la espalda. Usa el clonazepam de la hermana para dormir." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Mecánico. Un litro de vino por día desde hace 20 años, más cerveza los fines de semana. Come poco." },
  { id: "f-ex-general", section: "examen", label: "Signos vitales y piel", text: "Presión 100/60, frecuencia 92, afebril. Ictericia en piel y escleras. Arañas vasculares en el tórax, eritema palmar, ginecomastia. Atrofia muscular en brazos y muslos." },
  { id: "f-ex-abdomen", section: "examen", label: "Abdomen", text: "Abdomen globoso, con matidez desplazable y onda líquida. Circulación colateral periumbilical. Bazo palpable. Edema con godet en ambas piernas." },
  { id: "f-laboratorio", section: "estudios", label: "Laboratorio", text: "Hemoglobina 11 g/dl, VCM 104, plaquetas 85.000. Albúmina 2,6 g/dl, bilirrubina 3,1 mg/dl, RIN 1,7. GOT 98, GPT 45, GGT 310. Sodio 131, potasio 3,6, creatinina 1,0.", ladder: "m141-p2-plaquetas" },
  { id: "f-eco", section: "estudios", label: "Ecografía abdominal", text: "Hígado pequeño, de bordes nodulares. Vena porta de 15 mm. Bazo de 15 cm. Ascitis moderada. Sin lesiones focales." },
  { id: "f-liquido", section: "estudios", label: "Líquido ascítico", text: "Aspecto ligeramente turbio. 420 neutrófilos por mm³. Albúmina 0,7 g/dl (gradiente 1,9). Proteínas totales 0,9 g/dl. Cultivo en curso." },
  { id: "f-confusion", section: "enfermedad-actual", label: "Tercer día", text: "Somnoliento, desorientado en tiempo, con asterixis. Sin deposiciones hace tres días. Anoche pidió clonazepam para dormir. Potasio 3,2." },
  { id: "f-endoscopia", section: "estudios", label: "Endoscopia", text: "Várices esofágicas grandes, sin signos rojos ni sangrado. Gastropatía de la hipertensión portal." },
  { id: "f-alta", section: "enfermedad-actual", label: "Antes del alta", text: "Lúcido, sin asterixis, bajó 6 kilos. Serologías de hepatitis B y C negativas. La hermana pregunta qué puede tomar para el dolor de espalda." },
];

export const M141: Mission = {
  id: "m141-gabriel",
  campaign: "cirrosis",
  code: "14.1",
  dx: { pattern: "cirrosis|hepatopatia cronica|hipertension portal|ascitis", name: "La cirrosis descompensada con ascitis", miss: "Volvé al motivo: ascitis, ictericia y estigmas de hepatopatía crónica en un bebedor de 20 años es una cirrosis descompensada hasta que se demuestre lo contrario." },
  title: "Gabriel, 54 años: la panza que crece",
  status: "completa",
  patient: { name: "Gabriel", age: 54, sex: "M", context: "Mecánico, separado, vive solo; lo trae la hermana.", complaint: "Le creció el abdomen en un mes y está amarillo.", look: "hombre", avatar: "gabriel-54" },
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
            say("vega", "Guardia, sábado a la noche. Gabriel entra caminando despacio, con la panza tensa y la piel amarilla. Lo trae la hermana."),
            say("paciente", "No me entran los pantalones, doctor. Y como poquito."),
            say("nico", "Panza grande en un hombre de 54: ¿no será un tumor?"),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Gabriel? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m141-def"], mandatory: ["m141-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá a Gabriel y a su hermana.",
          actions: [
            { id: "curso", label: "¿Desde cuándo? ¿Se le hinchan las piernas? ¿Fiebre, dolor, vómitos con sangre, materia fecal negra?", relevance: "clave", result: "“Un mes. Las piernas también. Fiebre no, dolor no. Sangre nunca vi.”", reveals: "f-curso" },
            { id: "habitos", label: "¿Cuánto toma? ¿Desde cuándo?", relevance: "clave", result: "“Un litro de vino por día, hace como 20 años. Y alguna cerveza el finde.”", reveals: "f-habitos" },
            { id: "antecedentes", label: "¿Hepatitis, tatuajes, transfusiones, controles?", relevance: "clave", result: "“Nunca me controlé. Me tatué a los 20. Hepatitis, no sé.”", reveals: "f-antecedentes" },
            { id: "medicacion", label: "¿Qué remedios toma, aunque sean de venta libre o prestados?", relevance: "util", result: "“Ibuprofeno por la espalda. Y para dormir, el clonazepam de mi hermana.”", reveals: "f-medicacion" },
            { id: "futbol", label: "¿De qué cuadro es?", relevance: "neutro", result: "“De Talleres.” La hermana pone los ojos en blanco. No aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "habitos", line: say("sofia", "¿Le preguntaste cuánto toma? Con estos estigmas es la primera pregunta.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m141-sospecha"], mandatory: ["m141-sospecha"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué de la panza", ladders: ["m141-p1-ascitis"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los estigmas", speaker: "nico", intro: "Signos y causas.", items: ["m141-r1-signos", "m141-r1-causas"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "El examen y los estudios",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué examinás?",
          actions: [
            { id: "general", label: "Signos vitales, piel, mamas y masa muscular", relevance: "clave", result: "100/60, 92, afebril. Ictérico, arañas vasculares, eritema palmar, ginecomastia, músculos atróficos.", reveals: "f-ex-general" },
            { id: "abdomen", label: "Abdomen: matidez desplazable, onda líquida, bazo, circulación colateral", relevance: "clave", result: "Ascitis moderada, colaterales periumbilicales, bazo palpable.", reveals: "f-ex-abdomen" },
            { id: "fondo", label: "Fondo de ojo", relevance: "neutro", result: "Normal. No aporta a este cuadro." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m141-estudios", "m141-liquido"], mandatory: ["m141-estudios", "m141-liquido"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "Laboratorio y ecografía",
          lines: [say("enfermeria", "Llegaron el laboratorio y la ecografía de Gabriel."), say("vega", "RIN 1,7, albúmina 2,6, plaquetas 85.000. Hígado chico y nodular, bazo grande.")],
          reveals: ["f-laboratorio", "f-eco"],
        },
        { id: "e5-debate", kind: "debate", title: "Debate con Nico: ¿punzar con RIN 1,7?", debate: "m141-d1-rin" },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y los números", speaker: "sofia", intro: "Gradiente y Child-Pugh.", items: ["m141-r2-gasa", "m141-r2-child"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "La infección",
      scenes: [
        {
          id: "e6-giro",
          kind: "giro",
          title: "El líquido",
          lines: [say("enfermeria", "Volvió el físico-químico del líquido ascítico."), say("vega", "420 neutrófilos. Y el paciente sin fiebre.")],
          reveals: ["f-liquido"],
        },
        { id: "e6-debate", kind: "debate", title: "Debate con Sofía: ¿sin fiebre no hay peritonitis?", debate: "m141-d2-fiebre" },
        { id: "e6-desafio", kind: "desafio", title: "Qué hacés", items: ["m141-pbe", "m141-albumina"], mandatory: ["m141-pbe", "m141-albumina"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la peritonitis", speaker: "nico", intro: "Cómo se presenta y qué gérmenes.", items: ["m141-r3-presentacion", "m141-r3-germenes"] },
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
          lines: [say("vega", "Del hígado graso a la cirrosis, y de la cirrosis al bazo grande."), say("sofia", "Histología de primero, anatomía de la porta y patología de tercero.")],
        },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué de las plaquetas", ladders: ["m141-p2-plaquetas"] },
        { id: "e8-desafio", kind: "desafio", title: "La célula de Ito", items: ["m141-ito"], mandatory: ["m141-ito"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y las colaterales", speaker: "sofia", intro: "Progresión y anatomía.", items: ["m141-r4-alcohol", "m141-r4-colaterales"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "La confusión",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "Tercer día",
          lines: [say("enfermeria", "Gabriel está dormido y no sabe qué día es. Le tiemblan las manos cuando las estira."), say("familiar", "Anoche le pidió a la enfermera la pastilla para dormir.")],
          reveals: ["f-confusion"],
        },
        { id: "e10-desafio", kind: "desafio", title: "Qué hacés", items: ["m141-encefalopatia", "m141-amoniaco"], mandatory: ["m141-encefalopatia", "m141-amoniaco"] },
        { id: "e10-debate", kind: "debate", title: "Debate con Nico: ¿sin proteínas?", debate: "m141-d3-proteinas" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y los desencadenantes", speaker: "nico", intro: "Qué la dispara y cómo prevenirla.", items: ["m141-r5-desencadenantes", "m141-r5-rifaximina"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La ascitis y las várices",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "La endoscopia",
          lines: [say("enfermeria", "Volvió de endoscopia."), say("vega", "Várices grandes, sin sangrado. Todavía.")],
          reveals: ["f-endoscopia"],
        },
        { id: "e12-desafio", kind: "desafio", title: "El tratamiento", items: ["m141-diureticos", "m141-varices"], mandatory: ["m141-diureticos", "m141-varices"] },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y la hemorragia", speaker: "sofia", intro: "Si sangra y la sal.", items: ["m141-r6-hemorragia", "m141-r6-sal"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El alta",
      scenes: [
        {
          id: "e14-giro",
          kind: "giro",
          title: "Antes de irse",
          lines: [say("familiar", "¿Y para la espalda qué puede tomar? Le dijeron que el paracetamol le hace mal al hígado.")],
          reveals: ["f-alta"],
        },
        { id: "e14-desafio", kind: "desafio", title: "El plan", items: ["m141-seguimiento"], mandatory: ["m141-seguimiento"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Sofía: ¿ibuprofeno o paracetamol?", debate: "m141-d4-paracetamol" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y lo que falta", speaker: "nico", intro: "Riñón y alcohol.", items: ["m141-r7-hepatorrenal", "m141-r7-alcohol"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Ramón y con Patricia.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m141-o-portal", "m141-o-ascitis", "m141-o-pbe", "m141-o-encefalopatia", "m141-o-varices", "m141-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
