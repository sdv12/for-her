import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 14.1 (Gabriel, 54 años): cirrosis alcohólica descompensada con ascitis, peritonitis bacteriana espontánea y encefalopatía. */

/* ---------------- Acto I: la guardia ---------------- */
export const M141_ACTO1: Item[] = [
  free({
    id: "m141-def",
    speaker: "vega",
    prompt: "¿Qué es la cirrosis?",
    assesses: [{ concept: "cirrosis-definicion", level: 2 }],
    model: "Es la etapa final de muchas enfermedades cronicas del higado: fibrosis difusa que rodea nodulos de regeneracion y desorganiza la arquitectura. Tiene dos consecuencias, la insuficiencia hepatocelular y la hipertension portal, y puede estar compensada o descompensada.",
    rubric: rubric([pt("fibrosis", "Fibrosis difusa.", "fibrosis"), pt("nodulos", "Nódulos de regeneración.", "nodulo"), pt("consecuencias", "Insuficiencia hepatocelular e hipertensión portal.", "hipertension portal", "insuficiencia hepat")]),
    hints: hints("¿Qué tejido reemplaza al hígado?", "Tejido fibroso.", "¿Qué forman los hepatocitos que quedan?", "Nódulos de regeneración."),
    explanation: "Fibrosis más nódulos: esa es la definición histológica que pide la mesa.",
    difficulty: 1,
    citations: [ref("robbins-cirrosis")],
  }),
  free({
    id: "m141-sospecha",
    speaker: "nico",
    prompt: "Gabriel toma un litro de vino por día hace 20 años. Viene porque la panza le creció en un mes; tiene arañitas rojas en el pecho, las palmas coloradas y los ojos amarillos. ¿Qué pensás?",
    assesses: [{ concept: "cirrosis-semiologia", level: 4 }],
    model: "Pienso en una cirrosis alcoholica descompensada con ascitis. Las aranas vasculares y el eritema palmar son estigmas de hepatopatia cronica por exceso de estrogenos, la ictericia muestra falla hepatocelular y la panza que crece es ascitis por hipertension portal.",
    rubric: rubric(
      [pt("cirrosis", "Cirrosis descompensada.", "cirrosis"), pt("ascitis", "Ascitis.", "ascitis"), pt("estigmas", "Estigmas de hepatopatía crónica.", "aranas", "eritema palmar", "estigma")],
      [pt("estrogenos", "Por exceso de estrógenos.", "estrogeno")],
    ),
    hints: hints("¿Qué órgano daña el alcohol durante años?", "El hígado.", "¿Qué es la panza que crece?", "Líquido: ascitis."),
    explanation: "Los estigmas cuentan que la enfermedad es crónica aunque la consulta sea nueva.",
    difficulty: 2,
    citations: [ref("argente-cirrosis")],
  }),
  chain({
    id: "m141-cadena-ascitis",
    prompt: "¿Por qué se le llenó la panza de líquido? Armá la cadena.",
    assesses: [{ concept: "cirrosis-ascitis", level: 3 }],
    start: "Hígado cirrótico con hipertensión portal",
    end: "Líquido en el peritoneo (ascitis)",
    links: [
      { id: "vasodilatacion", label: "Vasodilatación esplácnica por óxido nítrico" },
      { id: "volumen", label: "Baja el volumen arterial efectivo" },
      { id: "raa", label: "Se activan renina-angiotensina-aldosterona, simpático y vasopresina" },
      { id: "retencion", label: "El riñón retiene sodio y agua" },
    ],
    traps: [{ id: "agua", label: "Se le llenó porque toma mucho líquido", why: "El problema es que el riñón retiene sodio por la vasodilatación, no cuánto toma." }],
    hints: hints("¿Qué hacen los vasos del intestino?", "Se dilatan.", "¿Qué interpreta el riñón?", "Que falta volumen."),
    explanation: "Paradoja de la ascitis: el cuerpo tiene agua de más y el riñón cree que le falta.",
    difficulty: 3,
    citations: [ref("easl-cirrosis"), ref("guyton-cirrosis")],
  }),
];

