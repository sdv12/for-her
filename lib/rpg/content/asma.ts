import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de asma. Escalones, dosis y criterios de control según GINA vigente en "verificar".
 */

export const FARMACOS_ASMA: Record<string, Farmaco> = {
  "corticoides-inhalados": {
    id: "corticoides-inhalados",
    nombre: "Corticoides inhalados (budesonida, fluticasona, beclometasona)",
    grupo: "Antiinflamatorios: glucocorticoides de uso inhalatorio",
    diana: "Receptor de glucocorticoides en el citoplasma de las células de la vía aérea e inflamatorias.",
    mecanismo: "El complejo corticoide-receptor entra al núcleo y apaga la transcripción de genes inflamatorios (citoquinas tipo 2, quimiocinas, moléculas de adhesión), reduce eosinófilos y mastocitos en la mucosa y aumenta los receptores beta 2. Por vía inhalada actúan en el sitio con poca absorción sistémica.",
    efectos: "Reducen la inflamación, la hiperreactividad bronquial, los síntomas, las crisis graves y la mortalidad por asma. No alivian una crisis en minutos: el efecto se construye en días a semanas.",
    indicaciones: "Base del tratamiento de control del asma en todos los escalones, solos o combinados con un agonista beta 2 de acción prolongada, incluido el esquema de alivio con budesonida-formoterol a demanda. También en la EPOC con eosinófilos altos o crisis frecuentes.",
    contraindicaciones: "Hipersensibilidad al fármaco. Precaución en tuberculosis activa no tratada y en infecciones micóticas de la boca recurrentes.",
    adversos: "Locales: candidiasis oral, disfonía, tos; se previenen con enjuague bucal y espaciador. Sistémicos con dosis altas y prolongadas: supresión suprarrenal, osteoporosis, cataratas, menor velocidad de crecimiento en niños (pequeña), más neumonías en la EPOC.",
    interacciones: "Los inhibidores potentes del citocromo P450 3A4, como el ritonavir, aumentan los niveles de fluticasona y budesonida y pueden producir síndrome de Cushing.",
    eleccion: "Se eligen porque tratan la inflamación, que es la base del asma; usar solo broncodilatadores de rescate sin corticoide inhalado aumenta el riesgo de crisis graves y muerte.",
    fuentes: ["goodman-asma", "gina-asma"],
    verificar: ["Dosis bajas, medias y altas por fármaco y edad según GINA vigente."],
  },
  laba: {
    id: "laba",
    nombre: "Agonistas beta 2 de acción prolongada (formoterol, salmeterol)",
    grupo: "Broncodilatadores: agonistas beta 2 adrenérgicos de acción prolongada",
    diana: "Receptor beta 2 adrenérgico del músculo liso bronquial.",
    mecanismo: "Activan el receptor beta 2, que aumenta el AMP cíclico y relaja el músculo liso bronquial. Su cadena lateral los mantiene en la membrana y prolonga el efecto unas doce horas. El formoterol empieza a actuar en minutos, por eso sirve también como alivio cuando va junto con budesonida; el salmeterol tarda más.",
    efectos: "Broncodilatación sostenida, menos síntomas nocturnos y menos uso de rescate.",
    indicaciones: "Asma en los escalones de control, siempre combinados con un corticoide inhalado en el mismo dispositivo. EPOC sintomática, donde sí se pueden usar sin corticoide.",
    contraindicaciones: "En el asma, nunca como monoterapia sin corticoide inhalado, porque aumentan el riesgo de crisis graves y muerte. Precaución en arritmias y cardiopatía isquémica.",
    adversos: "Temblor, taquicardia, palpitaciones, hipopotasemia, calambres, cefalea.",
    interacciones: "Los betabloqueantes no selectivos antagonizan su efecto y pueden producir broncoespasmo. Los diuréticos y los corticoides suman hipopotasemia.",
    eleccion: "Se agregan al corticoide inhalado cuando no alcanza para el control; la combinación budesonida-formoterol permite usar el mismo inhalador como mantenimiento y alivio.",
    fuentes: ["goodman-asma", "gina-asma"],
    verificar: ["Dosis máximas diarias de formoterol y esquemas de mantenimiento y alivio según GINA vigente."],
  },
  "corticoides-sistemicos": {
    id: "corticoides-sistemicos",
    nombre: "Corticoides sistémicos (prednisona, metilprednisolona, hidrocortisona)",
    grupo: "Antiinflamatorios: glucocorticoides orales o endovenosos",
    diana: "Receptor de glucocorticoides de casi todas las células.",
    mecanismo: "Apagan la transcripción de genes inflamatorios en todo el organismo y aumentan la expresión de receptores beta 2. En la crisis de asma reducen la inflamación de la vía aérea y la recaída después de la consulta.",
    efectos: "Aceleran la resolución de la crisis y reducen las internaciones y las recaídas. El efecto empieza a las horas, por eso se dan temprano.",
    indicaciones: "Crisis de asma moderada o grave, por vía oral si el paciente traga y tolera, en cursos cortos. Exacerbaciones de EPOC, anafilaxia como complemento, muchas enfermedades inflamatorias y autoinmunes.",
    contraindicaciones: "Infección sistémica no controlada. Precaución en diabetes, hipertensión, úlcera péptica, osteoporosis y psicosis.",
    adversos: "En cursos cortos: hiperglucemia, insomnio, cambios de ánimo, aumento del apetito. Con cursos repetidos o prolongados: supresión suprarrenal, osteoporosis, cataratas, infecciones, miopatía, síndrome de Cushing.",
    interacciones: "Los antiinflamatorios aumentan el riesgo de úlcera. Los inductores enzimáticos como la rifampicina reducen su efecto. Suben la glucemia y obligan a ajustar el tratamiento de la diabetes.",
    eleccion: "La vía oral es tan eficaz como la endovenosa si el paciente puede tragar. Cada curso repetido suma toxicidad acumulada: más de uno o dos por año indica que el control es malo y hay que ajustar el tratamiento de base.",
    fuentes: ["goodman-asma", "gina-asma"],
    verificar: ["Dosis y duración del curso corto en adultos y niños según la guía vigente."],
  },
};

