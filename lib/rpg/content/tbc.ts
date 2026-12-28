import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de tuberculosis. Esquemas, duraciones, dosis y algoritmos diagnósticos según la guía nacional en "verificar".
 */

export const FARMACOS_TBC: Record<string, Farmaco> = {
  isoniazida: {
    id: "isoniazida",
    nombre: "Isoniazida",
    grupo: "Antituberculosos de primera línea",
    diana: "Síntesis de ácidos micólicos de la pared micobacteriana, a través de la enzima InhA.",
    mecanismo: "Es un profármaco que activa la catalasa-peroxidasa KatG de la micobacteria. La forma activa inhibe la enzima InhA y bloquea la síntesis de ácidos micólicos, que son exclusivos de la pared de las micobacterias. Es muy activa sobre los bacilos que se multiplican rápido.",
    efectos: "Bactericida sobre los bacilos en multiplicación activa; reduce rápido la carga bacteriana y la contagiosidad.",
    indicaciones: "Tratamiento de la tuberculosis en todas sus formas junto con otros fármacos; tratamiento de la infección tuberculosa latente, sola o combinada con rifapentina o rifampicina según el esquema.",
    contraindicaciones: "Hepatitis aguda, hepatotoxicidad previa por isoniazida. Precaución en alcoholismo, hepatopatía, desnutrición, embarazo y puerperio (más riesgo de hepatitis y neuropatía).",
    adversos: "Hepatitis, más frecuente con la edad y el alcohol; neuropatía periférica por déficit de piridoxina, que se previene con vitamina B6 en los grupos de riesgo; rash, síndrome lupus like.",
    interacciones: "Inhibe el metabolismo de la fenitoína y la carbamazepina y sube sus niveles. El alcohol aumenta la hepatotoxicidad.",
    eleccion: "Es la base del tratamiento por su potencia y bajo costo; se suma piridoxina en diabéticos, embarazadas, desnutridos, alcohólicos, personas con VIH o insuficiencia renal.",
    fuentes: ["goodman-tbc", "msal-tbc"],
    verificar: ["Dosis por peso, esquemas de latente y uso de piridoxina según la guía nacional vigente."],
  },
  rifampicina: {
    id: "rifampicina",
    nombre: "Rifampicina",
    grupo: "Antituberculosos de primera línea: rifamicinas",
    diana: "Subunidad beta de la ARN polimerasa bacteriana dependiente de ADN.",
    mecanismo: "Se une a la ARN polimerasa de la bacteria e impide la transcripción del ADN a ARN. Actúa sobre bacilos en multiplicación y también sobre los semilatentes, lo que permite acortar el tratamiento a seis meses.",
    efectos: "Bactericida y esterilizante: elimina las poblaciones que persisten y reduce las recaídas.",
    indicaciones: "Tratamiento de la tuberculosis en todas sus formas, infección tuberculosa latente en algunos esquemas, quimioprofilaxis de contactos de meningococo y Haemophilus, algunas infecciones por estafilococos en combinación.",
    contraindicaciones: "Hepatopatía grave, uso de algunos antirretrovirales (inhibidores de proteasa potenciados) por la interacción, ictericia previa por rifampicina.",
    adversos: "Coloración anaranjada de la orina, las lágrimas, el sudor y las lentes de contacto blandas; hepatitis; síndrome pseudogripal con dosis intermitentes; trombocitopenia; reacciones de hipersensibilidad.",
    interacciones: "Es un inductor enzimático muy potente: baja los niveles de anticonceptivos hormonales, anticoagulantes orales, antirretrovirales, corticoides, metadona, antiepilépticos, inmunosupresores y muchos otros.",
    eleccion: "Es indispensable para el esquema corto; la resistencia a rifampicina define la tuberculosis multirresistente o resistente a rifampicina, que necesita otro esquema.",
    fuentes: ["goodman-tbc", "msal-tbc"],
    verificar: ["Dosis y manejo de interacciones con antirretrovirales según la guía vigente."],
  },
  "pirazinamida-etambutol": {
    id: "pirazinamida-etambutol",
    nombre: "Pirazinamida y etambutol",
    grupo: "Antituberculosos de primera línea",
    diana: "Pirazinamida: metabolismo de la membrana en medio ácido. Etambutol: arabinosil transferasas de la pared micobacteriana.",
    mecanismo: "La pirazinamida es un profármaco que la micobacteria convierte en ácido pirazinoico, activo en el medio ácido de los macrófagos y del caseum, donde están los bacilos semilatentes. El etambutol inhibe la síntesis de arabinogalactano de la pared y protege a los otros fármacos de la aparición de resistencia.",
    efectos: "La pirazinamida es esterilizante en la fase inicial y permite acortar el tratamiento. El etambutol es bacteriostático y previene la selección de mutantes resistentes mientras se conoce la sensibilidad.",
    indicaciones: "Fase inicial o intensiva del tratamiento de la tuberculosis sensible junto con isoniazida y rifampicina, durante los primeros meses.",
    contraindicaciones: "Pirazinamida: hepatopatía grave, gota aguda. Etambutol: neuritis óptica previa, niños pequeños que no pueden informar la visión (según la guía), ajuste en insuficiencia renal.",
    adversos: "Pirazinamida: hepatotoxicidad, hiperuricemia y artralgias, rash. Etambutol: neuritis óptica con pérdida de la agudeza visual y de la visión de los colores (rojo y verde), dependiente de la dosis.",
    interacciones: "La pirazinamida suma hepatotoxicidad con isoniazida, rifampicina y alcohol. El etambutol se acumula en la insuficiencia renal.",
    eleccion: "Se usan en los primeros meses para esterilizar las lesiones y proteger el esquema; con etambutol se controla la visión al inicio y durante el tratamiento.",
    fuentes: ["goodman-tbc", "msal-tbc"],
    verificar: ["Dosis por peso, duración de la fase inicial y controles visuales según la guía nacional vigente."],
  },
};