export const M141_RONDA1: Item[] = [
  connect({
    id: "m141-r1-signos",
    speaker: "nico",
    prompt: "Uní cada signo con su mecanismo.",
    assesses: [{ concept: "cirrosis-semiologia", level: 2 }],
    left: [
      { id: "aranas", label: "Arañas vasculares y ginecomastia" },
      { id: "medusa", label: "Venas dilatadas alrededor del ombligo" },
      { id: "asterixis", label: "Aleteo de las manos (asterixis)" },
      { id: "matidez", label: "Matidez que se desplaza al cambiar de posición" },
    ],
    right: [
      { id: "estrogenos", label: "Exceso de estrógenos que el hígado no degrada" },
      { id: "portal", label: "Colaterales por hipertensión portal" },
      { id: "encefalopatia", label: "Encefalopatía hepática" },
      { id: "ascitis", label: "Líquido libre en el peritoneo" },
    ],
    pairs: [
      ["aranas", "estrogenos"],
      ["medusa", "portal"],
      ["asterixis", "encefalopatia"],
      ["matidez", "ascitis"],
    ],
    hints: hints("¿Qué hormona no se degrada?", "Los estrógenos.", "¿Qué buscan las venas umbilicales?", "Un camino alternativo."),
    explanation: "Cada estigma tiene un mecanismo: insuficiencia o hipertensión portal.",
    difficulty: 1,
    citations: [ref("argente-cirrosis")],
  }),
  choice({
    id: "m141-r1-causas",
    speaker: "nico",
    prompt: "¿Qué causas de cirrosis buscás aunque Gabriel tome alcohol? Marcá todas.",
    assesses: [{ concept: "cirrosis-causas", level: 3 }],
    multiple: true,
    options: [
      opt("hbv", "Hepatitis B", true, "Puede sumarse al alcohol."),
      opt("hcv", "Hepatitis C", true, "Frecuente y hoy curable."),
      opt("metabolica", "Hígado graso metabólico por obesidad y diabetes", true, "Cada vez más frecuente."),
      opt("hemocromatosis", "Hemocromatosis", true, "Con ferritina y saturación de transferrina."),
      opt("hepatitis-a", "Hepatitis A", false, "Es aguda; no cronifica."),
    ],
    hints: hints("¿Qué hepatitis virales cronifican?", "La B y la C.", "¿Cuál nunca da cirrosis?", "La hepatitis A."),
    explanation: "Dos causas pueden sumarse: se buscan siempre.",
    difficulty: 2,
    citations: [ref("harrison-cirrosis")],
  }),
];

/* ---------------- Acto II: los estudios ---------------- */
export const M141_ACTO2: Item[] = [
  decision({
    id: "m141-estudios",
    speaker: "sofia",
    prompt: "¿Qué pedís en la guardia?",
    assesses: [{ concept: "cirrosis-paracentesis", level: 3 }],
    options: [
      { id: "paracentesis", label: "Paracentesis diagnóstica", relevance: "clave", why: "Toda ascitis nueva se punza: causa e infección." },
      { id: "lab", label: "Hemograma, hepatograma, albúmina, RIN, función renal e ionograma", relevance: "clave", why: "Función de síntesis, riñón y sodio." },
      { id: "eco", label: "Ecografía abdominal con Doppler", relevance: "clave", why: "Hígado, bazo, porta y lesiones focales." },
      { id: "serologias", label: "Serologías de hepatitis B y C", relevance: "util", why: "Otras causas que se pueden sumar." },
      { id: "biopsia", label: "Biopsia hepática de entrada", relevance: "innecesario", why: "La clínica y las imágenes alcanzan; con ascitis y RIN alto es riesgosa." },
    ],
    hints: hints("¿Qué estudio es obligatorio en una ascitis nueva?", "La paracentesis.", "¿Qué mide la síntesis hepática?", "Albúmina y RIN."),
    explanation: "Punzar es parte del examen físico del cirrótico con ascitis.",
    difficulty: 2,
    citations: [ref("easl-cirrosis")],
  }),
  free({
    id: "m141-liquido",
    speaker: "vega",
    prompt: "¿Qué le pedís al líquido ascítico y para qué?",
    assesses: [{ concept: "cirrosis-paracentesis", level: 3 }],
    model: "Recuento de celulas con neutrofilos, para buscar una peritonitis bacteriana espontanea; albumina, para calcular el gradiente con la del suero, que si es de 1,1 o mas indica hipertension portal; proteinas totales; y cultivo inoculado en frascos de hemocultivo.",
    rubric: rubric([
      pt("neutrofilos", "Neutrófilos: buscar peritonitis.", "neutrofil", "peritonitis"),
      pt("gradiente", "Gradiente de albúmina suero-ascitis.", "gradiente", "1,1"),
      pt("cultivo", "Cultivo en frascos de hemocultivo.", "cultivo", "hemocultivo"),
    ], [pt("proteinas", "Proteínas totales.", "proteinas")]),
    hints: hints("¿Qué célula define la infección?", "El neutrófilo.", "¿Qué se compara con el suero?", "La albúmina."),
    explanation: "Gradiente para la causa, neutrófilos para la infección.",
    difficulty: 2,
    citations: [ref("easl-cirrosis")],
  }),
];

