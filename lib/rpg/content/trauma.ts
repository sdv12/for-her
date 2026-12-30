import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de politraumatismo. Umbrales, dosis y protocolos de transfusión en "verificar".
 */

export const FARMACOS_TRAUMA: Record<string, Farmaco> = {
  "acido-tranexamico": {
    id: "acido-tranexamico",
    nombre: "Ácido tranexámico",
    grupo: "Antifibrinolíticos",
    diana: "Sitios de unión a la lisina del plasminógeno.",
    mecanismo: "Es un análogo de la lisina que bloquea los sitios donde el plasminógeno y la plasmina se unen a la fibrina. Así impide que la plasmina disuelva el coágulo ya formado y estabiliza la hemostasia en una hemorragia activa con hiperfibrinólisis.",
    efectos: "Reduce la mortalidad por hemorragia en el trauma grave y en la hemorragia posparto cuando se da temprano; reduce el sangrado quirúrgico.",
    indicaciones: "Trauma con hemorragia significativa o riesgo de ella, dentro de las primeras horas; hemorragia posparto; cirugías con sangrado esperado; sangrados de mucosas en trastornos de la coagulación.",
    contraindicaciones: "Trombosis activa, antecedente de tromboembolismo reciente según el balance, hemorragia subaracnoidea; se ajusta en la insuficiencia renal. Después de cierto plazo desde el trauma pierde beneficio.",
    adversos: "Náuseas, mareos, hipotensión si se infunde rápido; convulsiones con dosis altas; riesgo teórico de trombosis.",
    interacciones: "Con concentrados de factores procoagulantes o anticonceptivos con estrógenos aumenta el riesgo trombótico.",
    eleccion: "Se elige en el trauma con sangrado porque reduce la mortalidad a bajo costo si se da en las primeras horas; después pierde el beneficio.",
    fuentes: ["goodman", "atls"],
    verificar: ["Dosis, ventana de tiempo e indicaciones según la guía vigente."],
  },
};