export const ASMA_ORAL: PreguntaOral[] = [
  oral("rasm-or-def", 1, "definicion", "¿Qué es el asma?",
    "Es una enfermedad heterogénea con inflamación crónica de la vía aérea. Se define por síntomas respiratorios variables en el tiempo y en intensidad, como sibilancias, disnea, opresión torácica y tos, junto con una limitación variable del flujo aéreo espiratorio. La obstrucción es reversible, de forma espontánea o con tratamiento, y hay hiperreactividad bronquial.",
    "rasm-or-fp",
    "Inflamación crónica de la vía aérea|inflamacion cronica|¿Cuál es la base?|La inflamación crónica de la vía aérea, con hiperreactividad.",
    "Síntomas variables|variables|¿Cómo son los síntomas?|Variables en el tiempo y en intensidad: sibilancias, disnea, tos y opresión.",
    "Obstrucción reversible|reversible|¿Cómo es la obstrucción?|Variable y reversible, espontáneamente o con tratamiento."),
  oral("rasm-or-fp", 2, "fp-molecular", "¿Cuál es la fisiopatología del asma alérgica?",
    "En el asma alérgica hay una respuesta inflamatoria tipo 2: los linfocitos Th2 y las células linfoides innatas liberan interleuquinas 4, 5 y 13. La interleuquina 4 hace que el linfocito B produzca IgE, que se fija a los mastocitos; la 5 recluta eosinófilos; la 13 aumenta el moco y la hiperreactividad. Ante el alérgeno, el mastocito se degranula y libera histamina y leucotrienos, que contraen el músculo liso. Con el tiempo hay remodelado de la vía aérea.",
    "rasm-or-crisis",
    "Inflamación tipo 2 con interleuquinas 4, 5 y 13|tipo 2;th2;interleuquina|¿Qué tipo de inflamación?|Inflamación tipo 2, con interleuquinas 4, 5 y 13.",
    "IgE y mastocitos|ige;mastocito|¿Qué pasa con el alérgeno?|La IgE fijada al mastocito lo degranula y libera mediadores.",
    "Eosinófilos y remodelado|eosinofilo;remodelado|¿Qué pasa a largo plazo?|Eosinófilos en la mucosa y remodelado de la vía aérea."),
  oral("rasm-or-crisis", 1, "comp-agudas", "¿Cómo trata una crisis de asma en la guardia?",
    "Primero evalúo la gravedad: si puede hablar, la frecuencia respiratoria y cardíaca, la saturación y el pico flujo, y busco signos de riesgo vital como tórax silencioso, confusión o cianosis. Doy salbutamol inhalado repetido con aerocámara, oxígeno para llevar la saturación a la meta, corticoide sistémico temprano y bromuro de ipratropio en las crisis moderadas a graves. En la grave sumo sulfato de magnesio endovenoso y llamo a terapia intensiva.",
    "rasm-or-silencio",
    "Evaluar la gravedad y signos de riesgo vital|gravedad;riesgo vital;silencioso|¿Qué evaluás primero?|La gravedad: habla, frecuencia, saturación, pico flujo y signos de riesgo vital.",
    "Salbutamol inhalado repetido|salbutamol|¿Qué broncodilatador?|Salbutamol inhalado repetido, con aerocámara.",
    "Corticoide sistémico temprano|corticoide sistemico|¿Qué agregás temprano?|Corticoide sistémico, porque tarda horas en actuar.",
    "Ipratropio y magnesio en las graves|ipratropio;magnesio|¿Y si es grave?|Ipratropio, sulfato de magnesio y terapia intensiva."),
  oral("rasm-or-silencio", 3, "semiologia", "¿Por qué un tórax silencioso en una crisis es un signo grave?",
    "Porque significa que entra tan poco aire que no alcanza para generar sibilancias. No es una mejoría: es una obstrucción extrema con riesgo de paro. Suele acompañarse de agotamiento, confusión y una PaCO2 que deja de estar baja y se normaliza o sube, lo que indica fatiga muscular e hipoventilación.",
    null,
    "Entra muy poco aire para generar sibilancias|poco aire;sibilancias|¿Qué significa?|Que entra tan poco aire que no se generan sibilancias.",
    "No es mejoría sino riesgo de paro|no es una mejoria;paro|¿Es buena señal?|No: es obstrucción extrema con riesgo de paro.",
    "PaCO2 normal o alta indica agotamiento|paco2;fatiga;hipoventilacion|¿Qué muestra la gasometría?|Una PaCO2 normal o alta, que indica fatiga e hipoventilación."),
  oral("rasm-or-espiro", 2, "diagnostico", "¿Cómo confirma el diagnóstico de asma?",
    "Con la clínica compatible más la demostración de limitación variable del flujo espiratorio. La espirometría muestra obstrucción con una relación VEF1 sobre CVF baja y una respuesta significativa al broncodilatador. Si es normal, busco variabilidad del pico flujo o hago una prueba de provocación bronquial. Idealmente se confirma antes de empezar el corticoide inhalado.",
    null,
    "Espirometría con obstrucción y respuesta al broncodilatador|espirometria;broncodilatador|¿Qué estudio pedís?|Espirometría con obstrucción y respuesta al broncodilatador.",
    "Relación VEF1 sobre CVF baja|vef1|¿Qué muestra la obstrucción?|Una relación VEF1 sobre CVF disminuida.",
    "Variabilidad del pico flujo o provocación|pico flujo;provocacion|¿Y si la espirometría es normal?|Variabilidad del pico flujo o prueba de provocación bronquial."),
  oral("rasm-or-escal", 2, "tto-farmacologico", "¿Cómo plantea el tratamiento de control del asma?",
    "Todo adulto y adolescente con asma recibe un corticoide inhalado, no solo un broncodilatador de rescate. Una opción preferida es budesonida con formoterol a demanda en el asma leve, y como mantenimiento y alivio en los escalones siguientes. Se sube de escalón si no hay control, después de revisar la técnica inhalatoria, la adherencia y los desencadenantes, y se baja cuando hay control sostenido.",
    null,
    "Corticoide inhalado para todos|corticoide inhalado|¿Qué recibe todo paciente?|Un corticoide inhalado, no solo un rescate.",
    "Budesonida con formoterol a demanda|budesonida;formoterol|¿Cuál es la opción preferida?|Budesonida con formoterol a demanda o como mantenimiento y alivio.",
    "Revisar técnica y adherencia antes de subir|tecnica;adherencia|¿Qué revisás antes de subir de escalón?|La técnica inhalatoria, la adherencia y los desencadenantes."),
  oral("rasm-or-saba", 2, "adversos", "¿Por qué no se trata el asma solo con salbutamol a demanda?",
    "Porque el salbutamol alivia el broncoespasmo pero no trata la inflamación. El uso frecuente de agonistas beta 2 de acción corta sin corticoide inhalado se asocia con más crisis graves y más mortalidad, y el uso de muchos envases al año es un marcador de riesgo. Por eso todo paciente tiene que tener un corticoide inhalado.",
    null,
    "No trata la inflamación|inflamacion|¿Qué no hace el salbutamol?|No trata la inflamación, solo alivia el broncoespasmo.",
    "Más crisis graves y mortalidad|crisis graves;mortalidad|¿Qué riesgo tiene?|El uso solo y frecuente se asocia a crisis graves y mortalidad.",
    "Muchos envases al año es marcador de riesgo|envases|¿Qué dato te alarma?|El uso de muchos envases de rescate al año."),
  oral("rasm-or-dif", 2, "diferenciales", "¿Con qué diferencia el asma?",
    "En el adulto, con la EPOC, que tiene obstrucción poco reversible, tabaquismo y comienzo tardío, y con la insuficiencia cardíaca, que da sibilancias por congestión. También con la disfunción de cuerdas vocales, que da estridor inspiratorio, y con la obstrucción por un cuerpo extraño o un tumor, que dan sibilancias localizadas. En el niño, con las sibilancias por virus, la bronquiolitis, la aspiración de un cuerpo extraño y la fibrosis quística.",
    null,
    "EPOC con obstrucción poco reversible|epoc|¿Cuál es el principal en el adulto fumador?|La EPOC, con obstrucción poco reversible.",
    "Insuficiencia cardíaca|insuficiencia cardiaca|¿Qué causa cardíaca da sibilancias?|La insuficiencia cardíaca, por congestión.",
    "Cuerpo extraño y sibilancias localizadas|cuerpo extrano;localizadas|¿Qué sospechás con sibilancias localizadas?|Un cuerpo extraño o un tumor que obstruye un bronquio."),
];

