import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de delirium (síndrome confusional agudo). Dosis de antipsicóticos y tiamina en "verificar".
 */

export const FARMACOS_DELIRIUM: Record<string, Farmaco> = {
  haloperidol: {
    id: "haloperidol",
    nombre: "Haloperidol",
    grupo: "Antipsicóticos típicos; butirofenonas",
    diana: "Receptores de dopamina D2 del sistema nervioso central.",
    mecanismo: "Bloquea los receptores D2 de dopamina en las vías mesolímbicas, lo que reduce la agitación, las alucinaciones y las ideas delirantes. Tiene poco efecto anticolinérgico y sedante, y en la vía nigroestriada produce síntomas extrapiramidales.",
    efectos: "Controla la agitación grave y los síntomas psicóticos del delirium, sin tratar la causa ni acortar el cuadro de forma demostrada.",
    indicaciones: "Delirium con agitación que pone en riesgo al paciente o a otros, o con síntomas psicóticos angustiantes, cuando fallan las medidas no farmacológicas; siempre en dosis bajas y por poco tiempo.",
    contraindicaciones: "Enfermedad de Parkinson y demencia por cuerpos de Lewy, QT prolongado, síndrome neuroléptico maligno previo; no se usa en la abstinencia alcohólica como tratamiento principal.",
    adversos: "Síntomas extrapiramidales, acatisia, prolongación del QT con arritmias, síndrome neuroléptico maligno, sedación excesiva; en adultos mayores con demencia aumenta la mortalidad.",
    interacciones: "Con otros fármacos que prolongan el QT aumenta el riesgo de arritmias; los inductores enzimáticos bajan su nivel.",
    eleccion: "Se elige cuando la agitación es peligrosa porque actúa rápido y tiene poco efecto anticolinérgico, en la menor dosis y el menor tiempo posibles.",
    fuentes: ["goodman-del", "nice-del"],
    verificar: ["Dosis en adultos mayores, vía y control del QT según la guía vigente."],
  },
  tiamina: {
    id: "tiamina",
    nombre: "Tiamina (vitamina B1)",
    grupo: "Vitaminas del complejo B",
    diana: "Enzimas del metabolismo de la glucosa: piruvato deshidrogenasa, alfa-cetoglutarato deshidrogenasa y transcetolasa.",
    mecanismo: "Es el cofactor de enzimas clave para obtener energía de la glucosa. Su déficit impide que las neuronas usen la glucosa y produce daño en zonas de alto consumo como los tubérculos mamilares, el tálamo y el tronco cerebral.",
    efectos: "Previene y trata la encefalopatía de Wernicke y evita la progresión al síndrome de Korsakoff.",
    indicaciones: "Consumo crónico de alcohol, desnutrición, vómitos prolongados, cirugía bariátrica, toda confusión con sospecha de déficit; se da antes de la glucosa en el paciente de riesgo.",
    contraindicaciones: "Hipersensibilidad a la tiamina, que es muy rara.",
    adversos: "Muy bien tolerada; raramente reacciones alérgicas con la vía endovenosa.",
    interacciones: "No tiene interacciones relevantes; la glucosa sin tiamina puede precipitar la encefalopatía en el paciente con déficit.",
    eleccion: "Se elige porque es barata, segura y evita un daño cerebral irreversible: ante la duda, se da.",
    fuentes: ["goodman-del", "harrison-del"],
    verificar: ["Dosis, vía y duración según la guía vigente."],
  },
};