export const TRAUMA_ORAL: PreguntaOral[] = [
  oral("rtra-or-abcde", 1, "diagnostico", "¿Cómo hace la evaluación primaria de un politraumatizado?",
    "Sigo el orden XABCDE. Primero controlo la hemorragia externa exanguinante. Después la vía aérea con control de la columna cervical, la respiración y ventilación, la circulación con control de la hemorragia, el déficit neurológico con la escala de Glasgow y las pupilas, y la exposición con control de la temperatura. Trato cada problema en cuanto lo encuentro, antes de pasar al siguiente, y reevalúo a menudo.",
    "rtra-or-shock",
    "Primero la hemorragia exanguinante|hemorragia externa exanguinante|¿Qué es lo primero?|Controlar la hemorragia externa exanguinante.",
    "Vía aérea con control cervical|via aerea;columna cervical|¿Qué viene después?|La vía aérea con control de la columna cervical.",
    "Respiración, circulación, déficit neurológico y exposición|glasgow;exposicion|¿Qué sigue después?|Respiración, circulación, déficit neurológico con Glasgow y exposición.",
    "Tratar cada problema al encontrarlo|trato cada problema|¿Cuándo tratás lo que encontrás?|En cuanto lo encuentro, antes de pasar al siguiente paso."),
  oral("rtra-or-shock", 2, "fp-sistemica", "¿Cuál es la causa más frecuente de shock en el trauma y cómo la maneja?",
    "La hemorragia. Busco el sangrado en cinco lugares: el exterior, el tórax, el abdomen, la pelvis y los huesos largos. Coloco dos accesos venosos gruesos, doy poco cristaloide y paso temprano a sangre y hemoderivados en proporción equilibrada. Uso ácido tranexámico en las primeras horas. Tolero una presión algo baja hasta controlar el sangrado, salvo en el traumatismo de cráneo. El tratamiento definitivo es parar el sangrado: cirugía, embolización o fijación de la pelvis.",
    null,
    "La hemorragia es la causa más frecuente|hemorragia|¿Cuál es la causa más frecuente?|La hemorragia, causa principal de shock.",
    "Cinco lugares de sangrado|torax;pelvis|¿Dónde buscás el sangrado?|En el exterior, el tórax, el abdomen, la pelvis y los huesos largos.",
    "Sangre temprana y ácido tranexámico|hemoderivados;acido tranexamico|¿Qué reponés?|Poco cristaloide, sangre temprana y ácido tranexámico.",
    "Parar el sangrado es el tratamiento definitivo|parar el sangrado|¿Cuál es el tratamiento definitivo?|Parar el sangrado con cirugía, embolización o fijación de la pelvis."),
  oral("rtra-or-torax", 2, "comp-agudas", "¿Qué lesiones torácicas amenazan la vida en la evaluación primaria?",
    "El neumotórax a tensión, con disnea, hipotensión, ingurgitación yugular y ausencia de murmullo de un lado: se descomprime de inmediato con aguja o toracostomía, sin esperar radiografía. El neumotórax abierto, que se cubre con un apósito. El hemotórax masivo, que necesita tubo de drenaje y a veces cirugía. El taponamiento cardíaco, con hipotensión, yugulares ingurgitadas y ruidos apagados. Y el tórax inestable con contusión pulmonar.",
    null,
    "Neumotórax a tensión: descompresión inmediata|neumotorax a tension;descomprime|¿Qué hacés ante un neumotórax a tensión?|Lo descomprimo de inmediato, sin esperar la radiografía.",
    "Hemotórax masivo con tubo de drenaje|hemotorax masivo|¿Qué otra lesión sangra en el tórax?|El hemotórax masivo, que necesita tubo de drenaje.",
    "Taponamiento cardíaco|taponamiento cardiaco|¿Qué lesión da ruidos apagados e hipotensión?|El taponamiento cardíaco, con yugulares ingurgitadas.",
    "Tórax inestable con contusión pulmonar|torax inestable|¿Y la lesión de la pared?|El tórax inestable con contusión pulmonar."),
  oral("rtra-or-triada", 3, "fp-molecular", "¿Qué es la tríada letal del trauma?",
    "Es la combinación de hipotermia, acidosis y coagulopatía, que se potencian entre sí. La hipotermia enlentece las enzimas de la coagulación; la acidosis por hipoperfusión también las inhibe; y la coagulopatía aumenta el sangrado, que empeora el shock. Además la dilución por mucho cristaloide agrava la coagulopatía. Se previene abrigando al paciente, calentando los fluidos, controlando rápido el sangrado y usando sangre en proporción equilibrada.",
    null,
    "Hipotermia, acidosis y coagulopatía|hipotermia;acidosis;coagulopatia|¿Qué componentes tiene?|Hipotermia, acidosis y coagulopatía.",
    "Se potencian entre sí|potencian|¿Cómo se relacionan?|Se potencian entre sí y empeoran el sangrado.",
    "La dilución por cristaloide agrava|dilucion|¿Qué agrava la coagulopatía?|La dilución por mucho cristaloide.",
    "Abrigar y calentar fluidos|abrigando;calentando|¿Cómo se previene?|Abrigando, calentando fluidos y controlando rápido el sangrado."),
  oral("rtra-or-fast", 2, "imagenes", "¿Para qué sirve la ecografía FAST en el trauma?",
    "Es una ecografía rápida al lado de la cama que busca líquido libre, que en el trauma suele ser sangre, en el pericardio, el espacio hepatorrenal, el esplenorrenal y la pelvis; la versión extendida busca también neumotórax. En un paciente inestable con FAST positiva, el sangrado abdominal es la causa probable y va a cirugía. En el estable, se completa con tomografía. Una FAST negativa no descarta lesiones de órganos sólidos ni del retroperitoneo.",
    null,
    "Busca líquido libre|liquido libre|¿Qué busca?|Líquido libre, que en el trauma suele ser sangre.",
    "Pericardio, hepatorrenal, esplenorrenal y pelvis|pericardio;hepatorrenal|¿Dónde mira?|En el pericardio, el espacio hepatorrenal, el esplenorrenal y la pelvis.",
    "Inestable con FAST positiva va a cirugía|inestable;cirugia|¿Qué hacés si es positiva en un inestable?|Lo llevo a cirugía para controlar el sangrado.",
    "Negativa no descarta|no descarta|¿Una FAST negativa descarta lesiones?|No descarta lesiones de órganos sólidos ni del retroperitoneo."),
  oral("rtra-or-columna", 2, "tto-no-farmacologico", "¿Cómo maneja la columna cervical en el politraumatizado?",
    "Asumo que hay lesión cervical en todo paciente con un mecanismo importante, alteración de la conciencia, dolor de cuello o déficit neurológico. Mantengo la restricción del movimiento de la columna con collar y alineación mientras evalúo. Uso reglas clínicas validadas para decidir si hacen falta imágenes en pacientes alertas sin intoxicación. Si hace falta, pido tomografía. La vía aérea siempre tiene prioridad y se maneja con estabilización manual.",
    null,
    "Asumir lesión con mecanismo importante|asumo;mecanismo importante|¿Cuándo asumís lesión cervical?|Con mecanismo importante, alteración de conciencia, dolor o déficit.",
    "Restricción del movimiento con collar|restriccion del movimiento;collar|¿Cómo la protegés?|Con restricción del movimiento con collar y alineación.",
    "Reglas clínicas validadas|reglas clinicas|¿Cómo decidís las imágenes?|Con reglas clínicas validadas en pacientes alertas.",
    "La vía aérea tiene prioridad|via aerea siempre tiene prioridad|¿Qué pasa si hay que manejar la vía aérea?|La vía aérea tiene prioridad, con estabilización manual."),
  oral("rtra-or-especiales", 3, "integracion", "¿Qué tiene de particular el trauma en la embarazada?",
    "Lo primero es reanimar a la madre, porque es la mejor forma de salvar al feto. Después de la mitad del embarazo la coloco con el útero desplazado hacia la izquierda para que no comprima la vena cava. La embarazada puede perder bastante sangre antes de mostrar signos de shock, por su aumento de volemia, y el feto sufre antes. Evalúo el bienestar fetal y busco desprendimiento de placenta, y doy inmunoglobulina anti-D si es Rh negativa.",
    null,
    "Reanimar primero a la madre|reanimar a la madre|¿A quién priorizás?|A la madre, que es la mejor forma de salvar al feto.",
    "Desplazar el útero a la izquierda|desplazado hacia la izquierda;vena cava|¿Cómo la acostás?|Con el útero desplazado a la izquierda para liberar la vena cava.",
    "Shock tardío con sufrimiento fetal temprano|feto sufre antes|¿Por qué el shock engaña?|Porque pierde mucha sangre antes de mostrar shock y el feto sufre antes.",
    "Desprendimiento de placenta y anti-D|desprendimiento de placenta;anti-d|¿Qué más buscás e indicás?|Desprendimiento de placenta e inmunoglobulina anti-D si es Rh negativa."),
];

