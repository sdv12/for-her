import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de epilepsia y crisis convulsivas. Dosis, tiempos del estado de mal y criterios de manejo en "verificar".
 */

export const FARMACOS_EPILEPSIA: Record<string, Farmaco> = {
  benzodiacepinas: {
    id: "benzodiacepinas",
    nombre: "Benzodiacepinas para crisis (lorazepam, diazepam, midazolam)",
    grupo: "Moduladores positivos del receptor GABA-A",
    diana: "Sitio de benzodiacepinas del receptor GABA-A, un canal de cloro.",
    mecanismo: "Se unen al receptor GABA-A y aumentan la frecuencia de apertura del canal de cloro cuando se une el GABA. Entra más cloro, la neurona se hiperpolariza y se frena la descarga sincrónica que sostiene la crisis.",
    efectos: "Cortan la crisis en minutos. Son la primera línea en la crisis prolongada y en el estado de mal epiléptico.",
    indicaciones: "Crisis que dura más de cinco minutos o crisis repetidas sin recuperación (estado de mal), por vía endovenosa, intramuscular (midazolam), bucal, nasal o rectal según disponibilidad. Abstinencia alcohólica. Ansiedad aguda.",
    contraindicaciones: "En la crisis prolongada el riesgo de no tratar supera al de la depresión respiratoria. Precaución en insuficiencia respiratoria, miastenia y apneas del sueño fuera de la urgencia.",
    adversos: "Depresión respiratoria e hipotensión (más con dosis repetidas, en mayores o con opioides o alcohol), sedación, amnesia. Se tiene listo el soporte de la vía aérea.",
    interacciones: "Opioides, alcohol y otros sedantes suman depresión respiratoria. El flumazenil revierte el efecto pero puede desencadenar crisis.",
    eleccion: "Se dan temprano porque cuanto más dura la crisis, menos responde: los receptores GABA-A se internalizan con la crisis prolongada.",
    fuentes: ["goodman-epi", "ilae-epi"],
    verificar: ["Dosis, vías e intervalos según la edad y el peso en la guía vigente."],
  },
  levetiracetam: {
    id: "levetiracetam",
    nombre: "Levetiracetam",
    grupo: "Antiepilépticos: ligandos de la proteína SV2A",
    diana: "Proteína de vesícula sináptica SV2A de la terminal presináptica.",
    mecanismo: "Se une a la proteína SV2A, que participa en la liberación de neurotransmisores desde las vesículas sinápticas, y reduce la liberación excesiva de glutamato durante las descargas epilépticas.",
    efectos: "Controla crisis focales y generalizadas; tiene amplio espectro, se puede dar por vía oral o endovenosa y casi no tiene interacciones.",
    indicaciones: "Epilepsia focal y generalizada en adultos y niños, segunda línea en el estado de mal epiléptico por vía endovenosa, opción en mujeres en edad fértil y en el embarazo por su menor riesgo de malformaciones.",
    contraindicaciones: "Hipersensibilidad. Ajuste de dosis en insuficiencia renal porque se elimina por el riñón.",
    adversos: "Somnolencia, mareo, irritabilidad, cambios de conducta y del ánimo, a veces depresión o agresividad: se pregunta por el ánimo.",
    interacciones: "Casi no tiene interacciones farmacológicas porque no pasa por el citocromo P450, lo que lo hace útil en pacientes con muchos fármacos.",
    eleccion: "Se elige por su amplio espectro, sus pocas interacciones y su seguridad en el embarazo; se vigila el ánimo.",
    fuentes: ["goodman-epi", "ilae-epi"],
    verificar: ["Dosis de inicio, de carga endovenosa y ajuste renal según la guía vigente."],
  },
  valproato: {
    id: "valproato",
    nombre: "Ácido valproico (valproato)",
    grupo: "Antiepilépticos de amplio espectro",
    diana: "Canales de sodio, canales de calcio tipo T y metabolismo del GABA.",
    mecanismo: "Prolonga la inactivación de los canales de sodio, bloquea los canales de calcio tipo T del tálamo y aumenta el GABA disponible. Por eso sirve para crisis focales y para las generalizadas, incluidas las ausencias y las mioclonías.",
    efectos: "Es muy eficaz en las epilepsias generalizadas idiopáticas y se usa por vía endovenosa en el estado de mal.",
    indicaciones: "Epilepsias generalizadas, segunda línea en el estado de mal, trastorno bipolar, prevención de la migraña. Se evita en mujeres que pueden quedar embarazadas salvo que no haya alternativa y con un programa de prevención del embarazo.",
    contraindicaciones: "Embarazo y mujeres en edad fértil sin anticoncepción eficaz, enfermedad hepática, enfermedades mitocondriales (por ejemplo, por mutaciones de la polimerasa gamma), trastornos del ciclo de la urea.",
    adversos: "Es teratogénico: defectos del tubo neural y trastornos del neurodesarrollo. Además: hepatotoxicidad, pancreatitis, hiperamonemia, temblor, aumento de peso, caída del cabello, trombocitopenia.",
    interacciones: "Inhibe enzimas hepáticas y sube los niveles de lamotrigina; los carbapenémicos bajan mucho sus niveles y pueden desencadenar crisis.",
    eleccion: "Se elige en epilepsias generalizadas cuando no hay posibilidad de embarazo; en mujeres en edad fértil se prefieren otros como el levetiracetam o la lamotrigina.",
    fuentes: ["goodman-epi", "ilae-epi"],
    verificar: ["Dosis, controles de laboratorio y normas de prevención del embarazo según la guía vigente."],
  },
};