export const DELIRIUM_ORAL: PreguntaOral[] = [
  oral("rdel-or-def", 1, "definicion", "¿Qué es el delirium y cómo lo diferencia de una demencia?",
    "Es un síndrome confusional agudo: una alteración de la atención y de la conciencia que aparece en horas o días, fluctúa a lo largo del día y se debe a una causa médica, un fármaco o un tóxico. La demencia, en cambio, es un deterioro cognitivo progresivo de meses o años con atención conservada al principio. Ambos pueden coexistir: la demencia es el principal factor de riesgo del delirium.",
    "rdel-or-cam",
    "Alteración aguda de la atención|alteracion de la atencion|¿Qué es lo central del delirium?|La alteración aguda de la atención y de la conciencia.",
    "Fluctúa a lo largo del día|fluctua|¿Cómo evoluciona en el día?|Fluctúa, con momentos de lucidez y otros de confusión.",
    "Causa médica, fármaco o tóxico|causa medica|¿A qué se debe?|A una causa médica, un fármaco o un tóxico.",
    "Demencia: progresiva con atención conservada|demencia;progresivo|¿Cómo es la demencia?|Es progresiva, de meses o años, con atención conservada al principio."),
  oral("rdel-or-cam", 2, "criterios", "¿Cómo diagnostica el delirium al lado de la cama?",
    "Uso el método de evaluación de la confusión, conocido como CAM. Requiere un comienzo agudo con curso fluctuante y falta de atención, más pensamiento desorganizado o alteración del nivel de conciencia. Evalúo la atención con pruebas simples, como decir los meses del año al revés. Pregunto a la familia o a enfermería cómo estaba antes, porque el cambio respecto de lo basal es la clave.",
    null,
    "Comienzo agudo y fluctuante|comienzo agudo;fluctuante|¿Cuál es el primer criterio?|Comienzo agudo con curso fluctuante.",
    "Falta de atención|falta de atencion|¿Qué criterio es obligatorio además?|La falta de atención, que es obligatoria.",
    "Pensamiento desorganizado o conciencia alterada|pensamiento desorganizado|¿Qué se necesita además?|Pensamiento desorganizado o alteración del nivel de conciencia.",
    "Meses del año al revés|meses del ano al reves|¿Cómo evaluás la atención?|Pidiendo que diga los meses del año al revés."),
  oral("rdel-or-causas", 2, "etiologia", "¿Qué causas busca en un adulto mayor con delirium?",
    "Busco varias causas a la vez, porque suelen sumarse. Fármacos, sobre todo benzodiacepinas, anticolinérgicos, opioides y antihistamínicos. Infecciones, como la urinaria y la neumonía. Alteraciones metabólicas: sodio, glucemia, calcio, función renal y hepática, hipoxemia. Retención urinaria, constipación, dolor, deshidratación, abstinencia de alcohol o benzodiacepinas, y eventos neurológicos o cardíacos como un ACV o un infarto.",
    null,
    "Fármacos anticolinérgicos y benzodiacepinas|benzodiacepinas;anticolinergicos|¿Qué fármacos revisás?|Benzodiacepinas, anticolinérgicos, opioides y antihistamínicos.",
    "Infecciones urinaria y respiratoria|infecciones;neumonia|¿Qué infecciones buscás?|Sobre todo la urinaria y la neumonía.",
    "Alteraciones metabólicas|sodio;glucemia|¿Qué alteraciones metabólicas?|Sodio, glucemia, calcio, función renal y hepática, hipoxemia.",
    "Retención, constipación y dolor|retencion urinaria;constipacion|¿Qué causas simples no se te pueden pasar?|La retención urinaria, la constipación y el dolor."),
  oral("rdel-or-tto", 2, "tto-no-farmacologico", "¿Cómo trata un delirium?",
    "Lo central es buscar y tratar la causa. Además aplico medidas no farmacológicas: reorientar al paciente, tener cerca a la familia, anteojos y audífonos, luz de día y oscuridad de noche, respetar el sueño, movilizarlo pronto, hidratarlo y evitar sondas y sujeciones. Suspendo los fármacos que confunden. Solo uso antipsicóticos en dosis bajas y por poco tiempo si la agitación pone en peligro al paciente, y evito las benzodiacepinas salvo en la abstinencia.",
    null,
    "Tratar la causa|tratar la causa|¿Qué es lo central?|Buscar y tratar la causa del delirium.",
    "Reorientar y acompañar|reorientar;familia|¿Qué medidas ambientales usás?|Reorientar, acompañar con la familia, anteojos y audífonos.",
    "Evitar sujeciones|sujeciones|¿Qué evitás?|Las sondas y las sujeciones físicas.",
    "Antipsicóticos solo si hay peligro|antipsicoticos;dosis bajas|¿Cuándo usás fármacos?|Antipsicóticos en dosis bajas si la agitación es peligrosa."),
  oral("rdel-or-hipoactivo", 3, "manifestaciones", "¿Qué es el delirium hipoactivo y por qué es importante?",
    "Es la forma en la que el paciente está somnoliento, apagado, lento y poco reactivo, sin agitación. Es la forma más frecuente en los adultos mayores y la que menos se diagnostica, porque se confunde con depresión, cansancio o con estar tranquilo. Tiene peor pronóstico que la forma hiperactiva. Por eso hay que evaluar activamente la atención en todo paciente internado de riesgo.",
    null,
    "Somnoliento y apagado|somnoliento;apagado|¿Cómo se presenta?|El paciente está somnoliento, apagado y lento, sin agitación.",
    "La más frecuente y menos diagnosticada|menos se diagnostica|¿Por qué es importante?|Es la más frecuente y la que menos se diagnostica.",
    "Se confunde con depresión|depresion|¿Con qué se confunde?|Con depresión, cansancio o con estar tranquilo.",
    "Peor pronóstico|peor pronostico|¿Cómo es su pronóstico?|Tiene peor pronóstico que la forma hiperactiva."),
  oral("rdel-or-wernicke", 2, "comp-agudas", "¿Cuándo sospecha una encefalopatía de Wernicke y qué hace?",
    "La sospecho en una persona con consumo de alcohol, desnutrición, vómitos prolongados o cirugía bariátrica que tiene confusión, alteraciones de los movimientos oculares o ataxia; la tríada completa aparece en pocos casos. Doy tiamina endovenosa en dosis altas antes de la glucosa, porque la glucosa sin tiamina puede empeorarla. Si no se trata, puede dejar un síndrome de Korsakoff con amnesia permanente.",
    null,
    "Alcohol o desnutrición|alcohol;desnutricion|¿En quién la sospechás?|En personas con alcohol, desnutrición, vómitos o cirugía bariátrica.",
    "Confusión, ojos y ataxia|ataxia|¿Qué signos buscás?|Confusión, alteraciones de los movimientos oculares y ataxia.",
    "Tiamina antes de la glucosa|tiamina;antes de la glucosa|¿Qué le das primero?|Tiamina endovenosa antes de la glucosa.",
    "Korsakoff si no se trata|korsakoff|¿Qué deja si no se trata?|Un síndrome de Korsakoff con amnesia permanente."),
];