export const M141_RONDA2: Item[] = [
  tf({
    id: "m141-r2-gasa",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Un gradiente de albúmina suero-ascitis de 1,9 g/dl indica que la ascitis es por hipertensión portal.",
    answer: true,
    assesses: [{ concept: "cirrosis-ascitis", level: 3 }],
    model: "Verdadero. Un gradiente de 1,1 g/dl o mas indica hipertension portal, como en la cirrosis o la insuficiencia cardiaca. Si es menor de 1,1 se piensa en causas peritoneales, como tuberculosis o carcinomatosis.",
    rubric: rubric([pt("corte", "Corte de 1,1.", "1,1"), pt("portal", "Hipertensión portal.", "hipertension portal")], [pt("bajo", "Menor: causas peritoneales.", "tuberculosis", "carcinomatosis", "peritoneal")]),
    hints: hints("¿Cuál es el punto de corte?", "1,1 g/dl.", "¿Y si fuera bajo?", "Causa peritoneal."),
    explanation: "El gradiente reemplazó a la vieja división trasudado y exudado.",
    difficulty: 2,
    citations: [ref("easl-cirrosis")],
  }),
  choice({
    id: "m141-r2-child",
    speaker: "sofia",
    prompt: "¿Qué datos usa la clasificación de Child-Pugh? Marcá todos.",
    assesses: [{ concept: "cirrosis-pronostico", level: 2 }],
    multiple: true,
    options: [
      opt("bilirrubina", "Bilirrubina", true, "Excreción."),
      opt("albumina", "Albúmina", true, "Síntesis."),
      opt("rin", "RIN o tiempo de protrombina", true, "Síntesis de factores."),
      opt("clinica", "Ascitis y encefalopatía", true, "Datos clínicos."),
      opt("transaminasas", "Transaminasas", false, "Miden daño del hepatocito, no la función."),
    ],
    hints: hints("¿Cuántos datos son?", "Cinco.", "¿Las transaminasas miden función?", "No, miden daño."),
    explanation: "Un cirrótico avanzado puede tener transaminasas casi normales.",
    difficulty: 2,
    citations: [ref("harrison-cirrosis")],
  }),
];

/* ---------------- Acto III: la infección ---------------- */
export const M141_ACTO3: Item[] = [
  decision({
    id: "m141-pbe",
    speaker: "vega",
    prompt: "Líquido ascítico: 420 neutrófilos por mm³. Gabriel está afebril, con creatinina 1,0. ¿Qué hacés?",
    assesses: [{ concept: "cirrosis-pbe", level: 4 }],
    options: [
      { id: "ceftriaxona", label: "Cefalosporina de tercera generación intravenosa", relevance: "clave", why: "Cubre los bacilos gramnegativos que la causan." },
      { id: "albumina", label: "Albúmina intravenosa", relevance: "clave", why: "Reduce la falla renal y la mortalidad." },
      { id: "diureticos", label: "Suspender o revisar los diuréticos y controlar la función renal", relevance: "util", why: "Previene el síndrome hepatorrenal." },
      { id: "cirugia", label: "Laparotomía exploradora", relevance: "innecesario", why: "No hay foco quirúrgico; se trata con antibiótico." },
      { id: "gentamicina", label: "Gentamicina", relevance: "riesgoso", why: "Nefrotóxica en un paciente con riesgo de falla renal." },
    ],
    hints: hints("¿Cuál es el corte de neutrófilos?", "250 por mm³.", "¿Qué le protege el riñón?", "La albúmina."),
    explanation: "Antibiótico y albúmina: la combinación que cambió la mortalidad de la PBE.",
    difficulty: 3,
    citations: [ref("easl-cirrosis")],
    verify: ["Antibiótico empírico según la epidemiología local."],
  }),
  free({
    id: "m141-albumina",
    speaker: "sofia",
    prompt: "¿Por qué le das albúmina si lo que tiene es una infección?",
    assesses: [{ concept: "cirrosis-pbe", level: 4 }],
    model: "Porque la infeccion empeora la vasodilatacion y baja todavia mas el volumen arterial efectivo; el rinon se vasocontrae y puede caer en un sindrome hepatorrenal. La albumina expande el volumen y reduce la falla renal y la mortalidad.",
    rubric: rubric([
      pt("volumen", "Expande el volumen arterial efectivo.", "volumen"),
      pt("renal", "Previene la falla renal o el hepatorrenal.", "renal", "hepatorrenal"),
      pt("mortalidad", "Reduce la mortalidad.", "mortalidad"),
    ]),
    hints: hints("¿Qué órgano sufre en la PBE?", "El riñón.", "¿Qué le falta al riñón?", "Volumen efectivo."),
    explanation: "En la PBE el paciente no muere de la infección sino de la falla renal.",
    difficulty: 3,
    citations: [ref("easl-cirrosis")],
  }),
];