export const TBC_ORAL: PreguntaOral[] = [
  oral("rtbc-or-trans", 1, "etiologia", "¿Cómo se transmite la tuberculosis y quién contagia?",
    "Se transmite por vía aérea: una persona con tuberculosis pulmonar o laríngea, al toser, hablar o estornudar, emite pequeñas gotas con bacilos que quedan suspendidas en el aire y otra persona las inhala. Contagian sobre todo los pacientes con baciloscopía positiva y con cavidades. La infección latente no contagia. Después de unas semanas de tratamiento adecuado la contagiosidad baja mucho.",
    "rtbc-or-latente",
    "Vía aérea por gotas suspendidas|via aerea;gotas|¿Cómo se transmite?|Por vía aérea, con gotas pequeñas que quedan suspendidas en el aire.",
    "Contagian los bacilíferos con cavidades|baciloscopia positiva;cavidades|¿Quién contagia más?|Los pacientes con baciloscopía positiva y cavidades.",
    "La latente no contagia|latente no contagia|¿Contagia la infección latente?|No: la infección latente no contagia."),
  oral("rtbc-or-latente", 2, "fp-molecular", "¿Qué diferencia hay entre infección tuberculosa latente y enfermedad?",
    "En la mayoría de los infectados, los macrófagos y los linfocitos T forman granulomas que contienen al bacilo sin eliminarlo: es la infección latente, sin síntomas ni contagio, con prueba de tuberculina o de liberación de interferón gamma positiva. Una parte progresa a enfermedad activa, sobre todo en los primeros años después de la infección o cuando cae la inmunidad celular, como en el VIH, la diabetes, la desnutrición o el uso de inhibidores del factor de necrosis tumoral.",
    "rtbc-or-dx",
    "Granuloma que contiene al bacilo|granulomas;macrofagos|¿Qué pasa en la latente?|Los granulomas contienen al bacilo sin eliminarlo.",
    "Prueba inmunológica positiva sin síntomas|tuberculina;interferon gamma|¿Cómo se detecta la latente?|Con tuberculina o prueba de interferón gamma positivas, sin síntomas.",
    "Progresa si cae la inmunidad celular|vih;factor de necrosis tumoral|¿Cuándo progresa a enfermedad?|Cuando cae la inmunidad celular: VIH, diabetes, desnutrición, anti factor de necrosis tumoral."),
  oral("rtbc-or-dx", 1, "diagnostico", "¿Cómo diagnostica una tuberculosis pulmonar?",
    "La sospecho en una persona con tos de más de dos semanas, sobre todo con expectoración, fiebre, sudoración nocturna o pérdida de peso: es un sintomático respiratorio. Pido baciloscopía de esputo seriada, una prueba molecular rápida que además detecta resistencia a rifampicina, y cultivo con prueba de sensibilidad. La radiografía de tórax apoya, con infiltrados apicales y cavidades. Siempre ofrezco la prueba de VIH.",
    null,
    "Sintomático respiratorio con tos de más de dos semanas|dos semanas;sintomatico respiratorio|¿A quién estudiás?|Al sintomático respiratorio con tos de más de dos semanas.",
    "Baciloscopía, prueba molecular y cultivo|baciloscopia;molecular;cultivo|¿Qué estudios pedís?|Baciloscopía seriada, prueba molecular rápida y cultivo con sensibilidad.",
    "Radiografía con lesiones apicales y cavidades|radiografia;cavidades|¿Qué muestra la radiografía?|Infiltrados apicales y cavidades.",
    "Ofrecer prueba de VIH|vih|¿Qué prueba ofrecés siempre?|La prueba de VIH, por la coinfección frecuente."),
  oral("rtbc-or-tto", 1, "tto-farmacologico", "¿Cómo trata una tuberculosis pulmonar sensible?",
    "Con un esquema de cuatro fármacos en la fase inicial, isoniazida, rifampicina, pirazinamida y etambutol, durante dos meses, y luego una fase de continuación con isoniazida y rifampicina, hasta completar seis meses en la forma pulmonar habitual. Uso fármacos combinados en dosis fijas, tratamiento directamente observado o con apoyo a la adherencia, piridoxina en grupos de riesgo y controles de baciloscopía. Notifico el caso y estudio a los contactos.",
    "rtbc-or-cuatro",
    "Cuatro fármacos en la fase inicial|isoniazida;rifampicina;pirazinamida;etambutol|¿Qué fármacos usás al inicio?|Isoniazida, rifampicina, pirazinamida y etambutol.",
    "Seis meses en total|seis meses|¿Cuánto dura?|Seis meses en la pulmonar habitual: dos de fase inicial y cuatro de continuación.",
    "Tratamiento observado y adherencia|directamente observado;adherencia|¿Cómo asegurás que lo complete?|Con tratamiento directamente observado o apoyo a la adherencia.",
    "Notificar y estudiar contactos|notifico;contactos|¿Qué más hacés?|Notifico el caso y estudio a los contactos."),
  oral("rtbc-or-cuatro", 2, "mecanismos", "¿Por qué la tuberculosis se trata con varios fármacos y durante meses?",
    "Porque en cada lesión hay millones de bacilos y algunos tienen mutaciones espontáneas de resistencia a un fármaco: con un solo fármaco se seleccionan los resistentes. Combinar fármacos con mecanismos distintos hace muy improbable que un bacilo resista a todos. Además hay poblaciones que se multiplican lento o están semilatentes en el caseum y dentro de los macrófagos, que tardan meses en eliminarse: por eso el tratamiento es largo y la rifampicina y la pirazinamida son esterilizantes.",
    null,
    "Evitar seleccionar mutantes resistentes|mutaciones;resistentes|¿Por qué varios fármacos?|Para no seleccionar los mutantes resistentes que existen de entrada.",
    "Poblaciones de multiplicación lenta|semilatentes;lento|¿Por qué tantos meses?|Porque hay bacilos semilatentes que tardan en eliminarse.",
    "Rifampicina y pirazinamida esterilizantes|esterilizantes|¿Qué fármacos atacan esas poblaciones?|La rifampicina y la pirazinamida, que son esterilizantes."),
  oral("rtbc-or-hepa", 2, "adversos", "Un paciente en tratamiento antituberculoso tiene ictericia. ¿Qué hace?",
    "Sospecho hepatotoxicidad, que puede deberse a isoniazida, rifampicina o pirazinamida. Pido transaminasas y bilirrubina; si hay síntomas con transaminasas elevadas, o ictericia, suspendo los fármacos hepatotóxicos. Descarto otras causas como hepatitis virales o alcohol. Cuando se normaliza el hepatograma, reintroduzco los fármacos de a uno con control, y si la tuberculosis es grave mientras tanto uso fármacos no hepatotóxicos.",
    null,
    "Hepatotoxicidad por isoniazida, rifampicina o pirazinamida|hepatotoxicidad|¿Qué sospechás?|Hepatotoxicidad por isoniazida, rifampicina o pirazinamida.",
    "Suspender los hepatotóxicos|suspendo|¿Qué hacés con el tratamiento?|Suspendo los fármacos hepatotóxicos si hay ictericia o síntomas con transaminasas altas.",
    "Reintroducir de a uno|reintroduzco;de a uno|¿Cómo seguís?|Reintroduzco los fármacos de a uno cuando se normaliza el hepatograma."),
  oral("rtbc-or-contactos", 2, "comunitaria", "¿Qué hace con los contactos de un paciente con tuberculosis pulmonar bacilífera?",
    "Hago el estudio de contactos, empezando por los convivientes y los contactos estrechos, sobre todo niños pequeños y personas con VIH. Busco síntomas, hago examen y radiografía según el caso, y una prueba de tuberculina o de interferón gamma. A quien tiene enfermedad activa lo trato. A quien tiene infección latente y no tiene enfermedad le indico tratamiento preventivo, y en los niños pequeños y personas con VIH lo indico después de descartar enfermedad aunque la prueba sea negativa.",
    null,
    "Priorizar convivientes, niños y personas con VIH|convivientes;ninos|¿A quién estudiás primero?|A los convivientes y contactos estrechos, sobre todo niños pequeños y personas con VIH.",
    "Descartar enfermedad activa|enfermedad activa;radiografia|¿Qué descartás?|La enfermedad activa, con síntomas, examen y radiografía.",
    "Tratamiento preventivo de la latente|tratamiento preventivo|¿Qué hacés si tiene infección latente?|Le indico tratamiento preventivo."),
];

