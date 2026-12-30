import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de hemorragias obstétricas. Dosis, volúmenes y umbrales de pérdida en "verificar".
 */

export const FARMACOS_HEMORRAGIAS: Record<string, Farmaco> = {
  oxitocina: {
    id: "oxitocina",
    nombre: "Oxitocina",
    grupo: "Uterotónicos: hormonas neurohipofisarias",
    diana: "Receptores de oxitocina del miometrio, acoplados a proteínas Gq.",
    mecanismo: "Se une a sus receptores en el músculo uterino, activa la vía de la fosfolipasa C y aumenta el calcio dentro de la célula, lo que produce contracciones rítmicas e intensas. Al final del embarazo el útero tiene muchos más receptores, por eso responde tanto.",
    efectos: "Contrae el útero después del alumbramiento y comprime los vasos del lecho placentario, que es el principal mecanismo para detener el sangrado posparto.",
    indicaciones: "Prevención de la hemorragia posparto en todo parto (manejo activo del alumbramiento), tratamiento de primera línea de la atonía uterina, inducción y conducción del trabajo de parto.",
    contraindicaciones: "Para la inducción: desproporción, sufrimiento fetal, placenta previa. Para la prevención y tratamiento de la hemorragia no hay contraindicaciones relevantes.",
    adversos: "Hipotensión si se da en bolo endovenoso rápido, taquicardia, náuseas; con dosis altas y prolongadas, intoxicación hídrica e hiponatremia por su efecto parecido a la vasopresina; hiperestimulación uterina durante el trabajo de parto.",
    interacciones: "Con prostaglandinas se potencian los efectos uterotónicos; los anestésicos inhalatorios relajan el útero.",
    eleccion: "Se elige como uterotónico de primera línea por su eficacia, su seguridad y su bajo costo; la carbetocina es una alternativa termoestable.",
    fuentes: ["goodman-hem", "oms-hem"],
    verificar: ["Dosis de prevención y de tratamiento según la guía vigente."],
  },
  misoprostol: {
    id: "misoprostol",
    nombre: "Misoprostol",
    grupo: "Uterotónicos: análogos de la prostaglandina E1",
    diana: "Receptores de prostaglandinas del miometrio y del cuello uterino.",
    mecanismo: "Activa los receptores de prostaglandinas, que aumentan el calcio intracelular y contraen el útero; además ablanda y madura el cuello uterino. Se absorbe por vía oral, sublingual, vaginal o rectal y es termoestable.",
    efectos: "Contrae el útero en la atonía posparto cuando no hay oxitocina o como segunda línea; madura el cuello y evacua el útero en abortos y en la muerte fetal.",
    indicaciones: "Hemorragia posparto por atonía como segunda línea o cuando no se dispone de oxitocina, aborto incompleto, interrupción del embarazo según el protocolo, maduración cervical.",
    contraindicaciones: "Alergia a las prostaglandinas; para la maduración cervical, cicatriz uterina previa por el riesgo de rotura.",
    adversos: "Fiebre, escalofríos, temblor, diarrea, náuseas; hiperestimulación uterina.",
    interacciones: "Con oxitocina se suman los efectos uterotónicos; los antiácidos con magnesio aumentan la diarrea.",
    eleccion: "Se elige donde no hay cadena de frío o como segunda línea, porque es termoestable, barato y se da sin vía endovenosa.",
    fuentes: ["goodman-hem", "oms-hem"],
    verificar: ["Dosis y vías según la indicación y la guía vigente."],
  },
};

