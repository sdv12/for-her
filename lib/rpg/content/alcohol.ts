import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de consumo de alcohol: consumo de riesgo, trastorno por consumo, intoxicación y abstinencia. Dosis en "verificar".
 */

export const FARMACOS_ALCOHOL: Record<string, Farmaco> = {
  naltrexona: {
    id: "naltrexona",
    nombre: "Naltrexona (y otros fármacos para el trastorno por consumo de alcohol)",
    grupo: "Antagonistas de los receptores opioides",
    diana: "Receptores opioides mu del sistema de recompensa.",
    mecanismo: "Bloquea los receptores opioides que participan en la sensación placentera del alcohol, mediada por la liberación de endorfinas y dopamina. Así reduce el refuerzo, el deseo intenso de beber y la probabilidad de que una recaída se transforme en consumo intenso. El acamprosato, otra opción, modula el glutamato y ayuda a mantener la abstinencia.",
    efectos: "Reduce los días de consumo intenso y las recaídas, sobre todo si se combina con apoyo psicosocial.",
    indicaciones: "Trastorno por consumo de alcohol moderado o grave, como parte de un tratamiento integral, una vez superada la abstinencia aguda.",
    contraindicaciones: "Uso actual de opioides o necesidad de analgesia con opioides (precipita abstinencia y bloquea el efecto), hepatitis aguda o insuficiencia hepática grave.",
    adversos: "Náuseas, cefalea, mareos, cansancio; aumento de transaminasas en dosis altas.",
    interacciones: "Bloquea el efecto de los analgésicos opioides y de algunos antitusivos y antidiarreicos opioides.",
    eleccion: "Se elige porque reduce el consumo intenso con buena tolerancia y no necesita abstinencia total para empezar a ayudar.",
    fuentes: ["goodman-alc", "nice-alc"],
    verificar: ["Dosis, duración y alternativas (acamprosato, disulfiram) según la guía vigente."],
  },
};