export const TRAUMA_EXPEDIENTE: ExpedienteManual = {
  id: "trauma",
  campaign: "trauma",
  resumen:
    "Paciente con lesiones en dos o más regiones, o una lesión que pone en riesgo la vida, después de un traumatismo. Se atiende con un orden fijo: evaluación primaria XABCDE, tratando cada problema al encontrarlo, y después una evaluación secundaria completa. La hemorragia es la causa principal de muerte evitable. Se maneja con control del sangrado, sangre temprana y ácido tranexámico, evitando la tríada letal.",
  relacionados: ["traumatismo-craneo", "fracturas", "quemaduras", "abdomen", "sepsis"],
  oral: TRAUMA_ORAL,
  secciones: {
    definicion: s("atls phtls", [
      t("A", "El politraumatismo es el conjunto de lesiones en dos o más regiones del cuerpo, o una lesión única, que pone en riesgo la vida o la función, producidas por un mecanismo traumático. Lo que define el abordaje no es el número de lesiones sino su gravedad: por eso se usa un método sistemático para no pasar por alto las que matan primero."),
      q("A", "rtra-def-1", "conocimiento", 1, "¿Qué define el abordaje del politraumatizado?", "La gravedad de las lesiones, que se ordena con un método sistemático para tratar primero lo que mata primero.",
        "+La gravedad, con un método sistemático|Se trata primero lo que mata primero.",
        "-El número de fracturas|No define el abordaje.",
        "-La herida más visible|Puede distraer de lo grave.",
        "-La edad del paciente sola|No define el abordaje."),
    ]),

    clasificacion: s("atls sabiston-trauma", [
      tab("A", "Mecanismos", "Tipo|Ejemplos|Qué buscar", [
        "Cerrado|Choques, caídas, aplastamiento|Lesiones de órganos sólidos, pelvis, tórax",
        "Penetrante|Arma blanca, arma de fuego|Trayectoria, lesiones vasculares y viscerales",
        "Explosión|Onda expansiva y esquirlas|Lesiones combinadas, oído, pulmón",
        "Térmico|Quemaduras|Vía aérea y reposición de líquidos",
      ]),
      q("B", "rtra-cla-1", "clinica", 2, "¿Por qué importa conocer el mecanismo del trauma?", "Porque predice las lesiones probables y orienta la búsqueda, aun cuando el paciente parece estar bien.",
        "+Porque predice las lesiones probables|Orienta la búsqueda.",
        "-Porque define el seguro médico|No es el objetivo clínico.",
        "-No importa|Orienta la búsqueda.",
        "-Solo importa en los niños|Importa en todas las edades."),
    ]),

    epidemiologia: s("atls msal-vacunas-asplenia", [
      t("A", "El trauma es una de las principales causas de muerte en personas jóvenes. Los siniestros viales, las caídas y la violencia son los mecanismos principales. La muerte por trauma tiene picos: inmediata (lesiones no compatibles con la vida), en las primeras horas (hemorragias, lesiones de vía aérea y tórax, donde la atención inicial es decisiva) y tardía (sepsis y falla de órganos)."),
      q("A", "rtra-epi-1", "integracion", 1, "¿En qué momento la atención inicial salva más vidas en el trauma?", "En las primeras horas, cuando las muertes se deben sobre todo a hemorragias y lesiones de vía aérea y tórax tratables.",
        "+En las primeras horas|Las muertes por hemorragia son tratables.",
        "-Semanas después|Ya pasó el pico evitable principal.",
        "-Nunca cambia nada|La atención inicial salva vidas.",
        "-Solo en la escena|También en el hospital."),
    ]),

    etiologia: s("phtls sabiston-trauma", [
      t("A", "Siniestros viales (autos, motos, peatones, ciclistas), caídas de altura y de la propia altura en adultos mayores, agresiones con armas, accidentes laborales y deportivos. El alcohol y otras drogas, la velocidad, la falta de casco y cinturón y la violencia son determinantes principales."),
      q("A", "rtra-eti-1", "integracion", 1, "¿Qué causa de trauma grave es muy frecuente en adultos mayores?", "Las caídas, incluso desde la propia altura, sobre todo con anticoagulantes.",
        "+Las caídas, incluso desde su altura|Más graves con anticoagulantes.",
        "-Las heridas de arma de fuego|Son más frecuentes en jóvenes.",
        "-Las quemaduras eléctricas|No son las más frecuentes.",
        "-Las mordeduras de perro|No son la causa principal de trauma grave."),
    ]),

    factores: s("phtls atls", [
      t("A", "Factores de mayor gravedad: alta velocidad, eyección del vehículo, muerte de otro ocupante, caídas de más de varios metros, peatón atropellado, motociclista, edad extrema, anticoagulación, embarazo, comorbilidades. Factores de riesgo del evento: alcohol, drogas, no usar casco ni cinturón, violencia."),
      q("B", "rtra-fac-1", "clinica", 2, "¿Por qué un adulto mayor anticoagulado con un golpe leve en la cabeza necesita estudio?", "Porque tiene mucho mayor riesgo de hemorragia intracraneal aunque el mecanismo parezca leve.",
        "+Por el riesgo de hemorragia intracraneal|Aunque el mecanismo parezca leve.",
        "-Porque los anticoagulantes curan los golpes|Aumentan el riesgo de sangrado.",
        "-No necesita estudio|Tiene riesgo alto.",
        "-Solo si tiene fiebre|La fiebre no es el criterio."),
    ]),

    anatomia: s("latarjet-trauma", [
      t("A", "La pelvis forma un anillo con mucha irrigación: una fractura inestable puede sangrar litros al retroperitoneo. El bazo y el hígado son los órganos sólidos más lesionados en el trauma cerrado de abdomen. El mediastino contiene la aorta, que puede romperse en desaceleraciones. Las costillas bajas protegen el hígado y el bazo: sus fracturas orientan a lesión de esos órganos."),
      corr("B", "Anillo pelviano", "Estable, con plexos venosos abundantes", "Fractura inestable con apertura del anillo", "Hemorragia retroperitoneal masiva y shock"),
      q("B", "rtra-ana-1", "fisiopatologia", 2, "¿Por qué se cierra la pelvis con una faja en una fractura inestable?", "Para reducir el volumen pelviano y comprimir los vasos que sangran, sobre todo los plexos venosos.",
        "+Para reducir el volumen y comprimir el sangrado|Sobre todo los plexos venosos.",
        "-Para que no duela la piel|No es el objetivo principal.",
        "-Para fijar la columna lumbar|No es el objetivo.",
        "-No se usa nunca|Es una medida inicial clave."),
    ]),

    histologia: s("guyton-trauma", [
      t("A", "En el shock hemorrágico las células pasan a metabolismo anaerobio, con producción de lactato, falla de las bombas de membrana y edema celular. El endotelio se daña (glucocáliz), lo que contribuye a la coagulopatía y a la fuga capilar. La reperfusión libera radicales libres que agravan el daño de los órganos."),
      q("C", "rtra-his-1", "fisiopatologia", 3, "¿Por qué el lactato sirve para seguir la reanimación en el trauma?", "Porque refleja el metabolismo anaerobio por hipoperfusión; su descenso indica que mejora la perfusión.",
        "+Porque refleja la hipoperfusión|Su descenso indica mejoría.",
        "-Porque mide la hemoglobina|No la mide.",
        "-Porque indica infección siempre|No es su significado aquí.",
        "-No sirve|Es un marcador útil."),
    ]),

    fisiologia: s("guyton-trauma atls", [
      t("A", "Ante la pérdida de sangre el cuerpo compensa con taquicardia, vasoconstricción y redistribución del flujo. La presión arterial puede mantenerse hasta perder una parte importante de la volemia: la hipotensión es un signo tardío. Los jóvenes compensan muy bien y se descompensan de golpe; los adultos mayores y los que toman betabloqueantes pueden no tener taquicardia."),
      q("B", "rtra-fis-1", "clinica", 2, "¿Por qué una presión normal no descarta un shock hemorrágico en un joven?", "Porque compensa con taquicardia y vasoconstricción: la hipotensión aparece tarde, cuando ya perdió mucha sangre.",
        "+Porque compensa y la hipotensión es tardía|Aparece cuando ya perdió mucha sangre.",
        "-Porque los jóvenes no sangran|Sí sangran.",
        "-Porque la presión siempre baja primero|Es un signo tardío.",
        "-Sí lo descarta|No lo descarta."),
    ]),

    bioquimica: s("guyton-trauma", [
      t("A", "La coagulopatía del trauma se debe a la pérdida y el consumo de factores, la activación de la proteína C por hipoperfusión, la hiperfibrinólisis, la dilución por cristaloides, la hipotermia y la acidosis. El calcio ionizado baja con las transfusiones masivas por el citrato y es necesario para la coagulación."),
      q("B", "rtra-bio-1", "terapeutica", 2, "¿Por qué hay que controlar el calcio en una transfusión masiva?", "Porque el citrato de los hemoderivados se une al calcio y lo baja, y el calcio es necesario para la coagulación y la contractilidad cardíaca.",
        "+Porque el citrato baja el calcio|Necesario para la coagulación y el corazón.",
        "-Porque la sangre tiene mucho calcio|Es al revés.",
        "-No hace falta controlarlo|Baja con frecuencia.",
        "-Porque el calcio sube siempre|Tiende a bajar."),
    ]),

    "fp-molecular": s("atls guyton-trauma", [
      cad("A", "La tríada letal", "Hemorragia|Pérdida de sangre y de factores|Shock.", "Hipoperfusión|Metabolismo anaerobio|Acidosis.", "Exposición y fluidos fríos|Pérdida de calor|Hipotermia.", "Coagulopatía|Enzimas lentas, dilución, fibrinólisis|Más sangrado.", "Círculo vicioso|Cada componente empeora a los otros|Muerte si no se corta."),
      q("B", "rtra-fpm-1", "terapeutica", 2, "¿Por qué se limita la cantidad de cristaloides en el shock hemorrágico?", "Porque diluyen los factores de coagulación, enfrían y agravan la coagulopatía; se prefiere sangre temprana.",
        "+Porque diluyen los factores y agravan la coagulopatía|Se prefiere sangre temprana.",
        "-Porque son demasiado caros|No es el motivo.",
        "-Porque producen hipertensión siempre|No es el motivo.",
        "-No se limitan|Se limitan por la coagulopatía."),
    ]),

    "fp-sistemica": s("atls", [
      tab("A", "Clases de shock hemorrágico (orientativo)", "Clase|Pérdida|Clínica", [
        "I|Pequeña|Signos casi normales",
        "II|Moderada|Taquicardia, presión de pulso estrecha",
        "III|Importante|Hipotensión, taquicardia marcada, confusión",
        "IV|Masiva|Hipotensión grave, pulsos débiles, letargo",
      ], "La hipotensión aparece en las clases avanzadas: no hay que esperarla para actuar."),
      q("B", "rtra-fps-1", "clinica", 2, "¿Qué signo aparece temprano en el shock hemorrágico, antes de la hipotensión?", "La taquicardia con presión de pulso estrecha y vasoconstricción periférica.",
        "+La taquicardia con presión de pulso estrecha|Antes de la hipotensión.",
        "-La bradicardia|No es lo típico.",
        "-La fiebre alta|No es un signo temprano de shock.",
        "-La hipertensión|No es lo típico."),
    ], ["Porcentajes de cada clase según la edición vigente."]),

    "anatomia-patologica": s("sabiston-trauma", [
      t("A", "Lesiones de órganos sólidos (laceraciones y hematomas de bazo e hígado), rotura de víscera hueca, contusión pulmonar, rotura de aorta en el istmo por desaceleración, fracturas de pelvis con hematoma retroperitoneal, lesiones de la médula espinal, aplastamiento con rabdomiólisis."),
      q("C", "rtra-ap-1", "integracion", 3, "¿Dónde se rompe típicamente la aorta en una desaceleración brusca?", "En el istmo, después de la subclavia izquierda, donde la aorta pasa de móvil a fija.",
        "+En el istmo, después de la subclavia izquierda|Pasa de móvil a fija.",
        "-En la bifurcación ilíaca siempre|No es lo típico.",
        "-En la raíz aórtica siempre|No es lo más frecuente en sobrevivientes.",
        "-Nunca se rompe|Es una lesión conocida."),
    ]),

    manifestaciones: s("atls phtls", [
      t("A", "Shock (taquicardia, palidez, frialdad, confusión), dificultad respiratoria, asimetría del tórax, ingurgitación yugular, abdomen distendido o doloroso, inestabilidad pelviana, deformidades de miembros, déficit neurológico, alteración de la conciencia. Signos de alarma: hematoma en la pared abdominal por el cinturón, sangre en el meato urinario, equimosis perineal."),
      perla("B", "El paciente politraumatizado que se enfría, se acidifica y sangra está entrando en la tríada letal: hay que cortar el círculo, no solo reponer volumen."),
      q("A", "rtra-man-1", "clinica", 1, "¿Qué sugiere un hematoma lineal en el abdomen por el cinturón de seguridad?", "Lesión de víscera hueca, de mesenterio o de columna lumbar: hay que buscarlas activamente.",
        "+Lesión de víscera hueca o columna lumbar|Hay que buscarlas activamente.",
        "-Solo un moretón sin importancia|Puede asociarse a lesiones graves.",
        "-Una alergia al cinturón|No es una alergia.",
        "-Una quemadura solar|No es una quemadura."),
    ]),

    semiologia: s("atls", [
      t("A", "La evaluación secundaria se hace cuando el paciente está estabilizado: anamnesis breve (alergias, medicación, antecedentes, última comida, eventos), examen de la cabeza a los pies, incluida la espalda con rotación en bloque, tacto rectal según el caso, examen neurológico completo, pulsos distales. Reevaluación frecuente de la evaluación primaria."),
      q("B", "rtra-sem-1", "clinica", 2, "¿Cuándo se hace la evaluación secundaria?", "Cuando terminó la evaluación primaria y el paciente está estabilizado o con la reanimación en marcha.",
        "+Después de la primaria y con el paciente estabilizado|Nunca antes de la primaria.",
        "-Antes de evaluar la vía aérea|La primaria es prioritaria.",
        "-Solo al alta|Se hace en la atención inicial.",
        "-Nunca|Es parte del método."),
    ]),

    diagnostico: s("atls", [
      cad("A", "Atención inicial", "Preparación|Equipo, sangre, activación del código|Antes de que llegue.", "Primaria|XABCDE con tratamiento simultáneo|Reanimación.", "Complementos|Monitoreo, sonda, FAST, radiografías de tórax y pelvis|Sin demorar la reanimación.", "Secundaria|Examen completo e historia breve|Cuando está estable.", "Definitivo|Tomografía, cirugía o derivación|Según hallazgos."),
      q("A", "rtra-dx-1", "diagnostico", 1, "¿Qué radiografías complementan la evaluación primaria en el trauma cerrado grave?", "Tórax y pelvis, sin demorar la reanimación.",
        "+Tórax y pelvis|Sin demorar la reanimación.",
        "-Manos y pies|No son las prioritarias.",
        "-Senos paranasales|No son prioritarias.",
        "-Ninguna|Tórax y pelvis son útiles."),
    ]),

    criterios: s("atls phtls", [
      t("A", "Criterios de traslado a un centro de trauma: alteración fisiológica (Glasgow bajo, hipotensión, frecuencia respiratoria alterada), lesiones anatómicas graves (penetrantes en cabeza, cuello o torso, tórax inestable, fracturas de pelvis o de dos huesos largos, amputaciones), mecanismo de alto riesgo y condiciones especiales. Se usan reglas clínicas para decidir imágenes de columna en pacientes alertas."),
      q("B", "rtra-cri-1", "integracion", 2, "¿Qué hallazgo fisiológico justifica derivar a un centro de trauma?", "Una alteración fisiológica como hipotensión, Glasgow bajo o frecuencia respiratoria alterada.",
        "+Hipotensión, Glasgow bajo o respiración alterada|Son criterios fisiológicos.",
        "-Un raspón en la rodilla|No es un criterio.",
        "-Tener hambre|No es un criterio.",
        "-Un dolor leve de cabeza sin más|No alcanza por sí solo."),
    ], ["Criterios de derivación y umbrales según la edición vigente."]),

    laboratorio: s("atls", [
      t("A", "Grupo y factor con pruebas cruzadas, hemograma, coagulograma y, si está disponible, pruebas viscoelásticas, gases con lactato y exceso de bases, función renal, electrolitos y calcio ionizado, prueba de embarazo, alcoholemia y tóxicos según el caso, CK si hay aplastamiento."),
      q("B", "rtra-lab-1", "diagnostico", 2, "¿Por qué la hemoglobina inicial puede ser normal en un paciente que está sangrando?", "Porque se pierde sangre entera: la hemoglobina baja recién cuando hay dilución por fluidos o paso de líquido intersticial.",
        "+Porque se pierde sangre entera y la dilución es tardía|No refleja la pérdida aguda.",
        "-Porque la médula produce sangre en minutos|La médula tarda días en responder.",
        "-Porque el sangrado no existe|Puede estar sangrando.",
        "-Siempre baja de inmediato|Baja con retraso."),
    ]),

    imagenes: s("atls sabiston-trauma", [
      t("A", "FAST y FAST extendida al lado de la cama, radiografía de tórax y pelvis en la sala de reanimación, tomografía de cuerpo entero en el paciente estable con mecanismo grave, angiografía con embolización en sangrados pelvianos o de órganos sólidos. El paciente inestable no va a la tomografía: va a la sala de operaciones o de hemodinamia."),
      q("A", "rtra-img-1", "diagnostico", 1, "¿A dónde va un paciente politraumatizado inestable con FAST positiva?", "A la sala de operaciones para controlar el sangrado, no a la tomografía.",
        "+A la sala de operaciones|El inestable no va a la tomografía.",
        "-A la tomografía siempre|El inestable no se lleva a la tomografía.",
        "-A una sala de espera|Necesita control del sangrado.",
        "-A su casa|Está inestable."),
    ]),

    diferenciales: s("atls", [
      t("A", "Causas de shock en el trauma además de la hemorragia: neumotórax a tensión y taponamiento (obstructivo), shock neurogénico por lesión medular alta (hipotensión con bradicardia y piel caliente), contusión cardíaca, y causas médicas previas (infarto, hipoglucemia) que pudieron provocar el accidente."),
      q("B", "rtra-dif-1", "diferencial", 2, "Un politraumatizado está hipotenso con bradicardia y piel caliente. ¿Qué pensás?", "Un shock neurogénico por lesión medular alta, aunque siempre hay que descartar primero la hemorragia.",
        "+Shock neurogénico, sin olvidar la hemorragia|La hemorragia se descarta primero.",
        "-Un shock hemorrágico típico|Daría taquicardia y frialdad.",
        "-Una sepsis inmediata|No es lo esperable en minutos.",
        "-Una crisis hipertensiva|Está hipotenso."),
    ]),

    "tto-no-farmacologico": s("atls phtls", [
      t("A", "Control de la hemorragia externa con presión directa, vendaje compresivo o torniquete; restricción del movimiento de la columna; manejo de la vía aérea con estabilización cervical; oxígeno; descompresión del neumotórax a tensión; faja pelviana; dos accesos venosos gruesos o intraóseo; prevención de la hipotermia; sonda vesical y gástrica según el caso; cirugía de control de daños."),
      q("A", "rtra-tnf-1", "terapeutica", 1, "¿Qué hacés ante una hemorragia exanguinante de un miembro?", "Presión directa y, si no alcanza, un torniquete colocado por encima de la herida, anotando la hora.",
        "+Presión directa y torniquete si no alcanza|Anotando la hora de colocación.",
        "-Esperar a que se detenga sola|Puede morir desangrado.",
        "-Elevar el miembro y nada más|No alcanza en una hemorragia grave.",
        "-Dar agua por boca|No controla el sangrado."),
    ]),

    "tto-farmacologico": s("atls goodman", [
      tab("A", "Tratamiento (orientativo)", "Situación|Conducta|Notas", [
        "Shock hemorrágico|Sangre y hemoderivados en proporción equilibrada|Limitar cristaloides",
        "Sangrado en las primeras horas|Ácido tranexámico|Pierde beneficio si se demora",
        "Dolor|Analgesia titulada, incluidos opioides|Vigilar respiración",
        "Heridas|Profilaxis antitetánica y antibióticos según la herida|Fracturas expuestas",
        "Esplenectomía|Vacunas contra gérmenes capsulados|Según el calendario",
      ]),
      far("A", "acido-tranexamico"),
      far("A", "cristaloides"),
      far("B", "morfina"),
      q("A", "rtra-tf-1", "terapeutica", 1, "¿Cuándo hay que dar el ácido tranexámico en el trauma con sangrado?", "Lo antes posible, dentro de las primeras horas; después pierde el beneficio.",
        "+Lo antes posible, en las primeras horas|Después pierde el beneficio.",
        "-Al día siguiente|Ya no tiene beneficio.",
        "-Solo si el paciente está estable|Se da en el sangrado significativo.",
        "-Nunca|Reduce la mortalidad."),
      q("B", "rtra-tf-2", "terapeutica", 2, "¿Qué vacunas necesita un paciente al que se le sacó el bazo?", "Vacunas contra neumococo, meningococo y Haemophilus influenzae tipo b, por el riesgo de sepsis por gérmenes capsulados.",
        "+Neumococo, meningococo y Haemophilus|Por el riesgo de sepsis por capsulados.",
        "-Ninguna|Tiene riesgo de sepsis grave.",
        "-Solo antigripal|No alcanza.",
        "-Solo BCG|No es la indicada."),
    ], ["Esquemas de transfusión masiva y vacunas posesplenectomía según la guía vigente."]),

    mecanismos: s("goodman", [
      t("A", "Ácido tranexámico: bloquea la unión del plasminógeno a la fibrina e impide la fibrinólisis. Concentrados de glóbulos rojos: restituyen el transporte de oxígeno. Plasma: aporta factores de coagulación. Plaquetas: hemostasia primaria. Fibrinógeno y crioprecipitado: corrigen el fibrinógeno bajo. Calcio: necesario para la cascada de coagulación."),
      q("B", "rtra-mec-1", "terapeutica", 2, "¿Por qué el ácido tranexámico reduce el sangrado en el trauma?", "Porque impide la fibrinólisis, que en el trauma grave está aumentada y disuelve los coágulos.",
        "+Porque impide la fibrinólisis aumentada|Estabiliza los coágulos.",
        "-Porque aporta plaquetas|No aporta plaquetas.",
        "-Porque es un vasoconstrictor|No es su mecanismo.",
        "-Porque aumenta la presión|No es su mecanismo."),
    ]),

    indicaciones: s("atls", [
      t("A", "Intubación: vía aérea en riesgo, Glasgow muy bajo, hipoxemia que no mejora, quemaduras de vía aérea. Toracostomía: neumotórax y hemotórax. Cirugía urgente: inestabilidad con sangrado abdominal, heridas penetrantes con peritonitis o evisceración. Embolización: sangrado pelviano o de órganos sólidos en pacientes que responden. Transfusión masiva: hemorragia grave activa."),
      q("B", "rtra-ind-1", "terapeutica", 2, "¿Cuándo está indicado intubar a un politraumatizado?", "Cuando la vía aérea está en riesgo, el Glasgow es muy bajo o la oxigenación no se sostiene.",
        "+Vía aérea en riesgo, Glasgow muy bajo o hipoxemia|Son indicaciones habituales.",
        "-Siempre al llegar|No todos lo necesitan.",
        "-Nunca|Algunos lo necesitan.",
        "-Solo si tiene fracturas|No es la indicación."),
    ], ["Umbrales de Glasgow para la vía aérea definitiva según la edición vigente."]),

    adversos: s("goodman atls", [
      t("A", "Transfusiones: reacciones, sobrecarga, lesión pulmonar aguda, hipocalcemia, hiperpotasemia, hipotermia si no se calienta. Ácido tranexámico: náuseas, convulsiones con dosis altas. Opioides: depresión respiratoria e hipotensión. Cristaloides en exceso: coagulopatía dilucional y edema. Torniquete prolongado: isquemia del miembro."),
      q("B", "rtra-adv-1", "terapeutica", 2, "¿Por qué hay que calentar los hemoderivados en una transfusión masiva?", "Para evitar la hipotermia, que empeora la coagulopatía.",
        "+Para evitar la hipotermia|La hipotermia empeora la coagulopatía.",
        "-Para que duren más|No es el objetivo.",
        "-Para matar bacterias|No es el objetivo.",
        "-No hace falta|La hipotermia es un riesgo real."),
    ]),

    "comp-agudas": s("atls sabiston-trauma", [
      t("A", "Shock hemorrágico, tríada letal, neumotórax a tensión, taponamiento, síndrome compartimental de miembros y abdominal, rabdomiólisis con insuficiencia renal, embolia grasa en fracturas de huesos largos, lesiones inadvertidas, infecciones de heridas, tromboembolismo venoso."),
      q("C", "rtra-ca-1", "clinica", 3, "Un paciente con fractura de tibia tiene dolor creciente que no cede con analgesia y dolor al estirar los dedos. ¿Qué pensás?", "Un síndrome compartimental: se mide la presión si hay dudas y se hace fasciotomía urgente.",
        "+Un síndrome compartimental|Requiere fasciotomía urgente.",
        "-Un dolor normal de la fractura|El dolor desproporcionado es una alarma.",
        "-Una alergia al yeso|No explica el cuadro.",
        "-Una trombosis superficial|No explica el dolor al estiramiento."),
    ]),

    "comp-cronicas": s("sabiston-trauma", [
      t("A", "Discapacidad física por lesiones medulares, amputaciones o secuelas de fracturas, dolor crónico, trastorno por estrés postraumático y depresión, secuelas cognitivas de traumatismos de cráneo, sepsis por gérmenes capsulados después de una esplenectomía, hernias incisionales tras laparotomías."),
      q("B", "rtra-cc-1", "integracion", 2, "¿Qué secuela psicológica es frecuente después de un trauma grave?", "El trastorno por estrés postraumático, que conviene buscar y tratar.",
        "+El trastorno por estrés postraumático|Conviene buscarlo y tratarlo.",
        "-Ninguna|Las secuelas psicológicas son frecuentes.",
        "-Solo tristeza pasajera siempre|Puede haber un trastorno.",
        "-Una psicosis en todos|No es lo esperable en todos."),
    ]),

    pronostico: s("atls", [
      t("A", "El pronóstico depende de la gravedad anatómica y fisiológica, la edad, las comorbilidades y la rapidez de la atención. La demora en el control del sangrado, la tríada letal y las lesiones inadvertidas empeoran los resultados. Los sistemas de trauma organizados reducen la mortalidad."),
      q("A", "rtra-pro-1", "clinica", 1, "¿Qué medida organizativa reduce la mortalidad por trauma?", "Los sistemas de trauma organizados, con atención prehospitalaria, derivación al centro adecuado y equipos preparados.",
        "+Los sistemas de trauma organizados|Derivación y equipos preparados.",
        "-Esperar a que lleguen todos los familiares|Retrasa la atención.",
        "-Atender sin orden|Aumenta los errores.",
        "-Ninguna|Los sistemas reducen la mortalidad."),
    ]),

    prevencion: s("phtls msal-vacunas-asplenia", [
      t("A", "Seguridad vial (casco, cinturón, sillas para niños, control de velocidad y alcohol), prevención de caídas en adultos mayores, prevención de la violencia, seguridad laboral, control de armas. En los pacientes: vacuna antitetánica al día y vacunas posesplenectomía."),
      q("A", "rtra-pre-1", "integracion", 1, "¿Qué medida reduce las muertes de motociclistas?", "El uso de casco, junto con el control de velocidad y alcohol.",
        "+El uso de casco|Junto con el control de velocidad y alcohol.",
        "-Usar ropa oscura|Reduce la visibilidad.",
        "-Andar más rápido|Aumenta el riesgo.",
        "-Ninguna|El casco reduce las muertes."),
    ]),

    seguimiento: s("sabiston-trauma", [
      t("A", "Reevaluación frecuente en las primeras horas, búsqueda de lesiones inadvertidas en el examen terciario, profilaxis de tromboembolismo cuando el sangrado está controlado, rehabilitación temprana, control de heridas y fracturas, vacunación, evaluación de salud mental y del consumo de alcohol."),
      q("B", "rtra-seg-1", "clinica", 2, "¿Para qué se hace un examen terciario en el politraumatizado?", "Para buscar lesiones que pasaron inadvertidas en la atención inicial, a las 24 horas o cuando el paciente puede colaborar.",
        "+Para buscar lesiones inadvertidas|A las 24 horas o cuando colabora.",
        "-Para dar el alta inmediata|No es su objetivo.",
        "-Para cobrar la atención|No es su objetivo.",
        "-No existe|Es parte de la atención."),
    ]),

    comunitaria: s("phtls", [
      t("A", "La atención prehospitalaria rápida, el número de emergencias, la capacitación de la comunidad en control de hemorragias y reanimación, los centros de trauma y la coordinación de la derivación son la base del sistema. La prevención de siniestros viales y de la violencia es una política de salud pública."),
      q("A", "rtra-com-1", "integracion", 1, "¿Por qué conviene capacitar a la comunidad en control de hemorragias?", "Porque una persona que hace presión o coloca un torniquete antes de que llegue la ambulancia puede salvar una vida.",
        "+Porque el control temprano puede salvar vidas|Antes de que llegue la ambulancia.",
        "-Porque reemplaza al hospital|No lo reemplaza.",
        "-No sirve|Es eficaz y fácil de aprender.",
        "-Solo sirve para médicos|Cualquiera puede aprender."),
    ]),

    integracion: s("atls", [
      tab("A", "Trauma en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Reanimar a la madre, desplazar el útero, desprendimiento de placenta",
        "Pediatría|Compensan bien y se descompensan de golpe; dosis por peso",
        "Geriatría|Anticoagulantes, caídas leves con lesiones graves",
        "Neurocirugía|Traumatismo de cráneo con hipotensión empeora el pronóstico",
        "Salud mental|Estrés postraumático y consumo de alcohol",
      ]),
      q("B", "rtra-int-1", "integracion", 2, "¿Por qué hay que evitar la hipotensión en un politraumatizado con traumatismo de cráneo?", "Porque baja la perfusión cerebral y empeora mucho el daño cerebral secundario.",
        "+Porque baja la perfusión cerebral|Empeora el daño secundario.",
        "-Porque produce fiebre|No es el mecanismo.",
        "-No importa|Es muy relevante.",
        "-Porque sube la glucemia|No es el motivo principal."),
    ]),

    casos: s("atls phtls", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Joaquín, 24 años, motociclista, llega taquicárdico e hipotenso con dolor pelviano. ¿Qué hacés?", "XABCDE: vía aérea con control cervical, oxígeno, dos accesos gruesos, faja pelviana, sangre temprana y ácido tranexámico, FAST y radiografía de pelvis, prevención de hipotermia y control del sangrado con cirugía o embolización."),
      trib("B", "Caso 2 (ficticio). Marcela, 45 años, choque de auto, con disnea, hipotensión, yugulares ingurgitadas y sin murmullo en el hemitórax derecho. ¿Qué hacés?", "Sospecho neumotórax a tensión: descompresión inmediata con aguja o toracostomía, sin esperar radiografía, y luego tubo de drenaje."),
      trib("C", "Caso 3 (ficticio). Rosa, 82 años, anticoagulada, se cayó desde su altura y está algo somnolienta. ¿Qué hacés?", "Evaluación primaria, tomografía de cerebro urgente, evaluación de la anticoagulación y su reversión si hay sangrado, búsqueda de otras lesiones como fractura de cadera, y prevención de nuevas caídas."),
    ]),

    preguntas: s("atls guyton-trauma", [
      trib("B", "¿Por qué el orden XABCDE?", "Porque prioriza lo que mata más rápido: primero el sangrado exanguinante, luego la vía aérea, la respiración y la circulación."),
      trib("B", "¿Por qué no se espera la radiografía para tratar un neumotórax a tensión?", "Porque es un diagnóstico clínico que mata en minutos; la descompresión es inmediata."),
      trib("C", "¿Por qué se tolera una presión algo baja antes de controlar el sangrado?", "Porque subir mucho la presión con fluidos puede desplazar coágulos y aumentar el sangrado, salvo en el traumatismo de cráneo."),
      trib("C", "¿Qué es la cirugía de control de daños?", "Una cirugía breve para controlar el sangrado y la contaminación, dejando la reparación definitiva para cuando el paciente salga de la tríada letal."),
    ]),

    bibliografia: s("atls phtls sabiston-trauma michans-trauma guyton-trauma latarjet-trauma msal-vacunas-asplenia", [
      t("A", "El manejo sigue los programas de soporte vital avanzado en trauma y de atención prehospitalaria, los tratados de cirugía, fisiología y anatomía y las recomendaciones de vacunación en asplenia. Los umbrales y protocolos se cotejan con la edición vigente."),
    ]),
  },
};