export const HEMORRAGIAS_ORAL: PreguntaOral[] = [
  oral("rhem-or-4t", 1, "etiologia", "¿Cuáles son las causas de la hemorragia posparto?",
    "Se ordenan con las cuatro T. Tono: la atonía uterina es la causa más frecuente. Trauma: desgarros del canal de parto, hematomas, rotura o inversión uterina. Tejido: restos placentarios o placenta adherida. Trombina: alteraciones de la coagulación, previas o adquiridas como en el desprendimiento o la preeclampsia. Las busco todas a la vez, empezando por masajear el útero y revisar el canal.",
    "rhem-or-manejo",
    "Tono: la atonía es la más frecuente|tono;atonia|¿Cuál es la causa más frecuente?|La atonía uterina, la T de tono.",
    "Trauma: desgarros y rotura|trauma;desgarros|¿Qué incluye la T de trauma?|Desgarros, hematomas, rotura o inversión uterina.",
    "Tejido: restos placentarios|tejido;restos placentarios|¿Y la T de tejido?|Restos placentarios o placenta adherida.",
    "Trombina: coagulopatía|trombina;coagulacion|¿Y la T de trombina?|Las alteraciones de la coagulación."),
  oral("rhem-or-manejo", 2, "tto-farmacologico", "¿Cómo maneja una hemorragia posparto por atonía?",
    "Pido ayuda y activo el código rojo. Masajeo el útero, coloco dos accesos venosos gruesos, tomo muestras, repongo con cristaloides tibios y sangre según la respuesta, y vacío la vejiga. Doy oxitocina como primera línea, y agrego otros uterotónicos como misoprostol o ergonovina si no responde. Doy ácido tranexámico lo antes posible. Si no cede, uso compresión bimanual, balón de taponamiento y, en último caso, cirugía.",
    null,
    "Pedir ayuda y activar el código|codigo rojo|¿Qué hacés primero?|Pido ayuda y activo el código rojo.",
    "Masaje uterino y accesos|masajeo;accesos venosos|¿Qué medidas iniciales tomás?|Masaje uterino y dos accesos venosos gruesos.",
    "Oxitocina como primera línea|oxitocina|¿Qué uterotónico das primero?|La oxitocina, uterotónico de primera línea.",
    "Ácido tranexámico temprano|acido tranexamico|¿Qué más das temprano?|Ácido tranexámico lo antes posible.",
    "Balón y cirugía si no cede|balon;cirugia|¿Y si no cede?|Balón de taponamiento y, en último caso, cirugía."),
  oral("rhem-or-shock", 2, "semiologia", "¿Cómo estima la gravedad del sangrado posparto?",
    "La estimación visual subestima la pérdida, por eso uso la medición con bolsas colectoras o pesando compresas y, sobre todo, el índice de shock: la frecuencia cardíaca dividida por la presión sistólica. Un índice de shock elevado indica pérdida importante aunque la presión todavía sea normal, porque la embarazada compensa mucho. También miro el sensorio, la perfusión y la diuresis.",
    null,
    "La estimación visual subestima|subestima|¿Por qué no alcanza con mirar?|Porque la estimación visual subestima la pérdida.",
    "Medir con bolsas o pesando compresas|bolsas colectoras;compresas|¿Cómo la medís?|Con bolsas colectoras o pesando compresas.",
    "Índice de shock|indice de shock|¿Qué índice usás?|El índice de shock: frecuencia sobre presión sistólica.",
    "Compensa mucho|compensa|¿Por qué la presión engaña?|Porque la embarazada compensa mucho antes de bajar la presión."),
  oral("rhem-or-segunda", 2, "diferenciales", "¿Cómo diferencia la placenta previa del desprendimiento de placenta?",
    "La placenta previa da sangrado rojo, indoloro, sin contracciones, con útero blando, en el tercer trimestre, y la ecografía muestra la placenta sobre el orificio cervical: no hay que hacer tacto vaginal. El desprendimiento da dolor, útero contraído y doloroso, sangrado oscuro que puede ser escaso o estar oculto, sufrimiento fetal y riesgo de coagulopatía; se asocia a hipertensión, trauma y cocaína.",
    null,
    "Placenta previa: sangrado indoloro con útero blando|indoloro;utero blando|¿Cómo es el sangrado de la placenta previa?|Rojo, indoloro, con útero blando.",
    "No hacer tacto en la previa|no hay que hacer tacto|¿Qué no hacés?|No hago tacto vaginal en la placenta previa.",
    "Desprendimiento: dolor y útero contraído|dolor;utero contraido|¿Cómo es el desprendimiento?|Con dolor, útero contraído y sufrimiento fetal.",
    "Riesgo de coagulopatía|coagulopatia|¿Qué complicación temés en el desprendimiento?|La coagulopatía de consumo por tromboplastina."),
  oral("rhem-or-ectopico", 2, "comp-agudas", "¿Cuándo sospecha un embarazo ectópico?",
    "En toda mujer en edad fértil con dolor abdominal o pelviano, sangrado vaginal y atraso menstrual o prueba de embarazo positiva. La combinación de una gonadotrofina coriónica por encima de la zona de discriminación con un útero vacío en la ecografía transvaginal lo sugiere fuertemente. Si hay shock, dolor intenso o líquido libre, es un ectópico roto: reanimo y la paciente va a cirugía. Si está estable, puede tratarse con metotrexato o cirugía según el caso.",
    null,
    "Dolor, sangrado y prueba positiva|prueba de embarazo positiva|¿En quién lo sospechás?|En una mujer con dolor, sangrado y prueba de embarazo positiva.",
    "Útero vacío con gonadotrofina alta|utero vacio|¿Qué combinación lo sugiere?|Una gonadotrofina alta con el útero vacío en la ecografía.",
    "Roto con shock: cirugía|ectopico roto;cirugia|¿Qué hacés si está roto?|Reanimo y la paciente va a cirugía urgente.",
    "Estable: metotrexato o cirugía|metotrexato|¿Y si está estable?|Puede tratarse con metotrexato o cirugía."),
  oral("rhem-or-prev", 1, "prevencion", "¿Cómo se previene la hemorragia posparto?",
    "Con el manejo activo del alumbramiento en todos los partos: oxitocina después del nacimiento, tracción controlada del cordón por personal capacitado y masaje uterino según la guía. Además identificando factores de riesgo antes del parto, tratando la anemia en el embarazo, teniendo un plan en las pacientes con placenta previa o acretismo y organizando el código rojo en cada maternidad.",
    null,
    "Manejo activo del alumbramiento|manejo activo del alumbramiento|¿Cuál es la medida principal?|El manejo activo del alumbramiento.",
    "Oxitocina después del nacimiento|oxitocina despues del nacimiento|¿Qué uterotónico das?|Oxitocina después del nacimiento.",
    "Tratar la anemia en el embarazo|anemia|¿Qué hacés antes del parto?|Trato la anemia en el embarazo.",
    "Código rojo organizado|codigo rojo|¿Cómo se organiza la maternidad?|Con un código rojo organizado y entrenado."),
];