export const DELIRIUM_EXPEDIENTE: ExpedienteManual = {
  id: "delirium",
  campaign: "delirium",
  resumen:
    "Síndrome confusional agudo: alteración de la atención y la conciencia de comienzo agudo y curso fluctuante, causada por una enfermedad médica, fármacos, tóxicos o su abstinencia. Es muy frecuente en adultos mayores internados, sobre todo con demencia. Se diagnostica con el CAM. El tratamiento es buscar y corregir las causas, aplicar medidas no farmacológicas y suspender fármacos que confunden; los antipsicóticos se reservan para la agitación peligrosa. Las benzodiacepinas se usan solo en la abstinencia. Aumenta la mortalidad y el deterioro funcional.",
  relacionados: ["consumo-alcohol", "acv", "depresion", "meningitis", "traumatismo-craneo"],
  oral: DELIRIUM_ORAL,
  secciones: {
    definicion: s("nice-del harrison-del", [
      t("A", "El delirium es un síndrome neuropsiquiátrico agudo con alteración de la atención y de la conciencia, que se instala en horas o días, fluctúa durante el día y es consecuencia de una condición médica, una intoxicación, una abstinencia o un fármaco. Es una urgencia médica: indica que algo está fallando en el organismo."),
      q("A", "rdel-def-1", "conocimiento", 1, "¿Cuál es la alteración central del delirium?", "La alteración de la atención, de comienzo agudo y curso fluctuante.",
        "+La alteración aguda de la atención|Con curso fluctuante.",
        "-La pérdida de memoria lenta de años|Es típica de la demencia.",
        "-La tristeza persistente|Es típica de la depresión.",
        "-La fiebre|No define al delirium."),
    ]),

    clasificacion: s("nice-del", [
      tab("A", "Formas de delirium", "Forma|Cómo se ve|Riesgo", [
        "Hiperactivo|Agitación, inquietud, alucinaciones|Caídas, arrancarse vías",
        "Hipoactivo|Somnolencia, lentitud, apatía|Se subdiagnostica; peor pronóstico",
        "Mixto|Alterna entre ambos|Frecuente",
      ]),
      q("B", "rdel-cla-1", "clinica", 2, "¿Cuál es la forma de delirium más frecuente en los adultos mayores?", "La hipoactiva, que se subdiagnostica porque el paciente parece tranquilo.",
        "+La hipoactiva|Se subdiagnostica porque parece tranquilo.",
        "-La hiperactiva siempre|Es la más visible, no la más frecuente.",
        "-No hay formas distintas|Hay tres formas.",
        "-La forma catatónica|No es la clasificación habitual."),
    ]),

    epidemiologia: s("harrison-del", [
      t("A", "Es muy frecuente en adultos mayores internados, en el posoperatorio (sobre todo de cadera y cirugía cardíaca), en terapia intensiva y al final de la vida. Muchas veces no se detecta. Se asocia a mayor mortalidad, estadía prolongada, institucionalización y deterioro cognitivo posterior."),
      q("A", "rdel-epi-1", "integracion", 1, "¿En qué contexto quirúrgico es muy frecuente el delirium?", "En el posoperatorio de la fractura de cadera en adultos mayores.",
        "+En el posoperatorio de cadera en adultos mayores|Es un contexto muy típico.",
        "-En la cirugía de uñas en jóvenes|Es muy raro en ese contexto.",
        "-Nunca en el posoperatorio|Es frecuente en el posoperatorio.",
        "-Solo en niños operados|Es más frecuente en adultos mayores."),
    ]),

    etiologia: s("harrison-del beers-del", [
      t("A", "Casi siempre es multifactorial. Fármacos (benzodiacepinas, anticolinérgicos, opioides, antihistamínicos, corticoides, antiparkinsonianos), infecciones, hipoxemia, alteraciones del sodio, la glucemia o el calcio, insuficiencia renal o hepática, deshidratación, retención urinaria, constipación, dolor, abstinencia de alcohol o benzodiacepinas, ACV, convulsiones no convulsivas, traumatismos de cráneo, infarto, privación de sueño."),
      q("B", "rdel-eti-1", "diferencial", 2, "Un adulto mayor con delirium tiene el abdomen distendido y dolor en el hipogastrio. ¿Qué buscás?", "Una retención urinaria, que es una causa simple y reversible de delirium.",
        "+Una retención urinaria|Es simple y reversible.",
        "-Una migraña|No explica el cuadro.",
        "-Una alergia alimentaria|No explica el cuadro.",
        "-Nada, es la edad|Siempre hay una causa."),
    ]),

    factores: s("nice-del", [
      t("A", "Predisponentes: edad avanzada, demencia, deterioro funcional, déficit visual o auditivo, depresión, consumo de alcohol, comorbilidades. Precipitantes: cirugía, infecciones, fármacos nuevos, sondas, sujeciones, deshidratación, desnutrición, internación en terapia intensiva, privación de sueño, dolor no tratado. Cuantos más predisponentes, menos precipitante hace falta."),
      perla("B", "En una persona con demencia, una infección urinaria leve puede alcanzar para desencadenar un delirium: cuanto más frágil, menor el golpe que hace falta."),
      q("B", "rdel-fac-1", "integracion", 2, "¿Cuál es el principal factor predisponente de delirium?", "La demencia o el deterioro cognitivo previo.",
        "+La demencia o el deterioro cognitivo previo|Es el factor más fuerte.",
        "-Ser joven y sano|Es un factor protector.",
        "-Tener buena visión|No predispone.",
        "-Hacer ejercicio|No predispone."),
    ]),

    anatomia: s("guyton-del", [
      t("A", "La atención y la vigilia dependen del sistema reticular activador ascendente del tronco cerebral, el tálamo y la corteza prefrontal, conectados por vías colinérgicas, dopaminérgicas, noradrenérgicas y gabaérgicas. El delirium refleja una falla difusa de estas redes más que una lesión focal."),
      corr("B", "Redes de la atención", "Tronco, tálamo y corteza prefrontal conectados", "Falla difusa por inflamación, tóxicos o fármacos", "Inatención, fluctuación y alteración de la conciencia"),
      q("C", "rdel-ana-1", "fisiopatologia", 3, "¿Por qué el delirium se considera una falla difusa del cerebro?", "Porque afecta redes amplias de la atención y la vigilia, no una zona focal.",
        "+Porque afecta redes amplias de la atención|No una zona focal del cerebro.",
        "-Porque siempre hay un tumor|No es una lesión focal.",
        "-Porque afecta solo la médula|No afecta solo la médula.",
        "-No es una falla del cerebro|Es una disfunción cerebral aguda."),
    ]),

    histologia: s("robbins-del", [
      t("A", "En general no hay lesiones estructurales específicas: es una disfunción funcional. En la encefalopatía de Wernicke se ven lesiones hemorrágicas y necrosis en los tubérculos mamilares, la región periacueductal y el tálamo. En la encefalopatía hepática hay astrocitos de Alzheimer tipo II por el amoníaco."),
      q("B", "rdel-his-1", "integracion", 2, "¿Qué estructuras se dañan típicamente en la encefalopatía de Wernicke?", "Los tubérculos mamilares, el tálamo y la región periacueductal.",
        "+Tubérculos mamilares, tálamo y periacueductal|Son zonas de alto consumo de glucosa.",
        "-El cerebelo solamente|No es lo típico.",
        "-La médula espinal|No es lo típico.",
        "-Ninguna|Hay lesiones típicas."),
    ]),

    fisiologia: s("guyton-del", [
      t("A", "La acetilcolina es clave para la atención y la memoria; su déficit favorece el delirium, por eso los anticolinérgicos lo precipitan. El exceso de dopamina favorece la agitación y la psicosis. El GABA reduce la actividad neuronal: las benzodiacepinas lo potencian y confunden, y su abstinencia lo deja sin freno. El ritmo de sueño y vigilia depende de la luz y la melatonina."),
      q("B", "rdel-fis-1", "terapeutica", 2, "¿Por qué los fármacos anticolinérgicos precipitan el delirium?", "Porque bloquean la acetilcolina, que es clave para la atención y la memoria.",
        "+Porque bloquean la acetilcolina|Clave para la atención y la memoria.",
        "-Porque aumentan la acetilcolina|La bloquean.",
        "-Porque son estimulantes suaves|No es el mecanismo.",
        "-No lo precipitan|Sí lo precipitan."),
    ]),

    bioquimica: s("harrison-del", [
      t("A", "Hiponatremia e hipernatremia, hipoglucemia e hiperglucemia, hipercalcemia, uremia, amoníaco elevado en la insuficiencia hepática, hipoxemia e hipercapnia, déficit de tiamina y de vitamina B12, hipotiroidismo. Todas alteran el metabolismo neuronal o los neurotransmisores."),
      q("B", "rdel-bio-1", "diagnostico", 2, "¿Qué estudio simple hay que hacer al instante ante cualquier confusión aguda?", "Una glucemia capilar, porque la hipoglucemia es frecuente, grave y fácil de tratar.",
        "+Una glucemia capilar|La hipoglucemia es grave y tratable.",
        "-Una resonancia de entrada|No es lo primero.",
        "-Una biopsia cerebral|No está indicada.",
        "-Ninguno|La glucemia es obligatoria."),
    ]),

    "fp-molecular": s("harrison-del", [
      cad("A", "Mecanismo del delirium", "Agresión|Infección, cirugía, fármaco, tóxico|Inflamación sistémica.", "Neuroinflamación|Citoquinas que llegan al cerebro|Activan la microglía.", "Neurotransmisores|Déficit de acetilcolina, exceso de dopamina|Alteran la atención.", "Redes|Falla de las conexiones de la atención|Inatención y fluctuación.", "Recuperación|Al corregir la causa|A veces con daño persistente."),
      q("C", "rdel-fpm-1", "fisiopatologia", 3, "¿Cómo puede una infección fuera del cerebro producir delirium?", "Mediante citoquinas inflamatorias que activan la microglía y alteran los neurotransmisores.",
        "+Mediante citoquinas que activan la microglía|Y alteran los neurotransmisores.",
        "-Porque las bacterias siempre llegan al cerebro|No hace falta que lleguen.",
        "-No puede producirlo|Es una causa muy frecuente.",
        "-Por la fiebre sola siempre|No es el único mecanismo."),
    ]),

    "fp-sistemica": s("nice-del", [
      cad("A", "Consecuencias del delirium", "Agitación|Caídas, arrancamiento de vías|Lesiones.", "Inmovilidad|Úlceras por presión, trombosis|Deterioro funcional.", "Aspiración|Disfagia y sedación|Neumonía.", "Estadía|Internación más larga|Más complicaciones.", "Largo plazo|Deterioro cognitivo y funcional|Institucionalización."),
      q("B", "rdel-fps-1", "clinica", 2, "¿Por qué el delirium aumenta el riesgo de neumonía?", "Porque la sedación y la confusión favorecen la aspiración de alimentos o secreciones.",
        "+Porque favorece la aspiración|Por la sedación y la confusión.",
        "-Porque produce asma|No es el mecanismo.",
        "-Porque baja la temperatura|No es el mecanismo.",
        "-No la aumenta|Sí la aumenta."),
    ]),

    "anatomia-patologica": s("robbins-del", [
      t("A", "La mayoría de los delirium no deja lesiones visibles. Las lesiones dependen de la causa: infarto o hemorragia en el ACV, hematoma subdural en el traumatismo, lesiones de Wernicke, edema cerebral en las encefalopatías metabólicas graves, meningitis o encefalitis con infiltrado inflamatorio."),
      q("B", "rdel-ap-1", "diferencial", 2, "¿Qué lesión hay que descartar en un adulto mayor anticoagulado con delirium después de una caída?", "Un hematoma subdural, con una tomografía de cerebro.",
        "+Un hematoma subdural|Con una tomografía de cerebro.",
        "-Una fractura de dedo|No explica la confusión.",
        "-Una conjuntivitis|No explica la confusión.",
        "-Nada, es la edad|Hay que descartar el hematoma."),
    ]),

    manifestaciones: s("nice-del harrison-del", [
      t("A", "Inatención, desorientación, pensamiento desorganizado, lenguaje incoherente, alteración del ciclo de sueño y vigilia, alucinaciones visuales, ideas delirantes, agitación o somnolencia, labilidad emocional, empeoramiento al atardecer. Fluctúa con períodos de lucidez. Los familiares suelen notar que no está como siempre."),
      q("A", "rdel-man-1", "clinica", 1, "¿Qué tipo de alucinaciones son típicas del delirium?", "Las visuales, como ver insectos, personas o animales que no están.",
        "+Las visuales|Ver insectos, personas o animales.",
        "-Las auditivas exclusivamente|Son más típicas de la esquizofrenia.",
        "-Las gustativas siempre|No son las típicas.",
        "-Ninguna|Las visuales son frecuentes."),
    ]),

    semiologia: s("cam-del nice-del", [
      t("A", "Evaluar la atención (meses del año al revés, contar hacia atrás desde 20), el nivel de conciencia y la orientación. Signos vitales, saturación, glucemia, hidratación, signos de infección, globo vesical, constipación, dolor, signos de foco neurológico, rigidez de nuca, asterixis, signos de abstinencia (temblor, sudoración, taquicardia). Siempre comparar con el estado previo según la familia."),
      q("A", "rdel-sem-1", "clinica", 1, "¿Qué prueba simple sirve para evaluar la atención?", "Pedirle que diga los meses del año al revés.",
        "+Decir los meses del año al revés|Es una prueba rápida de atención.",
        "-Medir la presión arterial|No evalúa la atención.",
        "-Palpar el abdomen|No evalúa la atención.",
        "-Preguntar el grupo sanguíneo|No evalúa la atención."),
    ]),

    diagnostico: s("nice-del cam-del", [
      cad("A", "Ante una confusión aguda", "Reconocer|Cambio agudo con inatención|CAM.", "Urgencias|Glucemia, saturación, signos vitales|Corregir lo que amenaza.", "Revisar|Fármacos nuevos y suspendidos, alcohol|Tóxicos y abstinencia.", "Buscar|Infección, metabólico, retención, dolor|Laboratorio y examen.", "Neurológico|Foco, caída, anticoagulación|Tomografía o punción si corresponde."),
      q("B", "rdel-dx-1", "diagnostico", 2, "¿Cuándo pedís una tomografía de cerebro en un delirium?", "Si hay foco neurológico, caída o traumatismo, anticoagulación o no se encuentra otra causa.",
        "+Si hay foco, caída, anticoagulación o no hay otra causa|No a todos de rutina.",
        "-A todos sin excepción|No está indicada de rutina.",
        "-Nunca|A veces es necesaria.",
        "-Solo si tiene fiebre|No es el criterio."),
    ]),

    criterios: s("cam-del", [
      t("A", "El CAM requiere: comienzo agudo y curso fluctuante, y falta de atención, más pensamiento desorganizado o alteración del nivel de conciencia. Existen versiones para terapia intensiva (CAM-UCI) y pruebas breves como el 4AT. Los criterios del manual diagnóstico de psiquiatría incluyen la alteración de la atención y la conciencia, de desarrollo breve, con alteración cognitiva y evidencia de una causa."),
      q("B", "rdel-cri-1", "diagnostico", 2, "¿Qué dos elementos son obligatorios en el CAM?", "El comienzo agudo con curso fluctuante y la falta de atención.",
        "+Comienzo agudo fluctuante y falta de atención|Más uno de los otros dos.",
        "-Fiebre y cefalea|No son criterios del CAM.",
        "-Pérdida de peso y tos|No son criterios del CAM.",
        "-Alucinaciones auditivas y tristeza|No son criterios del CAM."),
    ]),

    laboratorio: s("nice-del", [
      t("A", "Glucemia, hemograma, ionograma con sodio, calcio, función renal y hepática, gases arteriales si hay sospecha de hipoxemia o hipercapnia, orina completa y urocultivo según la clínica, hemocultivos si hay fiebre, función tiroidea, vitamina B12, amoníaco si hay hepatopatía, dosaje de fármacos (digoxina, litio) y tóxicos según el caso, electrocardiograma."),
      q("B", "rdel-lab-1", "diagnostico", 2, "¿Por qué no basta con una bacteriuria para atribuir el delirium a una infección urinaria?", "Porque la bacteriuria asintomática es frecuente en adultos mayores y puede ocultar otra causa.",
        "+La bacteriuria asintomática es frecuente|Puede ocultar otra causa.",
        "-Porque la orina siempre es estéril|No es así en adultos mayores.",
        "-Sí basta siempre|Hay que buscar otras causas.",
        "-Porque las infecciones no confunden|Pueden confundir."),
    ]),

    imagenes: s("harrison-del", [
      t("A", "La radiografía de tórax busca neumonía o insuficiencia cardíaca. La tomografía de cerebro se pide ante foco neurológico, caída, anticoagulación o falta de otra causa. La punción lumbar se hace si se sospecha meningitis o encefalitis. El electroencefalograma ayuda a descartar un estado epiléptico no convulsivo."),
      q("C", "rdel-img-1", "diagnostico", 3, "¿Qué estudio ayuda a descartar un estado epiléptico no convulsivo en un paciente confuso?", "El electroencefalograma, que muestra la actividad epiléptica continua.",
        "+El electroencefalograma|Detecta la actividad epiléptica continua.",
        "-La radiografía de tórax|No evalúa la actividad cerebral.",
        "-La ecografía abdominal|No evalúa la actividad cerebral.",
        "-La espirometría|No evalúa la actividad cerebral."),
    ]),

    diferenciales: s("harrison-del", [
      t("A", "Demencia (progresiva, atención conservada al inicio), depresión (sobre todo con el delirium hipoactivo), psicosis primaria (atención y conciencia conservadas, alucinaciones auditivas), afasia por ACV, estado epiléptico no convulsivo, demencia por cuerpos de Lewy (fluctuaciones y alucinaciones visuales, muy sensible a antipsicóticos)."),
      q("B", "rdel-dif-1", "diferencial", 2, "¿Qué diferencia una psicosis primaria de un delirium?", "En la psicosis primaria la atención y la conciencia suelen estar conservadas y las alucinaciones son auditivas.",
        "+En la psicosis la atención y la conciencia están conservadas|Y las alucinaciones son auditivas.",
        "-En la psicosis siempre hay fiebre|No es lo característico.",
        "-No hay diferencias|Hay diferencias claras.",
        "-La psicosis es siempre aguda y fluctuante|Eso es el delirium."),
    ]),

    "tto-no-farmacologico": s("nice-del", [
      t("A", "Reorientación frecuente con reloj, calendario y explicaciones, presencia de la familia, anteojos y audífonos, luz natural de día y oscuridad y silencio de noche, evitar interrupciones del sueño, movilización temprana, hidratación y nutrición, control del dolor, evitar sondas, vías innecesarias y sujeciones físicas, evitar cambios de habitación, comunicación calma y simple."),
      q("A", "rdel-tnf-1", "terapeutica", 1, "¿Por qué hay que evitar las sujeciones físicas en el delirium?", "Porque aumentan la agitación, las lesiones y las complicaciones de la inmovilidad.",
        "+Aumentan la agitación y las lesiones|Y las complicaciones de la inmovilidad.",
        "-Porque curan el delirium|No lo curan.",
        "-Porque son siempre necesarias|Deben evitarse.",
        "-No hay que evitarlas|Empeoran el cuadro."),
    ]),

    "tto-farmacologico": s("nice-del goodman-del beers-del", [
      tab("A", "Fármacos en el delirium (orientativo)", "Situación|Opción|Notas", [
        "Agitación peligrosa|Haloperidol en dosis bajas|Por poco tiempo, controlar el QT",
        "Parkinson o cuerpos de Lewy|Evitar haloperidol|Antipsicóticos atípicos con cautela",
        "Abstinencia alcohólica|Benzodiacepinas|Más tiamina",
        "Riesgo de Wernicke|Tiamina antes de la glucosa|Endovenosa en dosis altas",
        "Dolor|Analgesia adecuada|El dolor no tratado confunde",
      ]),
      far("A", "haloperidol"),
      far("A", "tiamina"),
      far("B", "benzodiacepinas"),
      q("A", "rdel-tf-1", "terapeutica", 1, "¿Las benzodiacepinas son el tratamiento del delirium en general?", "No: lo empeoran; se reservan para la abstinencia de alcohol o benzodiacepinas.",
        "+No, lo empeoran salvo en la abstinencia|Se reservan para la abstinencia.",
        "-Sí, siempre|Empeoran el delirium.",
        "-Sí, en dosis altas|Aumentan la confusión.",
        "-Sí, en la demencia|Empeoran la confusión."),
      q("B", "rdel-tf-2", "terapeutica", 2, "¿Por qué se evita el haloperidol en la demencia por cuerpos de Lewy o el Parkinson?", "Porque estos pacientes son muy sensibles a los antipsicóticos y pueden tener reacciones graves y empeorar el parkinsonismo.",
        "+Por la sensibilidad grave a los antipsicóticos|Puede empeorar el parkinsonismo.",
        "-Porque cura el Parkinson|No lo cura.",
        "-No hay que evitarlo|Debe evitarse.",
        "-Porque baja la presión de forma deseable|No es el motivo."),
      q("C", "rdel-tf-3", "terapeutica", 3, "¿Qué control hacés antes y durante el uso de haloperidol?", "Un electrocardiograma para medir el QT, porque puede prolongarlo y producir arritmias.",
        "+Un electrocardiograma con el QT|Puede prolongarlo y dar arritmias.",
        "-Una espirometría|No es el control necesario.",
        "-Una densitometría|No es el control necesario.",
        "-Ninguno|El QT debe controlarse."),
    ], ["Dosis de haloperidol en adultos mayores y alternativas según la guía vigente."]),

    mecanismos: s("goodman-del", [
      t("A", "Haloperidol: bloquea receptores D2 de dopamina. Antipsicóticos atípicos (quetiapina): bloquean D2 y serotonina 5-HT2A, con menos efectos extrapiramidales. Benzodiacepinas: potencian el GABA en el receptor GABA-A; útiles en la abstinencia. Tiamina: cofactor del metabolismo de la glucosa. Dexmedetomidina: agonista alfa-2 en terapia intensiva."),
      q("B", "rdel-mec-1", "terapeutica", 2, "¿Por qué las benzodiacepinas sirven en la abstinencia alcohólica?", "Porque potencian el GABA, igual que el alcohol, y reemplazan el freno que falta al suspenderlo.",
        "+Porque potencian el GABA como el alcohol|Reemplazan el freno que falta.",
        "-Porque bloquean la dopamina|No es su mecanismo.",
        "-Porque son anticolinérgicos|No es su mecanismo.",
        "-No sirven|Son de elección en la abstinencia."),
    ]),

    indicaciones: s("nice-del", [
      t("A", "Haloperidol: agitación con riesgo para el paciente o terceros o síntomas psicóticos angustiantes, tras fallar las medidas no farmacológicas. Benzodiacepinas: abstinencia de alcohol o benzodiacepinas, convulsiones. Tiamina: consumo de alcohol, desnutrición, vómitos o cirugía bariátrica. No hay fármacos que prevengan el delirium de forma consistente."),
      q("A", "rdel-ind-1", "terapeutica", 1, "¿Cuándo está indicado el haloperidol en el delirium?", "Cuando la agitación pone en riesgo al paciente o a otros y fallaron las medidas no farmacológicas.",
        "+Cuando la agitación es peligrosa y fallaron otras medidas|En dosis bajas y por poco tiempo.",
        "-A todos los pacientes con delirium|No es de uso rutinario.",
        "-Para prevenirlo en todos|No previene de forma consistente.",
        "-Para el delirium hipoactivo siempre|No está indicado de rutina."),
    ]),

    adversos: s("goodman-del beers-del", [
      t("A", "Haloperidol: síntomas extrapiramidales, acatisia, QT prolongado, síndrome neuroléptico maligno. Atípicos: sedación, hipotensión, mayor mortalidad en demencia. Benzodiacepinas: sedación, depresión respiratoria, caídas, empeoramiento del delirium. Los criterios de Beers listan los fármacos a evitar en adultos mayores, como anticolinérgicos y benzodiacepinas."),
      q("B", "rdel-adv-1", "integracion", 2, "¿Para qué sirven los criterios de Beers?", "Para identificar los fármacos potencialmente inapropiados en adultos mayores, como anticolinérgicos y benzodiacepinas.",
        "+Para identificar fármacos inapropiados en adultos mayores|Como anticolinérgicos y benzodiacepinas.",
        "-Para diagnosticar el delirium|Esa es la función del CAM.",
        "-Para calcular la dosis de insulina|No es su función.",
        "-Para clasificar quemaduras|No es su función."),
    ]),

    "comp-agudas": s("harrison-del", [
      t("A", "Caídas y fracturas, autolesiones, arrancamiento de vías y sondas, aspiración y neumonía, deshidratación, úlceras por presión, sobresedación por fármacos, encefalopatía de Wernicke no tratada, delirium tremens con convulsiones y arritmias en la abstinencia alcohólica."),
      q("C", "rdel-ca-1", "clinica", 3, "¿Qué es el delirium tremens?", "Un delirium grave de la abstinencia alcohólica, con agitación, alucinaciones, fiebre, taquicardia y riesgo de muerte.",
        "+Un delirium grave de la abstinencia alcohólica|Con fiebre, taquicardia y riesgo de muerte.",
        "-Un temblor benigno de la vejez|Es un cuadro grave de abstinencia.",
        "-Una forma de demencia|Es un cuadro agudo.",
        "-Un efecto de la cafeína|Se debe a la abstinencia de alcohol."),
    ]),

    "comp-cronicas": s("nice-del", [
      t("A", "Deterioro cognitivo persistente, aceleración de una demencia previa, pérdida de la autonomía, institucionalización, síndrome de Korsakoff tras Wernicke, estrés postraumático por recuerdos del delirium, mayor mortalidad en el año siguiente."),
      q("B", "rdel-cc-1", "integracion", 2, "¿Qué secuela puede dejar una encefalopatía de Wernicke no tratada?", "Un síndrome de Korsakoff, con amnesia y confabulación permanentes.",
        "+Un síndrome de Korsakoff|Con amnesia y confabulación.",
        "-Una miopía|No tiene relación.",
        "-Una gota|No tiene relación.",
        "-Ninguna|Puede dejar secuelas graves."),
    ]),

    pronostico: s("harrison-del", [
      t("A", "Muchos se resuelven en días si se corrige la causa, pero algunos síntomas pueden persistir semanas o meses. El pronóstico es peor en los adultos mayores, con demencia, en la forma hipoactiva y en la terapia intensiva. Es un marcador de fragilidad y de riesgo de muerte."),
      q("A", "rdel-pro-1", "clinica", 1, "¿El delirium siempre se resuelve sin secuelas?", "No: puede dejar deterioro cognitivo y funcional, sobre todo en adultos mayores frágiles.",
        "+No, puede dejar deterioro cognitivo|Sobre todo en adultos mayores frágiles.",
        "-Sí, siempre|Puede dejar secuelas.",
        "-Sí, en horas|Puede durar semanas.",
        "-Nunca se resuelve|Muchos se resuelven."),
    ]),

    prevencion: s("nice-del beers-del", [
      t("A", "Programas multicomponente en adultos mayores internados: orientación, movilización, sueño, hidratación, nutrición, anteojos y audífonos, revisión de fármacos, evitar sondas y sujeciones, control del dolor, detección temprana con pruebas de atención. Revisión de la medicación con los criterios de Beers. Tiamina en personas de riesgo."),
      q("A", "rdel-pre-1", "terapeutica", 1, "¿Qué es lo más eficaz para prevenir el delirium en un adulto mayor internado?", "Un programa de medidas no farmacológicas combinadas: orientación, movilización, sueño, hidratación y revisión de fármacos.",
        "+Medidas no farmacológicas combinadas|Orientación, movilización, sueño e hidratación.",
        "-Dar haloperidol a todos|No previene de forma consistente.",
        "-Dar benzodiacepinas para dormir|Aumentan el riesgo.",
        "-Mantenerlo en la cama sin moverse|Aumenta el riesgo."),
    ]),

    seguimiento: s("nice-del", [
      t("A", "Evaluar la atención todos los días en la internación, registrar la evolución, informar a la familia, revisar la medicación al alta, evaluar la cognición semanas después para detectar deterioro persistente o demencia no conocida, planificar el apoyo en el hogar."),
      q("B", "rdel-seg-1", "clinica", 2, "¿Qué hacés después de un delirium en un adulto mayor sin diagnóstico de demencia?", "Reevalúo la cognición semanas después, porque puede revelar una demencia no conocida.",
        "+Reevaluar la cognición semanas después|Puede revelar una demencia previa.",
        "-Nada, ya pasó|Puede haber deterioro persistente.",
        "-Darle antipsicóticos de por vida|No es lo indicado.",
        "-Solo controlar la presión|No alcanza."),
    ]),

    comunitaria: s("nice-del", [
      t("A", "La educación de los familiares y del personal de salud permite reconocer el delirium a tiempo. El acompañamiento de la familia durante la internación reduce la confusión. La polifarmacia en adultos mayores es un problema de salud pública que favorece el delirium y las caídas."),
      q("A", "rdel-com-1", "integracion", 1, "¿Por qué es valioso que la familia acompañe a un adulto mayor internado?", "Porque reduce la confusión y ayuda a detectar el cambio respecto de cómo estaba antes.",
        "+Reduce la confusión y ayuda a detectar el cambio|La familia conoce su estado basal.",
        "-Porque causa delirium|No lo causa.",
        "-No tiene valor|Tiene mucho valor.",
        "-Solo para firmar papeles|Su presencia ayuda clínicamente."),
    ]),

    integracion: s("harrison-del", [
      tab("A", "Delirium en otras áreas", "Área|Qué hay que saber", [
        "Geriatría|Polifarmacia, criterios de Beers, fragilidad",
        "Cirugía|Posoperatorio de cadera y cirugía cardíaca",
        "Terapia intensiva|CAM-UCI, sedación mínima",
        "Toxicología|Abstinencia de alcohol, anticolinérgicos",
        "Neurología|ACV, meningitis, epilepsia no convulsiva",
      ]),
      q("B", "rdel-int-1", "integracion", 2, "¿Qué estrategia de sedación reduce el delirium en terapia intensiva?", "Usar la sedación mínima necesaria y evitar las benzodiacepinas cuando sea posible.",
        "+Sedación mínima y evitar benzodiacepinas|Reduce el delirium en terapia intensiva.",
        "-Sedación profunda para todos|Aumenta el delirium.",
        "-Benzodiacepinas en dosis altas|Aumentan el delirium.",
        "-No sedar nunca a nadie|A veces la sedación es necesaria."),
    ]),

    casos: s("nice-del cam-del", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Nora, 84 años, con demencia leve, desde ayer está somnolienta y no sigue la conversación. ¿Qué hacés?", "Evalúo la atención con el CAM, controlo signos vitales, glucemia y saturación, reviso fármacos nuevos, busco infección, retención urinaria, constipación, deshidratación y alteraciones del sodio, y aplico medidas no farmacológicas."),
      trib("B", "Caso 2 (ficticio). Ramón, 58 años, consumo diario de alcohol, internado hace dos días, con temblor, sudoración, taquicardia y alucinaciones visuales. ¿Qué hacés?", "Pienso en abstinencia alcohólica: doy tiamina antes de la glucosa, benzodiacepinas guiadas por síntomas, hidratación, corrijo electrolitos y monitoreo por riesgo de delirium tremens y convulsiones."),
      trib("C", "Caso 3 (ficticio). Elvira, 79 años, operada de cadera, agitada de noche, se quiere arrancar la vía y le dieron un antihistamínico para dormir. ¿Qué hacés?", "Suspendo el antihistamínico, controlo el dolor, busco retención y otras causas, aplico medidas de orientación y sueño, evito sujeciones, y uso haloperidol en dosis bajas solo si la agitación es peligrosa, con control del QT."),
    ]),

    preguntas: s("goodman-del harrison-del", [
      trib("B", "¿Por qué el delirium es una urgencia médica?", "Porque indica una enfermedad aguda subyacente y aumenta la mortalidad."),
      trib("B", "¿Por qué se da tiamina antes de la glucosa?", "Porque la glucosa sin tiamina puede precipitar o empeorar la encefalopatía de Wernicke."),
      trib("C", "¿Por qué el delirium empeora al atardecer?", "Por la menor estimulación, la fatiga y la alteración del ritmo circadiano."),
      trib("C", "¿Por qué el delirium hipoactivo tiene peor pronóstico?", "Porque se diagnostica tarde y suele reflejar una enfermedad más grave."),
    ]),

    bibliografia: s("nice-del cam-del beers-del harrison-del robbins-del goodman-del guyton-del", [
      t("A", "El manejo sigue la guía de NICE sobre delirium, el método de evaluación de la confusión (CAM), los criterios de Beers de la Sociedad Americana de Geriatría y los tratados de medicina interna, patología, farmacología y fisiología. Las dosis se cotejan con la edición vigente."),
    ]),
  },
};