export const M141_RONDA3: Item[] = [
  choice({
    id: "m141-r3-presentacion",
    speaker: "nico",
    prompt: "¿Cómo puede presentarse una peritonitis bacteriana espontánea? Marcá todas.",
    assesses: [{ concept: "cirrosis-pbe", level: 3 }],
    multiple: true,
    options: [
      opt("fiebre", "Fiebre y dolor abdominal", true, "La forma clásica."),
      opt("encefalopatia", "Solo confusión (encefalopatía)", true, "Puede ser el único signo."),
      opt("renal", "Solo empeoramiento de la función renal", true, "También puede ser silente."),
      opt("asintomatica", "Sin síntomas, en una paracentesis de rutina", true, "Por eso se punza al internar."),
      opt("defensa", "Siempre con abdomen en tabla", false, "Eso orienta a una peritonitis secundaria quirúrgica."),
    ],
    hints: hints("¿Siempre da fiebre?", "No, puede faltar.", "¿Qué otro órgano avisa?", "El cerebro o el riñón."),
    explanation: "Todo cirrótico con ascitis que empeora se punza.",
    difficulty: 2,
    citations: [ref("easl-cirrosis")],
  }),
  tf({
    id: "m141-r3-germenes",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La peritonitis bacteriana espontánea suele deberse a un solo germen, casi siempre un bacilo gramnegativo intestinal.",
    answer: true,
    assesses: [{ concept: "cirrosis-pbe", level: 2 }],
    model: "Verdadero. Se produce por traslocacion bacteriana desde el intestino, asi que suele ser monomicrobiana y por gramnegativos como Escherichia coli o Klebsiella. Si el cultivo es polimicrobiano, se sospecha una peritonitis secundaria por perforacion.",
    rubric: rubric([pt("traslocacion", "Traslocación bacteriana.", "traslocacion"), pt("gramnegativos", "Gramnegativos como E. coli.", "gramnegativ", "coli", "klebsiella")], [pt("secundaria", "Polimicrobiana: pensar en secundaria.", "secundaria", "perforacion")]),
    hints: hints("¿De dónde vienen las bacterias?", "Del intestino.", "¿Qué indica varios gérmenes?", "Una perforación."),
    explanation: "Monomicrobiana es espontánea; polimicrobiana es secundaria hasta demostrar lo contrario.",
    difficulty: 2,
    citations: [ref("harrison-cirrosis")],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M141_ACTO4: Item[] = [
  chain({
    id: "m141-cadena-plaquetas",
    prompt: "¿Por qué Gabriel tiene 85.000 plaquetas? Armá la cadena.",
    assesses: [{ concept: "cirrosis-portal", level: 4 }],
    start: "Fibrosis y nódulos en el hígado",
    end: "Plaquetas bajas",
    links: [
      { id: "resistencia", label: "Aumenta la resistencia al flujo portal" },
      { id: "presion", label: "Sube la presión en la vena porta y la esplénica" },
      { id: "bazo", label: "El bazo se congestiona y crece" },
      { id: "secuestro", label: "El bazo agrandado secuestra plaquetas" },
    ],
    traps: [{ id: "medula", label: "El alcohol destruyó la médula ósea para siempre", why: "El alcohol puede deprimir la médula, pero la causa principal en la cirrosis es el secuestro esplénico (y menos trombopoyetina)." }],
    hints: hints("¿Qué órgano está grande en la ecografía?", "El bazo.", "¿Qué hace un bazo grande?", "Secuestra células."),
    explanation: "Plaquetas bajas en un bebedor: pensá en hipertensión portal.",
    difficulty: 3,
    citations: [ref("harrison-cirrosis")],
  }),
  free({
    id: "m141-ito",
    speaker: "vega",
    prompt: "¿Qué células producen la fibrosis y dónde están?",
    assesses: [{ concept: "cirrosis-histologia", level: 3 }],
    model: "Las celulas estrelladas de Ito, que estan en el espacio de Disse, entre el hepatocito y el sinusoide. Normalmente guardan vitamina A; con la lesion se activan, se transforman en miofibroblastos y depositan colageno. Los sinusoides pierden sus fenestras y aumenta la resistencia.",
    rubric: rubric([
      pt("ito", "Células estrelladas de Ito.", "ito", "estrellad"),
      pt("disse", "Espacio de Disse.", "disse"),
      pt("miofibroblastos", "Se activan y depositan colágeno.", "miofibroblasto", "colageno"),
    ], [pt("vitamina", "Guardan vitamina A.", "vitamina a")]),
    hints: hints("¿Qué guardan en reposo?", "Vitamina A.", "¿En qué espacio viven?", "El de Disse."),
    explanation: "De Histología a Patología: la célula de Ito es la protagonista.",
    difficulty: 3,
    citations: [ref("robbins-cirrosis")],
  }),
];

export const M141_RONDA4: Item[] = [
  order({
    id: "m141-r4-alcohol",
    speaker: "sofia",
    prompt: "Ordená cómo progresa la hepatopatía alcohólica.",
    assesses: [{ concept: "cirrosis-histologia", level: 2 }],
    steps: [
      { id: "esteatosis", label: "Esteatosis (hígado graso), reversible" },
      { id: "hepatitis", label: "Hepatitis alcohólica: balonización, cuerpos de Mallory-Denk y neutrófilos" },
      { id: "fibrosis", label: "Fibrosis perivenular y pericelular" },
      { id: "cirrosis", label: "Cirrosis micronodular" },
    ],
    hints: hints("¿Qué aparece primero?", "La grasa.", "¿Qué es irreversible?", "La cirrosis."),
    explanation: "Dejar el alcohol en la etapa de esteatosis la revierte.",
    difficulty: 1,
    citations: [ref("robbins-cirrosis")],
  }),
  connect({
    id: "m141-r4-colaterales",
    speaker: "sofia",
    prompt: "Uní cada comunicación portosistémica con lo que produce.",
    assesses: [{ concept: "cirrosis-portal", level: 3 }],
    left: [
      { id: "gastrica", label: "Vena gástrica izquierda con venas esofágicas" },
      { id: "paraumbilicales", label: "Venas paraumbilicales con las de la pared abdominal" },
      { id: "rectales", label: "Vena rectal superior con las rectales media e inferior" },
      { id: "esplenica", label: "Vena esplénica con presión alta" },
    ],
    right: [
      { id: "varices", label: "Várices esofágicas" },
      { id: "medusa", label: "Cabeza de medusa" },
      { id: "anorrectales", label: "Várices anorrectales" },
      { id: "esplenomegalia", label: "Esplenomegalia" },
    ],
    pairs: [
      ["gastrica", "varices"],
      ["paraumbilicales", "medusa"],
      ["rectales", "anorrectales"],
      ["esplenica", "esplenomegalia"],
    ],
    hints: hints("¿Qué vena drena el esófago abdominal al sistema porta?", "La gástrica izquierda.", "¿Qué vena recanaliza el ligamento redondo?", "Las paraumbilicales."),
    explanation: "Anatomía que la mesa pide: dónde se encuentran porta y cava.",
    difficulty: 2,
    citations: [ref("harrison-cirrosis")],
  }),
];

/* ---------------- Acto V: la confusión ---------------- */
export const M141_ACTO5: Item[] = [
  decision({
    id: "m141-encefalopatia",
    speaker: "vega",
    prompt: "Tercer día: Gabriel está somnoliento, desorientado y con asterixis. No mueve el intestino hace tres días y anoche pidió clonazepam para dormir. ¿Qué hacés?",
    assesses: [{ concept: "cirrosis-encefalopatia", level: 4 }],
    options: [
      { id: "desencadenante", label: "Buscar desencadenantes: infección, sangrado, potasio, glucemia", relevance: "clave", why: "Casi siempre hay uno." },
      { id: "lactulosa", label: "Lactulosa hasta lograr 2 o 3 deposiciones blandas por día", relevance: "clave", why: "Acidifica el colon y elimina amoníaco." },
      { id: "benzo", label: "Suspender el clonazepam", relevance: "clave", why: "Las benzodiacepinas precipitan la encefalopatía." },
      { id: "proteinas", label: "Dieta sin proteínas", relevance: "riesgoso", why: "Empeora la desnutrición y no mejora la encefalopatía." },
      { id: "haloperidol", label: "Haloperidol para que duerma", relevance: "riesgoso", why: "Sedar enmascara y empeora el cuadro." },
    ],
    hints: hints("¿Qué recibió anoche?", "Un sedante.", "¿Qué pasa con su intestino?", "Está constipado."),
    explanation: "Encefalopatía: desencadenante y lactulosa.",
    difficulty: 3,
    citations: [ref("easl-cirrosis")],
  }),
  free({
    id: "m141-amoniaco",
    speaker: "sofia",
    prompt: "¿Por qué el amoníaco se acumula en la cirrosis y cómo actúa la lactulosa?",
    assesses: [{ concept: "cirrosis-encefalopatia", level: 4 }],
    model: "Las bacterias del colon producen amoniaco, que normalmente el higado transforma en urea. En la cirrosis hay menos hepatocitos y la sangre portal se desvia por colaterales, asi que el amoniaco llega al cerebro. La lactulosa la fermentan las bacterias: acidifica el colon, convierte el amoniaco en amonio que no se absorbe y acelera el transito.",
    rubric: rubric([
      pt("urea", "El hígado lo transforma en urea.", "urea"),
      pt("shunt", "Menos hepatocitos y colaterales.", "colateral", "desvia", "shunt"),
      pt("lactulosa", "La lactulosa acidifica y lo atrapa como amonio.", "acidifica", "amonio"),
    ]),
    hints: hints("¿En qué lo convierte el hígado sano?", "En urea.", "¿Qué le hace la lactulosa al pH del colon?", "Lo baja."),
    explanation: "Del ciclo de la urea de Bioquímica a la cama del paciente.",
    difficulty: 3,
    citations: [ref("guyton-cirrosis"), ref("goodman-cirrosis")],
  }),
];

export const M141_RONDA5: Item[] = [
  choice({
    id: "m141-r5-desencadenantes",
    speaker: "nico",
    prompt: "¿Qué puede desencadenar una encefalopatía hepática? Marcá todas.",
    assesses: [{ concept: "cirrosis-encefalopatia", level: 3 }],
    multiple: true,
    options: [
      opt("infeccion", "Infecciones, como la PBE", true, "La causa más común."),
      opt("sangrado", "Sangrado digestivo", true, "La sangre es una carga de proteínas en el intestino."),
      opt("constipacion", "Constipación", true, "Más tiempo para producir amoníaco."),
      opt("hipokalemia", "Hipokalemia por diuréticos", true, "Aumenta la producción renal de amoníaco."),
      opt("lactulosa", "Tomar la lactulosa como está indicada", false, "Es el tratamiento."),
    ],
    hints: hints("¿Qué aporta proteínas al intestino?", "La sangre.", "¿Qué ion bajan los diuréticos?", "El potasio."),
    explanation: "Primero el desencadenante, después la lactulosa.",
    difficulty: 2,
    citations: [ref("easl-cirrosis")],
  }),
  tf({
    id: "m141-r5-rifaximina",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La rifaximina se agrega a la lactulosa para prevenir nuevos episodios de encefalopatía.",
    answer: true,
    assesses: [{ concept: "cirrosis-encefalopatia", level: 2 }],
    model: "Verdadero. Es un antibiotico que casi no se absorbe y reduce las bacterias del colon que producen amoniaco. Se agrega a la lactulosa cuando hay recurrencias.",
    rubric: rubric([pt("absorbe", "No se absorbe.", "absorbe"), pt("bacterias", "Reduce las bacterias productoras de amoníaco.", "bacteria", "amoniaco")], [pt("recurrencia", "Para las recurrencias.", "recurrencia")]),
    hints: hints("¿Qué tipo de fármaco es?", "Un antibiótico.", "¿Dónde actúa?", "En la luz del intestino."),
    explanation: "Lactulosa primero, rifaximina para que no vuelva.",
    difficulty: 2,
    citations: [ref("goodman-cirrosis")],
  }),
];

/* ---------------- Acto VI: las várices y la ascitis ---------------- */
export const M141_ACTO6: Item[] = [
  free({
    id: "m141-diureticos",
    speaker: "sofia",
    prompt: "Ya sin infección ni encefalopatía. ¿Cómo tratás la ascitis de Gabriel?",
    assesses: [{ concept: "cirrosis-tratamiento-ascitis", level: 4 }],
    model: "Sal moderada en la dieta, sin dejarla en cero, y espironolactona como base, a la que se suma furosemida en proporcion de 100 a 40. Controlo el peso, el sodio, el potasio y la creatinina. Si la ascitis esta a tension, paracentesis evacuadora con albumina cuando saco mas de 5 litros. Nada de AINE.",
    rubric: rubric([
      pt("sal", "Sal moderada.", "sal"),
      pt("espironolactona", "Espironolactona más furosemida.", "espironolactona"),
      pt("controles", "Controles de peso, sodio, potasio y creatinina.", "peso", "potasio", "creatinina"),
    ], [pt("evacuadora", "Paracentesis evacuadora con albúmina.", "evacuadora", "albumina")]),
    hints: hints("¿Qué hormona está alta en la ascitis?", "La aldosterona.", "¿Qué diurético la bloquea?", "La espironolactona."),
    explanation: "En la ascitis manda la aldosterona: por eso la base es la espironolactona.",
    difficulty: 3,
    citations: [ref("easl-cirrosis"), ref("goodman-cirrosis")],
    verify: ["Dosis vigentes."],
  }),
  free({
    id: "m141-varices",
    speaker: "vega",
    prompt: "La endoscopia muestra várices esofágicas grandes que nunca sangraron. ¿Qué hacés?",
    assesses: [{ concept: "cirrosis-varices", level: 4 }],
    model: "Profilaxis primaria del sangrado: un betabloqueante no selectivo, propranolol o carvedilol, que baja el flujo esplacnico y la presion portal, o ligadura endoscopica si no lo tolera. No se usan betabloqueantes selectivos como el atenolol.",
    rubric: rubric([
      pt("profilaxis", "Profilaxis primaria.", "profilaxis", "prevenir"),
      pt("betabloqueante", "Betabloqueante no selectivo.", "propranolol", "carvedilol", "no selectivo"),
      pt("ligadura", "O ligadura endoscópica.", "ligadura"),
    ]),
    hints: hints("¿Por qué no selectivo?", "Porque el bloqueo beta 2 deja actuar la vasoconstricción esplácnica.", "¿Y si no lo tolera?", "Ligadura."),
    explanation: "Las várices grandes sangran con una mortalidad alta: se previene.",
    difficulty: 3,
    citations: [ref("easl-cirrosis")],
  }),
];

export const M141_RONDA6: Item[] = [
  choice({
    id: "m141-r6-hemorragia",
    speaker: "sofia",
    prompt: "Si Gabriel vomitara sangre por las várices, ¿qué harías? Marcá todas.",
    assesses: [{ concept: "cirrosis-varices", level: 4 }],
    multiple: true,
    options: [
      opt("vasoactivo", "Terlipresina u octreotide intravenoso", true, "Bajan la presión portal."),
      opt("antibiotico", "Ceftriaxona profiláctica", true, "Reduce infecciones y resangrado."),
      opt("endoscopia", "Endoscopia con ligadura dentro de las 12 horas", true, "Trata el punto sangrante."),
      opt("restrictiva", "Transfusión restrictiva", true, "Transfundir de más sube la presión portal."),
      opt("liberal", "Transfundir hasta hemoglobina de 12", false, "Aumenta el resangrado y la mortalidad."),
    ],
    hints: hints("¿Transfundir mucho es mejor?", "No, sube la presión portal.", "¿Qué antibiótico se agrega?", "Ceftriaxona."),
    explanation: "Vasoactivo, antibiótico, endoscopia: los tres pilares.",
    difficulty: 3,
    citations: [ref("easl-cirrosis")],
    verify: ["Tiempos y fármacos vigentes."],
  }),
  tf({
    id: "m141-r6-sal",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Al cirrótico con ascitis hay que indicarle una dieta totalmente sin sal.",
    answer: false,
    assesses: [{ concept: "cirrosis-tratamiento-ascitis", level: 2 }],
    model: "Falso. Se indica una restriccion moderada de sal. Una dieta sin sal es tan poco sabrosa que el paciente come menos y empeora la desnutricion, que ya es un problema en la cirrosis.",
    rubric: rubric([pt("moderada", "Restricción moderada.", "moderada"), pt("desnutricion", "Sin sal empeora la desnutrición.", "desnutricion", "come menos")]),
    hints: hints("¿Qué pasa si la comida no tiene gusto?", "Come menos.", "¿Qué problema nutricional tiene?", "Desnutrición."),
    explanation: "Moderar, no prohibir.",
    difficulty: 2,
    citations: [ref("easl-cirrosis")],
  }),
];

/* ---------------- Acto VII: el alta ---------------- */
export const M141_ACTO7: Item[] = [
  free({
    id: "m141-seguimiento",
    speaker: "sofia",
    prompt: "Gabriel se va de alta. ¿Qué seguimiento le armás?",
    assesses: [{ concept: "cirrosis-seguimiento", level: 4 }],
    model: "Abstinencia total de alcohol con apoyo de salud mental y grupos, que es lo que mas cambia el pronostico. Ecografia cada 6 meses para detectar un carcinoma hepatocelular, el betabloqueante por las varices, diureticos con control de laboratorio, vacunas contra hepatitis A y B, neumococo y gripe, buena nutricion y derivacion para evaluar trasplante.",
    rubric: rubric([
      pt("alcohol", "Abstinencia de alcohol con apoyo.", "alcohol", "abstinencia"),
      pt("ecografia", "Ecografía cada 6 meses por hepatocarcinoma.", "ecografia", "hepatocelular", "6 meses"),
      pt("vacunas", "Vacunas.", "vacuna"),
    ], [pt("trasplante", "Evaluar trasplante.", "trasplante")]),
    hints: hints("¿Qué cambia más el pronóstico?", "Dejar el alcohol.", "¿Qué cáncer se busca?", "El hepatocarcinoma."),
    explanation: "El alta del cirrótico es un plan de largo plazo.",
    difficulty: 3,
    citations: [ref("easl-cirrosis")],
  }),
];

export const M141_RONDA7: Item[] = [
  choice({
    id: "m141-r7-hepatorrenal",
    speaker: "nico",
    prompt: "¿Qué caracteriza al síndrome hepatorrenal? Marcá todas.",
    assesses: [{ concept: "cirrosis-ascitis", level: 4 }],
    multiple: true,
    options: [
      opt("funcional", "Falla renal funcional por vasoconstricción renal intensa", true, "El riñón es estructuralmente normal."),
      opt("sodio", "Sodio urinario muy bajo", true, "El riñón retiene todo."),
      opt("albumina", "No mejora con la expansión con albúmina", true, "Es un criterio diagnóstico."),
      opt("tratamiento", "Se trata con vasoconstrictores (terlipresina) y albúmina", true, "Y el tratamiento definitivo es el trasplante."),
      opt("cilindros", "Muchos cilindros granulosos y proteinuria alta", false, "Eso sugiere lesión renal estructural."),
    ],
    hints: hints("¿El riñón está dañado?", "No: está vasocontraído.", "¿Qué no lo corrige?", "La albúmina sola."),
    explanation: "El riñón trasplantado a otro paciente funciona: es funcional.",
    difficulty: 4,
    citations: [ref("easl-cirrosis")],
  }),
  tf({
    id: "m141-r7-alcohol",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si Gabriel ya tiene cirrosis, dejar el alcohol no cambia nada.",
    answer: false,
    assesses: [{ concept: "cirrosis-seguimiento", level: 3 }],
    model: "Falso. La abstinencia mejora la sobrevida, puede recompensar la cirrosis y reducir la hipertension portal y la ascitis, y es requisito para el trasplante. Es la intervencion que mas cambia el pronostico.",
    rubric: rubric([pt("sobrevida", "Mejora la sobrevida.", "sobrevida", "pronostico"), pt("recompensa", "Puede recompensar.", "recompens", "mejora")], [pt("trasplante", "Requisito para el trasplante.", "trasplante")]),
    hints: hints("¿Puede mejorar un cirrótico?", "Sí, si deja el alcohol.", "¿Qué le piden para el trasplante?", "Abstinencia."),
    explanation: "Nunca es tarde para dejar de tomar.",
    difficulty: 2,
    citations: [ref("harrison-cirrosis")],
  }),
];

/* ---------------- Acto VIII: la mesa ---------------- */
const mesa = (id: string, prompt: string, concept: string, model: string, must: ReturnType<typeof pt>[], cite: string) =>
  free({
    id,
    speaker: "vega",
    prompt,
    long: true,
    assesses: [{ concept, level: 5 }],
    model,
    rubric: rubric(must),
    hints: hints("Ordená la respuesta.", "Definición primero.", "Después el mecanismo.", "Cerrá con la conducta."),
    explanation: "Respuesta de oral: definición, mecanismo, consecuencia y conducta.",
    difficulty: 4,
    citations: [ref(cite)],
  });

export const M141_MESA: Item[] = [
  mesa("m141-o-portal", "Explicame la hipertensión portal y sus consecuencias.", "cirrosis-portal",
    "Es el aumento de la presion en la vena porta. En la cirrosis sube la resistencia intrahepatica por la fibrosis y aumenta el flujo esplacnico por vasodilatacion con oxido nitrico. La sangre busca colaterales portosistemicas: varices esofagicas, cabeza de medusa y varices rectales. Da esplenomegalia con plaquetas bajas, ascitis y favorece la encefalopatia.",
    [pt("resistencia", "Resistencia intrahepática.", "resistencia"), pt("vasodilatacion", "Vasodilatación esplácnica.", "vasodilatacion"), pt("colaterales", "Colaterales y várices.", "colateral", "varices"), pt("consecuencias", "Esplenomegalia y ascitis.", "esplenomegalia", "ascitis")], "harrison-cirrosis"),
  mesa("m141-o-ascitis", "¿Cómo estudiás y tratás una ascitis en un cirrótico?", "cirrosis-tratamiento-ascitis",
    "Paracentesis diagnostica con neutrofilos, albumina para el gradiente y cultivo. Un gradiente de 1,1 o mas indica hipertension portal. Tratamiento: sal moderada, espironolactona con furosemida y control de peso, sodio, potasio y creatinina; si esta a tension, paracentesis evacuadora con albumina. Se evitan los AINE.",
    [pt("paracentesis", "Paracentesis.", "paracentesis"), pt("gradiente", "Gradiente.", "gradiente"), pt("diureticos", "Espironolactona y furosemida.", "espironolactona"), pt("aine", "Evitar AINE.", "aine")], "easl-cirrosis"),
  mesa("m141-o-pbe", "Hablame de la peritonitis bacteriana espontánea.", "cirrosis-pbe",
    "Es la infeccion del liquido ascitico sin foco quirurgico, por traslocacion de bacterias intestinales, sobre todo gramnegativos. Puede no dar fiebre ni dolor. Se diagnostica con 250 o mas neutrofilos por mm3. Se trata con una cefalosporina de tercera generacion y albumina, que reduce la falla renal y la mortalidad.",
    [pt("traslocacion", "Traslocación bacteriana.", "traslocacion"), pt("250", "250 neutrófilos.", "250"), pt("cefalosporina", "Cefalosporina de tercera.", "cefalosporina", "ceftriaxona", "cefotaxima"), pt("albumina", "Albúmina.", "albumina")], "easl-cirrosis"),
  mesa("m141-o-encefalopatia", "¿Qué es la encefalopatía hepática y cómo la tratás?", "cirrosis-encefalopatia",
    "Es una disfuncion cerebral por toxinas intestinales, sobre todo el amoniaco, que llegan al cerebro sin que el higado las elimine por falla hepatocelular y colaterales. Va de alteraciones del sueno a la confusion, la asterixis y el coma. Busco el desencadenante, como infeccion, sangrado, constipacion, hipokalemia o sedantes, e indico lactulosa; rifaximina para prevenir recurrencias. No restrinjo proteinas.",
    [pt("amoniaco", "Amoníaco.", "amoniaco"), pt("desencadenante", "Desencadenante.", "desencadenante"), pt("lactulosa", "Lactulosa.", "lactulosa"), pt("proteinas", "No restringir proteínas.", "proteinas")], "easl-cirrosis"),
  mesa("m141-o-varices", "¿Cómo manejás una hemorragia por várices esofágicas?", "cirrosis-varices",
    "Es una emergencia. Dos accesos venosos, transfusion restrictiva, un vasoactivo como terlipresina u octreotide, ceftriaxona profilactica y endoscopia con ligadura en las primeras 12 horas. Despues, profilaxis secundaria con betabloqueante no selectivo y ligadura.",
    [pt("restrictiva", "Transfusión restrictiva.", "restrictiva"), pt("vasoactivo", "Vasoactivo.", "terlipresina", "octreotide"), pt("antibiotico", "Ceftriaxona.", "ceftriaxona", "antibiotico"), pt("ligadura", "Ligadura endoscópica.", "ligadura")], "easl-cirrosis"),
  mesa("m141-o-integracion", "Integrá: ¿qué une a Gabriel con Ramón y con Patricia?", "cirrosis-ascitis",
    "Ramon y Gabriel retienen sodio y agua porque el rinon percibe poco volumen arterial efectivo, por bajo gasto en uno y por vasodilatacion esplacnica en el otro, y en los dos se activa la aldosterona; los dos pueden tener ascitis con gradiente de 1,1 o mas, pero en la cardiaca las proteinas del liquido son altas. A los dos los descompensan los AINE. Con Patricia lo une la anemia: el cirrotico puede tenerla ferropenica por sangrado de varices o macrocitica por el alcohol.",
    [pt("volumen", "Volumen arterial efectivo bajo y aldosterona.", "volumen", "aldosterona"), pt("gradiente", "Ascitis con gradiente alto en ambos.", "gradiente"), pt("aine", "Los AINE descompensan a los dos.", "aine"), pt("anemia", "Anemia del cirrótico.", "anemia")], "harrison-cirrosis"),
];