export const EPILEPSIA_ORAL: PreguntaOral[] = [
  oral("repi-or-def", 1, "definicion", "¿Qué diferencia hay entre una crisis epiléptica y la epilepsia?",
    "Una crisis epiléptica es la aparición transitoria de síntomas por una actividad neuronal excesiva o sincrónica en el cerebro. La epilepsia es una enfermedad con predisposición duradera a tener crisis: se diagnostica con dos crisis no provocadas separadas por más de 24 horas, con una crisis no provocada y alto riesgo de recurrencia, o con un síndrome epiléptico. Una crisis provocada, por ejemplo por hipoglucemia o abstinencia de alcohol, no es epilepsia.",
    "repi-or-clas",
    "Crisis: actividad neuronal excesiva y transitoria|actividad neuronal excesiva;transitoria|¿Qué es una crisis?|Síntomas transitorios por actividad neuronal excesiva o sincrónica.",
    "Epilepsia: dos crisis no provocadas|dos crisis no provocadas|¿Cuándo hablás de epilepsia?|Con dos crisis no provocadas separadas por más de 24 horas, o una con alto riesgo.",
    "Una crisis provocada no es epilepsia|crisis provocada|¿Una crisis por hipoglucemia es epilepsia?|No: es una crisis provocada y se trata la causa."),
  oral("repi-or-clas", 2, "clasificacion", "¿Cómo clasifica las crisis?",
    "Por el inicio: focales, que empiezan en una red de un hemisferio; generalizadas, que comprometen desde el inicio redes de ambos hemisferios; y de inicio desconocido. Las focales se describen según si se conserva o no la conciencia y si son motoras o no motoras, y pueden evolucionar a bilaterales tónico-clónicas. Las generalizadas incluyen las tónico-clónicas, las ausencias, las mioclónicas y las atónicas.",
    null,
    "Focal, generalizada o desconocido|focales;generalizadas|¿Cómo las dividís por el inicio?|En focales, generalizadas y de inicio desconocido.",
    "Conciencia conservada o alterada en las focales|conciencia|¿Qué describís en las focales?|Si se conserva la conciencia y si son motoras o no.",
    "Ausencias, mioclónicas y tónico-clónicas|ausencias;mioclonicas|¿Qué tipos de generalizadas hay?|Tónico-clónicas, ausencias, mioclónicas y atónicas."),
  oral("repi-or-mal", 1, "comp-agudas", "¿Cómo trata un estado de mal epiléptico convulsivo?",
    "Es una emergencia porque cuanto más dura, menos responde y más daña. Aseguro la vía aérea, la respiración y la circulación, doy oxígeno y mido la glucemia enseguida. Si la crisis dura más de cinco minutos, doy una benzodiacepina y la puedo repetir una vez. Si sigue, paso a un antiepiléptico endovenoso de segunda línea, como levetiracetam, valproato o fenitoína. Si persiste, es refractario: terapia intensiva, intubación y anestésicos.",
    "repi-or-cinco",
    "ABC y glucemia|via aerea;glucemia|¿Qué hacés primero?|Vía aérea, respiración, circulación, oxígeno y glucemia capilar.",
    "Benzodiacepina a los cinco minutos|benzodiacepina;cinco minutos|¿Qué das primero?|Una benzodiacepina si la crisis dura más de cinco minutos.",
    "Segunda línea endovenosa|levetiracetam;valproato;fenitoina|¿Y si sigue?|Un antiepiléptico endovenoso como levetiracetam, valproato o fenitoína.",
    "Refractario: terapia intensiva|refractario;intubacion|¿Y si tampoco cede?|Es refractario: terapia intensiva, intubación y anestésicos."),
  oral("repi-or-cinco", 3, "fp-molecular", "¿Por qué una crisis que dura más de cinco minutos tiende a no ceder sola?",
    "Porque durante la crisis prolongada los receptores GABA-A se internalizan y salen de la membrana, y aumentan en la membrana los receptores de glutamato tipo NMDA. Se pierde inhibición y aumenta la excitación, y la crisis se autosostiene. Por eso las benzodiacepinas funcionan mejor si se dan temprano. Además, la descarga prolongada produce excitotoxicidad por calcio y muerte neuronal.",
    null,
    "Internalización de receptores GABA-A|gaba;internalizan|¿Qué pasa con la inhibición?|Los receptores GABA-A se internalizan y se pierde inhibición.",
    "Más receptores NMDA|nmda;glutamato|¿Y con la excitación?|Aumentan los receptores NMDA de glutamato en la membrana.",
    "Excitotoxicidad|excitotoxicidad|¿Por qué daña las neuronas?|Por excitotoxicidad mediada por calcio."),
  oral("repi-or-primera", 2, "diagnostico", "¿Cómo estudia a un adulto que tuvo una primera crisis?",
    "Primero confirmo que fue una crisis y no un síncope u otro evento, con la descripción de un testigo. Busco causas provocadas: glucemia, sodio, calcio, magnesio, alcohol, drogas, fármacos, infección del sistema nervioso o trauma. Pido una imagen del cerebro, idealmente resonancia, para buscar una lesión estructural, y un electroencefalograma, que ayuda a estimar el riesgo de recurrencia y a clasificar.",
    null,
    "Confirmar con testigo que fue crisis|testigo;sincope|¿Qué confirmás primero?|Que fue una crisis y no un síncope, con un testigo.",
    "Buscar causas provocadas|glucemia;sodio;alcohol|¿Qué causas buscás?|Glucemia, sodio, calcio, alcohol, drogas, infección o trauma.",
    "Resonancia y electroencefalograma|resonancia;electroencefalograma|¿Qué estudios pedís?|Una resonancia del cerebro y un electroencefalograma."),
  oral("repi-or-mujer", 2, "integracion", "¿Qué tiene en cuenta al tratar la epilepsia en una mujer en edad fértil?",
    "Evito el valproato por su riesgo de malformaciones y de trastornos del neurodesarrollo, salvo que no haya otra opción y con anticoncepción eficaz. Prefiero fármacos con menor riesgo, como levetiracetam o lamotrigina. Considero las interacciones: algunos antiepilépticos inductores reducen la eficacia de los anticonceptivos hormonales, y los estrógenos bajan los niveles de lamotrigina. Indico ácido fólico y planifico el embarazo.",
    null,
    "Evitar valproato|valproato|¿Qué fármaco evitás?|El valproato, por malformaciones y trastornos del neurodesarrollo.",
    "Levetiracetam o lamotrigina|levetiracetam;lamotrigina|¿Qué preferís?|Levetiracetam o lamotrigina, con menor riesgo.",
    "Interacción con anticonceptivos|anticonceptivos|¿Qué interacción cuidás?|Los inductores reducen la eficacia de los anticonceptivos hormonales.",
    "Ácido fólico y planificación|acido folico;planifico|¿Qué más indicás?|Ácido fólico y planificar el embarazo."),
  oral("repi-or-sincope", 2, "diferenciales", "¿Cómo diferencia una crisis tónico-clónica de un síncope?",
    "El síncope suele tener desencadenantes como estar de pie mucho tiempo, dolor o calor, y pródromos con mareo, visión borrosa y sudoración; la pérdida de conciencia es breve, puede haber algunas sacudidas cortas, y la recuperación es rápida y lúcida. En la crisis tónico-clónica hay rigidez y sacudidas prolongadas, mordedura lateral de la lengua, cianosis, y un período posictal con confusión y somnolencia que dura minutos a horas.",
    null,
    "Síncope: desencadenante, pródromos y recuperación rápida|prodromos;recuperacion rapida|¿Cómo es el síncope?|Con desencadenante, pródromos y recuperación rápida y lúcida.",
    "Crisis: mordedura lateral de la lengua|mordedura lateral|¿Qué signo orienta a crisis?|La mordedura lateral de la lengua.",
    "Período posictal confuso|posictal|¿Qué pasa después de la crisis?|Un período posictal con confusión y somnolencia."),
];

