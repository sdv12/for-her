import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de anticoncepción. Criterios de elegibilidad, plazos y dosis en "verificar".
 */

export const FARMACOS_ANTICONCEPCION: Record<string, Farmaco> = {
  "anticonceptivos-combinados": {
    id: "anticonceptivos-combinados",
    nombre: "Anticonceptivos hormonales combinados (estrógeno y progestágeno)",
    grupo: "Hormonas sexuales; anticonceptivos combinados",
    diana: "Eje hipotálamo-hipófiso-ovárico: secreción de gonadotrofinas.",
    mecanismo: "El estrógeno y el progestágeno inhiben por retroalimentación negativa la secreción de las hormonas hipofisarias que estimulan el ovario, por lo que no hay ovulación. El progestágeno además espesa el moco del cuello del útero y adelgaza el endometrio.",
    efectos: "Anticoncepción muy eficaz con uso correcto; ciclos regulares, menos dolor menstrual y sangrado, menos acné, menor riesgo de cáncer de ovario y de endometrio.",
    indicaciones: "Anticoncepción en personas sin contraindicaciones; también sangrado menstrual abundante, dismenorrea, síndrome de ovario poliquístico y acné, según la indicación.",
    contraindicaciones: "Antecedente de trombosis o trombofilia, migraña con aura, fumadora de 35 años o más, hipertensión no controlada, cáncer de mama actual, enfermedad hepática grave, posparto inmediato, cardiopatía isquémica o ACV.",
    adversos: "Náuseas, tensión mamaria, sangrado irregular al inicio, cefalea, aumento de la presión arterial y, lo más importante, mayor riesgo de trombosis venosa.",
    interacciones: "Los inductores enzimáticos (rifampicina, algunos antiepilépticos como carbamazepina y fenitoína, algunos antirretrovirales) reducen su eficacia; los estrógenos bajan el nivel de lamotrigina.",
    eleccion: "Se eligen cuando la persona quiere un método eficaz y reversible con beneficios sobre el ciclo, y no tiene contraindicaciones para el estrógeno.",
    fuentes: ["goodman-ac", "oms-ac"],
    verificar: ["Criterios médicos de elegibilidad de la OMS vigentes y esquemas de inicio."],
  },
  levonorgestrel: {
    id: "levonorgestrel",
    nombre: "Levonorgestrel (anticoncepción de emergencia y métodos de solo progestágeno)",
    grupo: "Progestágenos",
    diana: "Receptores de progesterona del eje hipotálamo-hipófisis, del moco cervical y del endometrio.",
    mecanismo: "En la anticoncepción de emergencia retrasa o impide la ovulación si se toma antes del pico de la hormona luteinizante; no interrumpe un embarazo ya implantado. En el endoceptivo y el implante actúa sobre todo espesando el moco del cuello y adelgazando el endometrio, y a veces inhibe la ovulación.",
    efectos: "Reduce mucho la probabilidad de embarazo después de una relación sin protección, cuanto antes se tome; en los métodos de larga duración da una anticoncepción muy eficaz por años.",
    indicaciones: "Anticoncepción de emergencia después de una relación sin protección o con falla del método; anticoncepción de larga duración (endoceptivo, implante) y píldora de solo progestágeno, aptas cuando el estrógeno está contraindicado.",
    contraindicaciones: "Embarazo confirmado (no tiene efecto, pero no lo daña); para los métodos de uso prolongado, cáncer de mama actual. La anticoncepción de emergencia no tiene contraindicaciones médicas relevantes.",
    adversos: "Náuseas, sangrado irregular, adelanto o atraso de la menstruación; con el implante y el endoceptivo, cambios en el patrón de sangrado.",
    interacciones: "Los inductores enzimáticos reducen su eficacia; en ese caso se prefiere un dispositivo intrauterino de cobre o se ajusta la dosis según la guía.",
    eleccion: "Se elige porque es segura, accesible y sin receta para la emergencia, y porque los métodos de solo progestágeno sirven cuando el estrógeno no se puede usar.",
    fuentes: ["goodman-ac", "msal-ac"],
    verificar: ["Dosis, plazo máximo de uso y ajuste con inductores según la guía vigente."],
  },
};

