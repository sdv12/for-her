import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de depresión. Sin números de líneas de ayuda: se consultan los vigentes. Dosis, duraciones y
 * criterios en "verificar".
 */

export const FARMACOS_DEPRESION: Record<string, Farmaco> = {
  isrs: {
    id: "isrs",
    nombre: "Inhibidores selectivos de la recaptación de serotonina (sertralina, escitalopram, fluoxetina)",
    grupo: "Antidepresivos: ISRS",
    diana: "Transportador de serotonina (SERT) de la neurona presináptica.",
    mecanismo: "Bloquean la recaptación de serotonina y aumentan su disponibilidad en la sinapsis. El efecto antidepresivo no es inmediato: aparece en semanas, en relación con la desensibilización de autorreceptores y cambios de neuroplasticidad.",
    efectos: "Mejoran el ánimo, la anhedonia y la ansiedad en semanas. El efecto sobre el ánimo suele empezar a las dos a cuatro semanas y la respuesta completa tarda más.",
    indicaciones: "Primera línea farmacológica en la depresión moderada a grave, junto con psicoterapia; trastornos de ansiedad, trastorno obsesivo-compulsivo, trastorno de estrés postraumático.",
    contraindicaciones: "Uso con IMAO (riesgo de síndrome serotoninérgico). Precaución en el trastorno bipolar (pueden desencadenar manía si se dan solos), en QT prolongado (citalopram y escitalopram) y con anticoagulantes.",
    adversos: "Al comienzo: náuseas, ansiedad, insomnio, cefalea. Después: disfunción sexual, cambios de peso. Hiponatremia en mayores, sangrado digestivo con antiinflamatorios, síndrome de discontinuación si se suspenden de golpe. En jóvenes, vigilar ideación suicida al inicio.",
    interacciones: "IMAO, tramadol, triptanes, linezolid y otros serotoninérgicos: síndrome serotoninérgico. Antiinflamatorios y anticoagulantes: más sangrado. La fluoxetina y la paroxetina inhiben el citocromo P450 2D6.",
    eleccion: "Se eligen por su eficacia, seguridad en sobredosis y tolerancia frente a los antidepresivos más antiguos; se continúan meses después de la remisión.",
    fuentes: ["rpg-kaplan", "rpg-mhgap"],
    verificar: ["Dosis de inicio, ajuste y duración del tratamiento de mantenimiento según la guía vigente."],
  },
};