export const EPILEPSIA_EXPEDIENTE: ExpedienteManual = {
  id: "epilepsia",
  campaign: "epilepsia",
  resumen:
    "Predisposición duradera a crisis por actividad neuronal excesiva y sincrónica. Se diagnostica con dos crisis no provocadas o una con alto riesgo de recurrencia. Las crisis provocadas se resuelven tratando la causa. Ante una crisis de más de cinco minutos se da una benzodiacepina enseguida, y si sigue, un antiepiléptico endovenoso. El tratamiento crónico se elige según el tipo de crisis, la edad y la posibilidad de embarazo.",
  relacionados: ["acv", "meningitis", "traumatismo-craneo", "embarazo", "consumo-alcohol"],
  oral: EPILEPSIA_ORAL,
  secciones: {
    definicion: s("ilae-epi harrison-epi", [
      t("A", "Una crisis epiléptica es la aparición transitoria de signos o síntomas por una actividad neuronal excesiva o sincrónica. La epilepsia es una enfermedad cerebral con predisposición duradera a generar crisis. Definición práctica: dos crisis no provocadas con más de 24 horas de diferencia, una crisis no provocada con riesgo de recurrencia alto (por ejemplo, con lesión estructural o electroencefalograma epileptiforme), o el diagnóstico de un síndrome epiléptico."),
      q("A", "repi-def-1", "conocimiento", 1, "Un paciente tuvo una única crisis por hipoglucemia grave. ¿Tiene epilepsia?", "No: es una crisis provocada por una causa aguda; se trata la hipoglucemia.",
        "+No, es una crisis provocada|Se trata la causa, no la epilepsia.",
        "-Sí, toda crisis es epilepsia|Las provocadas no lo son.",
        "-Sí, si la crisis duró más de un minuto|La duración no define la epilepsia.",
        "-Solo si es menor de edad|La edad no define la epilepsia."),
    ]),

    clasificacion: s("ilae-epi", [
      tab("A", "Clasificación de las crisis (orientativa)", "Inicio|Tipos|Notas", [
        "Focal|Con o sin alteración de la conciencia, motora o no motora|Puede evolucionar a bilateral tónico-clónica",
        "Generalizado|Tónico-clónica, ausencia, mioclónica, atónica, tónica|Redes bilaterales desde el inicio",
        "Desconocido|Cuando no se pudo saber cómo empezó|Se reclasifica con más datos",
      ], "Además se clasifica el tipo de epilepsia, el síndrome y la causa: estructural, genética, infecciosa, metabólica, inmune o desconocida."),
      q("B", "repi-cla-1", "clinica", 2, "Una niña de 8 años tiene episodios de mirada fija de pocos segundos, varias veces por día, sin recordar nada. ¿Qué crisis sospechás?", "Ausencias típicas, crisis generalizadas no motoras; se desencadenan con la hiperventilación y el electroencefalograma muestra punta-onda a 3 por segundo.",
        "+Ausencias típicas|Se desencadenan con la hiperventilación.",
        "-Crisis tónico-clónicas|No hay movimientos generalizados.",
        "-Síncopes|Son muy breves y repetidos sin desencadenante postural.",
        "-Falta de atención voluntaria|Hay que descartar ausencias."),
    ]),

    epidemiologia: s("harrison-epi msal-epi", [
      t("A", "La epilepsia es una de las enfermedades neurológicas crónicas más frecuentes y afecta a todas las edades, con picos en la infancia y en los mayores. Muchas personas tienen una crisis única en la vida. En la Argentina, la ley 25.404 protege los derechos de las personas con epilepsia y prohíbe la discriminación. El estigma sigue siendo un problema importante."),
      q("A", "repi-epi-1", "integracion", 1, "¿Qué protege la ley 25.404 en la Argentina?", "Los derechos de las personas con epilepsia: atención, no discriminación en la educación y el trabajo.",
        "+Los derechos y la no discriminación de las personas con epilepsia|Incluye atención, educación y trabajo.",
        "-El precio de los anticonvulsivantes únicamente|No es su objeto principal.",
        "-La prohibición de que manejen siempre|No es su contenido.",
        "-Nada relacionado con la epilepsia|Es la ley de epilepsia."),
    ]),

    etiologia: s("ilae-epi harrison-epi", [
      t("A", "Causas estructurales (ACV, que es la causa principal en mayores; trauma de cráneo, tumores, malformaciones del desarrollo cortical, esclerosis del hipocampo, secuelas de infecciones), genéticas, infecciosas (neurocisticercosis en zonas endémicas, encefalitis, meningitis), metabólicas, inmunes (encefalitis autoinmunes) y desconocidas. Causas de crisis provocadas: hipoglucemia, hiponatremia, hipocalcemia, abstinencia de alcohol o benzodiacepinas, drogas, fármacos, eclampsia, infección o trauma agudos."),
      q("B", "repi-eti-1", "diagnostico", 2, "¿Cuál es la causa más frecuente de epilepsia de inicio en personas mayores?", "La enfermedad cerebrovascular: el ACV y sus secuelas.",
        "+La enfermedad cerebrovascular|El ACV y sus secuelas.",
        "-Las causas genéticas infantiles|Son más propias de la infancia.",
        "-La fiebre|Las crisis febriles son de niños pequeños.",
        "-La ansiedad|No causa epilepsia."),
    ]),

    factores: s("harrison-epi nelson-epi", [
      t("A", "Antecedentes familiares, crisis febriles complejas, trauma de cráneo grave, ACV, infecciones del sistema nervioso, asfixia perinatal, malformaciones cerebrales, demencia, consumo de alcohol. Desencadenantes de crisis en epilépticos: falta de adherencia, privación de sueño, alcohol, fiebre o infecciones, fármacos que bajan el umbral (bupropión, tramadol, algunos antibióticos), estímulos luminosos en epilepsias fotosensibles, menstruación."),
      q("A", "repi-fac-1", "clinica", 1, "¿Cuál es la causa más frecuente de una crisis en un paciente epiléptico bien controlado?", "La falta de adherencia al tratamiento, seguida de la privación de sueño y el alcohol.",
        "+La falta de adherencia al tratamiento|Junto con la privación de sueño y el alcohol.",
        "-Un tumor nuevo siempre|Es mucho menos frecuente.",
        "-El exceso de sueño|No es un desencadenante típico.",
        "-Comer verduras|No tiene relación."),
    ]),

    anatomia: s("harrison-epi robbins-epi", [
      t("A", "La corteza cerebral genera las crisis; el lóbulo temporal mesial (hipocampo y amígdala) es el origen más frecuente de las epilepsias focales del adulto. El tálamo y sus conexiones con la corteza participan en las ausencias. La localización explica los síntomas: motores (corteza motora frontal), sensitivos (parietal), visuales (occipital), sensación epigástrica, déjà vu y automatismos (temporal)."),
      corr("B", "Hipocampo", "Memoria y circuitos límbicos", "Esclerosis del hipocampo", "Epilepsia del lóbulo temporal mesial con sensación epigástrica, déjà vu y automatismos, a menudo farmacorresistente"),
      q("B", "repi-ana-1", "diagnostico", 2, "Una crisis empieza con sensación que sube desde el estómago, seguida de mirada fija y movimientos de masticación. ¿Dónde se origina?", "En el lóbulo temporal mesial: el aura epigástrica y los automatismos oroalimentarios son típicos.",
        "+En el lóbulo temporal mesial|Aura epigástrica y automatismos.",
        "-En el lóbulo occipital|Daría síntomas visuales.",
        "-En el cerebelo|No genera crisis epilépticas.",
        "-En la médula espinal|No genera crisis epilépticas."),
    ]),

    histologia: s("robbins-epi", [
      t("A", "La esclerosis del hipocampo muestra pérdida de neuronas y gliosis, sobre todo en sectores específicos. Las displasias corticales tienen alteración de la organización en capas y neuronas anormales. Las crisis prolongadas producen muerte neuronal por excitotoxicidad en zonas vulnerables como el hipocampo."),
      q("C", "repi-his-1", "integracion", 3, "¿Por qué una crisis muy prolongada puede dañar el hipocampo?", "Porque la descarga sostenida libera mucho glutamato, entra calcio a las neuronas y se activan mecanismos de muerte celular: excitotoxicidad.",
        "+Por excitotoxicidad con entrada de calcio|El hipocampo es especialmente vulnerable.",
        "-Porque se calienta el cerebro hasta quemarse|No es el mecanismo.",
        "-Porque falta agua en el cerebro|No es el mecanismo.",
        "-No puede dañarlo|Puede hacerlo."),
    ]),

    fisiologia: s("guyton-epi", [
      t("A", "La excitabilidad neuronal depende del equilibrio entre la excitación (glutamato, canales de sodio y calcio) y la inhibición (GABA, canales de cloro y potasio). Las interneuronas inhibitorias limitan la propagación de la actividad. Una crisis aparece cuando ese equilibrio se rompe y un grupo de neuronas descarga de forma sincrónica y recluta a otras. El electroencefalograma registra la actividad sumada de la corteza."),
      q("B", "repi-fis-1", "fisiopatologia", 2, "¿Por qué la hiponatremia aguda puede producir crisis?", "Porque el agua entra a las neuronas, aparece edema cerebral y se altera la excitabilidad neuronal.",
        "+Por edema cerebral y alteración de la excitabilidad|El agua entra a las neuronas.",
        "-Porque aumenta el GABA|No es el mecanismo.",
        "-Porque baja la glucemia|No es el mecanismo.",
        "-No produce crisis|Puede producirlas."),
    ]),

    bioquimica: s("goodman-epi guyton-epi", [
      t("A", "El glutamato actúa sobre receptores AMPA y NMDA; el GABA sobre GABA-A (canal de cloro) y GABA-B. Los antiepilépticos actúan bloqueando canales de sodio (carbamazepina, fenitoína, lamotrigina), canales de calcio tipo T (etosuximida, valproato), potenciando el GABA (benzodiacepinas, fenobarbital), o modulando la liberación sináptica (levetiracetam en SV2A). Algunos son inductores enzimáticos y otros inhibidores."),
      q("B", "repi-bio-1", "terapeutica", 2, "¿Por qué la etosuximida sirve para las ausencias y no para las crisis focales?", "Porque bloquea los canales de calcio tipo T del tálamo, que generan el ritmo de las ausencias.",
        "+Porque bloquea los canales de calcio tipo T del tálamo|Generan el ritmo de las ausencias.",
        "-Porque potencia el GABA en toda la corteza|No es su mecanismo principal.",
        "-Porque es una benzodiacepina|No pertenece a ese grupo.",
        "-Sirve igual para todas|Es específica para ausencias."),
    ]),

    "fp-molecular": s("guyton-epi robbins-epi", [
      cad("A", "De la descarga focal a la crisis", "Foco|Neuronas hiperexcitables|Por lesión, genética o alteración metabólica.", "Sincronía|Despolarizaciones paroxísticas|Muchas neuronas descargan juntas.", "Propagación|Falla la inhibición circundante|Se recluta corteza vecina.", "Generalización|Por vías corticales y talámicas|Bilateral tónico-clónica.", "Fin|Agotamiento e inhibición activa|Período posictal."),
      q("A", "repi-fpm-1", "fisiopatologia", 1, "¿Qué equilibrio se rompe en una crisis epiléptica?", "El equilibrio entre la excitación (glutamato) y la inhibición (GABA).",
        "+El equilibrio entre excitación e inhibición|Predomina la excitación.",
        "-El equilibrio entre glucosa e insulina|No es el mecanismo central.",
        "-El equilibrio del oído interno|No es el mecanismo.",
        "-Ningún equilibrio|Hay un desequilibrio central."),
    ]),

    "fp-sistemica": s("harrison-epi", [
      cad("A", "Consecuencias de una crisis tónico-clónica", "Músculo|Contracción intensa|Sube la CPK, puede haber lactato alto.", "Respiración|Apnea y cianosis durante la fase tónica|Hipoxemia transitoria.", "Corazón|Descarga simpática|Taquicardia, hipertensión, arritmias.", "Trauma|Caídas, mordedura de lengua|Luxación de hombro, fracturas.", "Posictal|Confusión, somnolencia, a veces déficit focal transitorio|Parálisis de Todd."),
      q("B", "repi-fps-1", "clinica", 2, "Después de una crisis el paciente tiene debilidad de un brazo que mejora en horas. ¿Qué es?", "Una parálisis de Todd: déficit posictal transitorio que sugiere un inicio focal; si no mejora, hay que descartar un ACV.",
        "+Parálisis de Todd, déficit posictal transitorio|Sugiere un inicio focal.",
        "-Siempre un ACV definitivo|Puede ser transitorio por la crisis.",
        "-Una simulación|Es un fenómeno conocido.",
        "-Un efecto de la benzodiacepina|No es el mecanismo."),
    ]),

    "anatomia-patologica": s("robbins-epi", [
      t("A", "Según la causa: esclerosis del hipocampo, displasias corticales, tumores de bajo grado, malformaciones vasculares, cicatrices gliales postraumáticas o posinfarto, quistes de neurocisticercosis. En la muerte súbita inesperada en epilepsia los hallazgos suelen ser inespecíficos."),
      q("B", "repi-ap-1", "integracion", 2, "¿Qué infección parasitaria es causa frecuente de epilepsia en zonas endémicas?", "La neurocisticercosis, por quistes de Taenia solium en el cerebro.",
        "+La neurocisticercosis|Quistes de Taenia solium en el cerebro.",
        "-La giardiasis|No afecta el cerebro.",
        "-La oxiuriasis|No afecta el cerebro.",
        "-La pediculosis|No afecta el cerebro."),
    ]),

    manifestaciones: s("harrison-epi argente-epi", [
      t("A", "Crisis tónico-clónica: pérdida de conciencia, rigidez, sacudidas rítmicas, cianosis, relajación de esfínteres, mordedura lateral de la lengua, confusión posictal. Focales: síntomas motores, sensitivos, visuales, autonómicos, emocionales o cognitivos según la localización, con o sin alteración de la conciencia y automatismos. Ausencias: desconexión breve, sin aura ni posictal. Mioclonías: sacudidas breves, a menudo al despertar."),
      perla("B", "Pedir al testigo un video con el celular ayuda mucho a diferenciar crisis, síncopes y eventos no epilépticos."),
      q("A", "repi-man-1", "clinica", 1, "¿Qué hallazgo después de un episodio de pérdida de conciencia orienta a crisis tónico-clónica?", "La mordedura lateral de la lengua y la confusión posictal prolongada.",
        "+Mordedura lateral de la lengua y confusión posictal|Son típicas de la crisis.",
        "-Recuperación lúcida inmediata|Es más propia del síncope.",
        "-Sudoración previa con mareo al estar de pie|Es más propia del síncope.",
        "-Palpitaciones antes del episodio|Orientan a arritmia."),
    ]),

    semiologia: s("argente-epi harrison-epi", [
      t("A", "La historia del paciente y de un testigo es lo más importante: qué hacía, qué sintió antes (aura), cómo empezó, cuánto duró, cómo se recuperó. Examen: signos focales, signos de trauma, mordedura de lengua, signos de meningitis, estigmas cutáneos de síndromes neurocutáneos (manchas café con leche, angiofibromas), signos de consumo de alcohol o drogas, fondo de ojo."),
      q("B", "repi-sem-1", "diagnostico", 2, "¿Qué dato de la historia es más útil para diagnosticar una crisis?", "La descripción del episodio por un testigo, y si es posible un video.",
        "+La descripción de un testigo o un video|Es la herramienta más valiosa.",
        "-El color de la ropa|No tiene valor.",
        "-La presión arterial al otro día|No define el diagnóstico.",
        "-Ninguno: siempre se necesita resonancia|La historia es lo principal."),
    ]),

    diagnostico: s("ilae-epi harrison-epi", [
      cad("A", "Primera crisis", "¿Fue una crisis?|Descartar síncope, arritmia, evento no epiléptico|Historia de testigo.", "¿Provocada?|Glucemia, ionograma, calcio, magnesio, tóxicos, infección, trauma|Tratar la causa.", "Imagen|Resonancia de cerebro|Tomografía en la urgencia si hay trauma o déficit.", "Electroencefalograma|Actividad epileptiforme|Riesgo de recurrencia y clasificación.", "Decidir|Tratar o no según el riesgo|Explicar y acordar con el paciente."),
      q("A", "repi-dx-1", "diagnostico", 1, "¿Qué análisis pedís enseguida en un paciente que llega convulsionando?", "La glucemia capilar, porque la hipoglucemia es una causa frecuente y tratable de inmediato.",
        "+La glucemia capilar|La hipoglucemia se trata de inmediato.",
        "-Una resonancia antes de cualquier medida|Primero se estabiliza y se mide la glucemia.",
        "-Un perfil lipídico|No tiene utilidad urgente.",
        "-Una prueba de embarazo antes de todo|No es lo primero."),
    ]),

    criterios: s("ilae-epi", [
      t("A", "La definición operativa de epilepsia incluye dos crisis no provocadas separadas por más de 24 horas, una crisis no provocada con probabilidad de recurrencia alta en los años siguientes, o un síndrome epiléptico. El estado de mal convulsivo se define por tiempos: una crisis que dura más de cinco minutos ya debe tratarse, y después de 30 minutos aumenta el riesgo de daño. La epilepsia se considera resuelta en algunos casos después de años libre de crisis y sin medicación."),
      q("B", "repi-cri-1", "terapeutica", 2, "¿A partir de cuántos minutos de crisis tónico-clónica se trata como estado de mal?", "A partir de los cinco minutos: no se espera que ceda sola.",
        "+A partir de los cinco minutos|No se espera que ceda sola.",
        "-A partir de una hora|Es demasiado tarde.",
        "-Nunca se trata|Es una emergencia.",
        "-A partir de los 30 segundos siempre|La mayoría ceden antes de los cinco minutos."),
    ], ["Tiempos operativos del estado de mal y criterios de recurrencia según la ILAE vigente."]),

    laboratorio: s("harrison-epi", [
      t("A", "Glucemia, sodio, calcio, magnesio, función renal y hepática, hemograma, tóxicos en orina y alcoholemia según el caso, prueba de embarazo en mujeres en edad fértil, CPK y lactato (pueden subir después de una crisis), niveles de antiepilépticos si se sospecha falta de adherencia o toxicidad, punción lumbar si se sospecha infección del sistema nervioso."),
      q("B", "repi-lab-1", "clinica", 2, "Un paciente epiléptico tratado con fenitoína vuelve a tener crisis. ¿Qué laboratorio pedís?", "El nivel de fenitoína en sangre, para evaluar la adherencia y si la dosis es adecuada.",
        "+El nivel de fenitoína|Evalúa adherencia y dosis.",
        "-El colesterol|No responde la pregunta.",
        "-La TSH siempre como primer paso|No es lo primero.",
        "-Ninguno|Los niveles son útiles."),
    ]),

    imagenes: s("harrison-epi ilae-epi", [
      t("A", "La resonancia de cerebro con protocolo de epilepsia es el estudio de elección para buscar lesiones estructurales (esclerosis del hipocampo, displasias, tumores). La tomografía se usa en la urgencia para descartar sangrado, tumor o lesión aguda. El electroencefalograma muestra actividad epileptiforme entre crisis en una parte de los pacientes; un electroencefalograma normal no descarta la epilepsia. El video-electroencefalograma registra los eventos."),
      q("A", "repi-img-1", "diagnostico", 1, "¿Un electroencefalograma normal descarta la epilepsia?", "No: entre crisis puede ser normal; se puede repetir, con privación de sueño, o hacer un video-electroencefalograma.",
        "+No, entre crisis puede ser normal|Se repite o se hace video-electroencefalograma.",
        "-Sí, la descarta siempre|Puede ser normal en la epilepsia.",
        "-Sí, si se hizo de día|No es la explicación.",
        "-No sirve para nada|Es muy útil."),
    ]),

    diferenciales: s("harrison-epi argente-epi", [
      tab("A", "Diferenciales", "Cuadro|Datos que orientan", [
        "Síncope vasovagal|Desencadenante, pródromos, recuperación rápida",
        "Síncope cardíaco|Durante el ejercicio, palpitaciones, cardiopatía, muerte súbita familiar",
        "Crisis no epilépticas psicógenas|Ojos cerrados, movimientos asincrónicos, larga duración, sin posictal típico",
        "AIT|Síntomas negativos (déficit), sin sacudidas",
        "Migraña con aura|Aura visual progresiva, cefalea",
        "Hipoglucemia|Sudoración, temblor, glucemia baja",
      ]),
      q("B", "repi-dif-1", "diferencial", 2, "Un joven se desmaya mientras corre y su tío murió de forma súbita joven. ¿Qué descartás primero?", "Un síncope de causa cardíaca (arritmia o miocardiopatía): electrocardiograma y evaluación cardiológica.",
        "+Un síncope cardíaco|Electrocardiograma y evaluación cardiológica.",
        "-Epilepsia segura|Hay datos de causa cardíaca.",
        "-Simulación|Hay datos de alarma.",
        "-Ansiedad|Hay datos de alarma."),
    ]),

    "tto-no-farmacologico": s("msal-epi harrison-epi", [
      t("A", "Durante una crisis: proteger la cabeza, retirar objetos peligrosos, no poner nada en la boca, no sujetar al paciente, colocarlo de costado al terminar, medir el tiempo. Hábitos: dormir bien, evitar el alcohol y la privación de sueño, adherencia. Seguridad: evitar nadar solo, alturas y bañarse en bañera sin supervisión. Manejo según la normativa de cada lugar. Cirugía de la epilepsia en la farmacorresistente con foco identificado; dieta cetogénica y estimulación del nervio vago en casos seleccionados."),
      q("A", "repi-tnf-1", "terapeutica", 1, "¿Qué no hay que hacer durante una crisis tónico-clónica?", "Poner objetos en la boca o sujetar al paciente: puede lastimarse o lastimar a otros.",
        "+Poner objetos en la boca o sujetarlo|Puede producir lesiones.",
        "-Medir el tiempo|Es útil hacerlo.",
        "-Proteger la cabeza|Es lo indicado.",
        "-Colocarlo de costado al terminar|Es lo indicado."),
    ]),

    "tto-farmacologico": s("ilae-epi goodman-epi", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Crisis de más de 5 minutos|Benzodiacepina|Endovenosa, intramuscular, bucal o nasal",
        "Persiste|Levetiracetam, valproato o fenitoína endovenosos|Segunda línea",
        "Refractario|Anestésicos en terapia intensiva|Con electroencefalograma continuo",
        "Epilepsia focal|Lamotrigina, levetiracetam, carbamazepina u otros|Según perfil del paciente",
        "Epilepsia generalizada|Valproato (no en mujeres en edad fértil), levetiracetam, lamotrigina|La carbamazepina puede empeorar ausencias y mioclonías",
        "Ausencias|Etosuximida o valproato|Según la edad y el sexo",
      ]),
      far("A", "benzodiacepinas"),
      far("A", "levetiracetam"),
      far("B", "valproato"),
      far("C", "acido-folico"),
      q("A", "repi-tf-1", "terapeutica", 1, "¿Qué das primero en una crisis que dura más de cinco minutos?", "Una benzodiacepina por la vía disponible (endovenosa, intramuscular, bucal o nasal).",
        "+Una benzodiacepina|Es la primera línea.",
        "-Fenitoína como primer fármaco siempre|Es de segunda línea.",
        "-Paracetamol|No corta la crisis.",
        "-Esperar que ceda sola media hora|Aumenta el daño y la refractariedad."),
      q("B", "repi-tf-2", "terapeutica", 2, "¿Por qué la carbamazepina puede empeorar una epilepsia generalizada con ausencias o mioclonías?", "Porque los bloqueantes de canales de sodio pueden agravar esos tipos de crisis generalizadas; por eso importa clasificar antes de elegir.",
        "+Porque los bloqueantes de sodio pueden agravarlas|Por eso se clasifica antes de elegir.",
        "-Porque no se absorbe|Se absorbe bien.",
        "-Porque es una benzodiacepina|No pertenece a ese grupo.",
        "-No las empeora|Puede empeorarlas."),
      q("B", "repi-tf-3", "terapeutica", 2, "¿Cuándo empezás tratamiento crónico después de una primera crisis no provocada?", "Cuando el riesgo de recurrencia es alto: lesión estructural, electroencefalograma epileptiforme, crisis durante el sueño, déficit neurológico; se decide con el paciente.",
        "+Cuando el riesgo de recurrencia es alto, decidiéndolo con el paciente|Lesión, electroencefalograma o déficit.",
        "-Siempre con la primera crisis, sin evaluar|No siempre está indicado.",
        "-Nunca hasta la décima crisis|Es demasiado tarde.",
        "-Solo si es niño|No depende de la edad."),
    ], ["Dosis, elección por tipo de crisis y algoritmo del estado de mal según la guía vigente."]),

    mecanismos: s("goodman-epi", [
      t("A", "Bloqueantes de canales de sodio: carbamazepina, oxcarbazepina, fenitoína, lamotrigina. Canales de calcio tipo T: etosuximida. Potenciación del GABA: benzodiacepinas (frecuencia de apertura), barbitúricos (duración de apertura). SV2A: levetiracetam. Mecanismos múltiples: valproato, topiramato. La fenitoína tiene cinética de saturación: pequeños aumentos de dosis pueden subir mucho el nivel."),
      q("C", "repi-mec-1", "terapeutica", 3, "¿Por qué hay que aumentar con cuidado la dosis de fenitoína?", "Porque tiene cinética de saturación: cuando las enzimas se saturan, un pequeño aumento de dosis produce un gran aumento del nivel y toxicidad.",
        "+Por su cinética de saturación|Pequeños aumentos suben mucho el nivel.",
        "-Porque no tiene efectos adversos|Tiene varios efectos adversos dosis dependientes.",
        "-Porque se elimina sin metabolizar|Se metaboliza en el hígado.",
        "-No hay que tener cuidado|Requiere cuidado."),
    ]),

    indicaciones: s("ilae-epi goodman-epi", [
      t("A", "La elección depende del tipo de crisis y de epilepsia, la edad, el sexo y la posibilidad de embarazo, las comorbilidades (depresión, migraña, obesidad), las interacciones y el costo. Se empieza con un solo fármaco en dosis baja y se aumenta; si falla un fármaco bien elegido y en dosis adecuada, se cambia; si fallan dos, es farmacorresistente y se deriva a un centro especializado."),
      q("B", "repi-ind-1", "integracion", 2, "¿Cuándo se considera farmacorresistente una epilepsia?", "Cuando fallan dos antiepilépticos bien elegidos y tolerados en dosis adecuadas: se deriva a un centro especializado.",
        "+Cuando fallan dos fármacos bien elegidos y en dosis adecuada|Se deriva a un centro especializado.",
        "-Cuando falla una sola dosis|Es prematuro.",
        "-Nunca|Existe la farmacorresistencia.",
        "-Cuando el paciente olvida tomarlos|Eso es falta de adherencia."),
    ]),

    adversos: s("goodman-epi", [
      t("A", "Carbamazepina: hiponatremia, rash grave (síndrome de Stevens-Johnson, más con el alelo HLA-B*15:02), inducción enzimática. Fenitoína: hiperplasia gingival, hirsutismo, ataxia y nistagmo por toxicidad, inducción enzimática. Lamotrigina: rash grave si se aumenta rápido. Valproato: teratogenicidad, hepatotoxicidad, pancreatitis, aumento de peso. Levetiracetam: irritabilidad y cambios del ánimo. Topiramato: cálculos renales, pérdida de peso, enlentecimiento cognitivo."),
      q("B", "repi-adv-1", "terapeutica", 2, "¿Por qué la lamotrigina se aumenta lentamente?", "Para reducir el riesgo de rash grave, incluido el síndrome de Stevens-Johnson.",
        "+Para reducir el riesgo de rash grave|Incluido Stevens-Johnson.",
        "-Porque es muy cara|No es el motivo.",
        "-Porque no hace efecto en dosis bajas|El motivo es la seguridad.",
        "-No hace falta aumentarla lento|Es necesario."),
    ]),

    "comp-agudas": s("ilae-epi harrison-epi", [
      t("A", "Estado de mal epiléptico, aspiración y neumonía, trauma (caídas, fracturas, luxación posterior del hombro), rabdomiólisis con lesión renal, edema pulmonar neurogénico, arritmias, ahogamiento, quemaduras, estado de mal no convulsivo (confusión persistente sin sacudidas, que necesita electroencefalograma)."),
      q("B", "repi-ca-1", "diagnostico", 2, "Un paciente sigue confuso una hora después de una crisis tratada, sin sacudidas. ¿Qué descartás?", "Un estado de mal no convulsivo, que se diagnostica con electroencefalograma.",
        "+Un estado de mal no convulsivo|Se diagnostica con electroencefalograma.",
        "-Nada, siempre es posictal normal|Si se prolonga hay que estudiar.",
        "-Una alergia alimentaria|No tiene relación.",
        "-Una crisis de pánico|No explica la confusión prolongada."),
    ]),

    "comp-cronicas": s("harrison-epi msal-epi", [
      t("A", "Muerte súbita inesperada en epilepsia (más con crisis tónico-clónicas frecuentes y mal controladas), depresión y ansiedad (muy frecuentes), deterioro cognitivo en algunas epilepsias, efectos adversos crónicos de los fármacos (osteoporosis con inductores), estigma, dificultades laborales y para conducir."),
      q("A", "repi-cc-1", "integracion", 1, "¿Qué factor es el más importante para reducir la muerte súbita inesperada en epilepsia?", "Lograr el control de las crisis tónico-clónicas, con buena adherencia.",
        "+El control de las crisis tónico-clónicas con buena adherencia|Reduce el riesgo.",
        "-Dormir menos|Aumenta las crisis.",
        "-Tomar alcohol con moderación|Puede desencadenar crisis.",
        "-Suspender la medicación|Aumenta el riesgo."),
    ]),

    pronostico: s("harrison-epi", [
      t("A", "La mayoría de los pacientes logra el control de las crisis con el primer o segundo fármaco. Una parte queda farmacorresistente y puede beneficiarse de la cirugía. Algunas epilepsias de la infancia remiten con la edad. El pronóstico es peor con lesión estructural, discapacidad intelectual y crisis frecuentes al inicio."),
      q("A", "repi-pro-1", "clinica", 1, "¿Qué proporción de pacientes logra controlar las crisis con medicación?", "La mayoría, con el primer o el segundo fármaco bien elegido.",
        "+La mayoría, con el primer o segundo fármaco|Una minoría es farmacorresistente.",
        "-Ninguno|La mayoría se controla.",
        "-Solo los niños|También los adultos.",
        "-Solo los que operan|La mayoría responde a fármacos."),
    ]),

    prevencion: s("msal-epi harrison-epi", [
      t("A", "Prevención de causas: atención perinatal, prevención del trauma de cráneo (casco, cinturón), control de factores de riesgo de ACV, vacunación contra infecciones del sistema nervioso, prevención de la neurocisticercosis (higiene, cocción de la carne de cerdo). Prevención de crisis: adherencia, sueño, evitar el alcohol y fármacos que bajan el umbral."),
      q("A", "repi-pre-1", "integracion", 1, "¿Qué medida previene la neurocisticercosis?", "La higiene de manos y alimentos, el saneamiento y la buena cocción de la carne de cerdo.",
        "+Higiene, saneamiento y cocción de la carne de cerdo|Cortan la transmisión de Taenia solium.",
        "-Vacunarse contra la gripe|No previene la cisticercosis.",
        "-Usar anteojos de sol|No tiene relación.",
        "-Tomar antiepilépticos preventivos|No previenen la infección."),
    ]),

    seguimiento: s("ilae-epi msal-epi", [
      t("A", "Registro de crisis (calendario), adherencia, efectos adversos, ánimo, interacciones, anticoncepción y planificación del embarazo, controles de laboratorio según el fármaco, seguridad y orientación laboral. Después de años sin crisis se puede evaluar suspender gradualmente con el especialista. Derivación si es farmacorresistente."),
      q("B", "repi-seg-1", "terapeutica", 2, "Un paciente lleva años sin crisis y quiere dejar la medicación. ¿Qué le decís?", "Que se puede evaluar con el especialista, según el tipo de epilepsia y el riesgo de recurrencia, y que la suspensión es gradual, nunca brusca.",
        "+Que se evalúa con el especialista y se suspende de forma gradual|Nunca de golpe.",
        "-Que la deje hoy mismo de golpe|Puede desencadenar crisis.",
        "-Que nunca podrá dejarla|En algunos casos se puede.",
        "-Que la duplique|No corresponde."),
    ]),

    comunitaria: s("msal-epi", [
      t("A", "La epilepsia tiene un gran componente de estigma: la educación en escuelas y lugares de trabajo sobre qué hacer durante una crisis y sobre los derechos de las personas con epilepsia reduce la discriminación. El acceso continuo a los antiepilépticos es fundamental, porque la falta de medicación provoca crisis y muertes evitables."),
      q("A", "repi-com-1", "integracion", 1, "¿Qué medida reduce el estigma de la epilepsia?", "La educación de la comunidad sobre qué es la epilepsia, cómo actuar en una crisis y los derechos de las personas.",
        "+La educación de la comunidad|Reduce mitos y discriminación.",
        "-Ocultar el diagnóstico siempre|Puede aumentar el riesgo.",
        "-Excluir a los niños de la escuela|Es discriminatorio.",
        "-Prohibir el deporte a todos|No es necesario en la mayoría."),
    ]),

    integracion: s("harrison-epi nelson-epi", [
      tab("A", "Epilepsia en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Evitar valproato; ácido fólico; eclampsia como causa de crisis",
        "Pediatría|Crisis febriles, ausencias, síndromes epilépticos",
        "Salud mental|Depresión y ansiedad frecuentes; crisis no epilépticas psicógenas",
        "Farmacología|Interacciones de inductores con anticonceptivos y anticoagulantes",
        "Neurología vascular|El ACV como causa principal en mayores",
        "Toxicología|Abstinencia de alcohol y benzodiacepinas",
      ]),
      q("B", "repi-int-1", "integracion", 2, "Una embarazada de 34 semanas tiene una crisis tónico-clónica sin antecedentes. ¿Qué pensás primero?", "Una eclampsia: se trata con sulfato de magnesio y se controla la presión.",
        "+Una eclampsia, que se trata con sulfato de magnesio|Es una emergencia obstétrica.",
        "-Epilepsia idiopática segura|Hay que pensar en eclampsia.",
        "-Simulación|Es una emergencia.",
        "-Ansiedad|No explica la crisis."),
    ]),

    casos: s("ilae-epi harrison-epi", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Pablo, 25 años, primera crisis tónico-clónica después de una noche sin dormir y alcohol, examen normal. ¿Qué hacés?", "Confirmo con testigo, glucemia, ionograma y tóxicos; resonancia y electroencefalograma. Explico los desencadenantes. Decido el tratamiento según el riesgo de recurrencia y doy pautas de seguridad."),
      trib("B", "Caso 2 (ficticio). Laura, 30 años, epilepsia generalizada, quiere embarazarse y toma valproato. ¿Qué hacés?", "Planifico con neurología el cambio a un fármaco con menor riesgo, como levetiracetam o lamotrigina, ácido fólico desde antes de la concepción, anticoncepción eficaz hasta completar el cambio y control durante el embarazo."),
      trib("C", "Caso 3 (ficticio). Jorge, 60 años, convulsiona desde hace 8 minutos en la guardia. ¿Qué hacés?", "Estado de mal: ABC, oxígeno, glucemia, benzodiacepina y repetir una vez; si persiste, levetiracetam, valproato o fenitoína endovenosos; si no cede, terapia intensiva con intubación y anestésicos. Buscar la causa: ACV, tumor, tóxicos, metabólica."),
    ]),

    preguntas: s("guyton-epi goodman-epi", [
      trib("B", "¿Por qué las benzodiacepinas funcionan peor cuanto más dura la crisis?", "Porque los receptores GABA-A se internalizan durante la crisis prolongada y quedan menos sitios donde actuar."),
      trib("B", "¿Por qué la mordedura lateral de la lengua orienta a crisis?", "Porque la contracción tónica de la mandíbula durante la crisis aprieta el borde de la lengua; en el síncope es rara."),
      trib("C", "¿Por qué los antiepilépticos inductores fallan con los anticonceptivos?", "Porque inducen el citocromo P450 y aceleran el metabolismo de los estrógenos y progestágenos, que bajan de nivel."),
      trib("C", "¿Por qué la etosuximida no sirve para crisis focales?", "Porque bloquea los canales de calcio tipo T del tálamo, que generan el ritmo de las ausencias, y no actúa sobre los mecanismos de las focales."),
    ]),

    bibliografia: s("ilae-epi sap-epi msal-epi harrison-epi robbins-epi goodman-epi guyton-epi argente-epi nelson-epi", [
      t("A", "El manejo sigue la definición y la clasificación de la Liga Internacional contra la Epilepsia, los documentos de la Sociedad Argentina de Pediatría y del Ministerio de Salud, y los tratados de medicina interna, patología, farmacología, fisiología, semiología y pediatría. Las dosis se cotejan con la edición vigente."),
    ]),
  },
};