export const ANTICONCEPCION_ORAL: PreguntaOral[] = [
  oral("rac-or-consejeria", 1, "tto-no-farmacologico", "¿Cómo hace una consejería en anticoncepción?",
    "Escucho qué quiere la persona y cuáles son sus planes de embarazo, en un ambiente de confidencialidad y sin juzgar. Pregunto la historia clínica para aplicar los criterios de elegibilidad: presión, migraña, tabaco, trombosis, lactancia y fármacos. Presento todos los métodos con su eficacia real, empezando por los de larga duración, y respeto su decisión. Recomiendo el preservativo para prevenir las infecciones de transmisión sexual y explico la anticoncepción de emergencia.",
    "rac-or-elegibilidad",
    "Escuchar y respetar la decisión|respeto su decision|¿Cuál es la base de la consejería?|Escuchar a la persona y respetar su decisión informada.",
    "Criterios de elegibilidad|criterios de elegibilidad|¿Qué aplicás con la historia clínica?|Los criterios de elegibilidad para cada método.",
    "Métodos de larga duración primero|larga duracion|¿Por dónde empezás a presentar?|Por los métodos de larga duración, que son los más eficaces.",
    "Preservativo para las infecciones|preservativo|¿Qué recomendás además?|El preservativo para prevenir las infecciones de transmisión sexual."),
  oral("rac-or-elegibilidad", 2, "criterios", "¿Qué son los criterios de elegibilidad de la OMS?",
    "Son una guía que clasifica cada método según la condición de salud de la persona en cuatro categorías. La 1 indica que se puede usar sin restricciones. La 2 indica que los beneficios superan a los riesgos. La 3 indica que los riesgos suelen superar a los beneficios. La 4 indica un riesgo inaceptable, es decir, que no se debe usar. Por ejemplo, la migraña con aura es categoría 4 para los métodos combinados.",
    null,
    "Cuatro categorías|cuatro categorias|¿Cómo clasifican los métodos?|En cuatro categorías según la condición de salud.",
    "Categoría 1 sin restricciones|sin restricciones|¿Qué significa la categoría 1?|Que el método se puede usar sin restricciones.",
    "Categoría 4 riesgo inaceptable|riesgo inaceptable|¿Qué significa la categoría 4?|Que el riesgo es inaceptable y no se debe usar.",
    "Migraña con aura contraindica combinados|migrana con aura|¿Qué ejemplo de categoría 4 conocés?|La migraña con aura para los métodos combinados."),
  oral("rac-or-emergencia", 1, "tto-farmacologico", "¿Cómo indica la anticoncepción de emergencia?",
    "La indico después de una relación sin protección o con falla del método, lo antes posible, porque es más eficaz cuanto antes se toma. Uso levonorgestrel en una dosis única, que actúa retrasando la ovulación y no es abortiva. Otra opción muy eficaz es colocar un dispositivo intrauterino de cobre dentro de los primeros días. No necesita receta ni estudios previos. Después ofrezco un método regular y una prueba de embarazo si se atrasa la menstruación.",
    null,
    "Lo antes posible|lo antes posible|¿Cuándo se toma?|Lo antes posible, porque es más eficaz cuanto antes.",
    "Levonorgestrel retrasa la ovulación|retrasando la ovulacion|¿Cómo actúa el levonorgestrel?|Retrasa la ovulación y no es abortivo.",
    "Dispositivo de cobre|dispositivo intrauterino de cobre|¿Qué otra opción hay?|Colocar un dispositivo intrauterino de cobre.",
    "Ofrecer un método regular|metodo regular|¿Qué hacés después?|Ofrezco un método regular y una prueba si se atrasa."),
  oral("rac-or-trombosis", 2, "adversos", "¿Por qué los anticonceptivos combinados aumentan el riesgo de trombosis?",
    "Porque el estrógeno aumenta la síntesis hepática de factores de la coagulación y reduce los anticoagulantes naturales, como la proteína S y la antitrombina. El riesgo absoluto es bajo en mujeres sanas, pero es mayor en el primer año, con trombofilia, obesidad, tabaco, inmovilización y en el posparto. Por eso no se indican si hubo una trombosis y se prefieren métodos sin estrógeno en esas situaciones.",
    null,
    "El estrógeno aumenta factores de coagulación|factores de la coagulacion|¿Qué hace el estrógeno?|Aumenta los factores de la coagulación en el hígado.",
    "Reduce anticoagulantes naturales|anticoagulantes naturales|¿Qué más altera?|Reduce los anticoagulantes naturales como la proteína S.",
    "Mayor riesgo en el primer año|primer ano|¿Cuándo es mayor el riesgo?|En el primer año de uso y con factores de riesgo.",
    "Métodos sin estrógeno|sin estrogeno|¿Qué preferís si hubo trombosis?|Prefiero métodos sin estrógeno, como el endoceptivo."),
  oral("rac-or-adolescente", 2, "comunitaria", "¿Cómo atiende a una adolescente que consulta por anticoncepción?",
    "La atiendo con confidencialidad y respeto su autonomía progresiva, como establecen las leyes vigentes, sin exigir la presencia de un adulto para la consejería. Hago una consejería completa, ofrezco métodos de larga duración como el implante o el endoceptivo, que tienen pocas fallas, y siempre el preservativo. Evalúo situaciones de violencia o abuso y le informo sobre la anticoncepción de emergencia y la interrupción del embarazo según la ley.",
    null,
    "Confidencialidad y autonomía progresiva|autonomia progresiva|¿Qué principios aplicás?|Confidencialidad y autonomía progresiva.",
    "Métodos de larga duración|implante|¿Qué métodos ofrecés?|Métodos de larga duración como el implante o el endoceptivo.",
    "Siempre el preservativo|preservativo|¿Qué agregás siempre?|El preservativo para las infecciones de transmisión sexual.",
    "Evaluar violencia o abuso|violencia o abuso|¿Qué evaluás además?|Situaciones de violencia o abuso."),
  oral("rac-or-diu", 2, "indicaciones", "¿Qué diferencia hay entre el dispositivo de cobre y el endoceptivo?",
    "El dispositivo de cobre no tiene hormonas: el cobre es tóxico para los espermatozoides y produce una reacción inflamatoria en el endometrio. Dura muchos años y puede aumentar el sangrado y el dolor menstrual. El endoceptivo libera levonorgestrel, espesa el moco y adelgaza el endometrio, por lo que disminuye el sangrado y el dolor. Los dos son muy eficaces y se pueden colocar en mujeres que no tuvieron hijos.",
    null,
    "El cobre no tiene hormonas|no tiene hormonas|¿Cómo funciona el de cobre?|Sin hormonas: el cobre es tóxico para los espermatozoides.",
    "El cobre aumenta el sangrado|aumentar el sangrado|¿Qué efecto adverso tiene el de cobre?|Puede aumentar el sangrado y el dolor menstrual.",
    "El endoceptivo disminuye el sangrado|disminuye el sangrado|¿Qué ventaja tiene el endoceptivo?|Disminuye el sangrado y el dolor menstrual.",
    "Sirven sin hijos previos|no tuvieron hijos|¿Se pueden colocar sin partos previos?|Sí, también en mujeres que no tuvieron hijos."),
];