export const ALCOHOL_ORAL: PreguntaOral[] = [
  oral("ralc-or-tamizaje", 1, "diagnostico", "¿Cómo detecta un consumo de riesgo de alcohol en la consulta?",
    "Pregunto a todas las personas adultas por su consumo, sin juzgar, con un cuestionario validado como el AUDIT o su forma breve, que evalúa la frecuencia, la cantidad y los consumos intensos. Cuantifico en tragos estándar. Si el puntaje indica consumo de riesgo, hago una intervención breve; si sugiere dependencia, evalúo el trastorno por consumo y ofrezco tratamiento o derivación.",
    "ralc-or-breve",
    "Preguntar a todos sin juzgar|sin juzgar|¿A quién preguntás?|A todas las personas adultas, sin juzgar.",
    "Cuestionario AUDIT|audit|¿Qué herramienta usás?|El cuestionario AUDIT o su forma breve.",
    "Tragos estándar|tragos estandar|¿Cómo cuantificás?|En tragos estándar de alcohol por día y por semana.",
    "Intervención breve si hay riesgo|intervencion breve|¿Qué hacés si hay riesgo?|Hago una intervención breve en la consulta."),
  oral("ralc-or-breve", 2, "tto-no-farmacologico", "¿En qué consiste una intervención breve?",
    "Es una conversación corta y motivacional en la consulta. Doy una devolución del resultado del cuestionario y de los riesgos para su salud, sin confrontar. Exploro su motivación y su disposición al cambio, respeto su autonomía y acordamos una meta, como reducir o dejar. Ofrezco estrategias concretas y un seguimiento. Confrontar o etiquetar a la persona aumenta la resistencia y no ayuda.",
    null,
    "Conversación corta y motivacional|motivacional|¿Qué es la intervención breve?|Una conversación corta y motivacional en la consulta.",
    "Devolución sin confrontar|sin confrontar|¿Cómo das la devolución?|Doy la devolución de los riesgos sin confrontar.",
    "Acordar una meta|acordamos una meta|¿Qué acordás?|Una meta, como reducir o dejar el consumo.",
    "Confrontar aumenta la resistencia|aumenta la resistencia|¿Por qué no confrontás?|Porque confrontar aumenta la resistencia y no ayuda."),
  oral("ralc-or-abstinencia", 2, "comp-agudas", "¿Cómo maneja una abstinencia alcohólica?",
    "Evalúo la gravedad con una escala de síntomas como la CIWA. Los síntomas empiezan pocas horas después del último trago: temblor, sudoración, taquicardia, ansiedad, náuseas e insomnio; pueden aparecer convulsiones y, entre el segundo y el cuarto día, el delirium tremens. Trato con benzodiacepinas guiadas por los síntomas. Doy tiamina antes de la glucosa, hidrato, corrijo el magnesio y el potasio y busco complicaciones como infecciones o traumatismos.",
    null,
    "Escala CIWA|ciwa|¿Cómo evaluás la gravedad?|Con una escala de síntomas como la CIWA.",
    "Temblor, sudoración, taquicardia|temblor;sudoracion|¿Qué síntomas aparecen primero?|Temblor, sudoración, taquicardia y ansiedad.",
    "Benzodiacepinas por síntomas|benzodiacepinas|¿Con qué tratás?|Con benzodiacepinas guiadas por los síntomas.",
    "Tiamina antes de la glucosa|tiamina antes de la glucosa|¿Qué vitamina das y cuándo?|Doy tiamina siempre antes de la glucosa."),
  oral("ralc-or-intox", 1, "comp-agudas", "¿Cómo atiende una intoxicación alcohólica aguda grave?",
    "Priorizo la vía aérea y la posición de costado para evitar la aspiración del vómito. Controlo la respiración, la temperatura y la glucemia, porque la hipoglucemia y la hipotermia son frecuentes, sobre todo en adolescentes. Busco traumatismo de cráneo y otras intoxicaciones. No hay antídoto: el hígado elimina el alcohol a su ritmo, y el café o la ducha fría no sirven. Si hay coma o depresión respiratoria, es una emergencia.",
    null,
    "Vía aérea y posición de costado|via aerea;de costado|¿Qué priorizás?|La vía aérea y la posición de costado para evitar la aspiración.",
    "Hipoglucemia e hipotermia|hipoglucemia;hipotermia|¿Qué complicaciones buscás?|Hipoglucemia e hipotermia, frecuentes en adolescentes.",
    "Buscar traumatismo de cráneo|traumatismo de craneo|¿Qué más descartás?|Un traumatismo de cráneo y otras intoxicaciones.",
    "No hay antídoto|no hay antidoto|¿Hay antídoto?|No: el hígado elimina el alcohol a su propio ritmo."),
  oral("ralc-or-trastorno", 2, "criterios", "¿Cómo se diagnostica el trastorno por consumo de alcohol?",
    "Con los criterios del manual de psiquiatría: un patrón de consumo que causa malestar o deterioro durante un año, con síntomas como beber más de lo planeado, deseo intenso, fracaso al intentar reducir, mucho tiempo dedicado, abandono de actividades, consumo en situaciones de riesgo, persistencia a pesar de los problemas, tolerancia y abstinencia. La gravedad se clasifica en leve, moderada o grave según cuántos criterios se cumplen.",
    null,
    "Patrón con malestar o deterioro|malestar o deterioro|¿Qué define el trastorno?|Un patrón de consumo que causa malestar o deterioro.",
    "Deseo intenso y fracaso al reducir|deseo intenso|¿Qué síntomas incluye?|Deseo intenso y fracaso al intentar reducir.",
    "Tolerancia y abstinencia|tolerancia;abstinencia|¿Qué síntomas físicos se incluyen?|Se incluyen la tolerancia y la abstinencia.",
    "Leve, moderada o grave|leve, moderada o grave|¿Cómo se gradúa?|En leve, moderada o grave según los criterios."),
  oral("ralc-or-embarazo", 2, "prevencion", "¿Qué le aconseja a una embarazada sobre el alcohol?",
    "Le aconsejo no tomar nada de alcohol durante todo el embarazo, porque no hay una dosis segura conocida. El alcohol atraviesa la placenta y puede producir el espectro de trastornos fetales por alcohol, con alteraciones del crecimiento, rasgos faciales típicos y daño del sistema nervioso que dura toda la vida. Lo pregunto sin juzgar, ofrezco ayuda si no puede dejar y también lo recomiendo a quienes buscan un embarazo.",
    null,
    "Nada de alcohol|nada de alcohol|¿Qué recomendás?|No tomar nada de alcohol durante el embarazo.",
    "No hay dosis segura|no hay una dosis segura|¿Por qué nada?|Porque no hay una dosis segura conocida.",
    "Espectro de trastornos fetales|trastornos fetales|¿Qué puede producir?|El espectro de trastornos fetales por alcohol.",
    "También al buscar embarazo|buscan un embarazo|¿A quién más se lo recomendás?|A las personas que buscan un embarazo."),
];