export const DEPRESION_ORAL: PreguntaOral[] = [
  oral("dep-or-def", 1, "criterios", "¿Cómo diagnostica un episodio depresivo mayor?",
    "Con al menos cinco síntomas durante dos semanas o más, casi todos los días, uno de los cuales debe ser ánimo deprimido o pérdida de interés o placer, que es la anhedonia. Los otros son cambios del apetito o del peso, insomnio o hipersomnia, agitación o enlentecimiento, fatiga, culpa o inutilidad, dificultad para concentrarse e ideas de muerte o suicidio. Tienen que causar malestar o deterioro y no deberse a una sustancia ni a otra enfermedad.",
    "dep-or-riesgo",
    "Cinco síntomas durante dos semanas|cinco;dos semanas|¿Cuántos síntomas y cuánto tiempo?|Al menos cinco síntomas durante dos semanas o más.",
    "Ánimo deprimido o anhedonia obligatorios|animo deprimido;anhedonia;interes|¿Cuál no puede faltar?|El ánimo deprimido o la anhedonia.",
    "Deterioro y sin otra causa|deterioro;sustancia;otra enfermedad|¿Qué más hace falta?|Que cause deterioro y no se deba a una sustancia u otra enfermedad."),
  oral("dep-or-riesgo", 2, "semiologia", "¿Cómo evalúa el riesgo suicida en una persona con depresión?",
    "Pregunto en forma directa y sin juicio por ideas de muerte o de suicidio, porque preguntar no aumenta el riesgo. Indago si hay plan, acceso a medios, intentos previos, consumo de alcohol u otras sustancias, aislamiento y desesperanza, y también los factores protectores. Si hay plan, medios o intento reciente, no la dejo sola, alejo los medios con la familia y pido evaluación de salud mental urgente ese mismo día; con riesgo menor armo un plan de seguridad por escrito y control cercano, con los contactos de ayuda vigentes.",
    "dep-or-tto",
    "Preguntar directamente no aumenta el riesgo|preguntar;directa;no aumenta|¿Preguntás por el suicidio?|Sí, en forma directa: preguntar no aumenta el riesgo.",
    "Plan, medios e intentos previos|plan;medios;intento|¿Qué indagás?|Si hay plan, acceso a medios e intentos previos.",
    "Riesgo alto: no dejarla sola y evaluación urgente|no la dejo sola;urgente;medios|¿Qué hacés si el riesgo es alto?|No dejarla sola, alejar los medios y evaluación urgente ese día.",
    "Riesgo menor: plan de seguridad y control cercano|plan de seguridad;control cercano|¿Y si el riesgo es menor?|Plan de seguridad por escrito y control cercano."),
  oral("dep-or-tto", 2, "tto-farmacologico", "¿Cómo trata una depresión moderada?",
    "Combino psicoterapia, por ejemplo terapia cognitivo-conductual, con un antidepresivo de primera línea, un inhibidor selectivo de la recaptación de serotonina como sertralina o escitalopram. Explico que el efecto tarda dos a cuatro semanas y que los primeros días puede haber efectos adversos. Evalúo la respuesta a las cuatro a seis semanas, ajusto si hace falta, y una vez en remisión continúo el tratamiento varios meses para prevenir recaídas. Siempre evalúo el riesgo suicida.",
    "dep-or-bip",
    "Psicoterapia más antidepresivo|psicoterapia;cognitivo;antidepresivo|¿Qué combinás?|Psicoterapia con un antidepresivo.",
    "ISRS de primera línea|isrs;sertralina;escitalopram;recaptacion de serotonina|¿Qué antidepresivo elegís?|Un ISRS como sertralina o escitalopram.",
    "El efecto tarda semanas|semanas;tarda|¿Cuándo hace efecto?|A las dos a cuatro semanas; avisarlo evita el abandono.",
    "Continuar meses después de la remisión|remision;meses;recaida|¿Cuánto tiempo lo das?|Varios meses después de la remisión."),
  oral("dep-or-bip", 3, "diferenciales", "¿Por qué pregunta por episodios de manía antes de indicar un antidepresivo?",
    "Porque una depresión puede ser parte de un trastorno bipolar. Si hubo episodios de manía o hipomanía, con ánimo elevado o irritable, menos necesidad de dormir, aceleración y conductas de riesgo, el antidepresivo solo puede desencadenar un viraje a manía o ciclado rápido. En ese caso el tratamiento se basa en estabilizadores del ánimo y lo maneja salud mental.",
    null,
    "La depresión puede ser bipolar|bipolar|¿Qué podría ser?|Parte de un trastorno bipolar, que cambia el tratamiento.",
    "Antecedente de manía o hipomanía|mania;hipomania;dormir|¿Qué preguntás?|Episodios de ánimo elevado, menos sueño y aceleración.",
    "Riesgo de viraje con antidepresivo solo|viraje;desencadenar;estabilizador|¿Qué riesgo tiene el antidepresivo?|Puede desencadenar manía; se usan estabilizadores del ánimo."),
  oral("dep-or-fp", 2, "fp-molecular", "¿Qué se sabe de la neurobiología de la depresión?",
    "No hay una sola causa. Hay alteraciones de los sistemas de monoaminas, serotonina, noradrenalina y dopamina; hiperactividad del eje hipotálamo-hipófiso-suprarrenal con cortisol elevado por estrés crónico; y menor neuroplasticidad, con menos factor neurotrófico derivado del cerebro y menor volumen del hipocampo. Interactúan la genética y el ambiente, como el estrés temprano y los eventos vitales.",
    null,
    "Monoaminas|monoamina;serotonina;noradrenalina|¿Qué neurotransmisores intervienen?|Serotonina, noradrenalina y dopamina.",
    "Eje del estrés y cortisol|cortisol;hipotalamo;estres|¿Qué papel tiene el estrés?|Hiperactividad del eje hipotálamo-hipófiso-suprarrenal con cortisol alto.",
    "Neuroplasticidad e hipocampo|neuroplasticidad;bdnf;neurotrofico;hipocampo|¿Qué cambia en la estructura?|Menor neuroplasticidad y volumen del hipocampo."),
  oral("dep-or-org", 2, "laboratorio", "¿Qué causas médicas descarta en una persona con síntomas depresivos?",
    "Hipotiroidismo, con TSH; anemia; déficit de vitamina B12; enfermedades neurológicas como Parkinson, ACV o demencia; enfermedades crónicas y dolor; consumo de alcohol y otras sustancias; y fármacos como los corticoides o algunos antihipertensivos. Pido un laboratorio básico con TSH según la clínica.",
    null,
    "Hipotiroidismo|hipotiroidismo;tsh|¿Qué endocrinopatía descartás?|El hipotiroidismo, que se descarta con una TSH.",
    "Consumo de sustancias y fármacos|alcohol;sustancia;corticoide;farmaco|¿Qué sustancias pueden causarla?|Alcohol, otras sustancias y fármacos como los corticoides.",
    "Enfermedades neurológicas y crónicas|parkinson;demencia;acv;cronica|¿Qué otras enfermedades?|Neurológicas como Parkinson, ACV o demencia, y crónicas."),
  oral("dep-or-sero", 2, "adversos", "¿Qué es el síndrome serotoninérgico y cómo lo reconoce?",
    "Es un exceso de actividad serotoninérgica por combinar fármacos serotoninérgicos, como un ISRS con tramadol, triptanes, linezolid o un IMAO, o por sobredosis. Se reconoce por la tríada de alteración del estado mental con agitación, hiperactividad autonómica con fiebre, taquicardia y sudoración, y alteraciones neuromusculares como clonus e hiperreflexia. Se suspenden los serotoninérgicos y se da sostén; es una urgencia.",
    null,
    "Combinación de serotoninérgicos|tramadol;imao;combina|¿Cómo se produce?|Por combinar serotoninérgicos o por sobredosis.",
    "Estado mental y autonómico|agitacion;fiebre;taquicardia|¿Qué síntomas da?|Agitación, fiebre, taquicardia y sudoración.",
    "Clonus e hiperreflexia|clonus;hiperreflexia|¿Qué signo neurológico es típico?|Clonus e hiperreflexia, sobre todo en los miembros inferiores."),
  oral("dep-or-ley", 1, "comunitaria", "¿Qué establece la Ley Nacional de Salud Mental sobre la atención de la depresión?",
    "Que la atención sea preferentemente comunitaria e interdisciplinaria, respetando los derechos y la autonomía de la persona, con consentimiento informado. La internación es un recurso terapéutico excepcional y, cuando es involuntaria, procede solo ante riesgo cierto e inminente para sí o para terceros, con evaluación interdisciplinaria. Las internaciones de salud mental pueden hacerse en hospitales generales.",
    null,
    "Atención comunitaria e interdisciplinaria|comunitaria;interdisciplinari|¿Cómo debe ser la atención?|Comunitaria e interdisciplinaria.",
    "Derechos y consentimiento|derechos;consentimiento;autonomia|¿Qué se respeta?|Los derechos, la autonomía y el consentimiento informado.",
    "Internación involuntaria por riesgo cierto e inminente|riesgo cierto;inminente|¿Cuándo se interna involuntariamente?|Solo ante riesgo cierto e inminente, con evaluación interdisciplinaria."),
];