export const ANTICONCEPCION_EXPEDIENTE: ExpedienteManual = {
  id: "anticoncepcion",
  campaign: "anticoncepcion",
  resumen:
    "La anticoncepción es un derecho y una herramienta de salud. Los métodos se ordenan por eficacia: los de larga duración (implante, endoceptivo y dispositivo de cobre) son los más eficaces, seguidos por los hormonales de corta duración y los de barrera. La elección se basa en la consejería y los criterios médicos de elegibilidad de la OMS. El estrógeno aumenta el riesgo de trombosis. El preservativo es el único que también previene infecciones. La anticoncepción de emergencia es segura, no abortiva y más eficaz cuanto antes se usa.",
  relacionados: ["embarazo", "its", "tev", "hta", "mujer"],
  oral: ANTICONCEPCION_ORAL,
  secciones: {
    definicion: s("oms-ac msal-ac", [
      t("A", "La anticoncepción es el conjunto de métodos que permiten prevenir un embarazo no buscado y decidir si tener hijos, cuántos y cuándo. Es parte de los derechos sexuales y reproductivos. La eficacia de un método se mide por la tasa de embarazos en un año con uso típico y con uso perfecto: la diferencia entre ambas depende de cuánto se apoya el método en la persona."),
      q("A", "rac-def-1", "conocimiento", 1, "¿Por qué hay diferencia entre el uso típico y el uso perfecto de un método?", "Porque los métodos que dependen de la persona, como la píldora, fallan más con el uso real por olvidos o errores.",
        "+Por los olvidos y errores en el uso real|Afecta a los métodos que dependen de la persona.",
        "-Porque los métodos cambian de composición|No cambian de composición.",
        "-No hay diferencia|Hay diferencias importantes.",
        "-Porque el uso perfecto es más peligroso|No es esa la diferencia."),
    ]),

    clasificacion: s("oms-ac", [
      tab("A", "Métodos según su eficacia", "Grupo|Métodos|Eficacia con uso típico", [
        "Larga duración|Implante, endoceptivo, dispositivo de cobre|Muy alta",
        "Permanentes|Ligadura tubaria, vasectomía|Muy alta",
        "Hormonales de corta duración|Píldora, inyectable, parche, anillo|Alta",
        "Barrera|Preservativo masculino y femenino|Moderada",
        "Basados en el conocimiento de la fertilidad|Calendario, temperatura, moco|Más baja",
      ]),
      q("B", "rac-cla-1", "terapeutica", 2, "¿Qué métodos son los más eficaces con el uso típico?", "Los de larga duración, como el implante y el endoceptivo, porque no dependen del uso diario.",
        "+Los de larga duración, como el implante|No dependen del uso diario.",
        "-El método del calendario|Tiene una eficacia más baja.",
        "-El coito interrumpido|Tiene una eficacia baja.",
        "-El preservativo solo|Es eficaz, pero menos que los de larga duración."),
    ]),

    epidemiologia: s("msal-ac", [
      t("A", "Una parte importante de los embarazos no son buscados, sobre todo en la adolescencia. En la Argentina, los programas de salud sexual distribuyen métodos gratuitos y la incorporación del implante en adolescentes ayudó a reducir el embarazo no intencional. El preservativo sigue siendo el método más usado en el inicio de las relaciones."),
      q("A", "rac-epi-1", "integracion", 1, "¿Qué estrategia ayudó a reducir el embarazo no intencional en la adolescencia en la Argentina?", "Ofrecer métodos de larga duración, como el implante, con consejería y acceso gratuito.",
        "+Ofrecer métodos de larga duración gratuitos|Con consejería y acceso.",
        "-Prohibir la consejería en adolescentes|Empeora el acceso.",
        "-Exigir siempre un adulto acompañante|Es una barrera.",
        "-No hubo ninguna estrategia|Hubo programas eficaces."),
    ]),

    etiologia: s("oms-ac msal-ac", [
      t("A", "Las causas de un embarazo no buscado incluyen la falta de acceso a métodos y a información, el uso incorrecto o la discontinuación del método, las interacciones con otros fármacos, la violencia sexual y la coerción reproductiva, y los mitos sobre los métodos. Cada consulta es una oportunidad para prevenirlas."),
      q("B", "rac-eti-1", "terapeutica", 2, "Una mujer con píldora combinada empieza tratamiento con rifampicina. ¿Qué le indicás?", "Que use un método adicional o cambie a uno no afectado, porque la rifampicina reduce la eficacia de la píldora.",
        "+Un método adicional o uno no afectado|La rifampicina reduce la eficacia.",
        "-Nada, no interactúan|Sí interactúan.",
        "-Duplicar la píldora por su cuenta|No es la conducta indicada.",
        "-Suspender la rifampicina siempre|No es necesario."),
    ]),

    factores: s("oms-ac", [
      t("A", "Factores que cambian la elección del método: edad, tabaco, presión arterial, migraña con o sin aura, antecedente de trombosis, diabetes con complicaciones, lactancia y posparto, cáncer de mama, epilepsia y fármacos inductores, enfermedad hepática, obesidad, deseo de embarazo futuro, preferencia por métodos sin hormonas."),
      perla("B", "Fumadora de 35 años o más: el estrógeno está contraindicado. Ofrecé métodos de solo progestágeno o sin hormonas."),
      q("B", "rac-fac-1", "clinica", 2, "¿Qué método evitás en una fumadora de 38 años?", "Los anticonceptivos combinados con estrógeno, por el riesgo cardiovascular y de trombosis.",
        "+Los combinados con estrógeno|Por el riesgo cardiovascular y de trombosis.",
        "-El preservativo|No tiene contraindicación.",
        "-El dispositivo de cobre|Se puede usar.",
        "-El implante|Se puede usar."),
    ]),

    anatomia: s("williams-ac", [
      t("A", "El útero, las trompas y los ovarios son los órganos sobre los que actúan los métodos. El moco del cuello uterino cambia durante el ciclo: es fluido cerca de la ovulación y espeso bajo el efecto de la progesterona. La ligadura tubaria interrumpe las trompas y la vasectomía los conductos deferentes. El dispositivo intrauterino se coloca dentro de la cavidad del útero."),
      corr("B", "Moco cervical", "Fluido cerca de la ovulación", "Espesado por el progestágeno", "Impide el paso de los espermatozoides"),
      q("B", "rac-ana-1", "fisiopatologia", 2, "¿Qué estructura interrumpe la vasectomía?", "Los conductos deferentes, que llevan los espermatozoides.",
        "+Los conductos deferentes|Llevan los espermatozoides.",
        "-Las trompas uterinas|Las interrumpe la ligadura tubaria.",
        "-La uretra|No se interrumpe.",
        "-Los testículos|No se extirpan."),
    ]),

    histologia: s("williams-ac", [
      t("A", "Bajo los progestágenos el endometrio se vuelve delgado y atrófico, lo que reduce el sangrado. El cobre genera una reacción inflamatoria estéril en el endometrio. Los combinados suprimen el desarrollo folicular del ovario. Estos cambios son reversibles al suspender el método."),
      q("B", "rac-his-1", "fisiopatologia", 2, "¿Por qué el endoceptivo reduce el sangrado menstrual?", "Porque el levonorgestrel adelgaza el endometrio.",
        "+Porque adelgaza el endometrio|El levonorgestrel lo vuelve atrófico.",
        "-Porque produce inflamación del útero|Eso es el cobre.",
        "-Porque extirpa el útero|El dispositivo no extirpa nada.",
        "-No lo reduce|Sí lo reduce."),
    ]),

    fisiologia: s("guyton-ac", [
      t("A", "En el ciclo menstrual, la hormona folículo estimulante desarrolla el folículo, que produce estrógeno; el pico de la hormona luteinizante desencadena la ovulación y el cuerpo lúteo produce progesterona. Los anticonceptivos hormonales suprimen las gonadotrofinas por retroalimentación negativa. El espermatozoide sobrevive varios días en el tracto genital, por eso hay días fértiles antes de la ovulación."),
      q("B", "rac-fis-1", "fisiopatologia", 2, "¿Por qué los combinados impiden la ovulación?", "Porque inhiben la secreción de las gonadotrofinas y no ocurre el pico de hormona luteinizante.",
        "+Inhiben las gonadotrofinas y el pico de LH|Por retroalimentación negativa.",
        "-Porque destruyen los óvulos|No los destruyen.",
        "-Porque aumentan la hormona luteinizante|La suprimen.",
        "-No impiden la ovulación|Sí la impiden."),
    ]),

    bioquimica: s("goodman-ac", [
      t("A", "El etinilestradiol es un estrógeno sintético resistente al metabolismo hepático, por eso es activo por vía oral. Los progestágenos derivan de la testosterona o de la progesterona y difieren en su actividad androgénica. Ambos se metabolizan por el citocromo P450 3A4, que los inductores enzimáticos aceleran, y tienen circulación enterohepática."),
      q("C", "rac-bio-1", "terapeutica", 3, "¿Por qué los inductores enzimáticos reducen la eficacia de la píldora?", "Porque aceleran el metabolismo hepático de las hormonas por el citocromo P450 3A4 y bajan sus niveles.",
        "+Aceleran su metabolismo por el P450 3A4|Bajan los niveles de las hormonas.",
        "-Porque las vuelven más potentes|Las vuelven menos eficaces.",
        "-Porque impiden tragarlas|No es el mecanismo.",
        "-No la reducen|Sí la reducen."),
    ]),

    "fp-molecular": s("goodman-ac", [
      cad("A", "Cómo previenen el embarazo", "Eje hormonal|Los hormonales suprimen gonadotrofinas|No hay ovulación.", "Moco|El progestágeno lo espesa|No pasan los espermatozoides.", "Endometrio|Delgado o inflamado|Menos receptivo.", "Cobre|Tóxico para los espermatozoides|No hay fecundación.", "Barrera|El preservativo impide el contacto|Previene además infecciones."),
      q("C", "rac-fpm-1", "fisiopatologia", 3, "¿Cuál es el mecanismo principal del dispositivo intrauterino de cobre?", "Los iones de cobre son tóxicos para los espermatozoides e impiden la fecundación.",
        "+El cobre es tóxico para los espermatozoides|Impide la fecundación.",
        "-Libera estrógeno|No tiene hormonas.",
        "-Inhibe la hipófisis|No actúa sobre el eje.",
        "-Extirpa el endometrio|No es su mecanismo."),
    ]),

    "fp-sistemica": s("goodman-ac williams-ac", [
      cad("A", "Riesgo trombótico del estrógeno", "Estrógeno|Pasa por el hígado|Cambia la síntesis de proteínas.", "Procoagulante|Más factores de coagulación|Sangre más coagulable.", "Menos freno|Menos proteína S y antitrombina|Se pierde la regulación.", "Suma de riesgos|Tabaco, obesidad, trombofilia, posparto|Más trombosis.", "Evento|Trombosis venosa o ACV|Por eso hay contraindicaciones."),
      q("B", "rac-fps-1", "terapeutica", 2, "¿Por qué no se dan combinados en las primeras semanas del posparto?", "Porque el posparto ya aumenta el riesgo de trombosis y el estrógeno lo suma.",
        "+Porque el posparto ya aumenta la trombosis|El estrógeno lo suma.",
        "-Porque aumentan la leche|No es el motivo.",
        "-Porque no hay ovulación nunca|Puede haber ovulación.",
        "-No hay ninguna restricción|Hay una restricción clara."),
    ], ["Plazos según lactancia y factores de riesgo en los criterios de la OMS vigentes."]),

    "anatomia-patologica": s("williams-ac", [
      t("A", "Los anticonceptivos combinados reducen el riesgo de cáncer de ovario y de endometrio por la supresión de la ovulación y del estímulo endometrial. Se asocian a un pequeño aumento del riesgo de cáncer de cuello uterino con uso prolongado y a adenomas hepáticos raros. El dispositivo puede asociarse a actinomices en la citología, sin significado clínico si no hay síntomas."),
      q("B", "rac-ap-1", "integracion", 2, "¿Qué cáncer disminuye con el uso de anticonceptivos combinados?", "El cáncer de ovario y el de endometrio.",
        "+El cáncer de ovario y de endometrio|Por la supresión de la ovulación.",
        "-El cáncer de pulmón|No tiene relación.",
        "-El melanoma|No tiene relación demostrada.",
        "-Ninguno|Disminuyen algunos cánceres."),
    ]),

    manifestaciones: s("goodman-ac", [
      t("A", "Efectos frecuentes al inicio: sangrado irregular, tensión mamaria, náuseas, cefalea, cambios del ánimo. Con progestágenos: patrón de sangrado impredecible o amenorrea. Con el cobre: más sangrado y dolor. Señales de alarma con combinados: dolor de pierna con hinchazón, dolor torácico, falta de aire, cefalea intensa nueva, alteraciones visuales."),
      q("A", "rac-man-1", "clinica", 1, "¿Qué síntoma obliga a consultar de urgencia a una usuaria de combinados?", "Dolor e hinchazón de una pierna, dolor de pecho o falta de aire, que pueden indicar una trombosis.",
        "+Dolor e hinchazón de pierna o falta de aire|Puede ser una trombosis.",
        "-Un leve sangrado entre ciclos al inicio|Es frecuente y no urgente.",
        "-Tensión mamaria leve|Es un efecto frecuente.",
        "-Nada es urgente|Hay señales de alarma."),
    ]),

    semiologia: s("oms-ac", [
      t("A", "Antes de indicar un método: presión arterial, peso, anamnesis de tabaco, migraña y aura, trombosis personal o familiar, enfermedades crónicas, fármacos y lactancia, fecha de la última menstruación y posibilidad de embarazo. No son necesarios el examen ginecológico, el de mamas ni los análisis para la mayoría de los métodos hormonales."),
      q("A", "rac-sem-1", "clinica", 1, "¿Qué medición es necesaria antes de indicar un anticonceptivo combinado?", "La presión arterial, porque la hipertensión limita el uso del estrógeno.",
        "+La presión arterial|La hipertensión limita el estrógeno.",
        "-Una ecografía transvaginal|No es necesaria.",
        "-Un análisis de sangre completo siempre|No es necesario.",
        "-Una mamografía siempre|No es necesaria."),
    ]),

    diagnostico: s("oms-ac", [
      cad("A", "Elegir un método", "Escuchar|Necesidades y preferencias|Plan reproductivo.", "Descartar embarazo|Con preguntas o prueba|Razonable certeza.", "Elegibilidad|Criterios de la OMS|Categorías 1 a 4.", "Elegir|Decisión informada|Con eficacia real.", "Seguimiento|Efectos adversos y adherencia|Cambiar si no conforma."),
      q("B", "rac-dx-1", "diagnostico", 2, "¿Hace falta una prueba de embarazo para empezar un método?", "No siempre: se puede descartar con razonable certeza con preguntas sobre la menstruación, el posparto y las relaciones recientes.",
        "+No siempre, alcanza con razonable certeza|Con preguntas estandarizadas.",
        "-Sí, siempre con ecografía|No es necesario.",
        "-Sí, siempre en sangre|No siempre es necesaria.",
        "-Nunca importa el embarazo|Sí importa descartarlo."),
    ]),

    criterios: s("oms-ac", [
      t("A", "Los criterios médicos de elegibilidad de la OMS clasifican cada método en cuatro categorías para cada condición. Categoría 4 para combinados: migraña con aura, trombosis actual o previa, mutaciones trombogénicas, fumadora de 35 años o más con alto consumo, hipertensión grave, cardiopatía isquémica, ACV, cáncer de mama actual, posparto inmediato sin lactancia, cirugía mayor con inmovilización."),
      q("B", "rac-cri-1", "terapeutica", 2, "¿Qué categoría tiene la migraña con aura para los anticonceptivos combinados?", "Categoría 4: riesgo inaceptable por el aumento del riesgo de ACV.",
        "+Categoría 4, riesgo inaceptable|Por el aumento del riesgo de ACV.",
        "-Categoría 1, sin restricciones|No es correcto.",
        "-Categoría 2|No es correcto.",
        "-No tiene categoría|Está clasificada."),
    ], ["Categorías según la edición vigente de los criterios de la OMS."]),

    laboratorio: s("oms-ac", [
      t("A", "No se requieren análisis de rutina para iniciar la mayoría de los métodos. La prueba de embarazo se usa si no hay razonable certeza. El tamizaje de infecciones de transmisión sexual se ofrece según el riesgo y no debe demorar la colocación del dispositivo. El estudio de trombofilia no se hace de rutina."),
      q("B", "rac-lab-1", "terapeutica", 2, "¿Hay que estudiar trombofilia a todas las mujeres antes de los combinados?", "No: no se hace de rutina; se pregunta por antecedentes personales y familiares.",
        "+No, se pregunta por antecedentes|No se estudia de rutina.",
        "-Sí, a todas|No es una recomendación.",
        "-Sí, con biopsia|No corresponde.",
        "-Solo a los varones|No tiene sentido."),
    ]),

    imagenes: s("williams-ac", [
      t("A", "La ecografía no es necesaria para colocar un dispositivo intrauterino de rutina, pero ayuda si no se ven los hilos, si hay dolor o sangrado anormal, o para ubicarlo. La radiografía de abdomen localiza un dispositivo perforado fuera del útero. El implante se palpa en el brazo; si no se palpa, se ubica con ecografía."),
      q("B", "rac-img-1", "diagnostico", 2, "¿Qué hacés si no se ven los hilos de un dispositivo intrauterino?", "Descarto embarazo y pido una ecografía para ver si está en el útero, se expulsó o perforó.",
        "+Descartar embarazo y pedir ecografía|Para ubicar el dispositivo.",
        "-Nada, es normal siempre|Hay que ubicarlo.",
        "-Colocar otro sin estudiar|Primero hay que ubicar el anterior.",
        "-Pedir una tomografía de cerebro|No corresponde."),
    ]),

    diferenciales: s("williams-ac", [
      t("A", "Ante un sangrado irregular con un método: descartar embarazo (incluido el ectópico), infecciones de transmisión sexual, olvidos de la píldora, interacciones, patología del cuello o del útero. Ante dolor pélvico con dispositivo: enfermedad inflamatoria pélvica, expulsión parcial, perforación, embarazo ectópico. Ante amenorrea: efecto del método o embarazo."),
      q("B", "rac-dif-1", "diferencial", 2, "Una usuaria de dispositivo tiene dolor pélvico, atraso menstrual y prueba positiva. ¿Qué tenés que descartar?", "Un embarazo ectópico, más probable si el embarazo ocurre con un dispositivo.",
        "+Un embarazo ectópico|Es más probable si falla el dispositivo.",
        "-Una migraña|No explica el cuadro.",
        "-Una gastritis|No explica la prueba positiva.",
        "-Nada, es normal|Debe evaluarse."),
    ]),

    "tto-no-farmacologico": s("msal-ac", [
      t("A", "Consejería con información clara, respetuosa y confidencial; preservativo con técnica correcta; ligadura tubaria y vasectomía como métodos permanentes, con consentimiento informado y sin requisito de autorización de la pareja; métodos basados en el conocimiento de la fertilidad para quienes los elijan, explicando su menor eficacia."),
      q("A", "rac-tnf-1", "integracion", 1, "¿Hace falta autorización de la pareja para una ligadura tubaria en la Argentina?", "No: es una decisión de la persona con consentimiento informado.",
        "+No, decide la persona con consentimiento|Según la ley vigente.",
        "-Sí, siempre del marido|No lo exige la ley.",
        "-Sí, de un juez|No es necesario.",
        "-Solo si tiene tres hijos|No hay ese requisito."),
    ], ["Requisitos según la ley de anticoncepción quirúrgica vigente."]),

    "tto-farmacologico": s("oms-ac goodman-ac", [
      tab("A", "Métodos hormonales y de larga duración (orientativo)", "Método|Hormona|Duración|Nota", [
        "Píldora combinada|Estrógeno y progestágeno|Diaria|Contraindicaciones del estrógeno",
        "Píldora de solo progestágeno|Progestágeno|Diaria|Apta en lactancia",
        "Inyectable trimestral|Progestágeno|Tres meses|Retorno lento de la fertilidad",
        "Implante|Progestágeno|Varios años|Muy eficaz",
        "Endoceptivo|Levonorgestrel|Varios años|Menos sangrado",
        "Dispositivo de cobre|Sin hormonas|Muchos años|Sirve como emergencia",
      ]),
      far("A", "anticonceptivos-combinados"),
      far("A", "levonorgestrel"),
      q("A", "rac-tf-1", "terapeutica", 1, "¿Qué método hormonal se puede usar durante la lactancia?", "Los de solo progestágeno, como la píldora de lactancia, el implante o el endoceptivo.",
        "+Los de solo progestágeno|No afectan la leche como el estrógeno.",
        "-Los combinados de inmediato|Se evitan al inicio de la lactancia.",
        "-Ninguno|Hay métodos aptos.",
        "-Solo el calendario|Hay opciones más eficaces."),
      q("B", "rac-tf-2", "terapeutica", 2, "¿Qué hacés si una mujer olvidó dos píldoras combinadas en la primera semana y tuvo relaciones?", "Indico tomar la píldora olvidada, usar preservativo los días siguientes y evaluar anticoncepción de emergencia.",
        "+Retomar, preservativo y evaluar emergencia|El riesgo es mayor en la primera semana.",
        "-No hacer nada|Hay riesgo de embarazo.",
        "-Suspender el método para siempre|No es necesario.",
        "-Tomar todas las píldoras juntas|No es la indicación."),
      q("C", "rac-tf-3", "terapeutica", 3, "¿Qué método recomendás a una mujer con epilepsia que toma carbamazepina?", "Un método no afectado por inductores, como el dispositivo de cobre, el endoceptivo o el inyectable.",
        "+Uno no afectado por inductores|Como el dispositivo o el inyectable.",
        "-La píldora combinada de dosis baja|Pierde eficacia con la carbamazepina.",
        "-El implante como primera opción|Pierde eficacia con inductores.",
        "-Ninguno|Hay opciones eficaces."),
    ], ["Esquemas ante olvidos e interacciones según la guía vigente."]),

    mecanismos: s("goodman-ac", [
      t("A", "Estrógeno: suprime la hormona folículo estimulante y estabiliza el endometrio. Progestágeno: suprime la hormona luteinizante, espesa el moco y adelgaza el endometrio. Levonorgestrel de emergencia: retrasa la ovulación. Cobre: espermicida e inflamación endometrial. Acetato de ulipristal: modulador del receptor de progesterona que retrasa la ovulación aun cerca del pico."),
      q("B", "rac-mec-1", "terapeutica", 2, "¿La anticoncepción de emergencia con levonorgestrel interrumpe un embarazo implantado?", "No: actúa retrasando la ovulación y no tiene efecto sobre un embarazo ya implantado.",
        "+No, retrasa la ovulación|No actúa sobre un embarazo implantado.",
        "-Sí, siempre|No es abortiva.",
        "-Sí, si se toma dos veces|No es abortiva.",
        "-Depende del día de la semana|No depende de eso en absoluto."),
    ]),

    indicaciones: s("oms-ac", [
      t("A", "Larga duración: primera opción para la mayoría, incluidas adolescentes y mujeres sin hijos. Solo progestágeno: lactancia, contraindicación del estrógeno. Combinados: deseo de ciclos regulares, dismenorrea, acné, sin contraindicaciones. Cobre: quien no quiere hormonas o como emergencia. Preservativo: siempre, para prevenir infecciones."),
      q("A", "rac-ind-1", "terapeutica", 1, "¿Qué método indicás a una mujer que no quiere usar hormonas y busca alta eficacia?", "El dispositivo intrauterino de cobre.",
        "+El dispositivo intrauterino de cobre|No tiene hormonas y es muy eficaz.",
        "-El implante|Tiene hormonas.",
        "-La píldora combinada|Tiene hormonas.",
        "-El inyectable|Tiene hormonas."),
    ]),

    adversos: s("goodman-ac", [
      t("A", "Combinados: trombosis venosa, aumento de la presión, náuseas, cefalea, sangrado intermenstrual. Inyectable trimestral: pérdida de densidad ósea reversible, aumento de peso, retorno lento de la fertilidad. Implante: sangrado impredecible. Dispositivos: dolor en la colocación, expulsión, perforación rara, enfermedad inflamatoria pélvica en las primeras semanas si había infección."),
      q("B", "rac-adv-1", "terapeutica", 2, "¿Qué efecto adverso del inyectable trimestral hay que explicar?", "El retorno lento de la fertilidad después de suspenderlo, además de la pérdida ósea reversible.",
        "+El retorno lento de la fertilidad|Y la pérdida ósea reversible.",
        "-Que produce trombosis frecuente|No contiene estrógeno.",
        "-Que es abortivo|Inhibe la ovulación, no es abortivo.",
        "-Que no tiene efectos adversos|Tiene algunos."),
    ]),

    "comp-agudas": s("williams-ac goodman-ac", [
      t("A", "Trombosis venosa profunda y tromboembolismo de pulmón con los combinados, ACV en mujeres con migraña con aura o hipertensión, perforación uterina o expulsión del dispositivo, embarazo ectópico ante una falla, enfermedad inflamatoria pélvica posinserción."),
      q("C", "rac-ca-1", "clinica", 3, "Una usuaria de combinados tiene disnea súbita y dolor torácico. ¿Qué pensás?", "Un tromboembolismo de pulmón, que requiere evaluación urgente.",
        "+Un tromboembolismo de pulmón|Requiere evaluación urgente.",
        "-Un efecto normal de la píldora|Es una emergencia.",
        "-Una ansiedad sin estudiar|No se puede asumir sin descartar.",
        "-Un resfrío|No explica el cuadro."),
    ]),

    "comp-cronicas": s("goodman-ac", [
      t("A", "Hipertensión con uso prolongado de combinados, pérdida de densidad ósea con el inyectable trimestral (reversible), cambios del patrón de sangrado, embarazo no buscado por discontinuación. La fertilidad vuelve rápido al suspender la mayoría de los métodos."),
      q("B", "rac-cc-1", "clinica", 2, "¿Los anticonceptivos hormonales producen infertilidad permanente?", "No: la fertilidad vuelve al suspenderlos, más lento con el inyectable trimestral.",
        "+No, la fertilidad vuelve|Más lento con el inyectable.",
        "-Sí, siempre|Es un mito.",
        "-Sí, después de un año de uso|Es un mito.",
        "-Solo en adolescentes|Es un mito."),
    ]),

    pronostico: s("oms-ac", [
      t("A", "Con el método adecuado y bien usado, la probabilidad de embarazo es muy baja. La continuidad es mayor con los métodos de larga duración. Los beneficios no anticonceptivos incluyen menos anemia, menos dismenorrea y menos cánceres de ovario y endometrio con los combinados."),
      q("A", "rac-pro-1", "terapeutica", 1, "¿Qué métodos tienen mayor continuidad de uso?", "Los de larga duración, porque no dependen de acciones diarias.",
        "+Los de larga duración|No dependen de acciones diarias.",
        "-El calendario|Tiene más abandonos y fallas.",
        "-El coito interrumpido|Tiene más fallas.",
        "-Todos por igual|Hay diferencias."),
    ]),

    prevencion: s("msal-ac", [
      t("A", "Educación sexual integral, acceso gratuito a métodos, consejería en cada contacto con el sistema de salud, anticoncepción en el posparto y posaborto inmediatos, disponibilidad de la anticoncepción de emergencia sin receta, doble protección con preservativo y otro método."),
      q("A", "rac-pre-1", "integracion", 1, "¿Qué es la doble protección?", "Usar preservativo junto con otro método eficaz, para prevenir embarazo e infecciones.",
        "+Preservativo más otro método eficaz|Previene embarazo e infecciones.",
        "-Tomar dos píldoras por día|Eso no es la doble protección.",
        "-Usar dos preservativos juntos|Aumenta la rotura.",
        "-Dos dispositivos intrauterinos|Eso no es la doble protección."),
    ]),

    seguimiento: s("oms-ac", [
      t("A", "Control a la persona según el método: presión arterial con combinados, revisar efectos adversos y adherencia, reevaluar los criterios ante nuevas enfermedades o fármacos, controlar los hilos del dispositivo si hay síntomas, planificar el recambio del implante y el dispositivo, facilitar el cambio de método si no conforma."),
      q("B", "rac-seg-1", "clinica", 2, "¿Qué hacés si una usuaria de combinados empieza con migraña con aura?", "Suspendo el método combinado y ofrezco uno sin estrógeno.",
        "+Suspender el combinado y ofrecer uno sin estrógeno|Por el riesgo de ACV.",
        "-Aumentar la dosis|Aumenta el riesgo.",
        "-Seguir igual|Es una contraindicación.",
        "-Agregar otro estrógeno|Aumenta el riesgo."),
    ]),

    comunitaria: s("ley-ac msal-ac", [
      t("A", "La ley de salud sexual y procreación responsable garantiza el acceso gratuito a métodos anticonceptivos y a la consejería. La ley de educación sexual integral promueve la información en las escuelas. La ley de interrupción voluntaria del embarazo amplía los derechos. La anticoncepción posevento obstétrico reduce los embarazos muy seguidos."),
      q("A", "rac-com-1", "integracion", 1, "¿Qué garantiza la ley de salud sexual y procreación responsable?", "El acceso gratuito a métodos anticonceptivos y a la consejería.",
        "+El acceso gratuito a métodos y consejería|Es un derecho.",
        "-La obligación de tener hijos|La ley protege la libre decisión.",
        "-La prohibición de los métodos|La ley garantiza su acceso.",
        "-Nada concreto|Garantiza el acceso."),
    ], ["Alcances según la ley vigente."]),

    integracion: s("oms-ac williams-ac", [
      tab("A", "Anticoncepción en otras áreas", "Área|Qué hay que saber", [
        "Neurología|Antiepilépticos inductores; migraña con aura",
        "Hematología|Trombosis y trombofilia",
        "Infectología|Rifampicina, antirretrovirales; preservativo",
        "Cardiología|Hipertensión y cardiopatías",
        "Obstetricia|Posparto, lactancia y posaborto",
      ]),
      q("B", "rac-int-1", "integracion", 2, "¿Por qué la anticoncepción es importante en una mujer que toma fármacos teratogénicos?", "Porque un embarazo durante el tratamiento puede producir malformaciones; se indica un método muy eficaz.",
        "+Por el riesgo de malformaciones|Se indica un método muy eficaz.",
        "-No es importante|Es fundamental.",
        "-Porque los fármacos son anticonceptivos|No tienen efecto anticonceptivo.",
        "-Solo si es mayor de 40|Importa a cualquier edad fértil."),
    ]),

    casos: s("oms-ac msal-ac", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Agustina, 16 años, consulta sola porque quiere empezar a cuidarse. ¿Qué hacés?", "La atiendo con confidencialidad, hago consejería, ofrezco implante o endoceptivo como opciones muy eficaces, el preservativo, la anticoncepción de emergencia, y evalúo violencia o abuso."),
      trib("B", "Caso 2 (ficticio). Silvia, 37 años, fuma un paquete por día y pide la píldora. ¿Qué hacés?", "Le explico que el estrógeno está contraindicado, ofrezco métodos de solo progestágeno, endoceptivo o dispositivo de cobre, y la ayudo a dejar de fumar."),
      trib("C", "Caso 3 (ficticio). Lorena, 24 años, tuvo una relación sin protección hace dos días. ¿Qué hacés?", "Indico levonorgestrel lo antes posible u ofrezco un dispositivo de cobre, explico que no es abortivo, ofrezco tamizaje de infecciones y un método regular, y prueba de embarazo si se atrasa."),
    ]),

    preguntas: s("goodman-ac guyton-ac", [
      trib("B", "¿Por qué el preservativo sigue siendo necesario aunque se use otro método?", "Porque es el único que también previene las infecciones de transmisión sexual."),
      trib("B", "¿Por qué el endoceptivo sirve en el sangrado menstrual abundante?", "Porque el levonorgestrel adelgaza el endometrio y reduce el sangrado."),
      trib("C", "¿Por qué la lamotrigina se ajusta con los combinados?", "Porque el estrógeno acelera su glucuronidación y baja su nivel."),
      trib("C", "¿Por qué la emergencia es más eficaz cuanto antes?", "Porque actúa retrasando la ovulación, y pierde efecto si la ovulación ya está por ocurrir."),
    ]),

    bibliografia: s("oms-ac msal-ac ley-ac williams-ac goodman-ac guyton-ac", [
      t("A", "El contenido sigue los criterios médicos de elegibilidad de la OMS, las guías del Ministerio de Salud sobre métodos anticonceptivos, la ley de salud sexual y procreación responsable, y los tratados de obstetricia, farmacología y fisiología. Los esquemas se cotejan con la edición vigente."),
    ]),
  },
};