export const ALCOHOL_EXPEDIENTE: ExpedienteManual = {
  id: "consumo-alcohol",
  campaign: "consumo-alcohol",
  resumen:
    "El alcohol es una causa principal de enfermedad, lesiones y muerte. Se pregunta a todas las personas con el AUDIT y se cuantifica en tragos estándar. El consumo de riesgo se aborda con intervención breve motivacional; el trastorno por consumo, con tratamiento psicosocial y fármacos como la naltrexona. La intoxicación aguda se maneja cuidando la vía aérea, la glucemia y la temperatura. La abstinencia se trata con benzodiacepinas y tiamina antes de la glucosa para prevenir Wernicke. En el embarazo no hay dosis segura.",
  relacionados: ["cirrosis", "delirium", "depresion", "trauma", "ulcera"],
  oral: ALCOHOL_ORAL,
  secciones: {
    definicion: s("oms-alc dsm-alc", [
      t("A", "Se distinguen el consumo de bajo riesgo, el consumo de riesgo (cantidad o patrón que aumenta la probabilidad de daño), el consumo perjudicial (que ya produce daño) y el trastorno por consumo de alcohol, con pérdida de control, deseo intenso, tolerancia y abstinencia. El consumo episódico excesivo es tomar mucha cantidad en una sola ocasión."),
      q("A", "ralc-def-1", "conocimiento", 1, "¿Qué es el consumo episódico excesivo?", "Tomar una gran cantidad de alcohol en una sola ocasión, aunque no se beba a diario.",
        "+Mucha cantidad en una sola ocasión|Aunque no se beba a diario.",
        "-Tomar un vaso de agua por día|No tiene relación con el alcohol.",
        "-No tomar nunca|Es abstinencia.",
        "-Tomar una copa al mes|Es un consumo bajo."),
    ]),

    clasificacion: s("oms-alc dsm-alc", [
      tab("A", "Patrones de consumo", "Patrón|Qué es|Conducta", [
        "Bajo riesgo|Consumo dentro de los límites|Refuerzo positivo",
        "De riesgo|Aumenta la probabilidad de daño|Intervención breve",
        "Perjudicial|Ya produce daño|Intervención y seguimiento",
        "Trastorno por consumo|Pérdida de control, tolerancia, abstinencia|Tratamiento integral",
      ]),
      q("B", "ralc-cla-1", "terapeutica", 2, "¿Qué conducta corresponde a un consumo de riesgo sin dependencia?", "Una intervención breve motivacional en la consulta.",
        "+Una intervención breve motivacional|Es eficaz en el primer nivel.",
        "-Internación obligatoria|No corresponde.",
        "-Ignorarlo|Hay que intervenir.",
        "-Benzodiacepinas de por vida|No corresponde."),
    ]),

    epidemiologia: s("oms-alc", [
      t("A", "El alcohol es la sustancia psicoactiva más consumida en la Argentina. Es una causa importante de muertes por siniestros viales, violencias, cirrosis, cánceres y enfermedad cardiovascular. El consumo episódico excesivo es frecuente en adolescentes y jóvenes. Una gran parte de las personas con trastorno por consumo nunca recibe tratamiento."),
      q("A", "ralc-epi-1", "integracion", 1, "¿Qué causa de muerte joven se asocia mucho al alcohol?", "Los siniestros viales y las violencias.",
        "+Los siniestros viales y las violencias|Son causas frecuentes en jóvenes.",
        "-La varicela|No tiene relación.",
        "-La miopía|No tiene relación.",
        "-La gota infantil|No tiene relación."),
    ]),

    etiologia: s("harrison-alc", [
      t("A", "El trastorno por consumo resulta de la interacción entre factores genéticos (cerca de la mitad del riesgo), la exposición temprana, el ambiente familiar y social, la disponibilidad y el precio del alcohol, la publicidad, el estrés, y los trastornos mentales como la depresión y la ansiedad."),
      q("B", "ralc-eti-1", "integracion", 2, "¿Qué factor aumenta el riesgo de trastorno por consumo en la adultez?", "Empezar a consumir en la adolescencia temprana.",
        "+Empezar a consumir en la adolescencia temprana|El cerebro en desarrollo es más vulnerable.",
        "-Hacer deporte|El deporte es un factor protector.",
        "-Comer verduras|No tiene relación.",
        "-Dormir ocho horas|No aumenta el riesgo."),
    ]),

    factores: s("oms-alc nice-alc", [
      t("A", "Factores de riesgo: antecedentes familiares, inicio temprano, trastornos mentales, otros consumos, estrés, violencia, fácil acceso, normas sociales que favorecen el consumo. Grupos con más riesgo de daño: adolescentes, embarazadas, adultos mayores, personas que conducen o manejan máquinas, personas con enfermedades hepáticas o que toman ciertos fármacos."),
      perla("B", "Preguntar por el alcohol es parte de toda historia clínica: muchas consultas por gastritis, hipertensión, insomnio o traumatismos esconden un consumo de riesgo."),
      q("B", "ralc-fac-1", "integracion", 2, "¿Qué combinación de alcohol con un fármaco es peligrosa?", "Con benzodiacepinas u opioides, porque potencian la depresión respiratoria.",
        "+Con benzodiacepinas u opioides|Potencian la depresión respiratoria.",
        "-Con agua mineral|No es peligrosa.",
        "-Con vitamina C|No es una combinación peligrosa.",
        "-Ninguna|Hay combinaciones peligrosas."),
    ]),

    anatomia: s("harrison-alc", [
      t("A", "El sistema de recompensa incluye el área tegmental ventral y el núcleo accumbens, conectados por vías de dopamina, y la corteza prefrontal, que regula el control. El alcohol daña el hígado, el páncreas, el estómago, el corazón, el cerebro (cerebelo, tubérculos mamilares) y los nervios periféricos."),
      corr("B", "Sistema de recompensa", "Dopamina ante estímulos naturales", "Liberación aumentada con el alcohol y adaptación", "Deseo intenso y pérdida de control"),
      q("B", "ralc-ana-1", "fisiopatologia", 2, "¿Qué estructura cerebral se asocia al control de la conducta que se debilita en la adicción?", "La corteza prefrontal, que regula el control de la conducta.",
        "+La corteza prefrontal|Regula el control de la conducta.",
        "-El nervio óptico|No regula la conducta.",
        "-La médula espinal|No regula el control.",
        "-El oído interno|No regula la conducta."),
    ]),

    histologia: s("harrison-alc", [
      t("A", "En el hígado, el alcohol produce esteatosis, hepatitis alcohólica con cuerpos de Mallory y neutrófilos, y fibrosis que lleva a la cirrosis. En el páncreas, fibrosis y calcificaciones. En el cerebro, atrofia del vermis cerebeloso y lesiones de Wernicke. En el miocardio, miocardiopatía dilatada."),
      q("B", "ralc-his-1", "integracion", 2, "¿Cuál es la primera lesión hepática por alcohol?", "La esteatosis, que es reversible si se deja de tomar.",
        "+La esteatosis, reversible|Si se deja de tomar.",
        "-El carcinoma directamente|Aparece mucho después.",
        "-La cirrosis siempre primero|Es una etapa avanzada.",
        "-Ninguna|El alcohol daña el hígado."),
    ]),

    fisiologia: s("harrison-alc goodman-alc", [
      t("A", "El alcohol se absorbe en el estómago y el intestino y se metaboliza en el hígado a ritmo casi constante, independientemente de la cantidad. Potencia el GABA y bloquea el glutamato: deprime el sistema nervioso. Con el consumo crónico el cerebro se adapta reduciendo el GABA y aumentando el glutamato; al suspender, queda hiperexcitado, y eso es la abstinencia."),
      q("C", "ralc-fis-1", "fisiopatologia", 3, "¿Por qué la abstinencia produce temblor y convulsiones?", "Porque el cerebro adaptado al alcohol queda con menos GABA y más glutamato y se hiperexcita al suspenderlo.",
        "+Por menos GABA y más glutamato al suspender|El cerebro queda hiperexcitado.",
        "-Porque el alcohol es estimulante|El alcohol es un depresor.",
        "-Porque falta agua|No es el mecanismo.",
        "-No produce convulsiones|Puede producirlas."),
    ]),

    bioquimica: s("goodman-alc", [
      t("A", "La alcohol deshidrogenasa transforma el etanol en acetaldehído, tóxico, y la aldehído deshidrogenasa lo transforma en acetato. Este proceso aumenta el NADH, lo que favorece la hipoglucemia, la acidosis láctica, la hiperuricemia y el hígado graso. El disulfiram bloquea la aldehído deshidrogenasa y produce una reacción desagradable al beber."),
      q("B", "ralc-bio-1", "fisiopatologia", 2, "¿Por qué el alcohol puede producir hipoglucemia?", "Porque el aumento del NADH inhibe la formación de glucosa en el hígado.",
        "+Porque el NADH inhibe la gluconeogénesis|Sobre todo en ayuno.",
        "-Porque el alcohol es insulina|El alcohol no es una hormona.",
        "-Porque aumenta el glucógeno|No es el mecanismo.",
        "-No puede producirla|La hipoglucemia es frecuente."),
    ]),

    "fp-molecular": s("harrison-alc", [
      cad("A", "Neurobiología de la dependencia", "Refuerzo|Dopamina y endorfinas|Placer.", "Adaptación|Cambian los receptores GABA y glutamato|Tolerancia.", "Dependencia|Malestar sin alcohol|Abstinencia.", "Control|Corteza prefrontal debilitada|Pérdida de control.", "Recaída|Señales asociadas disparan el deseo|Consumo."),
      q("C", "ralc-fpm-1", "fisiopatologia", 3, "¿Qué es la tolerancia?", "La necesidad de más alcohol para lograr el mismo efecto, por adaptación del cerebro y del hígado.",
        "+Necesitar más para el mismo efecto|Por adaptación del cerebro y del hígado.",
        "-No tolerar el alcohol nunca|Eso es intolerancia, no tolerancia.",
        "-La alergia al alcohol|La alergia es otro fenómeno.",
        "-La resaca|No es la tolerancia."),
    ]),

    "fp-sistemica": s("harrison-alc", [
      cad("A", "Daño de órganos", "Hígado|Esteatosis, hepatitis, cirrosis|Hipertensión portal.", "Páncreas|Pancreatitis aguda y crónica|Diabetes y malabsorción.", "Corazón|Hipertensión, arritmias, miocardiopatía|Insuficiencia cardíaca.", "Sistema nervioso|Wernicke, Korsakoff, neuropatía|Déficit cognitivo.", "Cáncer|Boca, esófago, hígado, mama, colon|Aun con poco consumo."),
      q("B", "ralc-fps-1", "integracion", 2, "¿Qué cáncer se asocia al alcohol incluso con consumos moderados?", "El cáncer de mama, además de los de boca, esófago, hígado y colon.",
        "+El cáncer de mama|Además de boca, esófago, hígado y colon.",
        "-Ninguno|Se asocia a varios cánceres.",
        "-Solo el de piel|No es lo característico.",
        "-Solo el de hueso|No es lo característico."),
    ]),

    "anatomia-patologica": s("harrison-alc", [
      t("A", "Hígado graso, hepatitis alcohólica y cirrosis micronodular; pancreatitis crónica con calcificaciones; miocardiopatía dilatada; atrofia cerebelosa; lesiones hemorrágicas en los tubérculos mamilares en el Wernicke; varices esofágicas; desgarros de Mallory-Weiss por vómitos."),
      q("B", "ralc-ap-1", "clinica", 2, "¿Qué lesión produce sangrado digestivo tras vómitos intensos en un consumo excesivo?", "Un desgarro de Mallory-Weiss en la unión esófago-gástrica.",
        "+Un desgarro de Mallory-Weiss|En la unión esófago-gástrica.",
        "-Una hemorroide|No sangra por vómitos.",
        "-Una caries|No tiene relación.",
        "-Una apendicitis|No produce sangrado digestivo alto."),
    ]),

    manifestaciones: s("harrison-alc", [
      t("A", "Intoxicación: desinhibición, habla arrastrada, incoordinación, alteración del juicio, vómitos, somnolencia, coma. Abstinencia: temblor, sudoración, taquicardia, hipertensión, ansiedad, insomnio, alucinaciones, convulsiones, delirium tremens. Consumo crónico: problemas familiares y laborales, gastritis, hipertensión, insomnio, depresión, traumatismos repetidos."),
      q("A", "ralc-man-1", "clinica", 1, "¿Cuándo aparece el delirium tremens?", "Entre el segundo y el cuarto día después del último trago.",
        "+Entre el segundo y el cuarto día|Después del último trago.",
        "-A los cinco minutos|Es demasiado pronto.",
        "-Un año después|Es demasiado tarde.",
        "-Nunca|Puede aparecer."),
    ]),

    semiologia: s("harrison-alc", [
      t("A", "Signos de hepatopatía (arañas vasculares, eritema palmar, ginecomastia, ictericia, ascitis), hepatomegalia, temblor, signos de desnutrición, neuropatía periférica, ataxia, nistagmo, alteración del estado mental, lesiones por caídas. En la intoxicación, evaluar la respiración, la glucemia, la temperatura y descartar un traumatismo de cráneo."),
      q("A", "ralc-sem-1", "clinica", 1, "¿Qué hallazgos oculares y de la marcha sugieren una encefalopatía de Wernicke?", "El nistagmo u oftalmoplejía y la ataxia.",
        "+Nistagmo u oftalmoplejía y ataxia|Junto con confusión.",
        "-Conjuntivitis y marcha normal|No sugieren Wernicke.",
        "-Miopía y marcha rápida|No sugieren Wernicke.",
        "-Ninguno|Hay signos típicos."),
    ]),

    diagnostico: s("nice-alc mhgap-alc", [
      cad("A", "Abordaje", "Preguntar|AUDIT en todas las consultas|Tragos estándar.", "Clasificar|Riesgo, perjudicial o trastorno|Criterios.", "Evaluar|Daño de órganos, salud mental, otros consumos|Laboratorio.", "Intervenir|Breve, tratamiento o derivación|Según el patrón.", "Seguir|Metas y recaídas|Sin juzgar."),
      q("B", "ralc-dx-1", "diagnostico", 2, "¿Para qué sirve el AUDIT?", "Para detectar el consumo de riesgo, perjudicial y la posible dependencia.",
        "+Para detectar consumo de riesgo y dependencia|Es un cuestionario validado.",
        "-Para medir la glucemia|No es su función.",
        "-Para diagnosticar cirrosis|No es su función.",
        "-Para calcular la dosis de insulina|No es su función."),
    ]),

    criterios: s("dsm-alc", [
      t("A", "El trastorno por consumo de alcohol se diagnostica con al menos dos de once criterios en doce meses: pérdida de control, deseo de reducir sin éxito, mucho tiempo dedicado, deseo intenso, incumplimiento de obligaciones, problemas sociales, abandono de actividades, consumo en situaciones peligrosas, persistencia a pesar del daño, tolerancia y abstinencia. Dos a tres es leve, cuatro a cinco moderado y seis o más grave."),
      q("B", "ralc-cri-1", "diagnostico", 2, "¿Cuántos criterios hacen falta para diagnosticar un trastorno por consumo?", "Al menos dos criterios en doce meses; dos a tres es leve.",
        "+Al menos dos en doce meses|Dos a tres es leve.",
        "-Ninguno|Se necesitan criterios.",
        "-Todos los once|No es necesario.",
        "-Solo la tolerancia|No alcanza un solo criterio."),
    ], ["Criterios según la edición vigente del manual."]),

    laboratorio: s("harrison-alc", [
      t("A", "Volumen corpuscular medio aumentado, gamma glutamil transferasa elevada, transaminasas con AST mayor que ALT, triglicéridos y ácido úrico altos, plaquetas bajas, alteraciones del magnesio, el fosfato y el potasio. En la intoxicación: alcoholemia, glucemia, gases, osmolaridad. Ninguno sirve solo para diagnosticar el trastorno."),
      q("B", "ralc-lab-1", "diagnostico", 2, "¿Qué patrón de transaminasas sugiere daño hepático por alcohol?", "La AST mayor que la ALT, a menudo el doble.",
        "+AST mayor que ALT, a menudo el doble|Junto con GGT alta.",
        "-ALT mucho mayor que AST|Es más típico de hepatitis viral.",
        "-Transaminasas siempre normales|Suelen alterarse.",
        "-No se miden|Se miden y orientan el daño."),
    ]),

    imagenes: s("harrison-alc", [
      t("A", "La ecografía muestra hígado graso, signos de cirrosis y de hipertensión portal. La tomografía de cerebro se pide ante traumatismo, foco neurológico o confusión no explicada, porque los hematomas subdurales son frecuentes. La endoscopia busca varices y lesiones de la mucosa."),
      q("B", "ralc-img-1", "diagnostico", 2, "¿Por qué se tiene un umbral bajo para pedir tomografía de cerebro en una persona intoxicada que se cayó?", "Porque los hematomas subdurales son frecuentes y la intoxicación puede ocultarlos.",
        "+Porque la intoxicación oculta un hematoma|Son frecuentes en caídas.",
        "-Porque el alcohol se ve en la tomografía|No es el motivo.",
        "-No hace falta nunca|A veces es necesaria.",
        "-Para medir la alcoholemia|No mide el alcohol."),
    ]),

    diferenciales: s("harrison-alc", [
      t("A", "Ante una persona confusa con olor a alcohol: hipoglucemia, traumatismo de cráneo, intoxicación por otras sustancias (metanol, benzodiacepinas, opioides), encefalopatía hepática, Wernicke, infección del sistema nervioso, estado posconvulsivo, ACV. El olor a alcohol no explica todo."),
      q("B", "ralc-dif-1", "diferencial", 2, "¿Qué intoxicación grave puede confundirse con una borrachera y dar ceguera?", "La intoxicación por metanol, que da acidosis grave y ceguera.",
        "+La intoxicación por metanol|Da acidosis grave y ceguera.",
        "-La intoxicación por agua|No da ceguera.",
        "-La intoxicación por sal|No es lo típico.",
        "-Ninguna|El metanol puede hacerlo."),
    ]),

    "tto-no-farmacologico": s("nice-alc mhgap-alc", [
      t("A", "Intervención breve en el consumo de riesgo. En el trastorno: entrevista motivacional, terapia cognitivo-conductual, grupos de ayuda mutua, abordaje familiar, tratamiento de los trastornos mentales asociados, reducción de daños. Para la abstinencia leve, manejo ambulatorio con seguimiento; grave o con riesgo, internación."),
      q("A", "ralc-tnf-1", "terapeutica", 1, "¿Qué es la entrevista motivacional?", "Una forma de conversación que ayuda a la persona a encontrar sus propias razones para cambiar, sin confrontar.",
        "+Ayudar a encontrar sus propias razones para cambiar|Sin confrontar.",
        "-Retar a la persona hasta que deje|Aumenta la resistencia.",
        "-Darle un sermón largo|El sermón no es eficaz.",
        "-Obligarla a internarse|No es la entrevista motivacional."),
    ]),

    "tto-farmacologico": s("nice-alc goodman-alc", [
      tab("A", "Fármacos (orientativo)", "Situación|Opción|Notas", [
        "Abstinencia|Benzodiacepinas|Guiadas por síntomas",
        "Prevención de Wernicke|Tiamina|Antes de la glucosa",
        "Reducir el consumo intenso|Naltrexona|No con opioides",
        "Mantener la abstinencia|Acamprosato|Ajustar al riñón",
        "Disuasión|Disulfiram|Solo con supervisión y consentimiento",
      ]),
      far("A", "benzodiacepinas"),
      far("A", "tiamina"),
      far("B", "naltrexona"),
      q("A", "ralc-tf-1", "terapeutica", 1, "¿Qué se da para tratar la abstinencia alcohólica?", "Benzodiacepinas guiadas por los síntomas, más tiamina.",
        "+Benzodiacepinas por síntomas más tiamina|Previenen convulsiones y delirium.",
        "-Más alcohol|No es un tratamiento.",
        "-Haloperidol solo|No previene las convulsiones.",
        "-Nada|Puede ser grave."),
      q("B", "ralc-tf-2", "terapeutica", 2, "¿Por qué la naltrexona no se da a quien usa opioides?", "Porque precipita una abstinencia de opioides y bloquea su efecto analgésico.",
        "+Precipita abstinencia y bloquea la analgesia|Es un antagonista opioide.",
        "-Porque potencia los opioides|Al contrario, los bloquea.",
        "-No hay problema|Hay una contraindicación.",
        "-Porque es un opioide|Es un antagonista."),
      q("C", "ralc-tf-3", "terapeutica", 3, "¿Qué benzodiacepina se prefiere en un paciente con insuficiencia hepática?", "Una de vida media corta sin metabolitos activos, como el lorazepam.",
        "+Una sin metabolitos activos como el lorazepam|Se acumula menos.",
        "-La de vida media más larga|Se acumula en el hígado dañado.",
        "-Ninguna|Se puede usar con elección cuidadosa.",
        "-Cualquiera en dosis máxima|Aumenta el riesgo."),
    ], ["Dosis y esquemas según la guía vigente."]),

    mecanismos: s("goodman-alc", [
      t("A", "Benzodiacepinas: potencian el GABA y reemplazan el efecto del alcohol. Tiamina: cofactor del metabolismo de la glucosa. Naltrexona: bloquea los receptores opioides de la recompensa. Acamprosato: modula el glutamato. Disulfiram: inhibe la aldehído deshidrogenasa y acumula acetaldehído, con rubor, náuseas y taquicardia al beber."),
      q("B", "ralc-mec-1", "terapeutica", 2, "¿Cómo actúa el disulfiram?", "Inhibe la aldehído deshidrogenasa y produce una reacción desagradable al beber.",
        "+Inhibe la aldehído deshidrogenasa|Produce una reacción desagradable al beber.",
        "-Estimula el placer del alcohol|No es su mecanismo.",
        "-Elimina el alcohol de la sangre|No es su mecanismo.",
        "-Es una vitamina|No es una vitamina."),
    ]),

    indicaciones: s("nice-alc", [
      t("A", "Intervención breve: consumo de riesgo o perjudicial. Tratamiento especializado: trastorno moderado o grave, comorbilidad psiquiátrica, fracaso previo. Internación para la abstinencia: antecedentes de convulsiones o delirium tremens, abstinencia grave, comorbilidades, falta de apoyo. Fármacos para prevenir recaídas: trastorno moderado o grave."),
      q("A", "ralc-ind-1", "terapeutica", 1, "¿Cuándo se interna a una persona para la abstinencia?", "Si tuvo convulsiones o delirium tremens, si la abstinencia es grave o no tiene apoyo.",
        "+Con convulsiones previas, abstinencia grave o sin apoyo|Por el riesgo de complicaciones.",
        "-Siempre, sin excepción|Muchas se manejan ambulatoriamente.",
        "-Nunca|A veces es necesario.",
        "-Solo si lo pide la familia|No es el criterio."),
    ]),

    adversos: s("goodman-alc", [
      t("A", "Benzodiacepinas: sedación, depresión respiratoria, caídas, potencial de abuso; no se usan a largo plazo. Naltrexona: náuseas, hepatotoxicidad en dosis altas. Acamprosato: diarrea, requiere ajuste renal. Disulfiram: hepatitis, neuropatía, reacción grave si se bebe."),
      q("B", "ralc-adv-1", "terapeutica", 2, "¿Por qué no se usan benzodiacepinas a largo plazo en el trastorno por consumo de alcohol?", "Porque tienen potencial de dependencia y potencian la depresión respiratoria si se mezclan con alcohol.",
        "+Por dependencia y depresión respiratoria con alcohol|Solo se usan en la abstinencia.",
        "-Porque son vitaminas|No son vitaminas sino sedantes.",
        "-Porque curan la adicción|No curan la adicción.",
        "-No tienen riesgos|Tienen riesgos importantes."),
    ]),

    "comp-agudas": s("harrison-alc", [
      t("A", "Intoxicación con coma, aspiración, hipotermia e hipoglucemia; traumatismos; convulsiones y delirium tremens en la abstinencia; Wernicke; pancreatitis aguda; hepatitis alcohólica; cetoacidosis alcohólica; arritmias como el corazón de fin de semana; síndrome de realimentación en personas desnutridas."),
      q("C", "ralc-ca-1", "clinica", 3, "¿Qué es la cetoacidosis alcohólica?", "Una acidosis por cuerpos cetónicos en personas con consumo intenso, ayuno y vómitos, con glucemia normal o baja.",
        "+Acidosis por cetonas con glucemia normal o baja|Tras consumo intenso y ayuno.",
        "-Una alergia al alcohol|Es un trastorno metabólico.",
        "-Una hiperglucemia diabética siempre|No requiere diabetes.",
        "-Una gastritis leve|Es una acidosis metabólica."),
    ]),

    "comp-cronicas": s("harrison-alc", [
      t("A", "Cirrosis, pancreatitis crónica, miocardiopatía, hipertensión, cánceres, síndrome de Korsakoff, demencia, neuropatía, depresión y suicidio, desnutrición, pérdida del trabajo y de vínculos, violencia familiar, síndrome alcohólico fetal en la descendencia."),
      q("B", "ralc-cc-1", "integracion", 2, "¿Qué trastorno mental se asocia con frecuencia al trastorno por consumo de alcohol?", "La depresión, con mayor riesgo de suicidio.",
        "+La depresión, con mayor riesgo de suicidio|Hay que evaluarlo siempre.",
        "-Ninguno|Se asocia a varios.",
        "-La miopía|No es un trastorno mental.",
        "-La gota|No es un trastorno mental."),
    ]),

    pronostico: s("nice-alc", [
      t("A", "Con tratamiento, muchas personas reducen o dejan el consumo; las recaídas son frecuentes y forman parte del proceso. La abstinencia mejora el hígado graso, la hepatitis y la presión arterial, y mejora la supervivencia en la cirrosis. El pronóstico empeora con el daño de órganos y los trastornos mentales no tratados."),
      q("A", "ralc-pro-1", "clinica", 1, "¿Las recaídas significan que el tratamiento fracasó?", "No: son frecuentes y forman parte del proceso de cambio.",
        "+No, son parte del proceso|Se retoma el plan sin juzgar.",
        "-Sí, siempre|Son parte del proceso.",
        "-Sí, no hay que seguir|Hay que seguir acompañando.",
        "-Las recaídas no existen|Son frecuentes."),
    ]),

    prevencion: s("oms-alc ley-alc", [
      t("A", "Políticas eficaces: aumentar los impuestos, limitar la disponibilidad y los horarios de venta, prohibir la venta a menores, restringir la publicidad, controles de alcoholemia y tolerancia cero al volante. Intervención breve en el primer nivel. En el embarazo, no consumir nada."),
      q("A", "ralc-pre-1", "integracion", 1, "¿Qué política es eficaz para reducir el consumo de alcohol?", "Aumentar los impuestos y limitar la disponibilidad y la publicidad.",
        "+Aumentar impuestos y limitar disponibilidad|Son medidas eficaces.",
        "-Bajar los precios|Aumenta el consumo.",
        "-Más publicidad|Aumenta el consumo.",
        "-Vender a menores|Está prohibido."),
    ]),

    seguimiento: s("nice-alc", [
      t("A", "Controles periódicos de la meta acordada, del consumo con el AUDIT, del estado de ánimo, del daño de órganos y de los fármacos. Atención a las recaídas sin juzgar. Apoyo a la familia. Vacunas contra hepatitis A y B y neumococo en personas con daño hepático."),
      q("B", "ralc-seg-1", "clinica", 2, "¿Qué hacés si una persona en tratamiento recae?", "Retomo el plan sin juzgar, reviso los desencadenantes y ajusto el tratamiento.",
        "+Retomar el plan sin juzgar|Revisando desencadenantes.",
        "-Darle el alta por incumplidora|No es la conducta.",
        "-Retarla|Aumenta la resistencia.",
        "-Nada|Hay que ajustar el tratamiento."),
    ]),

    comunitaria: s("ley-alc ley-sm-alc", [
      t("A", "La ley de lucha contra el alcoholismo regula la venta y la publicidad. La ley de tránsito establece la tolerancia cero de alcohol al volante. La ley de salud mental garantiza el abordaje de las adicciones en el sistema de salud con enfoque de derechos, sin discriminación, y prioriza la atención comunitaria."),
      q("A", "ralc-com-1", "integracion", 1, "¿Qué enfoque establece la ley de salud mental para las adicciones?", "Un abordaje en el sistema de salud con enfoque de derechos y atención comunitaria.",
        "+Enfoque de derechos y atención comunitaria|Sin discriminación.",
        "-El castigo penal|No es el enfoque de la ley.",
        "-El encierro sin plazo|No es el enfoque de la ley.",
        "-Ninguno|Establece un enfoque claro."),
    ], ["Alcances según las leyes vigentes."]),

    integracion: s("harrison-alc", [
      tab("A", "Alcohol en otras áreas", "Área|Qué hay que saber", [
        "Hepatología|Esteatosis, hepatitis, cirrosis",
        "Gastroenterología|Pancreatitis, gastritis, Mallory-Weiss",
        "Neurología|Wernicke, Korsakoff, convulsiones",
        "Obstetricia|Trastornos fetales por alcohol",
        "Trauma|Siniestros viales y violencias",
      ]),
      q("B", "ralc-int-1", "integracion", 2, "¿Por qué se pregunta por el alcohol a toda persona con pancreatitis aguda?", "Porque el alcohol es, junto con los cálculos biliares, una de las causas principales.",
        "+Porque es una de las causas principales|Junto con los cálculos biliares.",
        "-Porque no tiene relación|Sí tiene relación.",
        "-Por curiosidad|Tiene un motivo clínico.",
        "-Para elegir la dieta|No es el motivo principal."),
    ]),

    casos: s("nice-alc mhgap-alc", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Nicolás, 42 años, consulta por acidez; toma vino todas las noches y más los fines de semana. ¿Qué hacés?", "Aplico el AUDIT, cuantifico en tragos, hago una intervención breve motivacional, acordamos una meta, evalúo daño hepático y hago seguimiento."),
      trib("B", "Caso 2 (ficticio). Raúl, 55 años, internado por fractura, al segundo día tiene temblor, sudoración y alucinaciones. ¿Qué hacés?", "Trato la abstinencia con benzodiacepinas guiadas por síntomas, tiamina antes de la glucosa, corrijo electrolitos, monitoreo el delirium tremens y planifico el tratamiento del trastorno."),
      trib("C", "Caso 3 (ficticio). Valentina, 16 años, llega somnolienta tras una fiesta, vomitó y está fría. ¿Qué hacés?", "Posición de costado y vía aérea, glucemia, temperatura y abrigo, busco traumatismos y otras sustancias, vigilo hasta que mejore y después hablo con ella y su familia."),
    ]),

    preguntas: s("goodman-alc harrison-alc", [
      trib("B", "¿Por qué el café no baja la borrachera?", "Porque el hígado elimina el alcohol a ritmo constante y el café no lo acelera."),
      trib("B", "¿Por qué se da tiamina antes de la glucosa?", "Porque la glucosa sin tiamina puede precipitar una encefalopatía de Wernicke."),
      trib("C", "¿Por qué el alcohol eleva el volumen corpuscular medio?", "Por toxicidad directa sobre la médula y déficit de folato."),
      trib("C", "¿Por qué la abstinencia puede ser mortal?", "Por las convulsiones, el delirium tremens y la inestabilidad autonómica."),
    ]),

    bibliografia: s("oms-alc mhgap-alc nice-alc dsm-alc harrison-alc goodman-alc ley-alc ley-sm-alc", [
      t("A", "El contenido sigue los documentos de la OMS sobre alcohol, la guía mhGAP, la guía de NICE sobre trastornos por consumo de alcohol, los criterios del manual de psiquiatría, las leyes nacionales y los tratados de medicina interna y farmacología. Las dosis se cotejan con la edición vigente."),
    ]),
  },
};