export const HEMORRAGIAS_EXPEDIENTE: ExpedienteManual = {
  id: "hemorragias",
  campaign: "hemorragias",
  resumen:
    "Sangrados durante el embarazo, el parto y el puerperio, una de las principales causas de muerte materna evitable. En la primera mitad: aborto, embarazo ectópico y enfermedad trofoblástica. En la segunda: placenta previa y desprendimiento. En el posparto: atonía, trauma, restos y coagulopatía (las cuatro T). La prevención es el manejo activo del alumbramiento. El tratamiento es masaje, oxitocina, ácido tranexámico, reposición y un código rojo organizado.",
  relacionados: ["embarazo", "preeclampsia", "trauma", "anemia", "sepsis"],
  oral: HEMORRAGIAS_ORAL,
  secciones: {
    definicion: s("msal-hem oms-hem", [
      t("A", "La hemorragia obstétrica es cualquier sangrado durante el embarazo, el parto o el puerperio que compromete a la madre o al feto. La hemorragia posparto se define clásicamente por una pérdida de sangre por encima de cierto umbral en las primeras 24 horas, o cualquier pérdida que produzca inestabilidad. Es una de las principales causas de muerte materna, y la mayoría de esas muertes es evitable."),
      q("A", "rhem-def-1", "conocimiento", 1, "¿Por qué se dice que la muerte por hemorragia posparto es evitable?", "Porque la prevención con oxitocina y la respuesta organizada y rápida evitan la mayoría de las muertes.",
        "+Por la prevención con oxitocina y la respuesta rápida|Evitan la mayoría de las muertes.",
        "-Porque nunca ocurre|Es una causa frecuente de muerte materna.",
        "-Porque siempre se detiene sola|Puede ser masiva.",
        "-Porque solo ocurre en cesáreas|Ocurre también en partos vaginales."),
    ], ["Umbrales de pérdida que definen la hemorragia posparto según la guía vigente."]),

    clasificacion: s("msal-hem williams-hem", [
      tab("A", "Por momento", "Momento|Causas|Clave", [
        "Primera mitad|Aborto, ectópico, enfermedad trofoblástica|Prueba de embarazo y ecografía",
        "Segunda mitad|Placenta previa, desprendimiento, rotura uterina, vasa previa|No hacer tacto hasta saber dónde está la placenta",
        "Posparto temprana|Atonía, trauma, restos, coagulopatía|Primeras 24 horas",
        "Posparto tardía|Restos, infección, subinvolución|Después de 24 horas",
      ]),
      q("B", "rhem-cla-1", "clinica", 2, "Una embarazada de 32 semanas sangra. ¿Qué no hacés hasta conocer la ubicación de la placenta?", "El tacto vaginal, porque si hay placenta previa puede provocar una hemorragia masiva.",
        "+El tacto vaginal|Puede provocar una hemorragia masiva en la placenta previa.",
        "-Tomar la presión|Se toma siempre.",
        "-Colocar una vía|Se coloca siempre.",
        "-Escuchar los latidos fetales|Se escuchan siempre."),
    ]),

    epidemiologia: s("oms-hem msal-hem", [
      t("A", "La hemorragia posparto es la primera causa de muerte materna en el mundo y una causa importante en la Argentina. La mayoría ocurre en las primeras horas después del parto. Las muertes se concentran donde hay menos acceso a uterotónicos, sangre y cirugía, y en demoras en reconocer y tratar."),
      q("A", "rhem-epi-1", "integracion", 1, "¿En qué momento ocurre la mayoría de las hemorragias posparto?", "En las primeras horas después del parto, por eso hay que vigilar de cerca ese período.",
        "+En las primeras horas después del parto|Hay que vigilar de cerca ese período.",
        "-Un mes después del parto|Es mucho menos frecuente.",
        "-Antes del embarazo|No tiene sentido.",
        "-Solo durante el trabajo de parto|La mayoría es posparto."),
    ]),

    etiologia: s("williams-hem figo-hem", [
      t("A", "Posparto: tono (atonía, la más frecuente), trauma (desgarros, hematomas, rotura, inversión), tejido (restos, acretismo), trombina (coagulopatías). Anteparto: placenta previa, desprendimiento, rotura uterina, vasa previa. Primera mitad: aborto en curso o incompleto, embarazo ectópico, mola."),
      q("A", "rhem-eti-1", "conocimiento", 1, "¿Cuál es la causa más frecuente de hemorragia posparto?", "La atonía uterina, cuando el útero no se contrae bien después del alumbramiento.",
        "+La atonía uterina|El útero no se contrae bien.",
        "-La rotura uterina|Es menos frecuente.",
        "-La inversión uterina|Es poco frecuente.",
        "-La hemofilia|Es una causa poco frecuente."),
    ]),

    factores: s("williams-hem msal-hem", [
      t("A", "Atonía: sobredistensión uterina (embarazo múltiple, polihidramnios, macrosomía), trabajo de parto prolongado o muy rápido, uso prolongado de oxitocina, infección, multiparidad, anestesia general. Acretismo: cesáreas previas con placenta previa. Desprendimiento: hipertensión, trauma, cocaína, tabaco, rotura prematura de membranas. Anemia previa: menor tolerancia a la pérdida."),
      q("B", "rhem-fac-1", "integracion", 2, "¿Qué combinación aumenta mucho el riesgo de acretismo placentario?", "Una placenta previa en una mujer con cesáreas anteriores.",
        "+Placenta previa con cesáreas anteriores|La placenta invade la cicatriz.",
        "-Un primer embarazo sin cirugías|Tiene bajo riesgo.",
        "-Un parto vaginal previo|No es el factor principal.",
        "-La edad de 20 años|No es el factor principal."),
    ]),

    anatomia: s("williams-hem", [
      t("A", "Al final del embarazo el útero recibe un flujo sanguíneo enorme. Las arterias espiraladas del lecho placentario quedan abiertas después del alumbramiento y la hemostasia depende sobre todo de la contracción del miometrio, cuyas fibras entrecruzadas comprimen los vasos como ligaduras vivas. Las arterias uterinas son ramas de las ilíacas internas."),
      corr("B", "Miometrio del lecho placentario", "Fibras entrecruzadas que se contraen y comprimen los vasos", "No se contrae (atonía)", "Sangrado abundante del lecho placentario"),
      q("B", "rhem-ana-1", "fisiopatologia", 2, "¿Cuál es el principal mecanismo de hemostasia después del alumbramiento?", "La contracción del miometrio, que comprime las arterias del lecho placentario.",
        "+La contracción del miometrio|Comprime las arterias del lecho.",
        "-La coagulación sola sin contracción|No alcanza.",
        "-La presión del bebé|El bebé ya nació.",
        "-La respiración materna|No es el mecanismo."),
    ]),

    histologia: s("robbins-hem", [
      t("A", "En la placentación normal el trofoblasto invade las arterias espiraladas y la decidua limita la invasión. En el acretismo falta la decidua basal y las vellosidades se adhieren al miometrio (acreta), lo invaden (increta) o lo atraviesan (percreta). En el desprendimiento hay un hematoma retroplacentario. En la mola hay vellosidades edematosas con proliferación del trofoblasto."),
      q("C", "rhem-his-1", "fisiopatologia", 3, "¿Por qué la placenta acreta no se desprende después del parto?", "Porque falta la decidua basal y las vellosidades se adhieren directamente al miometrio, sin plano de separación.",
        "+Porque falta la decidua basal|No hay plano de separación.",
        "-Porque el útero es demasiado grande|No es el mecanismo.",
        "-Porque el cordón es corto|No es el mecanismo.",
        "-Porque el bebé es grande|No es el mecanismo."),
    ]),

    fisiologia: s("williams-hem", [
      t("A", "En el embarazo la volemia aumenta mucho y el estado es procoagulante, adaptaciones que preparan para la pérdida del parto. Por eso la embarazada tolera una pérdida importante antes de mostrar hipotensión: la taquicardia y el índice de shock son signos más tempranos. Cuando se descompensa, lo hace de golpe."),
      q("B", "rhem-fis-1", "clinica", 2, "¿Por qué la hipotensión es un signo tardío en la hemorragia posparto?", "Porque el aumento de la volemia del embarazo permite compensar mucha pérdida antes de que baje la presión.",
        "+Por el aumento de la volemia del embarazo|Compensa mucha pérdida.",
        "-Porque la embarazada no sangra|La embarazada sí sangra.",
        "-Porque la presión sube siempre|No es así en el shock.",
        "-La hipotensión es el primer signo|Es un signo tardío."),
    ]),

    bioquimica: s("williams-hem goodman-hem", [
      t("A", "La coagulopatía obstétrica se produce por consumo (desprendimiento, embolia de líquido amniótico, muerte fetal retenida), dilución (reposición con mucho cristaloide) y fibrinólisis. El fibrinógeno es especialmente importante: en el embarazo está alto y su caída predice una hemorragia grave. El ácido tranexámico frena la fibrinólisis."),
      q("B", "rhem-bio-1", "diagnostico", 2, "¿Qué valor de laboratorio bajo predice una hemorragia posparto grave?", "El fibrinógeno bajo, porque en el embarazo debería estar alto.",
        "+El fibrinógeno bajo|En el embarazo debería estar alto.",
        "-La glucemia alta|No predice la hemorragia.",
        "-El colesterol bajo|No predice la hemorragia.",
        "-La TSH alta|No predice la hemorragia."),
    ]),

    "fp-molecular": s("williams-hem", [
      cad("A", "Desprendimiento de placenta", "Lesión vascular|Hipertensión, trauma, cocaína|Rotura de vasos de la decidua.", "Hematoma|Sangre entre la placenta y el útero|Separación progresiva.", "Útero|Sangre infiltra el miometrio|Útero contraído y doloroso.", "Feto|Pérdida de superficie de intercambio|Sufrimiento o muerte fetal.", "Madre|Liberación de tromboplastina|Coagulopatía de consumo."),
      q("B", "rhem-fpm-1", "fisiopatologia", 2, "¿Por qué el desprendimiento de placenta puede producir coagulopatía?", "Porque libera tromboplastina tisular a la circulación y consume factores de coagulación.",
        "+Por la liberación de tromboplastina y el consumo de factores|Es una coagulopatía de consumo.",
        "-Porque el feto consume las plaquetas|No es el mecanismo.",
        "-Porque baja la presión arterial|No explica la coagulopatía.",
        "-No produce coagulopatía|Puede producirla."),
    ]),

    "fp-sistemica": s("oms-hem", [
      cad("A", "De la hemorragia a la muerte materna", "Sangrado|Pérdida rápida del lecho placentario|Compensación inicial.", "Demora|En reconocer, decidir o llegar|Pérdida continua.", "Shock|Hipoperfusión|Acidosis.", "Coagulopatía|Consumo y dilución|Más sangrado.", "Falla de órganos|Riñón, pulmón, hipófisis|Muerte o secuelas."),
      q("A", "rhem-fps-1", "integracion", 1, "¿Qué factor pesa más en las muertes por hemorragia posparto?", "Las demoras en reconocer el sangrado, decidir el tratamiento o acceder a él.",
        "+Las demoras en reconocer y tratar|Son evitables con organización.",
        "-La falta de suerte|Es un problema evitable.",
        "-El color de la sangre|No define la mortalidad.",
        "-El horario del parto|No es el factor principal."),
    ]),

    "anatomia-patologica": s("robbins-hem", [
      t("A", "Atonía: útero blando y aumentado. Acretismo: placenta adherida o invasiva, a veces con invasión de la vejiga. Desprendimiento: hematoma retroplacentario, útero de Couvelaire con sangre en el miometrio. Rotura uterina: dehiscencia de cicatriz. Mola: vellosidades hidrópicas en racimo. Necrosis hipofisaria (síndrome de Sheehan) tras shock grave."),
      q("B", "rhem-ap-1", "integracion", 2, "¿Qué es el síndrome de Sheehan?", "La necrosis de la hipófisis después de una hemorragia posparto grave, con falta de lactancia e hipopituitarismo.",
        "+Necrosis hipofisaria tras hemorragia posparto|Da falta de lactancia e hipopituitarismo.",
        "-Una infección del útero|No es el síndrome de Sheehan.",
        "-Un tumor de la placenta|No es el síndrome de Sheehan.",
        "-Una alergia a la oxitocina|No es el síndrome de Sheehan."),
    ]),

    manifestaciones: s("msal-hem williams-hem", [
      t("A", "Atonía: sangrado abundante con útero blando, por encima del ombligo, que no se contrae. Desgarros: sangrado con útero bien contraído. Restos: placenta incompleta, sangrado persistente. Signos de shock: taquicardia, palidez, frialdad, ansiedad, oliguria, hipotensión tardía. Placenta previa: sangrado indoloro. Desprendimiento: dolor, útero tenso, sufrimiento fetal."),
      perla("B", "Un útero bien contraído con sangrado persistente obliga a buscar un desgarro o un hematoma."),
      q("A", "rhem-man-1", "clinica", 1, "Puérpera con sangrado abundante y útero blando por encima del ombligo. ¿Qué causa pensás?", "Atonía uterina: masaje y oxitocina de inmediato.",
        "+Atonía uterina|Masaje y oxitocina de inmediato.",
        "-Un desgarro con útero bien contraído|El útero está blando.",
        "-Una coagulopatía hereditaria siempre|Es menos frecuente.",
        "-Una infección urinaria|No explica el cuadro."),
    ]),

    semiologia: s("msal-hem", [
      t("A", "Palpación del fondo uterino (tono, altura), revisión de la placenta para ver si está completa, revisión del canal de parto con buena luz (cuello, vagina, periné), signos vitales con índice de shock, sensorio, perfusión, diuresis, cuantificación de la pérdida. En el anteparto, latidos fetales y monitoreo."),
      q("B", "rhem-sem-1", "clinica", 2, "¿Por qué se revisa la placenta después del alumbramiento?", "Para comprobar que esté completa, porque los restos retenidos causan sangrado e infección.",
        "+Para ver si está completa|Los restos causan sangrado e infección.",
        "-Para decidir el sexo del bebé|No es el objetivo.",
        "-Por rutina sin motivo|Tiene un motivo concreto.",
        "-Para medir la presión|No es el objetivo."),
    ]),

    diagnostico: s("msal-hem figo-hem", [
      cad("A", "Ante una hemorragia posparto", "Reconocer|Cuantificar la pérdida e índice de shock|Activar el código rojo.", "Tono|Palpar el útero|Masaje y uterotónicos.", "Trauma|Revisar el canal|Reparar desgarros.", "Tejido|Revisar la placenta y el útero|Extracción de restos.", "Trombina|Coagulograma y fibrinógeno|Corregir la coagulopatía."),
      q("A", "rhem-dx-1", "diagnostico", 1, "¿Qué regla nemotécnica ordena las causas de la hemorragia posparto?", "Las cuatro T: tono, trauma, tejido y trombina.",
        "+Las cuatro T|Tono, trauma, tejido y trombina.",
        "-El ABCDE solo|Sirve para la reanimación, no para las causas.",
        "-Las cinco P|No es la regla de la hemorragia.",
        "-No hay una regla|Las cuatro T ordenan las causas."),
    ]),

    criterios: s("msal-hem oms-hem", [
      t("A", "La hemorragia posparto se define por la pérdida estimada por encima de un umbral o por la inestabilidad hemodinámica. El índice de shock elevado indica gravedad y orienta la transfusión. El código rojo es un protocolo con roles y tiempos para actuar de forma coordinada en los primeros minutos."),
      q("B", "rhem-cri-1", "clinica", 2, "¿Qué es el código rojo obstétrico?", "Un protocolo con roles y tiempos definidos para atender de forma coordinada una hemorragia obstétrica grave.",
        "+Un protocolo con roles y tiempos|Coordina la respuesta.",
        "-Un color de pulsera|No es un protocolo clínico.",
        "-Una sala de espera|No es un lugar físico.",
        "-Un análisis de sangre|No es un análisis."),
    ], ["Umbrales del índice de shock y de pérdida según la guía vigente."]),

    laboratorio: s("msal-hem", [
      t("A", "Grupo y factor con pruebas cruzadas, hemograma, coagulograma con fibrinógeno, pruebas viscoelásticas si están disponibles, función renal y hepática, gases y lactato, gonadotrofina coriónica en el primer trimestre. La hemoglobina inicial puede no reflejar la pérdida aguda. La prueba de coagulación junto a la cama (tiempo de coagulación en tubo) orienta donde no hay laboratorio."),
      q("B", "rhem-lab-1", "terapeutica", 2, "¿Por qué no hay que esperar la hemoglobina para transfundir en una hemorragia posparto masiva?", "Porque la hemoglobina inicial no refleja la pérdida aguda; se transfunde según la clínica y el índice de shock.",
        "+Porque la hemoglobina inicial no refleja la pérdida aguda|Se guía por la clínica.",
        "-Porque nunca se transfunde|Se transfunde en la hemorragia grave.",
        "-Porque la hemoglobina sube con el sangrado|No sube con el sangrado.",
        "-Siempre hay que esperar la hemoglobina|Retrasa el tratamiento."),
    ]),

    imagenes: s("williams-hem", [
      t("A", "Ecografía transvaginal en la primera mitad (ectópico, aborto, mola). Ecografía en la segunda mitad para ubicar la placenta antes de cualquier tacto. Ecografía con Doppler y resonancia para evaluar el acretismo antes del parto. Ecografía posparto para restos. Las imágenes no deben demorar la reanimación ni la cirugía en la paciente inestable."),
      q("B", "rhem-img-1", "diagnostico", 2, "¿Para qué se pide una ecografía con Doppler en una paciente con placenta previa y cesáreas anteriores?", "Para buscar un acretismo placentario y planificar el parto en un centro preparado.",
        "+Para buscar acretismo y planificar el parto|En un centro preparado.",
        "-Para ver el sexo del bebé|No es el objetivo.",
        "-Para medir la presión|No es el objetivo.",
        "-No hace falta|El acretismo cambia todo el plan."),
    ]),

    diferenciales: s("williams-hem", [
      t("A", "En la primera mitad: aborto, ectópico, mola, lesiones del cuello, sangrado de implantación. En la segunda: placenta previa, desprendimiento, rotura uterina, vasa previa, lesiones cervicales, trabajo de parto (tapón mucoso). En el posparto: las cuatro T, más inversión uterina e hematomas ocultos."),
      q("B", "rhem-dif-1", "diferencial", 2, "Una mujer con cesárea anterior tiene dolor brusco durante el trabajo de parto, pérdida del latido fetal y sangrado. ¿Qué pensás?", "Una rotura uterina: es una urgencia quirúrgica.",
        "+Una rotura uterina|Es una urgencia quirúrgica.",
        "-Un tapón mucoso|No explica el cuadro.",
        "-Una contracción normal|No explica el cuadro.",
        "-Una infección urinaria|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("msal-hem figo-hem", [
      t("A", "Pedir ayuda y activar el código rojo, masaje uterino, compresión bimanual, vaciado de la vejiga, dos accesos gruesos, oxígeno, abrigo, reposición con fluidos tibios y sangre, balón de taponamiento intrauterino, traje antichoque no neumático en el traslado, reparación de desgarros, extracción de restos, suturas compresivas, ligaduras vasculares, embolización, histerectomía como último recurso."),
      q("B", "rhem-tnf-1", "terapeutica", 2, "Una atonía no responde a los uterotónicos. ¿Qué medida mecánica usás antes de la cirugía?", "Un balón de taponamiento intrauterino, junto con la compresión bimanual.",
        "+Un balón de taponamiento intrauterino|Junto con la compresión bimanual.",
        "-Esperar sin hacer nada|Sigue sangrando.",
        "-Dar agua por boca|No controla el sangrado.",
        "-Colocar hielo en la frente|No controla el sangrado."),
    ]),

    "tto-farmacologico": s("msal-hem oms-hem", [
      tab("A", "Tratamiento (orientativo)", "Paso|Fármaco|Notas", [
        "Prevención|Oxitocina en todos los partos|Manejo activo del alumbramiento",
        "Atonía|Oxitocina, luego ergonovina o misoprostol|Ergonovina contraindicada en hipertensión",
        "Hemorragia posparto|Ácido tranexámico lo antes posible|Dentro de las primeras horas",
        "Reposición|Cristaloides tibios y sangre|Evitar exceso de cristaloides",
        "Coagulopatía|Plasma, fibrinógeno, plaquetas|Según laboratorio",
        "Rh negativa|Inmunoglobulina anti-D|Según la guía",
      ]),
      far("A", "oxitocina"),
      far("A", "misoprostol"),
      far("A", "acido-tranexamico"),
      far("B", "cristaloides"),
      q("A", "rhem-tf-1", "terapeutica", 1, "¿Cuál es el uterotónico de primera línea?", "La oxitocina, por su eficacia, seguridad y bajo costo.",
        "+La oxitocina|Es eficaz, segura y barata.",
        "-La adrenalina|No es un uterotónico.",
        "-El paracetamol|No es un uterotónico.",
        "-La furosemida|No es un uterotónico."),
      q("B", "rhem-tf-2", "terapeutica", 2, "¿Por qué no se usa ergonovina en una puérpera con preeclampsia?", "Porque produce vasoconstricción y puede subir mucho la presión arterial.",
        "+Porque sube mucho la presión arterial|Produce vasoconstricción.",
        "-Porque no contrae el útero|Sí lo contrae.",
        "-Porque es un antibiótico|Es un uterotónico.",
        "-Sí se usa siempre|Está contraindicada en la hipertensión."),
      q("B", "rhem-tf-3", "terapeutica", 2, "¿Cuándo hay que dar el ácido tranexámico en la hemorragia posparto?", "Lo antes posible, dentro de las primeras horas desde el parto, junto con los uterotónicos.",
        "+Lo antes posible, en las primeras horas|Junto con los uterotónicos.",
        "-Al día siguiente|Pierde beneficio.",
        "-Solo si falla la cirugía|Se da temprano.",
        "-Nunca|Reduce la mortalidad."),
    ], ["Dosis, vías y secuencia de uterotónicos según la guía vigente."]),

    mecanismos: s("goodman-hem", [
      t("A", "Oxitocina: activa receptores del miometrio y contrae el útero. Ergonovina: alcaloide del cornezuelo que produce contracción sostenida por receptores serotoninérgicos y alfa adrenérgicos, con vasoconstricción. Misoprostol: análogo de prostaglandina E1. Carbetocina: análogo de oxitocina de acción larga y termoestable. Ácido tranexámico: antifibrinolítico."),
      q("B", "rhem-mec-1", "terapeutica", 2, "¿Qué ventaja tiene el misoprostol en lugares sin cadena de frío?", "Que es termoestable y se da por boca, sin necesidad de vía endovenosa.",
        "+Que es termoestable y se da por boca|No necesita cadena de frío ni vía.",
        "-Que es un antibiótico|Es un uterotónico.",
        "-Que no tiene efectos adversos|Da fiebre y diarrea.",
        "-Que es más eficaz que la oxitocina|La oxitocina es la primera línea."),
    ]),

    indicaciones: s("msal-hem", [
      t("A", "Oxitocina: todo parto (prevención) y atonía. Ácido tranexámico: hemorragia posparto. Transfusión: inestabilidad o pérdida grave. Balón: atonía refractaria. Cirugía: sangrado que no responde, rotura uterina, acretismo, ectópico roto. Derivación: planificada para acretismo y placenta previa en centros con banco de sangre y cirugía."),
      q("A", "rhem-ind-1", "terapeutica", 1, "¿A quién se le da oxitocina para prevenir la hemorragia posparto?", "A todas las mujeres después del nacimiento, como parte del manejo activo del alumbramiento.",
        "+A todas las mujeres después del nacimiento|Es parte del manejo activo.",
        "-Solo a las que sangran mucho|Se da a todas como prevención.",
        "-Solo en las cesáreas|También en los partos vaginales.",
        "-A nadie|Es la principal prevención."),
    ]),

    adversos: s("goodman-hem", [
      t("A", "Oxitocina: hipotensión en bolo rápido, intoxicación hídrica con dosis altas prolongadas. Ergonovina: hipertensión, vasoconstricción coronaria, náuseas. Misoprostol: fiebre, escalofríos, diarrea. Ácido tranexámico: náuseas, raramente convulsiones. Transfusiones: reacciones, sobrecarga, lesión pulmonar."),
      q("B", "rhem-adv-1", "terapeutica", 2, "¿Por qué no se da la oxitocina en bolo endovenoso rápido?", "Porque puede producir hipotensión brusca y taquicardia.",
        "+Porque produce hipotensión brusca|Y taquicardia.",
        "-Porque no hace efecto|Sí hace efecto.",
        "-Porque produce hipertensión grave|Es la ergonovina.",
        "-Porque es muy cara|No es el motivo."),
    ]),

    "comp-agudas": s("williams-hem oms-hem", [
      t("A", "Shock hipovolémico, coagulación intravascular diseminada, lesión renal aguda, síndrome de distrés respiratorio, embolia de líquido amniótico, complicaciones transfusionales, histerectomía con pérdida de la fertilidad, muerte materna. Fetales: hipoxia, prematurez, muerte."),
      q("C", "rhem-ca-1", "clinica", 3, "Durante el parto una mujer tiene de golpe disnea, hipotensión, convulsiones y luego sangrado incoercible. ¿Qué pensás?", "Una embolia de líquido amniótico, con colapso cardiorrespiratorio y coagulopatía: requiere reanimación avanzada.",
        "+Una embolia de líquido amniótico|Colapso con coagulopatía.",
        "-Una ansiedad por el parto|No explica el cuadro.",
        "-Una gripe|No explica el cuadro.",
        "-Una alergia leve|No explica el cuadro."),
    ]),

    "comp-cronicas": s("robbins-hem williams-hem", [
      t("A", "Anemia posparto con fatiga y depresión, síndrome de Sheehan, infertilidad después de una histerectomía, adherencias, estrés postraumático, sensibilización Rh si no se previno. La anemia posparto se trata con hierro por boca o endovenoso."),
      q("B", "rhem-cc-1", "clinica", 2, "Una puérpera que tuvo una hemorragia grave no puede amamantar y está cansada meses después. ¿Qué pensás?", "Un síndrome de Sheehan por necrosis hipofisaria: hay que evaluar las hormonas hipofisarias.",
        "+Un síndrome de Sheehan|Hay que evaluar las hormonas hipofisarias.",
        "-Cansancio normal del puerperio|La falta de lactancia es una alarma.",
        "-Una depresión sin más estudio|Hay que descartar Sheehan.",
        "-Una gripe prolongada|No explica la falta de lactancia."),
    ]),

    pronostico: s("oms-hem", [
      t("A", "Con prevención y respuesta organizada la mayoría de las mujeres se recupera bien. La mortalidad aumenta con las demoras, la anemia previa, el acretismo, la coagulopatía y la falta de sangre o cirugía. Las secuelas dependen de la duración del shock."),
      q("A", "rhem-pro-1", "clinica", 1, "¿Qué condición previa hace que una mujer tolere peor una hemorragia posparto?", "La anemia en el embarazo, que reduce la reserva para tolerar la pérdida.",
        "+La anemia en el embarazo|Reduce la reserva para tolerar la pérdida.",
        "-Tener un bebé pequeño|No es el factor principal.",
        "-Haber hecho el control prenatal|Ayuda a prevenir.",
        "-Ser joven|No es el factor principal."),
    ]),

    prevencion: s("msal-hem oms-hem", [
      t("A", "Manejo activo del alumbramiento con oxitocina, detección y tratamiento de la anemia en el embarazo, identificación de factores de riesgo, ecografía para ubicar la placenta, plan de parto en centros preparados para placenta previa y acretismo, inmunoglobulina anti-D en Rh negativas, código rojo entrenado, disponibilidad de sangre y uterotónicos."),
      q("A", "rhem-pre-1", "integracion", 1, "¿Qué medida de rutina en el parto es la más eficaz para prevenir la hemorragia posparto?", "El manejo activo del alumbramiento con oxitocina.",
        "+El manejo activo del alumbramiento con oxitocina|Es la medida más eficaz.",
        "-Dar antibióticos a todas|No previene la hemorragia.",
        "-Prohibir comer durante el embarazo|No previene.",
        "-Esperar la expulsión espontánea siempre|Aumenta el riesgo."),
    ]),

    seguimiento: s("msal-hem", [
      t("A", "Vigilancia estrecha del tono uterino, el sangrado y los signos vitales en las primeras horas del puerperio. Después de una hemorragia: control de la hemoglobina y tratamiento de la anemia, evaluación de la función renal, apoyo emocional, consejería anticonceptiva y planificación del próximo embarazo."),
      q("B", "rhem-seg-1", "clinica", 2, "¿Qué controlás en las primeras horas del puerperio?", "El tono del útero, el sangrado, la frecuencia cardíaca y la presión, porque es cuando ocurre la mayoría de las hemorragias.",
        "+Tono uterino, sangrado y signos vitales|Es el período de mayor riesgo.",
        "-Solo la temperatura|No alcanza.",
        "-Nada, ya terminó el parto|Es el momento de más riesgo.",
        "-Solo el peso del bebé|No alcanza."),
    ]),

    comunitaria: s("msal-hem oms-hem", [
      t("A", "La reducción de la mortalidad materna depende del parto institucional en maternidades seguras con condiciones obstétricas y neonatales esenciales, del acceso a sangre segura, de la capacitación en código rojo y de sistemas de derivación. La donación voluntaria de sangre es parte de la respuesta."),
      q("A", "rhem-com-1", "integracion", 1, "¿Por qué la donación voluntaria de sangre importa para la salud materna?", "Porque la hemorragia obstétrica grave necesita sangre disponible de inmediato.",
        "+Porque la hemorragia grave necesita sangre de inmediato|Salva vidas maternas.",
        "-No tiene relación|Tiene relación directa.",
        "-Porque reemplaza la oxitocina|No la reemplaza.",
        "-Porque previene el embarazo|No tiene esa función."),
    ]),

    integracion: s("williams-hem msal-hem", [
      tab("A", "Hemorragias en otras áreas", "Área|Qué hay que saber", [
        "Hematología|Coagulopatías, transfusión, fibrinógeno",
        "Anestesia|Manejo de la vía aérea y la reposición",
        "Cirugía|Ligaduras, suturas compresivas, histerectomía",
        "Endocrinología|Síndrome de Sheehan",
        "Salud pública|Muerte materna evitable y maternidades seguras",
      ]),
      q("B", "rhem-int-1", "integracion", 2, "¿Por qué la preeclampsia aumenta el riesgo de hemorragia?", "Porque se asocia a desprendimiento de placenta, plaquetas bajas y coagulopatía.",
        "+Por el desprendimiento, las plaquetas bajas y la coagulopatía|Se suman los riesgos.",
        "-No lo aumenta|Lo aumenta.",
        "-Porque baja la presión|Es una enfermedad hipertensiva.",
        "-Porque produce atonía siempre|No es el mecanismo principal."),
    ]),

    casos: s("msal-hem oms-hem", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Valentina, 30 años, parto vaginal de un bebé grande, sangrado abundante con útero blando y taquicardia. ¿Qué hacés?", "Activo el código rojo, masaje uterino, dos accesos, oxitocina, ácido tranexámico, reposición con fluidos tibios y sangre según el índice de shock, reviso placenta y canal, y si no cede misoprostol o ergonovina, balón y cirugía."),
      trib("B", "Caso 2 (ficticio). Romina, 34 años, 33 semanas, sangrado rojo indoloro con útero blando. ¿Qué hacés?", "Sospecho placenta previa: no hago tacto, estabilizo, ecografía para ubicar la placenta, monitoreo fetal, corticoides para la maduración pulmonar según la edad gestacional, anti-D si es Rh negativa y plan de cesárea según el sangrado."),
      trib("C", "Caso 3 (ficticio). Florencia, 26 años, 7 semanas de atraso, dolor pelviano, mareo y prueba positiva; ecografía con útero vacío y líquido libre. ¿Qué hacés?", "Sospecho ectópico roto: reanimación con dos accesos y sangre, y cirugía urgente con ginecología."),
    ]),

    preguntas: s("williams-hem goodman-hem", [
      trib("B", "¿Por qué se masajea el útero en la atonía?", "Porque estimula la contracción del miometrio, que comprime los vasos del lecho placentario."),
      trib("B", "¿Por qué el índice de shock es útil en obstetricia?", "Porque detecta la pérdida importante antes de que baje la presión, ya que la embarazada compensa mucho."),
      trib("C", "¿Por qué se evita el exceso de cristaloides en la hemorragia masiva?", "Porque diluye los factores de coagulación, enfría a la paciente y empeora la coagulopatía."),
      trib("C", "¿Por qué no se hace tacto en un sangrado del tercer trimestre sin ecografía?", "Porque si hay placenta previa el tacto puede desprenderla y producir una hemorragia masiva."),
    ]),

    bibliografia: s("msal-hem oms-hem figo-hem williams-hem robbins-hem goodman-hem", [
      t("A", "El manejo sigue las guías del Ministerio de Salud sobre hemorragia posparto y código rojo, las recomendaciones de la OMS y de la FIGO y los tratados de obstetricia, patología y farmacología. Las dosis y umbrales se cotejan con la edición vigente."),
    ]),
  },
};