export const ASMA_EXPEDIENTE: ExpedienteManual = {
  id: "asma",
  campaign: "asma",
  resumen:
    "Inflamación crónica de la vía aérea con síntomas y obstrucción variables y reversibles. Se confirma con espirometría y respuesta al broncodilatador. Todo paciente necesita un corticoide inhalado, no solo un rescate. Las crisis se tratan con salbutamol repetido, oxígeno y corticoide sistémico temprano, con atención a los signos de riesgo vital.",
  relacionados: ["epoc", "ira", "anafilaxia", "nac", "ic"],
  oral: ASMA_ORAL,
  secciones: {
    definicion: s("gina-asma harrison-asma", [
      t("A", "El asma es una enfermedad heterogénea caracterizada por inflamación crónica de la vía aérea. Se define por la historia de síntomas respiratorios (sibilancias, disnea, opresión torácica, tos) que varían en el tiempo y en intensidad, junto con limitación variable del flujo aéreo espiratorio. Hay hiperreactividad bronquial ante estímulos que en otras personas no producen obstrucción."),
      q("A", "rasm-def-1", "conocimiento", 1, "¿Qué rasgo define la obstrucción del asma?", "Es variable y reversible, espontáneamente o con tratamiento, a diferencia de la EPOC.",
        "+Es variable y reversible|Cambia en el tiempo y mejora con broncodilatador.",
        "-Es fija e irreversible|Eso es más propio de la EPOC.",
        "-Solo aparece con fiebre|No depende de la fiebre.",
        "-Es solo de la vía aérea superior|Es de la vía aérea inferior."),
    ]),

    clasificacion: s("gina-asma", [
      tab("A", "Control del asma (últimas cuatro semanas)", "Pregunta|Si la respuesta es sí", [
        "¿Síntomas de día más de dos veces por semana?|Suma un punto de mal control",
        "¿Algún despertar nocturno por asma?|Suma un punto",
        "¿Rescate más de dos veces por semana?|Suma un punto",
        "¿Limitación de la actividad por asma?|Suma un punto",
      ], "Ninguno: bien controlada. Uno o dos: parcialmente controlada. Tres o cuatro: no controlada."),
      t("B", "Además del control se evalúa el riesgo futuro de crisis: crisis grave previa, internación en terapia intensiva, uso alto de rescate, falta de corticoide inhalado, VEF1 bajo, tabaquismo, eosinofilia, problemas psicosociales. Los fenotipos incluyen el asma alérgica, la no alérgica, la de inicio tardío, la asociada a obesidad y la de obstrucción fija."),
      q("B", "rasm-cla-1", "clinica", 2, "Una paciente usa el rescate tres veces por semana y se despierta una noche por semana por tos. ¿Cómo está su control?", "Parcialmente controlada: cumple dos de los cuatro criterios de mal control.",
        "+Parcialmente controlada|Cumple dos criterios de mal control.",
        "-Bien controlada|Tiene síntomas de mal control.",
        "-No es asma|Los síntomas son compatibles.",
        "-Crisis grave en curso|Describe el control, no una crisis."),
    ], ["Criterios de control y puntos de corte según GINA vigente."]),

    epidemiologia: s("gina-asma harrison-asma", [
      t("A", "Es una de las enfermedades crónicas más frecuentes en la infancia y afecta a una proporción importante de adultos. Es más frecuente en varones en la infancia y en mujeres en la adultez. Las muertes por asma son en gran parte evitables: se asocian a falta de corticoide inhalado, uso excesivo de rescate y demora en consultar en la crisis."),
      q("A", "rasm-epi-1", "integracion", 1, "¿Qué se asocia a la mayoría de las muertes por asma?", "La falta de tratamiento antiinflamatorio, el uso excesivo de rescate y la demora en la consulta: son en gran parte evitables.",
        "+Falta de corticoide inhalado, exceso de rescate y demora|Son muertes en gran parte evitables.",
        "-El uso de corticoide inhalado|Es protector.",
        "-La espirometría|Es un estudio diagnóstico.",
        "-El ejercicio regular|Bien controlado es beneficioso."),
    ]),

    etiologia: s("robbins-asma harrison-asma", [
      t("A", "Resulta de la interacción entre predisposición genética y ambiente. La atopia (tendencia a producir IgE contra alérgenos) es el principal factor en el asma de inicio infantil. Desencadenantes de crisis: infecciones virales respiratorias, alérgenos (ácaros, pólenes, epitelio de animales, hongos), humo de tabaco, contaminación, ejercicio, aire frío, aspirina y antiinflamatorios en personas sensibles, betabloqueantes, emociones intensas."),
      q("A", "rasm-eti-1", "conocimiento", 1, "¿Cuál es el desencadenante más frecuente de crisis de asma en niños?", "Las infecciones virales respiratorias, como el rinovirus.",
        "+Las infecciones virales respiratorias|El rinovirus es el más frecuente.",
        "-Las bacterias intestinales|No desencadenan crisis.",
        "-El calor seco|No es el más frecuente.",
        "-El corticoide inhalado|Previene las crisis."),
    ]),

    factores: s("gina-asma harrison-asma", [
      t("A", "Atopia personal (dermatitis atópica, rinitis alérgica) y familiar, sibilancias recurrentes en la infancia con infecciones virales, exposición al humo de tabaco en el embarazo y en la infancia, obesidad, exposiciones laborales (asma ocupacional), contaminación ambiental. La rinitis alérgica no tratada empeora el control del asma."),
      q("B", "rasm-fac-1", "integracion", 2, "Un panadero empeora en el trabajo y mejora en vacaciones. ¿Qué sospechás?", "Asma ocupacional por harina: el patrón de mejoría fuera del trabajo es típico.",
        "+Asma ocupacional por exposición laboral|Mejora fuera del trabajo.",
        "-EPOC por tabaquismo|El patrón laboral orienta a otra causa.",
        "-Insuficiencia cardíaca|No explica el patrón laboral.",
        "-Ansiedad por el trabajo|Hay que descartar la causa ocupacional."),
    ]),

    anatomia: s("guyton-asma robbins-asma", [
      t("A", "Los bronquios tienen cartílago y músculo liso, glándulas submucosas y epitelio respiratorio; los bronquiolos no tienen cartílago y su calibre depende del músculo liso y de la tracción elástica del pulmón. En el asma se afectan las vías aéreas grandes y pequeñas. Como la resistencia aumenta mucho cuando el radio disminuye, un pequeño engrosamiento de la pared tiene gran impacto."),
      corr("B", "Músculo liso bronquial", "Tono regulado por el sistema autónomo", "Hiperreactividad y contracción exagerada", "Broncoespasmo con sibilancias y disnea ante estímulos leves"),
      q("B", "rasm-ana-1", "fisiopatologia", 2, "¿Por qué un engrosamiento pequeño de la pared bronquial produce mucha obstrucción?", "Porque la resistencia al flujo aumenta en relación inversa a la cuarta potencia del radio: pequeños cambios de calibre multiplican la resistencia.",
        "+Porque la resistencia depende de la cuarta potencia del radio|Pequeños cambios tienen gran efecto.",
        "-Porque el bronquio se rompe|No es el mecanismo.",
        "-Porque baja la presión arterial|No es el mecanismo.",
        "-No produce obstrucción|Sí la produce."),
    ]),

    histologia: s("robbins-asma", [
      t("A", "En el asma hay engrosamiento de la membrana basal, infiltrado de eosinófilos, mastocitos y linfocitos, hiperplasia de células caliciformes y glándulas con moco espeso, hipertrofia e hiperplasia del músculo liso, y edema de la mucosa. En el esputo pueden verse espirales de Curschmann (moldes de moco) y cristales de Charcot-Leyden (de los eosinófilos)."),
      q("C", "rasm-his-1", "integracion", 3, "¿Qué hallazgo del esputo sugiere inflamación eosinofílica?", "Los cristales de Charcot-Leyden, que derivan de proteínas de los eosinófilos.",
        "+Cristales de Charcot-Leyden|Derivan de los eosinófilos.",
        "-Bacilos ácido-alcohol resistentes|Indican tuberculosis.",
        "-Células de Reed-Sternberg|Son del linfoma de Hodgkin.",
        "-Cuerpos de Mallory|Son hepáticos."),
    ]),

    fisiologia: s("guyton-asma", [
      t("A", "En la espiración, la vía aérea se estrecha porque la presión que la rodea aumenta; en el asma, con la pared engrosada y el músculo contraído, se cierra antes y el aire queda atrapado (hiperinsuflación dinámica). La obstrucción desigual altera la relación ventilación-perfusión y produce hipoxemia. Al principio la hiperventilación baja la PaCO2."),
      q("B", "rasm-fis-1", "fisiopatologia", 2, "¿Por qué en una crisis de asma la PaCO2 suele estar baja al principio?", "Porque la hipoxemia y los receptores de la vía aérea estimulan la hiperventilación; una PaCO2 normal o alta indica agotamiento.",
        "+Por la hiperventilación; normal o alta indica agotamiento|Es un signo de gravedad.",
        "-Porque el pulmón produce menos CO2|La producción no cambia.",
        "-Porque hay alcalosis metabólica|El origen es respiratorio.",
        "-Siempre está alta desde el inicio|Al principio suele estar baja."),
    ]),

    bioquimica: s("robbins-asma goodman-asma", [
      t("A", "Los mediadores del mastocito incluyen histamina (preformada), leucotrienos C4, D4 y E4 (derivados del ácido araquidónico por la 5-lipooxigenasa, potentes broncoconstrictores) y prostaglandina D2. En el asma exacerbada por aspirina, la inhibición de la ciclooxigenasa desvía el ácido araquidónico hacia la vía de los leucotrienos."),
      q("C", "rasm-bio-1", "fisiopatologia", 3, "¿Por qué la aspirina puede desencadenar una crisis en algunos asmáticos?", "Porque al inhibir la ciclooxigenasa desvía el ácido araquidónico hacia la producción de leucotrienos, que son broncoconstrictores.",
        "+Porque desvía el ácido araquidónico hacia los leucotrienos|Son potentes broncoconstrictores.",
        "-Porque es una IgE contra la aspirina siempre|No es el mecanismo habitual.",
        "-Porque baja la glucemia|No es el mecanismo.",
        "-Porque relaja el bronquio|Es al revés."),
    ]),

    "fp-molecular": s("robbins-asma", [
      cad("A", "Del alérgeno al broncoespasmo", "Sensibilización|Las células dendríticas presentan el alérgeno a los linfocitos Th2|Liberan interleuquinas 4, 5 y 13.", "IgE|El linfocito B produce IgE que se fija al mastocito|Por la interleuquina 4.", "Fase inmediata|Reexposición: el mastocito libera histamina y leucotrienos|Broncoespasmo en minutos.", "Fase tardía|Llegan eosinófilos y linfocitos|Inflamación e hiperreactividad horas después.", "Remodelado|Engrosamiento de la pared y músculo liso|Puede dejar obstrucción fija."),
      q("B", "rasm-fpm-1", "fisiopatologia", 2, "¿Qué interleuquina es la diana de los biológicos que reducen los eosinófilos en el asma grave?", "La interleuquina 5, que recluta y mantiene a los eosinófilos.",
        "+La interleuquina 5|Recluta y mantiene a los eosinófilos.",
        "-La interleuquina 2|No es la diana en este caso.",
        "-La insulina|No es una interleuquina.",
        "-El factor de necrosis tumoral solamente|No es la diana habitual en el asma eosinofílica."),
    ]),

    "fp-sistemica": s("guyton-asma harrison-asma", [
      cad("A", "De la obstrucción a la falla respiratoria", "Obstrucción|Broncoespasmo, edema y moco|Aumenta la resistencia.", "Atrapamiento|El aire no sale y el pulmón se hiperinsufla|Aumenta el trabajo respiratorio.", "Hipoxemia|Desequilibrio ventilación-perfusión|Se corrige con oxígeno.", "Fatiga|Los músculos respiratorios se agotan|La PaCO2 sube.", "Falla|Acidosis respiratoria y riesgo de paro|Requiere terapia intensiva."),
      q("B", "rasm-fps-1", "clinica", 2, "¿Qué indica el pulso paradójico en una crisis de asma?", "Gravedad: la hiperinsuflación y las grandes presiones negativas inspiratorias reducen el llenado del ventrículo izquierdo en la inspiración.",
        "+Una crisis grave con grandes cambios de presión intratorácica|Es un signo de gravedad.",
        "-Una crisis leve|No es propio de las leves.",
        "-Una arritmia benigna|No es una arritmia.",
        "-Buena respuesta al tratamiento|Indica gravedad."),
    ]),

    "anatomia-patologica": s("robbins-asma", [
      t("A", "En las muertes por asma, los pulmones están hiperinsuflados y los bronquios ocupados por tapones de moco espeso. Al microscopio se ve la inflamación eosinofílica, el engrosamiento de la membrana basal, la hiperplasia de glándulas y la hipertrofia del músculo liso. El remodelado sostenido puede llevar a obstrucción poco reversible."),
      q("B", "rasm-ap-1", "integracion", 2, "¿Qué hallazgo explica que un asmático de larga data tenga obstrucción que ya no revierte del todo?", "El remodelado de la vía aérea: fibrosis subepitelial, hipertrofia muscular y engrosamiento de la pared.",
        "+El remodelado de la vía aérea|Deja una obstrucción parcialmente fija.",
        "-La bronquiolitis viral aguda|Es transitoria.",
        "-La sinusitis|No explica la obstrucción fija.",
        "-El uso de corticoide inhalado|Ayuda a prevenir el deterioro."),
    ]),

    manifestaciones: s("argente-asma gina-asma", [
      t("A", "Sibilancias, disnea, opresión torácica y tos, sobre todo nocturna o al amanecer, con el ejercicio, con la risa, el aire frío o los alérgenos, y con los resfríos. Los síntomas son variables y pueden faltar entre crisis. La tos sola puede ser la única manifestación. En la crisis: disnea progresiva, dificultad para hablar, uso de músculos accesorios."),
      perla("B", "Si los síntomas no varían nunca y no hay respuesta al broncodilatador, el diagnóstico de asma está en duda: hay que pensar en otra causa."),
      q("A", "rasm-man-1", "clinica", 1, "¿Qué patrón de síntomas sugiere asma?", "Síntomas variables, nocturnos o al despertar, desencadenados por virus, ejercicio, alérgenos o aire frío.",
        "+Variables, nocturnos y con desencadenantes|Es el patrón típico.",
        "-Tos con expectoración purulenta todo el año|Orienta a otras causas.",
        "-Disnea fija y progresiva desde hace años sin variación|Es más propio de otras enfermedades.",
        "-Dolor torácico punzante con la inspiración profunda|Orienta a pleuritis."),
    ]),

    semiologia: s("argente-asma", [
      t("A", "Entre crisis el examen puede ser normal. En la crisis: taquipnea, taquicardia, espiración prolongada, sibilancias difusas espiratorias, tiraje y uso de músculos accesorios, hiperinsuflación. Signos de riesgo vital: tórax silencioso, cianosis, confusión o somnolencia, bradicardia, agotamiento, incapacidad para hablar."),
      tab("B", "Gravedad de la crisis (orientativo)", "Dato|Leve a moderada|Grave", [
        "Habla|Frases|Palabras sueltas",
        "Posición|Puede acostarse|Sentado inclinado hacia adelante",
        "Músculos accesorios|No o poco|Sí",
        "Saturación|Cerca de lo normal|Baja",
        "Pico flujo|Moderadamente reducido|Muy reducido",
      ]),
      q("B", "rasm-sem-1", "clinica", 2, "Un asmático en crisis habla con palabras sueltas, está sentado hacia adelante y usa los músculos accesorios. ¿Cómo la clasificás?", "Crisis grave: necesita tratamiento intensivo inmediato y evaluación para terapia intensiva.",
        "+Crisis grave|Necesita tratamiento intensivo inmediato.",
        "-Crisis leve|Los signos indican gravedad.",
        "-Asma controlada|Está en crisis.",
        "-Ansiedad|Los signos son de obstrucción grave."),
    ], ["Puntos de corte de saturación, frecuencia y pico flujo según la guía vigente."]),

    diagnostico: s("gina-asma", [
      cad("A", "Confirmar el asma", "Clínica|Síntomas respiratorios variables|Con desencadenantes típicos.", "Espirometría|Obstrucción con VEF1 sobre CVF baja|Y respuesta al broncodilatador.", "Variabilidad|Pico flujo con variabilidad diaria aumentada|Si la espirometría es normal.", "Provocación|Prueba de provocación bronquial|Si sigue la duda.", "Momento|Idealmente antes del corticoide inhalado|Después es más difícil demostrarlo."),
      q("A", "rasm-dx-1", "diagnostico", 1, "¿Qué estudio confirma la limitación variable del flujo en el asma?", "La espirometría con prueba broncodilatadora, que muestra obstrucción reversible.",
        "+Espirometría con prueba broncodilatadora|Muestra obstrucción reversible.",
        "-Radiografía de tórax|Suele ser normal y no confirma el asma.",
        "-Tomografía de senos paranasales|No confirma el asma.",
        "-Hemograma|No confirma el asma."),
    ]),

    criterios: s("gina-asma", [
      t("A", "La limitación variable se demuestra con una respuesta al broncodilatador que supera un umbral de aumento del VEF1 en mililitros y en porcentaje, una variabilidad diaria del pico flujo por encima de un porcentaje, una mejoría significativa después de semanas de tratamiento o una prueba de provocación positiva. Los umbrales cambian entre adultos y niños."),
      q("B", "rasm-cri-1", "diagnostico", 2, "Un paciente con síntomas típicos tiene espirometría normal en la consulta. ¿Descartás el asma?", "No: el asma es variable; se busca variabilidad del pico flujo o se hace una prueba de provocación.",
        "+No, busco variabilidad o hago provocación|El asma es variable.",
        "-Sí, la espirometría normal descarta el asma|Puede ser normal entre crisis.",
        "-Sí, y le indico antibióticos|No corresponde.",
        "-Sí, es EPOC|No hay obstrucción fija."),
    ], ["Umbrales de respuesta broncodilatadora y de variabilidad del pico flujo según GINA vigente."]),

    laboratorio: s("gina-asma harrison-asma", [
      t("A", "No hay un análisis que diagnostique asma. Los eosinófilos en sangre o en esputo y la fracción exhalada de óxido nítrico orientan a la inflamación tipo 2 y a la respuesta a corticoides. La IgE total y específica, y las pruebas cutáneas, identifican sensibilizaciones. En la crisis grave, la gasometría arterial evalúa la PaCO2."),
      q("B", "rasm-lab-1", "diagnostico", 2, "¿Qué aportan los eosinófilos altos en sangre en un asmático?", "Indican inflamación tipo 2, mayor riesgo de crisis y mejor respuesta a corticoides y a algunos biológicos.",
        "+Inflamación tipo 2 y riesgo de crisis|Orientan el tratamiento.",
        "-Una infección bacteriana|No es su significado habitual.",
        "-Que no es asma|Son frecuentes en el asma.",
        "-Una anemia|No tienen relación."),
    ]),

    imagenes: s("harrison-asma", [
      t("A", "La radiografía de tórax suele ser normal o mostrar hiperinsuflación; no se pide de rutina. En la crisis se pide si se sospecha neumotórax, neumonía o si la respuesta es mala. La tomografía se reserva para el asma grave o atípica (bronquiectasias, aspergilosis broncopulmonar alérgica)."),
      q("B", "rasm-img-1", "diagnostico", 2, "Un asmático en crisis tiene dolor torácico súbito y asimetría de la ventilación. ¿Qué buscás en la radiografía?", "Un neumotórax, complicación de la crisis por la hiperinsuflación.",
        "+Un neumotórax|Es una complicación de la hiperinsuflación.",
        "-Un cáncer de pulmón|No explica el cuadro súbito.",
        "-Una fractura vertebral|No explica la asimetría.",
        "-Nada: no hace falta radiografía|En este contexto sí hace falta."),
    ]),

    diferenciales: s("harrison-asma argente-asma", [
      tab("A", "No todo lo que silba es asma", "Cuadro|Datos que orientan", [
        "EPOC|Fumador, comienzo tardío, obstrucción poco reversible",
        "Insuficiencia cardíaca|Edemas, ortopnea, cardiomegalia, BNP alto",
        "Disfunción de cuerdas vocales|Estridor inspiratorio, sin mejoría con broncodilatador",
        "Cuerpo extraño o tumor|Sibilancias localizadas y fijas",
        "Bronquiectasias|Expectoración purulenta abundante",
        "Reflujo gastroesofágico|Tos nocturna con pirosis",
      ]),
      q("B", "rasm-dif-1", "diferencial", 2, "Niño de 2 años con tos y sibilancias de comienzo súbito mientras comía maní, con ventilación disminuida en un hemitórax. ¿Qué pensás?", "Aspiración de un cuerpo extraño: requiere broncoscopía.",
        "+Aspiración de un cuerpo extraño|Requiere broncoscopía.",
        "-Asma de comienzo infantil|El comienzo súbito con asimetría orienta a otra causa.",
        "-Bronquiolitis|No explica el comienzo con la comida.",
        "-Neumonía bacteriana|No explica el comienzo súbito."),
    ]),

    "tto-no-farmacologico": s("gina-asma", [
      t("A", "Educación: diferenciar el control del rescate, técnica inhalatoria correcta (aerocámara en niños y en crisis), plan de acción escrito, reconocimiento de la crisis. Evitar el humo de tabaco y los desencadenantes identificados, actividad física, control del peso, vacunación antigripal y antineumocócica según indicación, tratar la rinitis."),
      q("A", "rasm-tnf-1", "terapeutica", 1, "¿Qué revisás primero ante un asma mal controlada?", "La técnica inhalatoria y la adherencia, antes de subir de escalón.",
        "+La técnica inhalatoria y la adherencia|Son las causas más frecuentes de mal control.",
        "-Agregar antibióticos|No es la primera medida.",
        "-Indicar corticoides orales permanentes|No es la primera medida.",
        "-Suspender todo|Empeora el control."),
    ]),

    "tto-farmacologico": s("gina-asma goodman-asma", [
      tab("A", "Tratamiento de control (orientativo, adultos)", "Escalón|Opción preferida|Notas", [
        "1 y 2|Budesonida-formoterol a demanda|Siempre con corticoide inhalado",
        "3|Dosis baja de budesonida-formoterol de mantenimiento y alivio|Alternativa: corticoide inhalado más agonista beta 2 de acción prolongada",
        "4|Dosis media de mantenimiento y alivio|Revisar técnica y adherencia",
        "5|Derivar; agregar antimuscarínico de acción prolongada o biológicos según fenotipo|Asma grave",
      ], "En la crisis: salbutamol repetido, oxígeno, corticoide sistémico, ipratropio y sulfato de magnesio en las graves."),
      far("A", "corticoides-inhalados"),
      far("A", "laba"),
      far("A", "salbutamol"),
      far("A", "corticoides-sistemicos"),
      far("C", "sulfato-magnesio"),
      q("A", "rasm-tf-1", "terapeutica", 1, "¿Qué debe recibir todo adulto con asma, aunque sea leve?", "Un corticoide inhalado, solo o combinado con formoterol a demanda, no solo un broncodilatador de rescate.",
        "+Un corticoide inhalado|Reduce las crisis graves y la mortalidad.",
        "-Solo salbutamol a demanda|Aumenta el riesgo de crisis graves.",
        "-Antibióticos en cada resfrío|No previenen las crisis.",
        "-Corticoides orales permanentes|Tienen mucha toxicidad."),
      q("B", "rasm-tf-2", "terapeutica", 2, "¿Por qué no se indica salmeterol solo en el asma?", "Porque sin corticoide inhalado los agonistas beta 2 de acción prolongada aumentan el riesgo de crisis graves y muerte.",
        "+Porque sin corticoide inhalado aumenta crisis graves y muerte|Siempre van combinados.",
        "-Porque no broncodilata|Sí broncodilata.",
        "-Porque es muy corto|Es de acción prolongada.",
        "-Sí se indica solo|En el asma no se usa solo."),
      q("B", "rasm-tf-3", "terapeutica", 2, "En una crisis moderada, ¿cuándo das el corticoide sistémico?", "Temprano, en la primera hora, porque su efecto tarda horas y reduce la internación y la recaída.",
        "+Temprano, en la primera hora|El efecto tarda horas.",
        "-Solo si falla todo después de seis horas|La demora empeora la evolución.",
        "-Nunca en la crisis|Está indicado.",
        "-Solo por vía endovenosa|La vía oral es igual de eficaz si traga."),
    ], ["Escalones, dosis y combinaciones según GINA vigente; esquemas pediátricos aparte."]),

    mecanismos: s("goodman-asma", [
      t("A", "Los agonistas beta 2 activan la adenilato ciclasa, aumentan el AMP cíclico y relajan el músculo liso. Los antimuscarínicos bloquean el tono vagal broncoconstrictor. Los corticoides apagan la transcripción de genes inflamatorios. Los antileucotrienos bloquean el receptor de leucotrienos. Los biológicos bloquean la IgE, la interleuquina 5 o su receptor, o el receptor de la interleuquina 4. El sulfato de magnesio relaja el músculo liso al antagonizar el calcio."),
      q("B", "rasm-mec-1", "terapeutica", 2, "¿Por qué el formoterol puede usarse como alivio y el salmeterol no?", "Porque el formoterol empieza a actuar en minutos y el salmeterol tarda más, aunque ambos duran unas doce horas.",
        "+Porque el formoterol actúa en minutos y el salmeterol tarda más|Ambos duran unas doce horas.",
        "-Porque el salmeterol es un corticoide|Es un agonista beta 2.",
        "-Porque el formoterol no broncodilata|Sí broncodilata.",
        "-No hay diferencia|Difieren en el inicio de acción."),
    ]),

    indicaciones: s("gina-asma goodman-asma", [
      t("A", "Corticoide inhalado: todo paciente con asma. Agonista beta 2 de acción prolongada: siempre con corticoide inhalado, desde el escalón 3. Antimuscarínico de acción prolongada: escalón 5. Antileucotrienos: alternativa, con advertencia por efectos neuropsiquiátricos. Biológicos: asma grave según fenotipo, en centros especializados. Corticoides sistémicos: cursos cortos en las crisis."),
      q("B", "rasm-ind-1", "terapeutica", 2, "¿Quién es candidato a un biológico para el asma?", "El paciente con asma grave no controlada pese al tratamiento óptimo con buena técnica y adherencia, según su fenotipo.",
        "+Asma grave no controlada pese al tratamiento óptimo|Según el fenotipo.",
        "-Todo asmático leve|No está indicado.",
        "-El que no quiere usar inhaladores|No es el criterio.",
        "-El que tiene un resfrío|No es la indicación."),
    ]),

    adversos: s("goodman-asma", [
      t("A", "Corticoide inhalado: candidiasis oral y disfonía (enjuague y aerocámara). Agonistas beta 2: temblor, taquicardia, hipopotasemia. Corticoides sistémicos: hiperglucemia, insomnio y, con cursos repetidos, osteoporosis, cataratas y supresión suprarrenal. Antileucotrienos: alteraciones del ánimo y del sueño."),
      q("A", "rasm-adv-1", "terapeutica", 1, "Un paciente con corticoide inhalado tiene placas blancas en la boca. ¿Qué le indicás?", "Tratar la candidiasis y enjuagarse la boca después de cada uso, con aerocámara.",
        "+Tratar la candidiasis, enjuague y aerocámara|Previenen la recurrencia.",
        "-Suspender el corticoide para siempre|Pierde el control del asma.",
        "-Agregar antibióticos|No es bacteriana.",
        "-Duplicar la dosis|Empeora el efecto local."),
    ]),

    "comp-agudas": s("gina-asma harrison-asma", [
      t("A", "Crisis grave con insuficiencia respiratoria, asma casi fatal, neumotórax y neumomediastino, atelectasias por tapones de moco, hipopotasemia por los agonistas beta 2, acidosis láctica por salbutamol en dosis altas, y complicaciones de la intubación (hiperinsuflación dinámica con hipotensión)."),
      q("B", "rasm-ca-1", "clinica", 2, "Un asmático en crisis grave está somnoliento y con PaCO2 de 48 mmHg. ¿Qué significa?", "Agotamiento con hipoventilación: riesgo de paro; requiere terapia intensiva y considerar ventilación.",
        "+Agotamiento con hipoventilación y riesgo de paro|Requiere terapia intensiva.",
        "-Mejoría de la crisis|Es un signo de gravedad.",
        "-Efecto del corticoide|No lo explica.",
        "-Ansiedad|No explica la hipercapnia."),
    ]),

    "comp-cronicas": s("harrison-asma robbins-asma", [
      t("A", "Remodelado con obstrucción fija, deterioro acelerado de la función pulmonar, toxicidad por cursos repetidos de corticoides sistémicos, limitación de la actividad y del rendimiento escolar o laboral, ausentismo, ansiedad y depresión. La superposición con EPOC en fumadores empeora el pronóstico."),
      q("B", "rasm-cc-1", "integracion", 2, "¿Qué indica que un paciente necesite más de dos cursos de corticoides orales por año?", "Que el asma está mal controlada y hay que revisar el tratamiento de base: los cursos repetidos suman toxicidad.",
        "+Mal control y necesidad de ajustar el tratamiento de base|Los cursos suman toxicidad.",
        "-Que está bien controlado|Es un signo de mal control.",
        "-Que no es asma|No es la interpretación.",
        "-Que necesita antibióticos|No es el problema."),
    ]),

    pronostico: s("gina-asma", [
      t("A", "Con tratamiento adecuado la mayoría logra buen control y vida normal. Muchas sibilancias de la infancia desaparecen, pero el asma puede volver en la adultez. Marcadores de riesgo de crisis grave y muerte: crisis grave o intubación previa, internaciones recientes, uso alto de rescate, sin corticoide inhalado, problemas psicosociales, mala adherencia."),
      q("A", "rasm-pro-1", "clinica", 1, "¿Qué antecedente marca mayor riesgo de crisis fatal?", "Una crisis previa que requirió intubación o terapia intensiva.",
        "+Una crisis previa con intubación o terapia intensiva|Es el mayor marcador de riesgo.",
        "-Usar corticoide inhalado|Es protector.",
        "-Hacer ejercicio|No es un marcador de riesgo fatal.",
        "-Tener rinitis controlada|No es el principal."),
    ]),

    prevencion: s("gina-asma", [
      t("A", "Evitar el humo de tabaco, incluido el embarazo y el hogar, reducir alérgenos identificados, vacunación antigripal, control de la rinitis y de la obesidad, plan de acción escrito para actuar temprano ante el empeoramiento. En el trabajo, evitar la exposición en el asma ocupacional."),
      q("A", "rasm-pre-1", "integracion", 1, "¿Para qué sirve el plan de acción escrito?", "Para que el paciente reconozca el empeoramiento, ajuste el tratamiento y sepa cuándo consultar.",
        "+Para reconocer el empeoramiento y actuar a tiempo|Reduce las crisis graves.",
        "-Para reemplazar al médico|No lo reemplaza.",
        "-Para suspender el corticoide inhalado|No es su objetivo.",
        "-No sirve|Tiene beneficio demostrado."),
    ]),

    seguimiento: s("gina-asma", [
      t("A", "Controles periódicos que evalúan el control de síntomas, el riesgo futuro, la técnica inhalatoria, la adherencia y los efectos adversos. Espirometría al diagnóstico, a los meses de empezar el tratamiento y luego periódicamente. Control después de toda crisis. Bajar de escalón con control sostenido, sin suspender el corticoide inhalado."),
      q("B", "rasm-seg-1", "terapeutica", 2, "Un paciente lleva meses bien controlado. ¿Qué hacés?", "Considerar bajar de escalón de forma gradual, sin suspender el corticoide inhalado.",
        "+Bajar de escalón de forma gradual sin suspender el corticoide|Se busca la dosis mínima eficaz.",
        "-Suspender todo el tratamiento|Aumenta el riesgo de crisis.",
        "-Subir de escalón|No corresponde con buen control.",
        "-Agregar corticoides orales|No están indicados."),
    ]),

    comunitaria: s("gina-asma", [
      t("A", "El asma es causa importante de ausentismo escolar y laboral y de consultas en la guardia. El acceso a corticoides inhalados y aerocámaras, la educación en la escuela y la reducción del tabaquismo y de la contaminación tienen gran impacto. El costo del inhalador condiciona la adherencia."),
      q("A", "rasm-com-1", "integracion", 1, "¿Qué medida comunitaria reduce las crisis de asma en niños?", "Reducir la exposición al humo de tabaco y asegurar acceso a corticoides inhalados con aerocámara.",
        "+Menos humo de tabaco y acceso a corticoide inhalado con aerocámara|Reducen crisis y consultas.",
        "-Prohibir el ejercicio en la escuela|El ejercicio es beneficioso.",
        "-Dar antibióticos profilácticos|No previenen las crisis.",
        "-No hacer nada|Hay medidas eficaces."),
    ]),

    integracion: s("gina-asma harrison-asma", [
      tab("A", "Asma en otras áreas", "Área|Qué hay que saber", [
        "Pediatría|Sibilancias recurrentes con virus; aerocámara",
        "Obstetricia|Mantener el tratamiento en el embarazo; la crisis daña más que los fármacos",
        "Cardiología|Evitar betabloqueantes no selectivos",
        "Otorrinolaringología|Rinitis y pólipos nasales empeoran el control",
        "Farmacología|Asma exacerbada por aspirina y antiinflamatorios",
        "Salud laboral|Asma ocupacional",
      ]),
      q("B", "rasm-int-1", "integracion", 2, "Una embarazada asmática quiere suspender el corticoide inhalado por miedo al bebé. ¿Qué le decís?", "Que lo continúe: el asma mal controlada daña más al embarazo que los corticoides inhalados, que son seguros.",
        "+Que lo continúe: el asma no controlada es más riesgosa|Los corticoides inhalados son seguros.",
        "-Que lo suspenda hasta el parto|Aumenta el riesgo de crisis.",
        "-Que lo cambie por corticoides orales permanentes|Tienen más toxicidad.",
        "-Que use solo salbutamol|No trata la inflamación."),
    ]),

    casos: s("gina-asma harrison-asma", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Camila, 19 años, tos nocturna y sibilancias con los resfríos y el ejercicio, usa salbutamol tres veces por semana. ¿Qué hacés?", "Sospecho asma parcialmente controlada. Confirmo con espirometría y prueba broncodilatadora, indico corticoide inhalado (por ejemplo budesonida-formoterol a demanda o de mantenimiento según el escalón), enseño la técnica, plan de acción escrito y control en semanas."),
      trib("B", "Caso 2 (ficticio). Luis, 30 años, crisis con frases cortas, saturación baja y pico flujo muy reducido. ¿Qué hacés?", "Crisis grave: oxígeno a la meta, salbutamol repetido con ipratropio, corticoide sistémico en la primera hora, sulfato de magnesio endovenoso si no responde, gasometría y evaluación por terapia intensiva."),
      trib("C", "Caso 3 (ficticio). Sonia, 45 años, asmática con hipertensión, empeora desde que empezó propranolol. ¿Qué hacés?", "El betabloqueante no selectivo antagoniza el receptor beta 2 y produce broncoespasmo: lo suspendo y uso otro antihipertensivo, y reviso el control del asma."),
    ]),

    preguntas: s("guyton-asma robbins-asma", [
      trib("B", "¿Por qué el asma empeora de noche?", "Por el ritmo circadiano: de noche bajan el cortisol y la adrenalina y aumenta el tono vagal, y la exposición a ácaros en la cama suma."),
      trib("B", "¿Por qué el corticoide inhalado no sirve como rescate en minutos?", "Porque actúa cambiando la transcripción de genes: el efecto antiinflamatorio tarda horas a días."),
      trib("C", "¿Por qué el tórax silencioso es grave?", "Porque entra tan poco aire que no se generan sibilancias: es una obstrucción extrema con riesgo de paro."),
      trib("C", "¿Por qué la PaCO2 normal en una crisis preocupa?", "Porque en la crisis la hiperventilación debería bajarla: si se normaliza o sube, el paciente se está agotando."),
    ]),

    bibliografia: s("gina-asma harrison-asma guyton-asma robbins-asma goodman-asma argente-asma", [
      t("A", "El manejo sigue la estrategia global GINA y los tratados de medicina interna, fisiología, patología, farmacología y semiología. Los escalones y las dosis se cotejan con la edición vigente."),
    ]),
  },
};