export const DEPRESION_EXPEDIENTE: ExpedienteManual = {
  id: "depresion",
  campaign: "depresion",
  resumen:
    "Trastorno frecuente y tratable que combina ánimo deprimido o pérdida de interés con síntomas físicos y cognitivos durante semanas. Se diagnostica con criterios clínicos, siempre evaluando el riesgo suicida, y se trata con psicoterapia y antidepresivos cuyo efecto tarda semanas.",
  relacionados: ["consumo-alcohol", "delirium", "acv", "tiroides", "ic"],
  oral: DEPRESION_ORAL,
  secciones: {
    definicion: s("rpg-dsm rpg-kaplan", [
      t("A", "El episodio depresivo mayor es un período de al menos dos semanas con ánimo deprimido o pérdida de interés o placer (anhedonia), acompañado de otros síntomas: cambios del apetito o del peso, insomnio o hipersomnia, agitación o enlentecimiento, fatiga, culpa o sentimiento de inutilidad, dificultad para concentrarse, ideas de muerte o suicidio. Causa malestar o deterioro y no se explica por una sustancia u otra enfermedad."),
      t("B", "La tristeza es una emoción normal; la depresión es un trastorno: dura semanas, invade casi todo el día, se acompaña de síntomas físicos y cognitivos y deteriora el funcionamiento.", "Tristeza no es depresión"),
      q("A", "dep-def-1", "conocimiento", 1, "¿Qué síntoma no puede faltar para diagnosticar un episodio depresivo mayor?", "El ánimo deprimido o la anhedonia (pérdida de interés o placer): al menos uno de los dos debe estar presente.",
        "+Ánimo deprimido o anhedonia|Uno de los dos es obligatorio.",
        "-Llanto frecuente|Es frecuente pero no obligatorio.",
        "-Pérdida de peso|Es uno de los síntomas posibles, no obligatorio.",
        "-Intento de suicidio|No es necesario para el diagnóstico."),
    ], ["Criterios diagnósticos en la edición vigente del DSM y de la CIE."]),

    clasificacion: s("rpg-dsm rpg-kaplan", [
      tab("A", "Formas clínicas", "Tipo|Rasgo", [
        "Episodio depresivo mayor|Cinco o más síntomas durante dos semanas",
        "Trastorno depresivo persistente (distimia)|Síntomas más leves durante dos años o más",
        "Depresión con síntomas psicóticos|Delirios o alucinaciones, a menudo de culpa o ruina",
        "Depresión perinatal|Durante el embarazo o el posparto",
        "Depresión en el trastorno bipolar|Con antecedentes de manía o hipomanía",
      ]),
      t("B", "La gravedad se gradúa en leve, moderada y grave según el número de síntomas, su intensidad y el deterioro; la presencia de riesgo suicida o síntomas psicóticos la hace grave.", "Gravedad"),
      q("B", "dep-cla-1", "diferencial", 2, "¿Qué diferencia la distimia del episodio depresivo mayor?", "La distimia tiene síntomas más leves pero crónicos, durante dos años o más; el episodio mayor es más intenso y dura al menos dos semanas.",
        "+La distimia es más leve y crónica, de dos años o más|El episodio mayor es más intenso.",
        "-La distimia siempre tiene psicosis|La psicosis no es parte de la distimia.",
        "-Son lo mismo|Tienen distinta duración e intensidad.",
        "-La distimia dura solo días|Dura dos años o más."),
    ]),

    epidemiologia: s("rpg-mhgap rpg-kaplan", [
      t("A", "La depresión es uno de los trastornos mentales más frecuentes y una de las principales causas de discapacidad en el mundo. Es más frecuente en mujeres. Muchas personas no consultan o no son diagnosticadas; gran parte de los casos se ven primero en el primer nivel y en consultas por síntomas físicos."),
      q("A", "dep-epi-1", "conocimiento", 1, "¿Dónde se ven primero muchas personas con depresión?", "En el primer nivel de atención, a menudo consultando por síntomas físicos como cansancio, insomnio o dolores.",
        "+En el primer nivel, con síntomas físicos|Por eso hay que buscarla activamente.",
        "-Solo en la guardia psiquiátrica|La mayoría no llega allí.",
        "-Solo en terapia intensiva|No es lo habitual.",
        "-Nunca consultan|Muchas consultan por otros síntomas."),
    ]),

    etiologia: s("rpg-kaplan", [
      t("A", "Es multifactorial: vulnerabilidad genética, adversidad temprana (maltrato, pérdidas), estrés crónico y eventos vitales, rasgos de personalidad, enfermedades médicas, consumo de sustancias, fármacos, cambios hormonales (posparto) y factores sociales como el aislamiento, la pobreza y la violencia."),
      q("B", "dep-eti-1", "integracion", 2, "¿Qué fármaco de uso frecuente puede producir síntomas depresivos?", "Los corticoides, entre otros (algunos antihipertensivos, interferón, isotretinoína, anticonceptivos en personas susceptibles).",
        "+Los corticoides|Pueden causar depresión o manía.",
        "-El paracetamol|No es una causa reconocida.",
        "-La vitamina C|No es una causa.",
        "-Las sales de rehidratación oral|No es una causa."),
    ]),

    factores: s("rpg-kaplan rpg-mhgap", [
      t("A", "Sexo femenino, antecedentes personales o familiares de depresión, adversidad en la infancia, violencia de género, duelo, desempleo, aislamiento, enfermedades crónicas (diabetes, cardiopatía, dolor crónico, ACV), consumo de alcohol, posparto, edad avanzada con pérdida de funcionalidad."),
      q("A", "dep-fac-1", "integracion", 1, "¿Qué antecedente aumenta el riesgo de depresión?", "Un episodio depresivo previo o antecedentes familiares, además de la adversidad y el aislamiento.",
        "+Un episodio previo o antecedentes familiares|Aumentan el riesgo de recurrencia.",
        "-Tener ojos claros|No es un factor.",
        "-Hacer actividad física|Es protectora.",
        "-Tener una red social sólida|Es protectora."),
    ]),

    anatomia: s("rpg-kaplan", [
      t("A", "Intervienen la corteza prefrontal (regulación de la emoción y funciones ejecutivas), la amígdala (procesamiento del miedo y la amenaza, hiperactiva en la depresión), el hipocampo (memoria y regulación del eje del estrés, con volumen reducido en la depresión crónica) y los núcleos del tronco que producen serotonina (rafe) y noradrenalina (locus coeruleus)."),
      corr("B", "Hipocampo", "Regula el eje del estrés y la memoria", "Volumen reducido con el estrés crónico y el cortisol elevado", "Dificultad de memoria y concentración; peor regulación del estrés"),
      q("C", "dep-ana-1", "fisiopatologia", 3, "¿Por qué el cortisol elevado de forma crónica afecta al hipocampo?", "Porque el exceso de glucocorticoides reduce la neurogénesis y la arborización dendrítica, y disminuye el volumen del hipocampo, que a su vez regula peor el eje del estrés.",
        "+Porque reduce la neurogénesis y el volumen del hipocampo|Se forma un círculo vicioso con el eje del estrés.",
        "-Porque lo agranda|El cortisol crónico lo reduce.",
        "-No tiene efecto|Tiene efecto.",
        "-Porque produce un tumor|El cortisol no produce tumores en el hipocampo."),
    ]),

    histologia: s("rpg-kaplan", [
      t("A", "No hay una lesión histológica diagnóstica. En estudios se describen menor densidad de glía en la corteza prefrontal, menos espinas dendríticas y menor neurogénesis en el hipocampo, cambios que en parte revierten con el tratamiento."),
      q("B", "dep-his-1", "fisiopatologia", 2, "¿Hay una lesión histológica que permita diagnosticar la depresión?", "No: el diagnóstico es clínico. Los cambios descritos (menos glía, menos espinas dendríticas) son de investigación y no diagnósticos.",
        "+No, el diagnóstico es clínico|Los hallazgos son de investigación.",
        "-Sí, una biopsia cerebral|No se usa para diagnosticar depresión.",
        "-Sí, un análisis de sangre|No existe un análisis diagnóstico.",
        "-Sí, una tomografía|No hace el diagnóstico."),
    ]),

    fisiologia: s("rpg-kaplan", [
      t("A", "El ánimo, la motivación, el sueño y el apetito dependen de circuitos que usan serotonina, noradrenalina y dopamina, y del eje hipotálamo-hipófiso-suprarrenal, que responde al estrés y se apaga por retroalimentación. El sistema de recompensa (dopamina) sostiene el placer y la motivación; su falla explica la anhedonia."),
      q("A", "dep-fis-1", "fisiopatologia", 1, "¿Qué sistema se relaciona con la anhedonia?", "El sistema de recompensa dopaminérgico, que sostiene el placer y la motivación.",
        "+El sistema de recompensa dopaminérgico|Su falla explica la pérdida de placer.",
        "-El sistema digestivo|No se relaciona.",
        "-El sistema renina-angiotensina|No se relaciona.",
        "-La médula ósea|No se relaciona."),
    ]),

    bioquimica: s("rpg-kaplan", [
      t("A", "La hipótesis monoaminérgica (menos serotonina y noradrenalina disponibles) explica cómo actúan los antidepresivos pero no por qué tardan semanas: el bloqueo de la recaptación es inmediato. La demora se relaciona con adaptaciones de receptores, con la neuroplasticidad y con el aumento del factor neurotrófico derivado del cerebro (BDNF). En la depresión también hay marcadores inflamatorios elevados en una parte de los pacientes."),
      q("B", "dep-bio-1", "terapeutica", 2, "¿Por qué los antidepresivos tardan semanas en hacer efecto si bloquean la recaptación desde el primer día?", "Porque el efecto depende de adaptaciones posteriores: desensibilización de autorreceptores y cambios de neuroplasticidad, que llevan semanas.",
        "+Porque dependen de adaptaciones de receptores y neuroplasticidad|Por eso hay que avisar la demora.",
        "-Porque se absorben muy lento|No es el motivo.",
        "-Porque al principio no llegan al cerebro|Atraviesan la barrera hematoencefálica.",
        "-No tardan|Tardan semanas."),
    ]),

    "fp-molecular": s("rpg-kaplan", [
      cad("A", "Un modelo integrador", "Vulnerabilidad|Genética y adversidad temprana|Hacen más reactivo el sistema del estrés.", "Desencadenante|Estrés, pérdidas, enfermedad|Activan el eje hipotálamo-hipófiso-suprarrenal.", "Neurobiología|Cortisol alto, menos monoaminas y menos BDNF|Menor neuroplasticidad.", "Circuitos|Amígdala hiperactiva, prefrontal e hipocampo hipoactivos|Sesgo negativo y peor regulación emocional.", "Clínica|Ánimo deprimido, anhedonia, síntomas físicos|El episodio depresivo."),
    ]),

    "fp-sistemica": s("rpg-kaplan harrison", [
      t("A", "La depresión no es solo mental: el cortisol elevado, la activación simpática y la inflamación aumentan el riesgo cardiovascular y metabólico. Además empeora la adherencia y el autocuidado en enfermedades crónicas. Por eso la depresión empeora el pronóstico de la cardiopatía, la diabetes y el ACV."),
      q("B", "dep-fps-1", "integracion", 2, "¿Por qué la depresión empeora el pronóstico después de un infarto?", "Por la activación simpática, la inflamación y el cortisol elevado, y porque reduce la adherencia y el autocuidado.",
        "+Por activación simpática, inflamación y menor adherencia|Es un factor de mal pronóstico cardiovascular.",
        "-No lo empeora|Lo empeora.",
        "-Porque los antidepresivos producen infartos|No es la explicación.",
        "-Porque baja la presión siempre|No es el mecanismo."),
    ]),

    "anatomia-patologica": s("rpg-kaplan", [
      t("A", "No tiene anatomía patológica diagnóstica. En la depresión de inicio tardío pueden verse en la resonancia lesiones de sustancia blanca por enfermedad vascular (depresión vascular), que obligan a controlar los factores de riesgo cardiovascular."),
      q("C", "dep-ap-1", "integracion", 3, "Un hombre de 72 años sin antecedentes inicia una depresión con enlentecimiento y fallas ejecutivas, hipertenso y diabético. ¿Qué tenés que considerar?", "Una depresión vascular o el inicio de un deterioro cognitivo: imagen cerebral según el caso y control de los factores de riesgo vascular.",
        "+Depresión vascular o inicio de deterioro cognitivo|El inicio tardío con fallas ejecutivas lo sugiere.",
        "-Solo tristeza por la edad|La depresión no es normal en la vejez.",
        "-Esquizofrenia de comienzo tardío|No es lo que sugiere.",
        "-Nada: no hay que estudiar|El inicio tardío obliga a estudiar."),
    ]),

    manifestaciones: s("rpg-dsm rpg-mhgap", [
      t("A", "Emocionales: tristeza, vacío, irritabilidad, anhedonia, culpa, desesperanza. Cognitivas: dificultad para concentrarse y decidir, pesimismo, ideas de muerte. Físicas: cansancio, insomnio (despertar temprano) o hipersomnia, cambios del apetito, dolores, enlentecimiento o agitación. En adolescentes puede predominar la irritabilidad; en mayores, las quejas físicas y la falta de memoria."),
      perla("B", "Muchas personas con depresión consultan por cansancio, insomnio o dolores: preguntar por el ánimo y el placer en esas consultas detecta depresiones que de otro modo pasan de largo."),
      q("A", "dep-man-1", "clinica", 1, "Un hombre consulta por cansancio e insomnio de dos meses, con laboratorio normal. ¿Qué preguntás?", "Por el ánimo, el interés y el placer, y por ideas de muerte: puede ser una depresión que se presenta con síntomas físicos.",
        "+Por el ánimo, el placer y las ideas de muerte|La depresión se presenta a menudo con síntomas físicos.",
        "-Nada más, le doy vitaminas|Se pierde el diagnóstico.",
        "-Solo por su dieta|No alcanza.",
        "-Le pido una tomografía de cuerpo entero|No es lo indicado."),
    ]),

    semiologia: s("rpg-mhgap rpg-kaplan", [
      t("A", "Entrevista con escucha activa y sin juicio: ánimo, interés, sueño, apetito, energía, concentración, culpa, ideas de muerte. Examen mental: aspecto, psicomotricidad, lenguaje enlentecido, afecto, contenido del pensamiento (culpa, ruina, delirios en las graves). Preguntar siempre, de forma directa, por ideas de suicidio: preguntar no aumenta el riesgo. Herramientas de rastreo: PHQ-2 y PHQ-9."),
      q("A", "dep-sem-1", "clinica", 1, "¿Preguntar directamente por ideas de suicidio aumenta el riesgo?", "No: preguntar en forma directa y sin juicio no aumenta el riesgo y permite detectarlo y actuar.",
        "+No, y permite detectar el riesgo|Hay que preguntar siempre.",
        "-Sí, siempre lo aumenta|La evidencia muestra que no lo aumenta.",
        "-Solo se pregunta si la persona lo menciona|Hay que preguntar activamente.",
        "-Se le pregunta solo a la familia|Se pregunta a la persona."),
    ]),

    diagnostico: s("rpg-mhgap rpg-dsm", [
      cad("A", "Enfoque en el primer nivel", "Sospechar|Ánimo bajo, anhedonia o síntomas físicos sin explicación|Rastreo con PHQ-2.", "Confirmar|Criterios clínicos|Número, duración e impacto de los síntomas.", "Riesgo|Preguntar por ideas de muerte y suicidio|Plan, medios, intentos.", "Descartar|Causas médicas, sustancias, bipolaridad, duelo|TSH, alcohol, antecedentes de manía.", "Tratar y seguir|Plan acordado con la persona|Psicoterapia, fármacos, control cercano."),
      q("B", "dep-dx-1", "diagnostico", 2, "¿Para qué sirve el PHQ-2?", "Es un rastreo de dos preguntas (ánimo deprimido y anhedonia): si es positivo, se completa la evaluación con el PHQ-9 o la entrevista.",
        "+Para rastrear depresión con dos preguntas|Si es positivo se completa la evaluación.",
        "-Para diagnosticar bipolaridad|No es su función.",
        "-Para medir la tiroides|No tiene relación.",
        "-Para elegir el antidepresivo|No es su función."),
    ]),

    criterios: s("rpg-dsm", [
      t("A", "Cinco o más de nueve síntomas, durante al menos dos semanas, casi todos los días, uno de ellos ánimo deprimido o anhedonia; con malestar o deterioro; sin explicación por una sustancia u otra enfermedad; y sin episodios de manía o hipomanía previos (que orientarían a trastorno bipolar)."),
      q("B", "dep-cri-1", "diagnostico", 2, "Una mujer tiene ánimo deprimido, insomnio y fatiga durante 10 días tras perder el trabajo. ¿Cumple criterios de episodio depresivo mayor?", "No todavía: tiene menos de cinco síntomas y menos de dos semanas. Se acompaña, se vigila y se reevalúa.",
        "+No todavía: faltan síntomas y duración|Se acompaña y se reevalúa.",
        "-Sí, por la pérdida del trabajo|El evento no define el diagnóstico.",
        "-Sí, porque tiene insomnio|No alcanza.",
        "-Es un trastorno bipolar|No hay datos de manía."),
    ], ["Criterios en la edición vigente del DSM."]),

    laboratorio: s("rpg-mhgap harrison", [
      t("A", "No hay un análisis que diagnostique la depresión. Se pide según la clínica para descartar causas médicas: TSH, hemograma, glucemia, función renal y hepática, vitamina B12 en mayores, y se indaga el consumo de alcohol y otras sustancias. Antes de algunos fármacos, sodio en mayores o electrocardiograma según el caso."),
      q("A", "dep-lab-1", "diagnostico", 1, "¿Qué análisis pedís para descartar una causa médica frecuente de síntomas depresivos?", "La TSH, para descartar hipotiroidismo.",
        "+La TSH|El hipotiroidismo puede simular depresión.",
        "-Un análisis específico de depresión|No existe un análisis diagnóstico.",
        "-La troponina|No tiene relación.",
        "-La amilasa|No tiene relación."),
    ]),

    imagenes: s("rpg-kaplan", [
      t("A", "No se usan para diagnosticar. Se pide imagen cerebral si hay signos neurológicos, inicio tardío atípico, deterioro cognitivo o síntomas psicóticos de comienzo reciente sin antecedentes, para descartar causas orgánicas."),
      q("B", "dep-img-1", "diagnostico", 2, "¿Cuándo pedís imagen cerebral en una persona con depresión?", "Si hay signos neurológicos focales, inicio tardío atípico, deterioro cognitivo o psicosis nueva, para descartar una causa orgánica.",
        "+Si hay signos neurológicos, inicio tardío atípico o deterioro cognitivo|Para descartar causas orgánicas.",
        "-Siempre, a todos|No está indicado.",
        "-Nunca|Hay situaciones en que se indica.",
        "-Para elegir el antidepresivo|No sirve para eso."),
    ]),

    diferenciales: s("rpg-dsm rpg-kaplan", [
      tab("A", "Diferenciales", "Diagnóstico|Pista", [
        "Duelo|Ligado a la pérdida, en oleadas, con autoestima conservada",
        "Trastorno bipolar|Episodios previos de manía o hipomanía",
        "Hipotiroidismo y otras causas médicas|Signos clínicos y laboratorio",
        "Consumo de alcohol u otras sustancias|Antecedente de consumo, mejoría con la abstinencia",
        "Demencia o delirium|Deterioro cognitivo predominante; en el delirium, fluctuación y atención alterada",
        "Trastorno de adaptación|Síntomas menores tras un estresor, sin criterios completos",
      ]),
      q("B", "dep-dif-1", "diferencial", 2, "¿Qué antecedente cambia el tratamiento de una persona con depresión?", "Un episodio previo de manía o hipomanía: sugiere trastorno bipolar, y un antidepresivo solo puede desencadenar manía.",
        "+Episodios previos de manía o hipomanía|Sugiere trastorno bipolar.",
        "-Haber tenido varicela|No tiene relación.",
        "-Ser diestro|No tiene relación.",
        "-Haber tenido un resfrío|No tiene relación."),
      q("C", "dep-dif-2", "diferencial", 3, "Una persona mayor internada está apática, retraída, con atención fluctuante y desorientación de dos días. ¿Qué pensás antes que depresión?", "Delirium hipoactivo: comienzo agudo, atención alterada y fluctuación; es una urgencia médica con una causa a buscar.",
        "+Delirium hipoactivo|Fluctuación y atención alterada.",
        "-Depresión mayor segura|El curso agudo fluctuante sugiere delirium.",
        "-Esquizofrenia|No es lo que sugiere.",
        "-Simulación|No es lo que sugiere."),
    ]),

    "tto-no-farmacologico": s("rpg-mhgap rpg-kaplan", [
      t("A", "Psicoeducación, activación conductual y actividad física, higiene del sueño, reducción del alcohol, apoyo social. Psicoterapias con evidencia: cognitivo-conductual, interpersonal, de resolución de problemas. En la depresión leve, la psicoterapia y las intervenciones psicosociales son de primera línea. En las graves o resistentes, la terapia electroconvulsiva es eficaz y segura en manos especializadas."),
      q("A", "dep-tnf-1", "terapeutica", 1, "¿Cuál es el tratamiento de primera línea en la depresión leve?", "La psicoterapia y las intervenciones psicosociales (psicoeducación, activación, actividad física).",
        "+Psicoterapia e intervenciones psicosociales|Son de primera línea en la leve.",
        "-Internación|No está indicada en la leve.",
        "-Terapia electroconvulsiva|Se reserva para graves o resistentes.",
        "-Benzodiacepinas solas|No tratan la depresión."),
    ], ["Lugar de cada intervención según la gravedad en la guía vigente."]),

    "tto-farmacologico": s("rpg-mhgap rpg-kaplan", [
      t("A", "En la depresión moderada a grave se suman antidepresivos: los ISRS (sertralina, escitalopram, fluoxetina) son de primera línea. Otros: inhibidores de la recaptación de serotonina y noradrenalina, bupropión, mirtazapina. El efecto sobre el ánimo empieza a las dos a cuatro semanas; se evalúa a las cuatro a seis semanas y se ajusta. En remisión se continúa varios meses para evitar recaídas, y se suspende de forma gradual. En la depresión con psicosis se combinan antidepresivo y antipsicótico."),
      far("A", "isrs"),
      q("A", "dep-tf-1", "terapeutica", 1, "¿Qué le explicás a una persona que empieza sertralina?", "Que el efecto sobre el ánimo tarda dos a cuatro semanas, que los primeros días puede haber efectos adversos leves y que no debe suspenderla de golpe.",
        "+Que tarda semanas, puede dar efectos leves al inicio y no se suspende de golpe|Avisar evita el abandono.",
        "-Que hace efecto en una hora|Tarda semanas.",
        "-Que la puede dejar cuando se sienta mejor al tercer día|Se continúa meses.",
        "-Que es adictiva como las benzodiacepinas|No generan adicción, aunque no se suspenden de golpe."),
      q("B", "dep-tf-2", "terapeutica", 2, "Una persona mejoró con un ISRS y quiere dejarlo al mes de sentirse bien. ¿Qué le recomendás?", "Continuarlo varios meses después de la remisión para prevenir recaídas, y suspenderlo luego en forma gradual.",
        "+Continuarlo meses después de la remisión y suspender gradualmente|Previene recaídas.",
        "-Dejarlo hoy mismo|Aumenta el riesgo de recaída y de discontinuación.",
        "-Duplicar la dosis|No está indicado si mejoró.",
        "-Cambiarlo por una benzodiacepina|No trata la depresión."),
    ], ["Dosis, tiempos de evaluación y duración del mantenimiento según la guía vigente."]),

    mecanismos: s("rpg-kaplan", [
      t("A", "ISRS: bloquean el transportador de serotonina. Inhibidores de la recaptación de serotonina y noradrenalina: bloquean ambos transportadores. Bupropión: inhibe la recaptación de dopamina y noradrenalina. Mirtazapina: bloquea autorreceptores alfa-2 y receptores 5-HT2 y 5-HT3, aumentando la liberación de serotonina y noradrenalina; da sueño y apetito. Tricíclicos: bloquean recaptación y muchos otros receptores, con más efectos adversos y toxicidad en sobredosis."),
      q("C", "dep-mec-1", "terapeutica", 3, "¿Por qué los tricíclicos son peligrosos en una persona con riesgo suicida?", "Porque en sobredosis producen arritmias graves (bloqueo de canales de sodio), convulsiones y coma: tienen un margen de seguridad estrecho.",
        "+Por su toxicidad cardíaca en sobredosis|Tienen un margen estrecho.",
        "-Porque son menos eficaces que el placebo|No es el motivo.",
        "-Porque producen hiperglucemia grave|No es el riesgo principal.",
        "-No son peligrosos|Son peligrosos en sobredosis."),
    ]),

    indicaciones: s("rpg-mhgap rpg-kaplan", [
      t("A", "ISRS: primera línea en la depresión moderada a grave y en la ansiedad. Mirtazapina: si predominan el insomnio y la pérdida de apetito. Bupropión: si preocupa la disfunción sexual; se evita en la epilepsia y los trastornos de la alimentación. En el embarazo y la lactancia, la decisión se individualiza: la depresión no tratada también tiene riesgos."),
      q("B", "dep-ind-1", "terapeutica", 2, "¿En quién evitás el bupropión?", "En personas con epilepsia o trastornos de la conducta alimentaria, porque baja el umbral convulsivo.",
        "+En epilepsia o trastornos de la alimentación|Baja el umbral convulsivo.",
        "-En quien tiene disfunción sexual por ISRS|Es una buena alternativa en ese caso.",
        "-En fumadores|También se usa para dejar de fumar.",
        "-En todos los adultos|No está contraindicado en general."),
    ]),

    adversos: s("rpg-kaplan", [
      t("A", "ISRS: náuseas, ansiedad e insomnio al inicio, disfunción sexual, hiponatremia en mayores, sangrado con antiinflamatorios o anticoagulantes, prolongación del QT (citalopram, escitalopram), síndrome de discontinuación, síndrome serotoninérgico con otros serotoninérgicos, viraje a manía en el trastorno bipolar. En jóvenes, vigilar la ideación suicida en las primeras semanas."),
      q("B", "dep-adv-1", "terapeutica", 2, "Una mujer de 80 años que empezó un ISRS hace dos semanas está confusa y con sodio de 124. ¿Qué pensás?", "Hiponatremia por ISRS (secreción inadecuada de hormona antidiurética), más frecuente en mayores: se suspende o cambia y se corrige con cuidado.",
        "+Hiponatremia por el ISRS|Es más frecuente en mayores.",
        "-Una demencia nueva|Hay una causa reversible.",
        "-Un efecto buscado|Es un efecto adverso.",
        "-Una hipernatremia|El sodio está bajo."),
    ]),

    "comp-agudas": s("rpg-mhgap rpg-ley-26657", [
      t("A", "La complicación más grave es el suicidio. Si hay plan, medios o intento reciente: no dejar sola a la persona, alejar los medios con ayuda de la familia (armas, fármacos acumulados) y evaluación de salud mental urgente ese mismo día; la internación se decide por riesgo cierto e inminente, con evaluación interdisciplinaria. Con riesgo menor: plan de seguridad por escrito, contactos de ayuda vigentes y control cercano. Otras complicaciones agudas: síntomas psicóticos, rechazo de alimentos, síndrome serotoninérgico."),
      q("A", "dep-ca-1", "terapeutica", 1, "Una persona con depresión tiene un plan de suicidio y acceso a medios. ¿Qué hacés?", "No la dejo sola, alejo los medios con la familia y pido una evaluación de salud mental urgente ese mismo día.",
        "+No la dejo sola, alejo los medios y pido evaluación urgente|El riesgo es alto.",
        "-Le doy turno en un mes|Es un riesgo inminente.",
        "-Le digo que no piense en eso|No es una intervención.",
        "-Le receto un antidepresivo y la mando a casa sola|No alcanza ante riesgo alto."),
    ], ["Recursos y líneas de ayuda vigentes en la jurisdicción (no se listan números aquí)."]),

    "comp-cronicas": s("rpg-kaplan", [
      t("A", "Recurrencias (el riesgo aumenta con cada episodio), cronicidad, deterioro laboral y social, consumo de sustancias, empeoramiento de enfermedades crónicas, deterioro cognitivo, mayor mortalidad cardiovascular."),
      q("B", "dep-cc-1", "integracion", 2, "¿Qué pasa con el riesgo de recurrencia después de varios episodios depresivos?", "Aumenta con cada episodio: después de varios se considera tratamiento de mantenimiento prolongado.",
        "+Aumenta con cada episodio|Se considera mantenimiento prolongado.",
        "-Desaparece|Es al revés.",
        "-Es igual al de la población general|Es mayor que en la población general.",
        "-Solo depende de la edad|Depende de los episodios previos."),
    ]),

    pronostico: s("rpg-kaplan", [
      t("A", "Con tratamiento adecuado la mayoría mejora. El pronóstico empeora con el inicio temprano, la gravedad, los síntomas psicóticos, la comorbilidad con ansiedad o consumo, la falta de apoyo y la remisión incompleta. La remisión completa es el objetivo porque los síntomas residuales predicen recaída."),
      q("A", "dep-pro-1", "conocimiento", 1, "¿Por qué el objetivo del tratamiento es la remisión completa y no solo la mejoría?", "Porque los síntomas residuales aumentan el riesgo de recaída.",
        "+Porque los síntomas residuales predicen recaída|La meta es la remisión completa.",
        "-Porque la mejoría parcial es igual de buena|Deja riesgo de recaída.",
        "-No hay diferencia|La remisión completa protege más.",
        "-Porque así se suspende antes|Se continúa igual meses."),
    ]),

    prevencion: s("rpg-mhgap", [
      t("A", "Promoción: apoyo en la crianza, prevención de la violencia, redes sociales, actividad física, reducción del consumo de alcohol. Detección temprana en el primer nivel, en el embarazo y el posparto, y en enfermedades crónicas. Prevención del suicidio: restricción del acceso a medios letales, seguimiento después de un intento, comunicación responsable en los medios."),
      q("B", "dep-pre-1", "integracion", 2, "¿Qué medida poblacional reduce el suicidio?", "Restringir el acceso a medios letales, junto con el seguimiento después de un intento y la detección temprana.",
        "+Restringir el acceso a medios letales|Es una de las medidas más eficaces.",
        "-No hablar nunca del tema|El silencio no protege.",
        "-Internar a todas las personas tristes|No está indicado.",
        "-Prohibir los antidepresivos|No reduce el suicidio."),
    ]),

    seguimiento: s("rpg-mhgap", [
      t("A", "Control cercano al inicio (en una a dos semanas), sobre todo si se inicia un antidepresivo o hay riesgo; reevaluar el riesgo suicida en cada consulta; medir la respuesta con el PHQ-9; ajustar a las cuatro a seis semanas si no hay respuesta; derivar a salud mental si es grave, con psicosis, riesgo alto, bipolaridad o falta de respuesta."),
      q("A", "dep-seg-1", "clinica", 1, "¿Qué reevaluás en cada consulta de seguimiento de una persona con depresión?", "El riesgo suicida, la respuesta al tratamiento y los efectos adversos.",
        "+El riesgo suicida, la respuesta y los efectos adversos|Se reevalúan siempre.",
        "-Solo el peso|No alcanza.",
        "-Nada si ya tiene receta|Hay que seguirla.",
        "-Solo la presión arterial|No alcanza."),
    ]),

    comunitaria: s("rpg-ley-26657 rpg-mhgap", [
      t("A", "La Ley Nacional de Salud Mental establece una atención comunitaria e interdisciplinaria, con respeto de los derechos y la autonomía, consentimiento informado e internación como recurso excepcional; la internación involuntaria procede solo ante riesgo cierto e inminente, con evaluación interdisciplinaria, y puede realizarse en hospitales generales. El primer nivel tiene un papel central en la detección y el tratamiento de la depresión leve a moderada."),
      q("A", "dep-com-1", "integracion", 1, "Según la Ley Nacional de Salud Mental, ¿cuándo procede la internación involuntaria?", "Solo ante riesgo cierto e inminente para sí o para terceros, con evaluación interdisciplinaria.",
        "+Ante riesgo cierto e inminente, con evaluación interdisciplinaria|Es un recurso excepcional.",
        "-Siempre que la persona esté triste|La tristeza no es un criterio de internación.",
        "-Cuando lo pide un vecino|No es el criterio.",
        "-Nunca|Procede en situaciones definidas."),
    ]),

    integracion: s("rpg-kaplan harrison", [
      tab("A", "Depresión en otras áreas", "Área|Qué hay que saber", [
        "Cardiología|Frecuente tras el infarto y empeora el pronóstico",
        "Neurología|Depresión posterior al ACV, en el Parkinson y la epilepsia",
        "Endocrinología|Hipotiroidismo, Cushing; la diabetes se asocia a depresión",
        "Obstetricia|Depresión perinatal; detección en el embarazo y el posparto",
        "Toxicología|Alcohol y otras sustancias; sobredosis de antidepresivos",
        "Geriatría|Diferenciar de demencia y delirium; hiponatremia por ISRS",
      ]),
      q("B", "dep-int-1", "integracion", 2, "¿Por qué se busca la depresión en una mujer en el posparto?", "Porque la depresión perinatal es frecuente, afecta a la madre y al vínculo con el bebé, y es tratable.",
        "+Porque es frecuente, afecta a la madre y al vínculo, y es tratable|Se detecta en los controles.",
        "-Porque es normal y no se trata|No es normal ni se deja sin tratar.",
        "-Porque siempre es psicosis|La psicosis posparto es rara.",
        "-No se busca|Se busca activamente."),
    ]),

    casos: s("rpg-mhgap rpg-kaplan", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Ricardo, 52 años, consulta por cansancio e insomnio de dos meses. Al preguntarle, refiere que no disfruta nada, se siente culpable y le cuesta concentrarse. Sin ideas de muerte. TSH normal. ¿Qué hacés?", "Episodio depresivo mayor moderado. Psicoeducación, plan acordado con psicoterapia y un ISRS, explicando la demora del efecto y los efectos adversos iniciales. Pregunto por antecedentes de manía y por el alcohol. Control en una a dos semanas, reevaluando el riesgo."),
      trib("B", "Caso 2 (ficticio). Sofía, 19 años, depresión con ideas de muerte sin plan. ¿Qué cuidás al iniciar un antidepresivo?", "Evaluación cuidadosa del riesgo, plan de seguridad por escrito con contactos de ayuda vigentes y la familia si ella lo acepta, psicoterapia y control muy cercano en las primeras semanas, porque en jóvenes puede aumentar la ideación suicida al inicio."),
      trib("C", "Caso 3 (ficticio). Marta, 45 años, con depresión, refiere que hace dos años pasó una semana sin dormir, gastando de más y muy acelerada. ¿Cómo cambia la conducta?", "El antecedente sugiere un episodio maníaco: posible trastorno bipolar. No inicio un antidepresivo solo por el riesgo de viraje; derivo a salud mental para tratamiento con estabilizadores del ánimo."),
    ]),

    preguntas: s("rpg-kaplan rpg-mhgap", [
      trib("B", "¿Por qué hay que avisar que el antidepresivo tarda semanas?", "Porque si la persona espera un efecto inmediato y solo nota los efectos adversos iniciales, abandona el tratamiento antes de que funcione."),
      trib("B", "¿Por qué preguntar por el suicidio no aumenta el riesgo?", "Porque la pregunta directa y sin juicio no induce la idea: permite que la persona hable, alivia y habilita la intervención."),
      trib("C", "¿Por qué se pregunta por manía antes de indicar un antidepresivo?", "Porque en el trastorno bipolar un antidepresivo solo puede desencadenar manía o ciclado rápido; se tratan con estabilizadores del ánimo."),
      trib("C", "¿Cómo explica el modelo de neuroplasticidad la demora de los antidepresivos?", "Porque el bloqueo de la recaptación es inmediato, pero la mejoría depende de cambios lentos: desensibilización de receptores, aumento del BDNF y recuperación de conexiones en el hipocampo y la corteza prefrontal."),
    ]),

    bibliografia: s("rpg-dsm rpg-kaplan rpg-mhgap rpg-ley-26657 harrison", [
      t("A", "Los criterios siguen el DSM; la clínica y la neurobiología, la Sinopsis de psiquiatría de Kaplan y Sadock; el abordaje en el primer nivel, la guía mhGAP de la OMS; el marco legal, la Ley Nacional de Salud Mental. Los recursos de ayuda y los esquemas se consultan vigentes."),
    ]),
  },
};