export const TBC_EXPEDIENTE: ExpedienteManual = {
  id: "tbc",
  campaign: "tbc",
  resumen:
    "Infección por Mycobacterium tuberculosis que se transmite por vía aérea. Casi siempre queda latente, contenida en granulomas, y progresa a enfermedad cuando cae la inmunidad celular. Se busca en todo sintomático respiratorio con baciloscopía, prueba molecular y cultivo. Se trata con cuatro fármacos y luego dos, al menos seis meses, con apoyo a la adherencia. Hay que notificar, estudiar a los contactos y ofrecer la prueba de VIH.",
  relacionados: ["vih", "nac", "meningitis", "embarazo", "consumo-alcohol"],
  oral: TBC_ORAL,
  secciones: {
    definicion: s("msal-tbc oms-tbc", [
      t("A", "La tuberculosis es la enfermedad causada por bacterias del complejo Mycobacterium tuberculosis, que afecta sobre todo al pulmón pero puede comprometer cualquier órgano. La infección tuberculosa latente es la respuesta inmune persistente al bacilo sin enfermedad clínica: no da síntomas ni contagia, pero puede progresar."),
      q("A", "rtbc-def-1", "conocimiento", 1, "¿Contagia una persona con infección tuberculosa latente?", "No: no tiene enfermedad activa ni bacilos en las secreciones.",
        "+No, porque no tiene enfermedad activa|No elimina bacilos.",
        "-Sí, igual que la pulmonar bacilífera|La latente no contagia.",
        "-Sí, por contacto con la piel|No se transmite por la piel.",
        "-Solo a los animales|No contagia a nadie."),
    ]),

    clasificacion: s("msal-tbc oms-tbc", [
      tab("A", "Formas de presentación", "Forma|Características", [
        "Infección latente|Prueba inmunológica positiva sin enfermedad",
        "Pulmonar|La más frecuente y la que contagia",
        "Extrapulmonar|Pleural, ganglionar, meníngea, osteoarticular, urinaria, miliar",
        "Sensible|Responde al esquema de primera línea",
        "Resistente a rifampicina o multirresistente|Necesita esquemas especiales",
        "Caso nuevo o previamente tratado|Cambia el riesgo de resistencia",
      ]),
      q("B", "rtbc-cla-1", "integracion", 2, "¿Por qué importa saber si un paciente con tuberculosis fue tratado antes?", "Porque el tratamiento previo, sobre todo incompleto, aumenta el riesgo de resistencia: se busca la resistencia con pruebas moleculares y de sensibilidad.",
        "+Porque aumenta el riesgo de resistencia|Se buscan resistencias antes de elegir el esquema.",
        "-Porque ya está inmunizado|No queda inmunizado.",
        "-No importa|Cambia la evaluación de resistencia.",
        "-Porque no contagia más|Puede contagiar."),
    ]),

    epidemiologia: s("oms-tbc msal-tbc", [
      t("A", "Es una de las enfermedades infecciosas que más muertes causa en el mundo. Una parte grande de la población mundial tiene infección latente. Se concentra en contextos de pobreza, hacinamiento, desnutrición, privación de la libertad, consumo problemático de sustancias y VIH. En la Argentina es de notificación obligatoria y el tratamiento es gratuito."),
      q("A", "rtbc-epi-1", "integracion", 1, "¿Qué condiciones sociales favorecen la tuberculosis?", "La pobreza, el hacinamiento, la desnutrición y la privación de la libertad.",
        "+Pobreza, hacinamiento, desnutrición y privación de la libertad|Favorecen la transmisión y la progresión.",
        "-Vivir en casas ventiladas|Reduce la transmisión.",
        "-La buena alimentación|Es protectora.",
        "-Hacer deporte al aire libre|No es un factor de riesgo."),
    ]),

    etiologia: s("mandell-tbc robbins-tbc", [
      t("A", "Mycobacterium tuberculosis es un bacilo aerobio, de crecimiento lento, ácido-alcohol resistente por los ácidos micólicos de su pared, que sobrevive dentro de los macrófagos. Mycobacterium bovis se transmite por leche no pasteurizada. Otras micobacterias no tuberculosas causan enfermedad en inmunosuprimidos o con enfermedad pulmonar previa."),
      q("B", "rtbc-eti-1", "fisiopatologia", 2, "¿Por qué el bacilo de Koch se ve con la tinción de Ziehl-Neelsen y no bien con la de Gram?", "Porque su pared rica en ácidos micólicos retiene la fucsina aun después del lavado con ácido y alcohol: es ácido-alcohol resistente.",
        "+Porque su pared rica en ácidos micólicos es ácido-alcohol resistente|Retiene la fucsina.",
        "-Porque no tiene pared|Tiene una pared muy particular.",
        "-Porque es un virus|Es una bacteria.",
        "-Porque es muy grande|No es el motivo."),
    ]),

    factores: s("msal-tbc mandell-tbc", [
      t("A", "Para infectarse: contacto estrecho y prolongado con un bacilífero, ambientes cerrados y mal ventilados, hacinamiento. Para progresar a enfermedad: VIH (el factor más importante), infección reciente, niños pequeños, diabetes, desnutrición, enfermedad renal crónica, silicosis, alcoholismo, tabaquismo, tratamientos inmunosupresores (corticoides, inhibidores del factor de necrosis tumoral), trasplante, cáncer."),
      q("A", "rtbc-fac-1", "clinica", 1, "¿Cuál es el factor que más aumenta el riesgo de pasar de infección latente a enfermedad?", "La infección por VIH, que deprime la inmunidad celular.",
        "+La infección por VIH|Deprime la inmunidad celular.",
        "-La hipertensión arterial|No es un factor importante.",
        "-La miopía|No tiene relación.",
        "-El ejercicio|No es un factor de riesgo."),
    ]),

    anatomia: s("robbins-tbc", [
      t("A", "La primoinfección suele ubicarse en las zonas medias o inferiores del pulmón, bien ventiladas, con compromiso de los ganglios hiliares (complejo de Ghon). La reactivación del adulto prefiere los segmentos apicales y posteriores de los lóbulos superiores, donde la presión de oxígeno es más alta y el drenaje linfático menor. La pleura, los ganglios cervicales, las meninges, las vértebras y el riñón son sitios extrapulmonares frecuentes."),
      corr("B", "Ápices pulmonares", "Mayor presión de oxígeno y menor flujo linfático", "Reactivación tuberculosa", "Infiltrados y cavidades apicales en el adulto"),
      q("B", "rtbc-ana-1", "diagnostico", 2, "¿Dónde suelen estar las lesiones de la tuberculosis de reactivación en la radiografía?", "En los segmentos apicales y posteriores de los lóbulos superiores.",
        "+En los segmentos apicales y posteriores de los lóbulos superiores|Por la mayor presión de oxígeno.",
        "-En las bases siempre|Es más propio de la primoinfección.",
        "-Solo en el corazón|No es la localización.",
        "-En el diafragma|No es la localización."),
    ]),

    histologia: s("robbins-tbc", [
      t("A", "La lesión típica es el granuloma con necrosis caseosa central, rodeado de macrófagos epitelioides, células gigantes multinucleadas de tipo Langhans y un halo de linfocitos. En los inmunosuprimidos graves los granulomas pueden no formarse y hay muchos bacilos. La necrosis caseosa licuada drena a un bronquio y deja una cavidad."),
      q("B", "rtbc-his-1", "diagnostico", 2, "¿Qué hallazgo de una biopsia orienta a tuberculosis?", "Un granuloma con necrosis caseosa central y células gigantes de Langhans.",
        "+Granuloma con necrosis caseosa|Con células gigantes de Langhans.",
        "-Infiltrado de eosinófilos aislado|No es característico.",
        "-Fibrosis sin inflamación|No es característica.",
        "-Células de Reed-Sternberg|Son del linfoma de Hodgkin."),
    ]),

    fisiologia: s("robbins-tbc mandell-tbc", [
      t("A", "La defensa depende de la inmunidad celular: los macrófagos fagocitan al bacilo, presentan sus antígenos y los linfocitos T CD4 de tipo Th1 producen interferón gamma, que activa a los macrófagos para destruir al bacilo y formar granulomas. El factor de necrosis tumoral mantiene la estructura del granuloma. Por eso el VIH y los inhibidores del factor de necrosis tumoral reactivan la infección."),
      q("B", "rtbc-fis-1", "terapeutica", 2, "¿Por qué antes de indicar un inhibidor del factor de necrosis tumoral se busca la tuberculosis latente?", "Porque el factor de necrosis tumoral mantiene los granulomas: al bloquearlo la infección latente puede reactivarse, así que se trata antes.",
        "+Porque al bloquearlo se desarman los granulomas y se reactiva|Se trata la latente antes.",
        "-Porque el fármaco contiene bacilos|No los contiene.",
        "-Por rutina administrativa|Tiene fundamento inmunológico.",
        "-No hace falta buscarla|Es obligatorio buscarla."),
    ]),

    bioquimica: s("goodman-tbc", [
      t("A", "La pared micobacteriana tiene peptidoglucano, arabinogalactano y ácidos micólicos, una barrera hidrofóbica que dificulta la entrada de fármacos. Los antituberculosos atacan blancos propios: la isoniazida los ácidos micólicos, el etambutol el arabinogalactano, la rifampicina la ARN polimerasa, la pirazinamida actúa en medio ácido. Las mutaciones en katG o inhA dan resistencia a isoniazida; en rpoB, a rifampicina, que se detecta con pruebas moleculares rápidas."),
      q("C", "rtbc-bio-1", "diagnostico", 3, "¿Qué detectan las pruebas moleculares rápidas además del bacilo?", "La resistencia a rifampicina, por mutaciones en el gen rpoB.",
        "+La resistencia a rifampicina por mutaciones en rpoB|Orientan el esquema en horas.",
        "-La sensibilidad a todos los antibióticos del mundo|Detectan resistencias concretas.",
        "-El VIH|Es otra prueba.",
        "-El grupo sanguíneo|No tiene relación."),
    ]),

    "fp-molecular": s("robbins-tbc mandell-tbc", [
      cad("A", "Del bacilo inhalado al granuloma", "Inhalación|Gotas con pocos bacilos llegan al alvéolo|Los fagocitan los macrófagos.", "Supervivencia|El bacilo frena la fusión del fagosoma con el lisosoma|Se multiplica dentro del macrófago.", "Inmunidad celular|Linfocitos Th1 producen interferón gamma|Activan a los macrófagos.", "Granuloma|Macrófagos epitelioides y células gigantes rodean al bacilo|Necrosis caseosa central.", "Destino|Contención (latente) o progresión|Según la inmunidad."),
      q("B", "rtbc-fpm-1", "fisiopatologia", 2, "¿Cómo sobrevive el bacilo dentro del macrófago?", "Frena la fusión del fagosoma con el lisosoma y la acidificación, y así evita ser destruido hasta que el interferón gamma activa al macrófago.",
        "+Frena la fusión del fagosoma con el lisosoma|Evita ser destruido.",
        "-Destruye al macrófago siempre en segundos|No es el mecanismo habitual.",
        "-Se esconde en los glóbulos rojos|No es su célula.",
        "-No sobrevive|Sí sobrevive."),
    ]),

    "fp-sistemica": s("mandell-tbc harrison-erc", [
      cad("A", "Efectos sistémicos", "Citoquinas|Factor de necrosis tumoral, interleuquinas|Fiebre vespertina, sudoración nocturna.", "Catabolismo|Consumo de proteínas y grasa|Pérdida de peso.", "Diseminación|Por sangre y linfa|Miliar, meníngea, ósea, renal.", "Suprarrenales|Destrucción bilateral|Insuficiencia suprarrenal.", "Pulmón|Destrucción y fibrosis|Secuelas y bronquiectasias."),
      q("A", "rtbc-fps-1", "clinica", 1, "¿Qué síntomas generales sugieren tuberculosis en un paciente con tos crónica?", "Fiebre vespertina, sudoración nocturna y pérdida de peso.",
        "+Fiebre vespertina, sudoración nocturna y pérdida de peso|Son síntomas constitucionales típicos.",
        "-Aumento de peso rápido|No es lo típico.",
        "-Prurito generalizado|No es lo típico.",
        "-Cefalea matinal exclusivamente|No es lo típico."),
    ]),

    "anatomia-patologica": s("robbins-tbc", [
      t("A", "Primoinfección: complejo de Ghon (nódulo pulmonar más ganglio hiliar) que puede calcificarse. Reactivación: cavidades apicales con paredes caseosas, diseminación broncógena. Miliar: múltiples nódulos pequeños en pulmón y otros órganos. Meníngea: exudado basal. Mal de Pott: destrucción vertebral. Pleural: exudado linfocitario con granulomas en la pleura."),
      q("B", "rtbc-ap-1", "clinica", 2, "¿Qué es el mal de Pott?", "La tuberculosis de la columna vertebral, que destruye cuerpos vertebrales y puede comprimir la médula.",
        "+La tuberculosis vertebral|Puede comprimir la médula.",
        "-Una tuberculosis de la piel|No es su definición.",
        "-Una forma de asma|No tiene relación.",
        "-Un tumor de pulmón|No es su definición."),
    ]),

    manifestaciones: s("argente-tbc msal-tbc", [
      t("A", "Pulmonar: tos de más de dos semanas, expectoración, hemoptisis, fiebre vespertina, sudoración nocturna, pérdida de peso, astenia. Pleural: dolor pleurítico, disnea, derrame. Ganglionar: adenopatías cervicales que pueden fistulizar (escrófula). Meníngea: cefalea subaguda, alteración de pares craneales, confusión. Miliar: fiebre prolongada y compromiso general. En niños y personas con VIH la presentación es más inespecífica."),
      perla("B", "Toda persona con tos y expectoración de más de dos semanas es un sintomático respiratorio y se le pide baciloscopía."),
      q("A", "rtbc-man-1", "clinica", 1, "¿Qué define a un sintomático respiratorio en los programas de tuberculosis?", "Una persona con tos, generalmente con expectoración, de más de dos semanas.",
        "+Tos con expectoración de más de dos semanas|Se le pide baciloscopía.",
        "-Fiebre de un día|No es la definición.",
        "-Estornudos por alergia|No es la definición.",
        "-Dolor de garganta de dos días|No es la definición."),
    ]),

    semiologia: s("argente-tbc", [
      t("A", "El examen puede ser normal o mostrar estertores apicales, signos de derrame pleural (matidez, abolición de las vibraciones y del murmullo), adenopatías, hepatoesplenomegalia en la miliar, signos meníngeos y de pares craneales, dolor y giba en la columna, hipotensión e hiperpigmentación en la insuficiencia suprarrenal. Se pesa al paciente en cada control."),
      q("B", "rtbc-sem-1", "diagnostico", 2, "Un joven con fiebre y derrame pleural unilateral con predominio linfocitario. ¿Qué pensás?", "Una pleuresía tuberculosa: se estudia el líquido (adenosina deaminasa, cultivo) y a veces biopsia pleural.",
        "+Pleuresía tuberculosa|Se estudia con adenosina deaminasa y biopsia.",
        "-Insuficiencia cardíaca|No explica fiebre ni linfocitos en un joven.",
        "-Neumotórax|No es un derrame.",
        "-Asma|No produce derrame."),
    ]),

    diagnostico: s("msal-tbc oms-tbc", [
      cad("A", "Diagnóstico de la pulmonar", "Sospecha|Sintomático respiratorio o imagen sugestiva|Más en grupos de riesgo.", "Baciloscopía|Esputo seriado|Detecta los bacilíferos.", "Prueba molecular|Bacilo y resistencia a rifampicina|Resultado en horas.", "Cultivo|Confirma y permite la sensibilidad completa|Tarda semanas.", "Completar|Radiografía, prueba de VIH, glucemia|Comorbilidades."),
      q("A", "rtbc-dx-1", "diagnostico", 1, "¿Qué estudio confirma la tuberculosis y permite conocer la sensibilidad completa?", "El cultivo, con prueba de sensibilidad a los fármacos.",
        "+El cultivo con prueba de sensibilidad|Tarda semanas pero es el estándar.",
        "-La radiografía de tórax|Sugiere, pero no confirma.",
        "-La tuberculina|Indica infección, no enfermedad.",
        "-El hemograma|No confirma."),
    ]),

    criterios: s("msal-tbc oms-tbc", [
      t("A", "Caso confirmado: con baciloscopía, prueba molecular o cultivo positivos. Caso clínico: sin confirmación bacteriológica, con clínica, imágenes o anatomía patológica compatibles y decisión de tratar. La infección latente se diagnostica con tuberculina o prueba de liberación de interferón gamma positivas, una vez descartada la enfermedad activa. Ninguna de esas pruebas distingue la latente de la activa."),
      q("B", "rtbc-cri-1", "diagnostico", 2, "Una tuberculina positiva, ¿confirma una tuberculosis activa?", "No: indica infección (o vacunación BCG en algunos casos), pero no distingue latente de activa; la enfermedad se confirma con estudios microbiológicos.",
        "+No, indica infección sin distinguir latente de activa|La activa se confirma con microbiología.",
        "-Sí, siempre confirma enfermedad|No distingue latente de activa.",
        "-Sí, si mide más de un centímetro|Sigue sin distinguir.",
        "-No sirve para nada|Sirve para detectar infección."),
    ], ["Definiciones de caso y puntos de corte de la tuberculina según la guía nacional vigente."]),

    laboratorio: s("msal-tbc", [
      t("A", "Baciloscopía de esputo, prueba molecular rápida, cultivo y sensibilidad; en extrapulmonar, muestras del sitio (líquido pleural con adenosina deaminasa, biopsia ganglionar, líquido cefalorraquídeo, orina). Hepatograma, función renal, ácido úrico, glucemia, hemograma y prueba de VIH antes de tratar. En niños que no expectoran: aspirado gástrico o esputo inducido."),
      q("B", "rtbc-lab-1", "diagnostico", 2, "¿Cómo se obtiene una muestra en un niño pequeño que no puede expectorar?", "Con aspirado gástrico en ayunas o esputo inducido, porque el niño traga sus secreciones.",
        "+Con aspirado gástrico o esputo inducido|El niño traga sus secreciones.",
        "-Con una muestra de orina únicamente|No es la muestra adecuada para la pulmonar.",
        "-No se puede estudiar|Hay técnicas para obtener muestras.",
        "-Con un hisopado de la piel|No es una muestra útil para el pulmón."),
    ]),

    imagenes: s("msal-tbc harrison-erc", [
      t("A", "La radiografía de tórax muestra infiltrados en los lóbulos superiores, cavidades, adenopatías hiliares (primoinfección, VIH), derrame pleural o patrón miliar (múltiples nódulos pequeños). En personas con VIH avanzado la radiografía puede ser casi normal. La tomografía es útil en casos dudosos y en las formas extrapulmonares; la resonancia, en la vertebral y la meníngea."),
      q("A", "rtbc-img-1", "diagnostico", 1, "¿Qué patrón radiológico sugiere tuberculosis miliar?", "Múltiples nódulos pequeños difusos en ambos pulmones, como granos de mijo.",
        "+Múltiples nódulos pequeños difusos|Como granos de mijo.",
        "-Una sola consolidación lobar|Orienta a neumonía bacteriana.",
        "-Cardiomegalia|No es lo típico.",
        "-Hiperinsuflación aislada|Orienta a EPOC o asma."),
    ]),

    diferenciales: s("harrison-erc mandell-tbc", [
      tab("A", "Diferenciales", "Cuadro|Datos que orientan", [
        "Neumonía bacteriana|Comienzo agudo, respuesta a antibióticos",
        "Cáncer de pulmón|Fumador mayor, masa, hemoptisis, sin fiebre prolongada",
        "Micosis endémicas|Zona endémica, exposición",
        "Micobacterias no tuberculosas|Enfermedad pulmonar previa, inmunosupresión",
        "Sarcoidosis|Adenopatías hiliares bilaterales sin caseificación",
        "Linfoma|Adenopatías, síntomas B",
      ]),
      q("B", "rtbc-dif-1", "diferencial", 2, "¿Por qué no conviene tratar una neumonía con quinolonas si se sospecha tuberculosis?", "Porque las quinolonas son activas contra el bacilo: pueden mejorar parcialmente el cuadro, retrasar el diagnóstico y generar resistencia.",
        "+Porque pueden enmascarar la tuberculosis y generar resistencia|Retrasan el diagnóstico.",
        "-Porque no tienen ningún efecto|Tienen efecto sobre el bacilo.",
        "-Porque son siempre tóxicas|No es el motivo principal.",
        "-No hay problema|Hay un riesgo concreto."),
    ]),

    "tto-no-farmacologico": s("msal-tbc oms-tbc", [
      t("A", "Tratamiento directamente observado o estrategias de apoyo a la adherencia, alimentación adecuada y apoyo social (la tuberculosis se asocia a pobreza), ventilación de los ambientes, uso de barbijo por el paciente y respirador por el personal en las primeras semanas o en procedimientos, aislamiento respiratorio en la internación mientras es bacilífero, cesación tabáquica y abordaje del consumo de alcohol."),
      q("A", "rtbc-tnf-1", "terapeutica", 1, "¿Qué estrategia mejora que el paciente complete el tratamiento?", "El tratamiento directamente observado o el apoyo a la adherencia, con acompañamiento social.",
        "+Tratamiento observado o apoyo a la adherencia|Aumenta la curación y reduce la resistencia.",
        "-Dar todos los comprimidos juntos y no ver más al paciente|Aumenta el abandono.",
        "-Cobrar el tratamiento|Es gratuito y no debe tener barreras.",
        "-Suspender cuando mejora la tos|Lleva a recaídas y resistencia."),
    ]),

    "tto-farmacologico": s("msal-tbc goodman-tbc", [
      tab("A", "Tratamiento (orientativo)", "Situación|Esquema|Notas", [
        "Pulmonar sensible|Isoniazida, rifampicina, pirazinamida y etambutol, luego isoniazida y rifampicina|Seis meses en total",
        "Meníngea u osteoarticular|Mismos fármacos con fase de continuación más larga|Corticoides en la meníngea",
        "Resistente a rifampicina|Esquemas especiales con fármacos de segunda línea|En centros de referencia",
        "Infección latente|Isoniazida sola o esquemas cortos con rifamicinas|Descartar enfermedad activa antes",
        "Con VIH|Mismo esquema; iniciar antirretrovirales en semanas|Cuidar interacciones con rifampicina",
      ]),
      far("A", "isoniazida"),
      far("A", "rifampicina"),
      far("A", "pirazinamida-etambutol"),
      far("C", "corticoides-sistemicos"),
      q("A", "rtbc-tf-1", "terapeutica", 1, "¿Cuánto dura el tratamiento de una tuberculosis pulmonar sensible?", "Seis meses: dos de fase inicial con cuatro fármacos y cuatro de continuación con isoniazida y rifampicina.",
        "+Seis meses|Dos de fase inicial y cuatro de continuación.",
        "-Diez días|Es insuficiente y genera resistencia.",
        "-Hasta que baje la fiebre|Lleva a recaídas.",
        "-Un mes|Es insuficiente."),
      q("B", "rtbc-tf-2", "terapeutica", 2, "Una mujer en tratamiento con rifampicina toma anticonceptivos orales. ¿Qué le indicás?", "Que la rifampicina reduce la eficacia de los anticonceptivos hormonales: debe usar otro método, como el DIU o métodos de barrera.",
        "+Que use otro método porque la rifampicina reduce la eficacia|DIU o métodos de barrera.",
        "-Que siga igual sin cambios|Hay riesgo de embarazo.",
        "-Que suspenda la rifampicina|Es indispensable para el tratamiento.",
        "-Que duplique el anticonceptivo|No es seguro ni recomendado."),
      q("B", "rtbc-tf-3", "terapeutica", 2, "¿Por qué se agrega piridoxina a la isoniazida en un diabético o una embarazada?", "Para prevenir la neuropatía periférica, porque la isoniazida interfiere con la vitamina B6.",
        "+Para prevenir la neuropatía periférica|La isoniazida interfiere con la vitamina B6.",
        "-Para potenciar el efecto antibacteriano|No lo potencia.",
        "-Para proteger el hígado|No es su objetivo.",
        "-No se agrega nunca|Está indicada en grupos de riesgo."),
    ], ["Esquemas, dosis por peso, duraciones y momento de inicio de antirretrovirales según la guía nacional vigente."]),

    mecanismos: s("goodman-tbc", [
      t("A", "Isoniazida: inhibe la síntesis de ácidos micólicos (bactericida sobre bacilos en multiplicación). Rifampicina: inhibe la ARN polimerasa (bactericida y esterilizante). Pirazinamida: activa en medio ácido sobre bacilos semilatentes (esterilizante). Etambutol: inhibe el arabinogalactano (protege el esquema). La combinación evita la resistencia y la duración elimina las poblaciones persistentes."),
      q("B", "rtbc-mec-1", "terapeutica", 2, "¿Por qué la pirazinamida permite acortar el tratamiento a seis meses?", "Porque actúa en medio ácido sobre los bacilos semilatentes dentro de los macrófagos y el caseum, que otros fármacos eliminan mal.",
        "+Porque actúa sobre los semilatentes en medio ácido|Es esterilizante.",
        "-Porque es la más barata|No es el motivo.",
        "-Porque actúa sobre virus|Actúa sobre micobacterias.",
        "-No tiene relación con la duración|Permite acortarla."),
    ]),

    indicaciones: s("msal-tbc oms-tbc", [
      t("A", "Tratamiento de la latente: contactos de bacilíferos (sobre todo niños pequeños), personas con VIH, antes de inhibidores del factor de necrosis tumoral, trasplante o diálisis, silicosis, conversión reciente de la prueba. Corticoides: meningitis tuberculosa y pericarditis en casos seleccionados. Esquemas de segunda línea: resistencia a rifampicina o multirresistencia."),
      q("B", "rtbc-ind-1", "terapeutica", 2, "¿En qué forma de tuberculosis se agregan corticoides al tratamiento?", "En la meningitis tuberculosa, donde reducen la mortalidad y las secuelas.",
        "+En la meningitis tuberculosa|Reducen mortalidad y secuelas.",
        "-En toda tuberculosis pulmonar|No están indicados de rutina.",
        "-En la infección latente|No están indicados.",
        "-Nunca|Están indicados en algunas formas."),
    ]),

    adversos: s("goodman-tbc", [
      t("A", "Hepatotoxicidad (isoniazida, rifampicina, pirazinamida), neuropatía (isoniazida), orina y lágrimas anaranjadas e interacciones (rifampicina), hiperuricemia y artralgias (pirazinamida), neuritis óptica (etambutol), rash. Los síntomas digestivos leves no obligan a suspender; la ictericia o la hepatitis con síntomas sí."),
      q("A", "rtbc-adv-1", "terapeutica", 1, "Un paciente que empezó el tratamiento consulta asustado porque orina color naranja. ¿Qué le decís?", "Que es un efecto esperado y benigno de la rifampicina, que tiñe la orina, las lágrimas y el sudor.",
        "+Que es un efecto esperado de la rifampicina|Tiñe orina, lágrimas y sudor.",
        "-Que es sangrado y suspenda todo|Es un efecto benigno.",
        "-Que tiene una infección urinaria|No es lo más probable.",
        "-Que es una falla renal|No es lo más probable."),
    ]),

    "comp-agudas": s("mandell-tbc harrison-erc", [
      t("A", "Hemoptisis masiva, neumotórax, insuficiencia respiratoria en la miliar, meningitis tuberculosa con hidrocefalia, insuficiencia suprarrenal, síndrome inflamatorio de reconstitución inmune al iniciar antirretrovirales en personas con VIH, hepatitis por fármacos."),
      q("C", "rtbc-ca-1", "integracion", 3, "Una persona con VIH y tuberculosis empeora con fiebre y adenopatías a las semanas de iniciar antirretrovirales. ¿Qué pensás?", "Un síndrome inflamatorio de reconstitución inmune: la recuperación inmune reacciona contra los antígenos del bacilo; se sigue el tratamiento y se descarta resistencia.",
        "+Síndrome inflamatorio de reconstitución inmune|La inmunidad recuperada reacciona contra el bacilo.",
        "-Fracaso seguro del tratamiento|Hay que considerar la reconstitución inmune.",
        "-Alergia a los antirretrovirales|No es lo más probable.",
        "-Una gripe sin relación|Hay que pensar en la reconstitución."),
    ]),

    "comp-cronicas": s("robbins-tbc mandell-tbc", [
      t("A", "Secuelas pulmonares (fibrosis, bronquiectasias, cavidades residuales con aspergiloma, hemoptisis recurrente, obstrucción crónica), pericarditis constrictiva, secuelas neurológicas de la meníngea, deformidades vertebrales, insuficiencia suprarrenal, recaídas y resistencia si el tratamiento fue incompleto."),
      q("B", "rtbc-cc-1", "clinica", 2, "Un paciente con una cavidad tuberculosa curada tiene hemoptisis recurrente y una masa móvil dentro de la cavidad. ¿Qué es?", "Un aspergiloma: una bola de hongos que coloniza la cavidad residual.",
        "+Un aspergiloma en la cavidad residual|Es una bola de hongos.",
        "-Una recaída tuberculosa segura|Hay que pensar en aspergiloma.",
        "-Un cáncer siempre|No es lo más probable.",
        "-Un cuerpo extraño|No es lo habitual."),
    ]),

    pronostico: s("oms-tbc msal-tbc", [
      t("A", "La tuberculosis sensible tratada correctamente se cura en la gran mayoría. El pronóstico empeora con el diagnóstico tardío, el VIH sin tratamiento, la resistencia, la desnutrición, las formas meníngea y miliar y el abandono del tratamiento. Sin tratamiento, la mortalidad de la pulmonar bacilífera es alta."),
      q("A", "rtbc-pro-1", "clinica", 1, "¿Qué factor aumenta el riesgo de recaída y resistencia?", "El abandono o el tratamiento incompleto.",
        "+El abandono o el tratamiento incompleto|Selecciona bacilos resistentes.",
        "-Completar el tratamiento|Reduce las recaídas.",
        "-Comer bien|Favorece la curación.",
        "-La ventilación del hogar|Reduce la transmisión."),
    ]),

    prevencion: s("msal-tbc msal-vacunas-bcg", [
      t("A", "Diagnóstico y tratamiento temprano de los casos (la medida más eficaz para cortar la transmisión), estudio de contactos, tratamiento de la infección latente en grupos de riesgo, vacuna BCG al nacer (protege de las formas graves en niños: meníngea y miliar), control de infecciones en instituciones, mejores condiciones de vivienda y alimentación, diagnóstico y tratamiento del VIH."),
      q("A", "rtbc-pre-1", "integracion", 1, "¿De qué protege principalmente la vacuna BCG?", "De las formas graves de tuberculosis en los niños, como la meníngea y la miliar.",
        "+De las formas graves en niños|Meníngea y miliar.",
        "-De toda tuberculosis en adultos para siempre|Su protección en adultos es limitada.",
        "-Del VIH|No protege del VIH.",
        "-De la gripe|No tiene relación."),
    ]),

    seguimiento: s("msal-tbc", [
      t("A", "Controles mensuales de adherencia, peso, síntomas y efectos adversos; baciloscopía de control al final de la fase inicial y al final del tratamiento en la pulmonar; hepatograma si hay síntomas o factores de riesgo; control visual con etambutol. Si la baciloscopía sigue positiva, se evalúa resistencia. Se registra el resultado del tratamiento (curado, completo, fracaso, abandono)."),
      q("B", "rtbc-seg-1", "diagnostico", 2, "La baciloscopía sigue positiva al final de la fase inicial. ¿Qué hacés?", "Reviso la adherencia y pido cultivo con prueba de sensibilidad para descartar resistencia.",
        "+Reviso la adherencia y pido cultivo con sensibilidad|Hay que descartar resistencia.",
        "-Suspendo todo|No es lo indicado.",
        "-Considero que está curado|La baciloscopía positiva lo descarta.",
        "-Agrego un solo fármaco nuevo|Puede generar más resistencia."),
    ]),

    comunitaria: s("msal-tbc oms-tbc", [
      t("A", "La tuberculosis es de notificación obligatoria; el tratamiento y los estudios son gratuitos. La búsqueda activa en poblaciones vulnerables, el estudio de contactos, la reducción del estigma y la articulación con programas sociales y de VIH son claves. La ley nacional de respuesta integral al VIH, hepatitis virales, ITS y tuberculosis protege los derechos de las personas afectadas."),
      q("A", "rtbc-com-1", "integracion", 1, "¿Por qué la tuberculosis es de notificación obligatoria?", "Para estudiar a los contactos, asegurar el tratamiento y controlar la transmisión en la comunidad.",
        "+Para estudiar contactos, asegurar el tratamiento y controlar la transmisión|Es una medida de salud pública.",
        "-Para castigar al paciente|No es su objetivo.",
        "-Para cobrar el tratamiento|El tratamiento es gratuito.",
        "-No es de notificación obligatoria|Es de notificación obligatoria."),
    ]),

    integracion: s("mandell-tbc msal-tbc", [
      tab("A", "Tuberculosis en otras áreas", "Área|Qué hay que saber", [
        "Infectología|Coinfección con VIH; interacciones con antirretrovirales",
        "Reumatología|Buscar la latente antes de inhibidores del factor de necrosis tumoral",
        "Obstetricia|Se trata en el embarazo con el esquema de primera línea y piridoxina",
        "Pediatría|Formas graves; BCG; estudio de contactos",
        "Nefrología|Diálisis como factor de riesgo; ajuste de etambutol",
        "Salud mental y consumos|Alcohol y consumo de sustancias dificultan la adherencia",
      ]),
      q("B", "rtbc-int-1", "integracion", 2, "Una embarazada tiene tuberculosis pulmonar. ¿Se trata durante el embarazo?", "Sí, con el esquema de primera línea y piridoxina, porque la tuberculosis no tratada es mucho más riesgosa para la madre y el bebé.",
        "+Sí, con el esquema de primera línea y piridoxina|La enfermedad no tratada es más riesgosa.",
        "-No, se espera al parto|Aumenta el riesgo para la madre y el bebé.",
        "-Solo con un fármaco|Genera resistencia.",
        "-Se interrumpe el embarazo siempre|No está indicado."),
    ]),

    casos: s("msal-tbc oms-tbc", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Mario, 35 años, vive en una casa con muchas personas, tos con expectoración de un mes, fiebre a la tarde y pérdida de peso. ¿Qué hacés?", "Sintomático respiratorio: baciloscopía seriada, prueba molecular rápida, cultivo, radiografía y prueba de VIH. Si se confirma: esquema de cuatro fármacos, tratamiento observado, notificación y estudio de los convivientes."),
      trib("B", "Caso 2 (ficticio). Clara, 4 años, conviviente de su abuelo con tuberculosis bacilífera, sin síntomas y con radiografía normal. ¿Qué hacés?", "Descartada la enfermedad activa, le indico tratamiento preventivo de la infección latente, aunque la prueba inmunológica sea negativa por su edad, y la sigo de cerca."),
      trib("C", "Caso 3 (ficticio). Diego, 40 años, con VIH sin tratamiento, fiebre, tos y radiografía con patrón miliar. ¿Qué hacés?", "Sospecha de tuberculosis miliar: muestras de esputo y otros sitios, prueba molecular, punción lumbar si hay síntomas neurológicos, esquema de cuatro fármacos y antirretrovirales en las semanas siguientes cuidando las interacciones con la rifampicina."),
    ]),

    preguntas: s("robbins-tbc goodman-tbc", [
      trib("B", "¿Por qué la tuberculosis de reactivación prefiere los ápices?", "Porque los ápices tienen mayor presión de oxígeno y menor drenaje linfático, condiciones que favorecen al bacilo aerobio."),
      trib("B", "¿Por qué no se trata la tuberculosis con un solo fármaco?", "Porque hay mutantes resistentes de entrada en la población bacilar: un solo fármaco los selecciona y aparece resistencia."),
      trib("C", "¿Por qué el VIH reactiva la tuberculosis latente?", "Porque destruye los linfocitos CD4 que mantienen activados a los macrófagos y la estructura de los granulomas."),
      trib("C", "¿Por qué la rifampicina complica el tratamiento de tantas otras enfermedades?", "Porque es un inductor potente del citocromo P450 y de la glucoproteína P, y baja los niveles de muchos fármacos."),
    ]),

    bibliografia: s("msal-tbc oms-tbc msal-vacunas-bcg mandell-tbc robbins-tbc goodman-tbc argente-tbc", [
      t("A", "El manejo sigue la guía nacional para el diagnóstico y tratamiento de la tuberculosis en el primer nivel, las directrices consolidadas de la OMS y el calendario de vacunación, además de los tratados de infectología, patología, farmacología y semiología. Los esquemas y las dosis se cotejan con la edición vigente."),
    ]),
  },
};
