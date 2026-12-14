import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 18.1: "Francesca, 16 meses: respira rápido". Bronquiolitis por VSR en una ex prematura. Completa: ocho actos. */

export const M181_DEBATES: DebateNode[] = [
  {
    id: "m181-d1-antibiotico",
    speaker: "nico",
    claim: "Tiene rales en los dos campos y 37,8: le damos amoxicilina por las dudas.",
    truth: "falsa",
    assesses: [{ concept: "ira-bronq-tratamiento", level: 5 }],
    rubric: rubric(
      [
        pt("viral", "Es una bronquiolitis viral: los rales son parte del cuadro.", "viral", "virus"),
        pt("nosirve", "El antibiótico no la acorta.", "no acorta", "no sirve", "no mejora"),
      ],
      [pt("adversos", "Efectos adversos y resistencia.", "resistencia", "adverso", "diarrea")],
      [pen("porlasdudas", "Acepta el antibiótico por las dudas.", { keywords: ["por las dudas"], misconception: "ira-antibiotico" })],
    ),
    replies: {
      concede: [say("nico", "Ok: sin antibiótico. Vigilo si aparece un foco bacteriano."), say("vega", "Por las dudas es la frase que más antibióticos innecesarios receta.")],
      askWhy: [say("nico", "¿Y si se sobreinfecta?")],
      challenge: [say("sofia", "¿Qué causa la bronquiolitis? ¿Los rales difusos indican neumonía bacteriana?")],
      explain: [say("vega", "La bronquiolitis es viral. Los rales y las sibilancias difusas son parte del cuadro, y una febrícula es esperable. El antibiótico no la acorta, suma diarrea, alergias y resistencia. Se indica solo si aparece una infección bacteriana, como una otitis o una neumonía.")],
    },
    citations: [ref("aap-bronquiolitis")],
  },
  {
    id: "m181-d2-placas",
    speaker: "sofia",
    claim: "Si tiene placas en las amígdalas, es bacteriana: amoxicilina sin hisopar.",
    truth: "falsa",
    assesses: [{ concept: "ira-faringitis", level: 5 }],
    rubric: rubric(
      [
        pt("virus", "Muchos virus dan exudado, como el adenovirus.", "virus", "adenovirus", "viral"),
        pt("confirmar", "Se confirma con test rápido o cultivo.", "test rapido", "cultivo", "hisop"),
      ],
      [pt("edad", "En menores de 3 años casi siempre es viral.", "3 anos")],
      [pen("sinhisopar", "Acepta tratar sin confirmar.", { keywords: ["sin hisopar"], misconception: "ira-placas-antibiotico" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: test rápido primero, y si es positivo, amoxicilina 10 días."), say("vega", "Las placas no tienen firma: el hisopado sí.")],
      askWhy: [say("sofia", "¿Un virus con placas?")],
      challenge: [say("nico", "¿Qué hace el adenovirus en la faringe? ¿Y la mononucleosis?")],
      explain: [say("vega", "El adenovirus y el virus de Epstein-Barr dan exudado igual que el estreptococo. En mayores de 3 años con sospecha se confirma con un test rápido o un cultivo antes de tratar; así se evitan antibióticos innecesarios y no se pierde ningún estreptococo.")],
    },
    citations: [ref("nelson-ira")],
  },
  {
    id: "m181-d3-corticoide",
    speaker: "sofia",
    claim: "Para el alta, unos días de corticoide así no vuelve a cerrarse.",
    truth: "falsa",
    assesses: [{ concept: "ira-bronq-tratamiento", level: 5 }],
    rubric: rubric(
      [
        pt("sinbeneficio", "Los corticoides no mostraron beneficio en la bronquiolitis.", "beneficio", "no sirve"),
        pt("evolucion", "La evolución es natural: mejora en 1 a 2 semanas.", "semanas", "evolucion"),
      ],
      [pt("adversos", "Tienen efectos adversos.", "adverso")],
      [pen("alta", "Acepta el corticoide.", { keywords: ["unos dias de corticoide"], misconception: "ira-corticoide" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: alta con pautas de alarma y control, sin corticoide."), say("vega", "Lo que la va a curar es el tiempo.")],
      askWhy: [say("sofia", "¿No baja la inflamación?")],
      challenge: [say("nico", "¿Qué mostraron los estudios de corticoides en bronquiolitis? ¿Es asma?")],
      explain: [say("vega", "Los corticoides no acortan la bronquiolitis ni evitan las internaciones: la inflamación es distinta de la del asma. La bronquiolitis mejora sola en 1 a 2 semanas; al alta van pautas de alarma y control.")],
    },
    citations: [ref("aap-bronquiolitis")],
  },
  {
    id: "m181-d4-balcon",
    speaker: "nico",
    claim: "Que la mamá fume en el balcón: así a la beba no le llega.",
    truth: "falsa",
    assesses: [{ concept: "ira-prevencion", level: 5 }],
    rubric: rubric(
      [
        pt("restos", "Los restos del humo quedan en la ropa, las manos y la casa.", "ropa", "manos", "restos", "tercera mano"),
        pt("dejar", "Lo eficaz es dejar de fumar.", "dejar de fumar", "dejar"),
      ],
      [pt("ayuda", "Ofrecer ayuda para dejar.", "ayuda", "programa")],
      [pen("balcon", "Acepta el balcón como solución.", { keywords: ["fume en el balcon"], misconception: "ira-tabaco-balcon" })],
    ),
    replies: {
      concede: [say("nico", "Ok: le ofrezco ayuda para dejar, sin culparla."), say("vega", "Es una intervención de minutos que cambia la salud de toda la familia.")],
      askWhy: [say("nico", "¿Cómo le va a llegar si fuma afuera?")],
      challenge: [say("sofia", "¿Qué queda en la ropa y las manos de la mamá cuando vuelve a alzarla?")],
      explain: [say("vega", "Las partículas y sustancias del humo quedan en la ropa, el pelo, las manos y las superficies: el humo de tercera mano. Fumar afuera reduce la exposición pero no la elimina. La medida eficaz es dejar de fumar, con apoyo.")],
    },
    citations: [ref("sap-ira")],
  },
];

export const M181_LADDERS: WhyLadder[] = [
  { id: "m181-p1-taquipnea", fact: "f-curso", question: "¿Por qué respira tan rápido?", rungs: [{ item: "m181-cadena-taquipnea", mandatory: true }] },
  { id: "m181-p2-riesgo", fact: "f-antecedentes", question: "¿Por qué ella tiene más riesgo?", rungs: [{ item: "m181-cadena-riesgo", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "La mamá: “Respira muy rápido y se le hunde el pecho. Toma la mitad de la mamadera.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Dos días de mocos y febrícula; desde ayer tos, respiración rápida y silbidos. Hoy toma la mitad de la mamadera y mojó menos pañales.", ladder: "m181-p1-taquipnea" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Nació a las 34 semanas, estuvo 10 días en neonatología. Tomó pecho hasta los 2 meses. Es el primer episodio de silbidos. Va a la guardería desde el mes pasado.", ladder: "m181-p2-riesgo" },
  { id: "f-familiares", section: "familiares", label: "Familia", text: "La mamá fuma 10 cigarrillos por día, en el balcón. El hermano, Benjamín, de 3 años, está con tos. Hay otra beba resfriada en la guardería." },
  { id: "f-vacunas", section: "antecedentes", label: "Vacunas", text: "Calendario al día, salvo la antigripal, que no recibió este año." },
  { id: "f-ex-general", section: "examen", label: "Signos vitales", text: "Frecuencia respiratoria 56, cardíaca 160, saturación 91 % al aire, temperatura 37,8. Puntaje de Tal 8." },
  { id: "f-ex-torax", section: "examen", label: "Tórax", text: "Aleteo nasal, tiraje subcostal e intercostal. Sibilancias y rales finos en ambos campos. Secreciones nasales abundantes." },
  { id: "f-virus", section: "estudios", label: "Panel viral", text: "Virus sincicial respiratorio positivo." },
  { id: "f-hermano", section: "familiares", label: "El hermano", text: "Benjamín, 3 años: esta noche se despertó con tos perruna, disfonía y estridor que se escucha en reposo. Afebril, saturación 96 %." },
  { id: "f-otitis", section: "enfermedad-actual", label: "Día 5", text: "Respira mejor y ya no necesita oxígeno, pero está irritable, con fiebre de 38,7, y se toca la oreja derecha. Membrana timpánica derecha roja y abombada." },
];

export const M181: Mission = {
  id: "m181-francesca",
  campaign: "ira",
  code: "18.1",
  dx: { pattern: "bronquiolitis|infeccion respiratoria baja|\\bira\\b|vsr|sincicial", name: "La bronquiolitis por virus sincicial respiratorio", miss: "Volvé al motivo: primer episodio de sibilancias con catarro previo en una menor de 2 años, en invierno, es una bronquiolitis." },
  title: "Francesca, 16 meses: respira rápido",
  status: "completa",
  patient: { name: "Francesca", age: 1, sex: "F", context: "Tiene 16 meses y va a la guardería. La trae la mamá.", complaint: "Respira rápido, se le hunde el pecho y come la mitad.", look: "mujer", avatar: "francesca-2" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La guardia de invierno",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Guardia de pediatría, julio. Sala de espera llena de toses. Francesca llega en brazos, respirando rápido, con la nariz tapada."),
            say("familiar", "Desde ayer está así. Toma la mitad de la mamadera."),
            say("nico", "Tiene 37,8 y ruidos en el pecho: neumonía."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Francesca? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m181-def"], mandatory: ["m181-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá a la mamá.",
          actions: [
            { id: "curso", label: "¿Cómo empezó? ¿Come? ¿Moja los pañales?", relevance: "clave", result: "“Mocos dos días, después tos y silbidos. Toma la mitad y mojó menos pañales.”", reveals: "f-curso" },
            { id: "antecedentes", label: "¿Cómo nació? ¿Tomó pecho? ¿Es la primera vez que silba? ¿Va a guardería?", relevance: "clave", result: "“Nació a las 34 semanas. Tomó pecho hasta los 2 meses. Es la primera vez. Empezó la guardería el mes pasado.”", reveals: "f-antecedentes" },
            { id: "familia", label: "¿Alguien fuma en casa? ¿Hay otros enfermos?", relevance: "clave", result: "“Yo fumo, pero en el balcón. El hermano está con tos.”", reveals: "f-familiares" },
            { id: "vacunas", label: "¿Tiene las vacunas al día?", relevance: "util", result: "“Todas, menos la de la gripe de este año.”", reveals: "f-vacunas" },
            { id: "nombre", label: "¿Por qué le pusieron Francesca?", relevance: "neutro", result: "“Por la bisabuela.” Sonríe; no aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "antecedentes", line: say("sofia", "¿Cómo nació? En un lactante, la prematurez cambia todo.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m181-sospecha"], mandatory: ["m181-sospecha"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué de la taquipnea", ladders: ["m181-p1-taquipnea"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los signos", speaker: "nico", intro: "Signos de gravedad e internación.", items: ["m181-r1-signos", "m181-r1-internar"] },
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
            { id: "vitales", label: "Frecuencias, saturación, temperatura y puntaje de Tal", relevance: "clave", result: "56 respiraciones, 160 latidos, 91 %, 37,8. Tal 8.", reveals: "f-ex-general" },
            { id: "torax", label: "Nariz, tiraje y auscultación", relevance: "clave", result: "Aleteo, tiraje, sibilancias y rales en ambos campos, mocos abundantes.", reveals: "f-ex-torax" },
            { id: "cadera", label: "Maniobra de cadera", relevance: "neutro", result: "Normal. No aporta a este cuadro." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m181-estudios", "m181-anatomia"], mandatory: ["m181-estudios", "m181-anatomia"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "El panel viral",
          lines: [say("enfermeria", "Volvió el panel viral de Francesca."), say("vega", "Sincicial positivo. A la sala de aislamiento respiratorio.")],
          reveals: ["f-virus"],
        },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y el puntaje", speaker: "sofia", intro: "Radiografía y Tal.", items: ["m181-r2-rx", "m181-r2-tal"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "El tratamiento",
      scenes: [
        { id: "e6-desafio", kind: "desafio", title: "En la sala", items: ["m181-tratamiento", "m181-sin-antibiotico"], mandatory: ["m181-tratamiento", "m181-sin-antibiotico"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Nico: ¿amoxicilina por las dudas?", debate: "m181-d1-antibiotico" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y las pautas", speaker: "nico", intro: "Alarmas y kinesioterapia.", items: ["m181-r3-alarma", "m181-r3-kinesio"] },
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
          lines: [say("vega", "Mientras Francesca duerme con su cánula: ¿por qué a ella le tocó la forma grave?"), say("sofia", "Inmunología, anatomía y un poco de salud pública.")],
        },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué del riesgo", ladders: ["m181-p2-riesgo"] },
        { id: "e8-desafio", kind: "desafio", title: "Los anticuerpos", items: ["m181-inmunidad"], mandatory: ["m181-inmunidad"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y los virus", speaker: "sofia", intro: "Evolución y virus.", items: ["m181-r4-evolucion", "m181-r4-virus"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "El hermano",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "Medianoche",
          lines: [say("familiar", "Doctora, Benjamín se despertó con una tos como de perro y le cuesta respirar."), say("vega", "Se escucha desde acá. Vamos.")],
          reveals: ["f-hermano"],
        },
        { id: "e10-desafio", kind: "desafio", title: "Laringitis y faringitis", items: ["m181-laringitis", "m181-faringitis"], mandatory: ["m181-laringitis", "m181-faringitis"] },
        { id: "e10-debate", kind: "debate", title: "Debate con Sofía: ¿placas es bacteriana?", debate: "m181-d2-placas" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y la neumonía", speaker: "nico", intro: "Bronquiolitis o neumonía, y amoxicilina.", items: ["m181-r5-neumonia", "m181-r5-amoxicilina"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La oreja",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "Día 5",
          lines: [say("enfermeria", "Francesca ya no necesita oxígeno, pero volvió la fiebre y está irritable."), say("familiar", "Se toca la oreja todo el tiempo.")],
          reveals: ["f-otitis"],
        },
        { id: "e12-desafio", kind: "desafio", title: "La oreja", items: ["m181-otitis"], mandatory: ["m181-otitis"] },
        { id: "e12-debate", kind: "debate", title: "Debate con Sofía: ¿corticoide para el alta?", debate: "m181-d3-corticoide" },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y el alta", speaker: "sofia", intro: "Criterios de alta y jarabes.", items: ["m181-r6-alta", "m181-r6-jarabes"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "La prevención",
      scenes: [
        { id: "e14-desafio", kind: "desafio", title: "El próximo invierno", items: ["m181-prevencion"], mandatory: ["m181-prevencion"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Nico: ¿alcanza con fumar en el balcón?", debate: "m181-d4-balcon" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y las vacunas", speaker: "nico", intro: "Vacunas y lactancia.", items: ["m181-r7-vacunas", "m181-r7-lactancia"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Joaquín, Camila y Florencia.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m181-o-bronquiolitis", "m181-o-gravedad", "m181-o-tratamiento", "m181-o-laringitis", "m181-o-altas", "m181-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
