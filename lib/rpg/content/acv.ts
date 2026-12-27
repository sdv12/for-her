import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de accidente cerebrovascular. Ventanas de tiempo, umbrales de presión, dosis y criterios de
 * trombectomía en "verificar" (dependen de la guía vigente).
 */

export const FARMACOS_ACV: Record<string, Farmaco> = {
  alteplasa: {
    id: "alteplasa",
    nombre: "Alteplasa (trombolíticos)",
    grupo: "Activadores tisulares del plasminógeno recombinantes",
    diana: "Plasminógeno unido a la fibrina del trombo.",
    mecanismo: "Convierte el plasminógeno unido a la fibrina en plasmina, que degrada la fibrina y disuelve el trombo, restituyendo el flujo en la arteria ocluida.",
    efectos: "Recanaliza la arteria y salva la penumbra isquémica si se da a tiempo: aumenta la proporción de pacientes que quedan independientes. El beneficio cae con cada minuto de demora.",
    indicaciones: "ACV isquémico agudo con déficit discapacitante dentro de la ventana de tiempo desde el último momento en que se vio bien al paciente, con tomografía sin hemorragia y sin contraindicaciones. Otros trombolíticos, como la tenecteplasa, según la guía vigente.",
    contraindicaciones: "Hemorragia intracraneal en la imagen, presión arterial por encima del umbral pese al tratamiento, anticoagulación efectiva o coagulopatía, plaquetas bajas, cirugía mayor o trauma reciente, sangrado activo, ACV o traumatismo de cráneo reciente, glucemia muy baja o muy alta no corregida.",
    adversos: "Hemorragia intracraneal sintomática (la más grave), sangrados sistémicos, angioedema orolingual (más con IECA).",
    interacciones: "Anticoagulantes y antiagregantes aumentan el sangrado: no se dan antitrombóticos en las 24 horas siguientes salvo indicación. Los IECA aumentan el riesgo de angioedema.",
    eleccion: "Se elige porque es el tratamiento farmacológico que reperfunde en el ACV isquémico agudo; el tiempo hasta la aguja es lo que más pesa.",
    fuentes: ["goodman-acv", "aha-acv"],
    verificar: ["Ventana de tiempo, dosis, umbral de presión y lista de contraindicaciones según la guía vigente."],
  },
  aspirina: {
    id: "aspirina",
    nombre: "Ácido acetilsalicílico (aspirina) como antiagregante",
    grupo: "Antiagregantes plaquetarios: inhibidores de la ciclooxigenasa",
    diana: "Ciclooxigenasa 1 de las plaquetas.",
    mecanismo: "Acetila de forma irreversible la ciclooxigenasa 1 plaquetaria y bloquea la síntesis de tromboxano A2, que promueve la agregación y la vasoconstricción. Como la plaqueta no tiene núcleo, el efecto dura toda su vida.",
    efectos: "Reduce la agregación plaquetaria y los eventos trombóticos arteriales: recurrencia del ACV isquémico, infarto y muerte vascular.",
    indicaciones: "ACV isquémico agudo no trombolizado (en las primeras horas, tras descartar hemorragia), prevención secundaria del ACV no cardioembólico y del AIT, cardiopatía isquémica. En AIT de alto riesgo o ACV menor puede combinarse con clopidogrel por un tiempo corto.",
    contraindicaciones: "Hemorragia intracraneal, sangrado activo, alergia a la aspirina, úlcera activa. No reemplaza a la anticoagulación en la fibrilación auricular.",
    adversos: "Sangrado digestivo y úlcera, sangrado intracraneal raro, broncoespasmo en sensibles, tinnitus en dosis altas.",
    interacciones: "Anticoagulantes, otros antiagregantes, antiinflamatorios e inhibidores de la recaptación de serotonina aumentan el sangrado. El ibuprofeno tomado antes puede interferir con su efecto antiagregante.",
    eleccion: "Se elige por su eficacia, bajo costo y dosis diaria única en la prevención secundaria del ACV no cardioembólico.",
    fuentes: ["goodman-acv", "aha-acv"],
    verificar: ["Dosis, momento de inicio y duración de la doble antiagregación según la guía vigente."],
  },
};

export const ACV_ORAL: PreguntaOral[] = [
  oral("acv-or-def", 1, "definicion", "Defina ACV y sus tipos, y qué es un AIT.",
    "El ACV es un déficit neurológico focal de comienzo brusco por una causa vascular. Puede ser isquémico, el más frecuente, por oclusión de una arteria, o hemorrágico, por rotura de un vaso, intraparenquimatoso o subaracnoideo. El accidente isquémico transitorio es un episodio de disfunción neurológica por isquemia focal sin infarto en la imagen, que se resuelve, y es una advertencia de un ACV inminente.",
    "acv-or-hora",
    "Déficit focal brusco de causa vascular|deficit;focal;brusco|¿Qué es un ACV?|Un déficit neurológico focal de comienzo brusco por una causa vascular.",
    "Isquémico o hemorrágico|isquemic;hemorragic|¿Qué tipos hay?|Isquémico, el más frecuente, y hemorrágico.",
    "AIT: sin infarto, advertencia|transitorio;advertencia;sin infarto|¿Qué es un AIT?|Disfunción por isquemia sin infarto en la imagen; anuncia un ACV."),
  oral("acv-or-hora", 2, "diagnostico", "¿Qué hace ante un paciente que llega con un déficit neurológico brusco de 90 minutos de evolución?",
    "Activo el código ACV: el tiempo es cerebro. Confirmo la hora en que se lo vio bien por última vez, evalúo la vía aérea, la respiración y la circulación, mido la glucemia para descartar hipoglucemia, y gradúo el déficit con la escala NIHSS. Pido una tomografía de cerebro sin contraste urgente para descartar hemorragia, y angiotomografía si se sospecha oclusión de un gran vaso. Si es isquémico y no hay contraindicaciones, indico trombólisis endovenosa y evalúo trombectomía.",
    "acv-or-trom",
    "Código ACV: hora de último momento visto bien|ultima vez;visto bien;hora|¿Qué dato no podés olvidar?|La hora en que se lo vio bien por última vez.",
    "Glucemia y NIHSS|glucemia;nihss|¿Qué medís en la cama?|La glucemia, para descartar hipoglucemia, y la escala NIHSS.",
    "Tomografía sin contraste para descartar hemorragia|tomografia;hemorragia|¿Qué imagen pedís primero?|Tomografía de cerebro sin contraste para descartar hemorragia.",
    "Trombólisis y evaluar trombectomía|trombolisis;trombectomia|¿Qué tratamiento?|Trombólisis si no hay contraindicaciones y evaluar trombectomía."),
  oral("acv-or-trom", 2, "tto-farmacologico", "¿Cuándo indica trombólisis y cuándo trombectomía en el ACV isquémico?",
    "La trombólisis endovenosa con alteplasa o tenecteplasa se indica en el ACV isquémico con déficit discapacitante dentro de la ventana de tiempo, con tomografía sin hemorragia, presión controlada por debajo del umbral y sin contraindicaciones como anticoagulación o cirugía reciente. La trombectomía mecánica se indica en la oclusión de un gran vaso proximal, demostrada por angiotomografía, dentro de su ventana, que en pacientes seleccionados por imagen se extiende varias horas. Pueden combinarse.",
    "acv-or-pa",
    "Trombólisis dentro de la ventana sin hemorragia|trombolisis;ventana;alteplasa|¿Cuándo trombolizás?|Dentro de la ventana, sin hemorragia y sin contraindicaciones.",
    "Contraindicaciones|anticoagula;contraindica;cirugia|¿Qué la contraindica?|Hemorragia, anticoagulación, cirugía o trauma reciente, presión no controlada.",
    "Trombectomía en oclusión de gran vaso|trombectomia;gran vaso|¿Cuándo trombectomía?|En la oclusión de un gran vaso proximal demostrada por angiotomografía."),
  oral("acv-or-pa", 3, "tto-no-farmacologico", "¿Cómo maneja la presión arterial en el ACV agudo?",
    "En el ACV isquémico no se baja la presión de rutina, porque la penumbra depende de la presión de perfusión y la autorregulación está alterada; se tolera hipertensión salvo que esté muy alta. Si voy a trombolizar, la bajo por debajo del umbral de la trombólisis antes y la mantengo controlada después. En la hemorragia intraparenquimatosa, en cambio, se baja de forma más activa para reducir el crecimiento del hematoma.",
    null,
    "En el isquémico se tolera la hipertensión|tolera;no se baja;penumbra|¿Bajás la presión en el isquémico?|No de rutina: la penumbra depende de la presión de perfusión.",
    "Bajarla antes de trombolizar|trombolizar;umbral;antes|¿Y si vas a trombolizar?|Se baja por debajo del umbral antes y se controla después.",
    "En la hemorragia se baja más activamente|hemorragia;hematoma|¿Y en la hemorragia?|Se baja de forma más activa para frenar el crecimiento del hematoma."),
  oral("acv-or-pen", 2, "fp-sistemica", "Explique el concepto de penumbra isquémica.",
    "Cuando se ocluye una arteria, el centro del territorio queda con un flujo tan bajo que las neuronas mueren en minutos: es el núcleo del infarto. Alrededor queda una zona con flujo reducido por la circulación colateral, en la que las neuronas dejan de funcionar pero siguen vivas por un tiempo: es la penumbra. La penumbra es rescatable si se reperfunde a tiempo, y por eso el tratamiento es tiempo dependiente.",
    null,
    "Núcleo con muerte neuronal rápida|nucleo;mueren|¿Qué es el núcleo?|La zona central con flujo muy bajo donde las neuronas mueren en minutos.",
    "Penumbra disfuncional pero viva|penumbra;colateral|¿Qué es la penumbra?|Tejido con flujo reducido que no funciona pero sigue vivo.",
    "Rescatable si se reperfunde a tiempo|rescatable;reperfun;tiempo|¿Por qué importa?|Porque se puede rescatar si se reperfunde a tiempo."),
  oral("acv-or-sec", 2, "prevencion", "¿Cómo hace la prevención secundaria después de un ACV isquémico?",
    "Depende de la causa. Si es aterotrombótico o lacunar, antiagregación con aspirina o clopidogrel, estatina de alta intensidad y control de la presión, la diabetes y el tabaco; si hay estenosis carotídea sintomática significativa, endarterectomía o stent. Si es cardioembólico por fibrilación auricular, anticoagulación en lugar de antiagregación. Además actividad física, dieta y dejar de fumar.",
    null,
    "Antiagregación y estatina en el aterotrombótico|antiagrega;aspirina;estatina|¿Qué indicás si es aterotrombótico?|Antiagregación y estatina de alta intensidad.",
    "Control de factores de riesgo|presion;tabaco;diabetes|¿Qué factores controlás?|Presión, diabetes, lípidos y tabaco.",
    "Anticoagulación en la fibrilación auricular|anticoagula;fibrilacion|¿Y si tiene fibrilación auricular?|Anticoagulación en lugar de antiagregación.",
    "Endarterectomía en estenosis carotídea sintomática|endarterectomia;carotid|¿Y si tiene estenosis carotídea?|Endarterectomía o stent si es sintomática y significativa."),
  oral("acv-or-sint", 1, "manifestaciones", "¿Cómo se reconoce un ACV en la comunidad?",
    "Con señales simples: la cara caída de un lado, la debilidad de un brazo o una pierna y la dificultad para hablar o entender, de comienzo brusco. Ante cualquiera de ellas hay que llamar a la emergencia y anotar la hora de inicio, porque el tratamiento depende del tiempo. También pueden aparecer pérdida de visión, vértigo con inestabilidad o una cefalea brusca e intensa.",
    null,
    "Cara, brazo y habla|cara;brazo;habla|¿Qué señales buscás?|Cara caída, debilidad de un brazo o pierna y dificultad para hablar.",
    "Llamar a la emergencia y anotar la hora|emergencia;hora|¿Qué hay que hacer?|Llamar a la emergencia y anotar la hora de inicio.",
    "Otras señales: visión, vértigo, cefalea brusca|vision;vertigo;cefalea|¿Qué otras formas hay?|Pérdida de visión, vértigo con inestabilidad o cefalea brusca intensa."),
  oral("acv-or-mim", 2, "diferenciales", "¿Qué cuadros simulan un ACV?",
    "La hipoglucemia, que se descarta siempre midiendo la glucemia, las convulsiones con parálisis posterior de Todd, la migraña con aura, los tumores y abscesos cerebrales, el hematoma subdural, la encefalopatía hipertensiva, los trastornos funcionales y las infecciones sistémicas que reactivan un déficit previo. Por eso se mide la glucemia y se hace una imagen antes de tratar.",
    null,
    "Hipoglucemia|hipoglucemia;glucemia|¿Cuál descartás siempre?|La hipoglucemia, midiendo la glucemia.",
    "Convulsiones con parálisis de Todd y migraña|todd;convulsion;migrana|¿Qué cuadros neurológicos?|Convulsiones con parálisis de Todd y migraña con aura.",
    "Tumores, subdural e infecciones|tumor;subdural;infeccion|¿Qué lesiones estructurales?|Tumores, abscesos, hematoma subdural."),
];

export const ACV_EXPEDIENTE: ExpedienteManual = {
  id: "acv",
  campaign: "acv",
  resumen:
    "Déficit neurológico focal de comienzo brusco por oclusión o rotura de un vaso cerebral. El isquémico es tiempo dependiente: la penumbra se rescata si se reperfunde a tiempo con trombólisis o trombectomía. Después, la prevención secundaria depende de la causa.",
  relacionados: ["hta", "diabetes", "coronaria", "tev", "epilepsia"],
  oral: ACV_ORAL,
  secciones: {
    definicion: s("aha-acv harrison-acv", [
      t("A", "El accidente cerebrovascular (ACV) es un déficit neurológico focal de comienzo brusco por una causa vascular. El ACV isquémico (la mayoría) se debe a la oclusión de una arteria; el hemorrágico, a la rotura de un vaso (hemorragia intraparenquimatosa o subaracnoidea). El accidente isquémico transitorio (AIT) es un episodio de disfunción neurológica por isquemia focal sin infarto en la imagen."),
      q("A", "acv-def-1", "conocimiento", 1, "¿Qué es un AIT?", "Una disfunción neurológica por isquemia focal que se resuelve, sin infarto en la imagen: anuncia un riesgo alto de ACV en los días siguientes.",
        "+Disfunción por isquemia focal sin infarto en la imagen|Es una advertencia de ACV.",
        "-Un ACV hemorrágico pequeño|Es isquémico.",
        "-Una migraña con aura|Es un diferencial.",
        "-Un ACV que deja secuelas leves|Si hay infarto, es un ACV."),
    ]),

    clasificacion: s("aha-acv harrison-acv", [
      tab("A", "Clasificación etiológica del ACV isquémico (TOAST)", "Tipo|Mecanismo|Pista", [
        "Aterotrombótico de gran vaso|Placa con trombosis o embolia arteria-arteria|Estenosis carotídea, factores de riesgo",
        "Cardioembólico|Émbolo del corazón|Fibrilación auricular, infarto reciente, valvulopatía",
        "Lacunar (pequeño vaso)|Lipohialinosis de arterias perforantes|Hipertensión, diabetes; síndromes lacunares",
        "Otra causa determinada|Disección, vasculitis, trombofilias|Jóvenes, dolor cervical",
        "Indeterminado|Sin causa o con varias|Estudio completo",
      ]),
      q("B", "acv-cla-1", "conocimiento", 2, "¿Por qué importa la clasificación etiológica del ACV isquémico?", "Porque la prevención secundaria depende de la causa: anticoagulación en el cardioembólico, antiagregación y revascularización en el aterotrombótico.",
        "+Porque la prevención secundaria depende de la causa|Cambia el tratamiento a largo plazo.",
        "-Solo por razones estadísticas|Cambia la conducta.",
        "-Porque decide si hubo ACV|No define el diagnóstico.",
        "-No importa|Es central para prevenir."),
    ]),

    epidemiologia: s("harrison-acv aha-acv", [
      t("A", "El ACV es una de las principales causas de muerte y la primera causa de discapacidad adquirida en adultos. La mayoría son isquémicos. El riesgo aumenta con la edad, pero un número importante ocurre en menores de 65 años."),
      q("A", "acv-epi-1", "conocimiento", 1, "¿Qué tipo de ACV es el más frecuente?", "El isquémico, que representa la gran mayoría.",
        "+El isquémico|Es la gran mayoría.",
        "-El hemorrágico intraparenquimatoso|Es menos frecuente.",
        "-La hemorragia subaracnoidea|Es la menos frecuente.",
        "-Todos por igual|Predomina claramente el isquémico."),
    ]),

    etiologia: s("harrison-acv", [
      t("A", "Isquémico: aterosclerosis de grandes arterias, embolia cardíaca (sobre todo fibrilación auricular), enfermedad de pequeño vaso, disecciones (jóvenes), trombofilias, vasculitis. Hemorrágico intraparenquimatoso: hipertensión (ganglios basales, tálamo, protuberancia, cerebelo), angiopatía amiloide (lobar, en mayores), anticoagulación, malformaciones. Hemorragia subaracnoidea: aneurismas rotos."),
      q("B", "acv-eti-1", "integracion", 2, "Mujer de 38 años con dolor cervical tras una manipulación y luego un déficit hemisférico. ¿Qué causa sospechás?", "Disección de la arteria carótida o vertebral: causa importante de ACV en jóvenes, con dolor cervical o facial.",
        "+Disección arterial cervical|Causa frecuente en jóvenes.",
        "-Aterosclerosis avanzada|Es menos probable a esa edad sin factores.",
        "-Fibrilación auricular|No explica el dolor cervical.",
        "-Migraña sin aura|No explica el déficit."),
    ]),

    factores: s("aha-acv esc-fa", [
      t("A", "Modificables: hipertensión (el más importante), fibrilación auricular, diabetes, tabaquismo, dislipemia, sedentarismo, obesidad, alcohol, apnea del sueño. No modificables: edad, antecedentes familiares, ACV o AIT previo. En la fibrilación auricular el riesgo se estima con el puntaje CHA2DS2-VASc."),
      q("A", "acv-fac-1", "integracion", 1, "¿Cuál es el factor de riesgo modificable más importante para el ACV?", "La hipertensión arterial, cuyo control reduce mucho el riesgo.",
        "+La hipertensión arterial|Su control reduce mucho el riesgo.",
        "-La talla|No es un factor.",
        "-El grupo sanguíneo|No es un factor modificable.",
        "-La miopía|No tiene relación."),
    ], ["Puntaje CHA2DS2-VASc y umbrales de anticoagulación según la guía vigente."]),

    anatomia: s("latarjet-acv argente-acv", [
      t("A", "Circulación anterior (carótidas internas): arteria cerebral media (cara lateral del hemisferio: cara y brazo, lenguaje en el hemisferio dominante) y anterior (cara medial: pierna). Circulación posterior (vertebrales y basilar): cerebral posterior (corteza visual), tronco, cerebelo. El polígono de Willis conecta ambas y permite colaterales."),
      tab("B", "Territorios y síndromes", "Arteria|Déficit típico", [
        "Cerebral media|Hemiparesia e hipoestesia faciobraquial contralateral, afasia (dominante) o heminegligencia (no dominante), hemianopsia",
        "Cerebral anterior|Paresia de la pierna contralateral, abulia",
        "Cerebral posterior|Hemianopsia homónima contralateral",
        "Vertebrobasilar|Vértigo, diplopía, disartria, ataxia, déficits cruzados, alteración de la conciencia",
        "Lacunar|Hemiparesia motora pura, hemihipoestesia pura, ataxia-hemiparesia, disartria-mano torpe",
      ]),
      corr("B", "Arteria cerebral media izquierda", "Irriga la corteza motora de cara y brazo y las áreas del lenguaje", "Oclusión", "Hemiparesia derecha de predominio faciobraquial con afasia"),
      q("B", "acv-ana-1", "clinica", 2, "Hemiparesia derecha de predominio faciobraquial con afasia. ¿Qué arteria está comprometida?", "La cerebral media izquierda: irriga la corteza motora de cara y brazo y las áreas del lenguaje del hemisferio dominante.",
        "+Cerebral media izquierda|Cara y brazo más afasia.",
        "-Cerebral anterior derecha|Daría paresia de la pierna izquierda.",
        "-Cerebral posterior izquierda|Daría hemianopsia.",
        "-Basilar|Daría signos de tronco."),
    ]),

    histologia: s("robbins", [
      t("A", "La neurona depende del aporte continuo de oxígeno y glucosa. Tras la isquemia aparecen las «neuronas rojas» (eosinofílicas) a las horas, luego infiltrado de neutrófilos, macrófagos que fagocitan el tejido (días a semanas) y finalmente una cavidad rodeada de gliosis. El cerebro sufre necrosis por licuefacción."),
      q("C", "acv-his-1", "fisiopatologia", 3, "¿Qué tipo de necrosis produce el infarto cerebral?", "Necrosis por licuefacción, que termina en una cavidad con gliosis.",
        "+Necrosis por licuefacción|Termina en una cavidad con gliosis.",
        "-Necrosis coagulativa como en el corazón|El cerebro se licúa.",
        "-Necrosis caseosa|Es típica de la tuberculosis.",
        "-Necrosis grasa|Es típica del páncreas."),
    ]),

    fisiologia: s("guyton-acv", [
      t("A", "El cerebro recibe una fracción importante del gasto cardíaco y no almacena energía. La autorregulación mantiene el flujo cerebral constante en un rango amplio de presión arterial; en la isquemia aguda se pierde, y el flujo en la penumbra pasa a depender directamente de la presión. Por eso no se baja la presión de rutina en el ACV isquémico agudo."),
      q("B", "acv-fis-1", "terapeutica", 2, "¿Por qué no se baja la presión de rutina en el ACV isquémico agudo?", "Porque la autorregulación está perdida en la zona isquémica y el flujo de la penumbra depende de la presión: bajarla puede extender el infarto.",
        "+Porque la penumbra depende de la presión al perderse la autorregulación|Bajarla puede agrandar el infarto.",
        "-Porque la presión siempre está baja|Suele estar alta.",
        "-Porque los antihipertensivos están prohibidos|Se usan en situaciones definidas.",
        "-Porque no influye en el cerebro|Influye en la perfusión."),
    ]),

    bioquimica: s("guyton-acv robbins", [
      t("A", "Sin oxígeno cae el ATP, fallan las bombas de sodio y potasio, la neurona se despolariza y libera glutamato, que activa receptores NMDA y deja entrar calcio (excitotoxicidad). El calcio activa enzimas que dañan la célula, se generan radicales libres y edema citotóxico. La hipoglucemia puede producir déficits focales que simulan un ACV."),
      q("A", "acv-bio-1", "diagnostico", 1, "¿Qué medición se hace siempre antes de tratar un supuesto ACV?", "La glucemia: la hipoglucemia puede simular un ACV y se corrige en minutos.",
        "+La glucemia|La hipoglucemia simula un ACV.",
        "-El colesterol|No cambia la conducta aguda.",
        "-La hemoglobina glicosilada|No es urgente.",
        "-La función tiroidea|No es urgente."),
    ]),

    "fp-molecular": s("guyton-acv robbins", [
      cad("A", "Cascada isquémica", "Oclusión|Cae el flujo|Falta oxígeno y glucosa.", "Energía|Cae el ATP|Fallan las bombas iónicas.", "Excitotoxicidad|Glutamato y entrada de calcio|Activación de enzimas destructivas.", "Daño|Radicales libres, edema citotóxico|Muerte neuronal.", "Inflamación|Ruptura de la barrera hematoencefálica|Edema vasogénico y riesgo de transformación hemorrágica."),
    ]),

    "fp-sistemica": s("aha-acv guyton-acv", [
      cad("A", "Núcleo y penumbra", "Oclusión|Una arteria se ocluye|Por trombo o émbolo.", "Núcleo|Flujo muy bajo en el centro|Muerte neuronal en minutos.", "Penumbra|Flujo reducido por colaterales|Neuronas que no funcionan pero viven.", "Tiempo|La penumbra se convierte en núcleo con los minutos|Se pierden millones de neuronas por minuto.", "Rescate|La reperfusión salva la penumbra|Trombólisis y trombectomía."),
      q("B", "acv-fps-1", "fisiopatologia", 2, "¿Qué se intenta salvar con la trombólisis?", "La penumbra isquémica: tejido con flujo reducido que todavía no murió y se recupera si se reperfunde a tiempo.",
        "+La penumbra isquémica|Es tejido rescatable.",
        "-El núcleo del infarto|Ya está muerto.",
        "-Las neuronas del otro hemisferio|No están en riesgo.",
        "-La médula espinal|No es el objetivo."),
    ]),

    "anatomia-patologica": s("robbins", [
      t("A", "Infarto isquémico pálido (trombótico) o hemorrágico (embólico, por reperfusión del territorio dañado). Infartos lacunares: pequeñas cavidades en ganglios basales, cápsula interna, tálamo y protuberancia por lipohialinosis. Hemorragia hipertensiva: ganglios basales, tálamo, protuberancia y cerebelo, por microaneurismas de Charcot-Bouchard. Angiopatía amiloide: hemorragias lobares en mayores."),
      q("B", "acv-ap-1", "integracion", 2, "Hipertenso de 60 años con hemorragia en los ganglios basales. ¿Qué causa es la más probable?", "La hemorragia hipertensiva: la hipertensión crónica daña las arterias perforantes de ganglios basales, tálamo, protuberancia y cerebelo.",
        "+Hemorragia hipertensiva de arterias perforantes|Es la localización típica.",
        "-Angiopatía amiloide|Da hemorragias lobares en mayores.",
        "-Aneurisma de la comunicante anterior|Da hemorragia subaracnoidea.",
        "-Tumor|Es una causa menos frecuente."),
    ]),

    manifestaciones: s("argente-acv aha-acv", [
      t("A", "Comienzo brusco de debilidad o adormecimiento de un lado del cuerpo, desviación de la comisura bucal, dificultad para hablar o entender, pérdida de visión de un ojo o de un hemicampo, vértigo con inestabilidad, ataxia. La cefalea brusca e intensa («la peor de la vida») sugiere hemorragia subaracnoidea. En la comunidad se enseñan señales simples: cara, brazo, habla y tiempo."),
      perla("B", "La hora que importa no es la de llegada sino la última vez que se vio bien al paciente: si se despertó con el déficit, cuenta la hora en que se acostó sin él."),
      q("A", "acv-man-1", "clinica", 1, "Una persona se despierta con hemiparesia; se acostó bien a las 23. ¿Qué hora tomás como inicio?", "Las 23: se toma la última vez que se la vio bien, porque no se sabe cuándo empezó.",
        "+Las 23, la última vez que se la vio bien|Define la ventana terapéutica.",
        "-La hora en que se despertó|No se sabe si empezó antes.",
        "-La hora de llegada al hospital|No es el inicio.",
        "-No importa la hora|Define el tratamiento."),
    ]),

    semiologia: s("argente-acv aha-acv", [
      t("A", "Examen neurológico dirigido: nivel de conciencia, lenguaje, campos visuales, mirada, fuerza y sensibilidad faciobraquiocrural, coordinación, negligencia. Se gradúa con la escala NIHSS, que guía la indicación de tratamiento y el pronóstico. Se buscan fibrilación auricular, soplos carotídeos y signos de trauma."),
      q("B", "acv-sem-1", "diagnostico", 2, "¿Para qué sirve la escala NIHSS?", "Para cuantificar el déficit neurológico: guía la indicación de tratamiento, sugiere oclusión de gran vaso si es alta y estima el pronóstico.",
        "+Para cuantificar el déficit y guiar el tratamiento|También estima el pronóstico.",
        "-Para diagnosticar hemorragia|La hemorragia la muestra la imagen.",
        "-Para medir la presión intracraneal|No la mide.",
        "-Para elegir el antiagregante|No es su función."),
    ]),

    diagnostico: s("aha-acv", [
      cad("A", "Código ACV", "Reconocer|Déficit focal brusco|Hora de último momento visto bien.", "Estabilizar|Vía aérea, respiración, circulación|Glucemia capilar ya.", "Graduar|NIHSS|Gravedad y sospecha de gran vaso.", "Imagen|Tomografía sin contraste urgente|Descarta hemorragia; angiotomografía si se sospecha gran vaso.", "Tratar|Trombólisis y/o trombectomía si corresponde|El tiempo puerta-aguja es la meta."),
      q("A", "acv-dx-1", "diagnostico", 1, "¿Cuál es el primer estudio de imagen ante un ACV agudo?", "La tomografía de cerebro sin contraste, para descartar hemorragia antes de decidir la trombólisis.",
        "+Tomografía de cerebro sin contraste|Descarta hemorragia.",
        "-Electroencefalograma|No es el estudio inicial.",
        "-Punción lumbar|No es el estudio inicial.",
        "-Ecografía abdominal|No tiene relación."),
    ]),

    criterios: s("aha-acv", [
      t("A", "La decisión de trombólisis se basa en: ACV isquémico con déficit discapacitante, tiempo desde el último momento visto bien dentro de la ventana, tomografía sin hemorragia, presión controlable por debajo del umbral, glucemia corregida y ausencia de contraindicaciones. La trombectomía se indica en la oclusión de un gran vaso proximal de la circulación anterior (y en casos de basilar) dentro de su ventana, ampliada en pacientes seleccionados por imagen."),
      q("B", "acv-cri-1", "terapeutica", 2, "Paciente con ACV isquémico a las 2 horas, que toma un anticoagulante con efecto pleno. ¿Lo trombolizás?", "No: la anticoagulación efectiva contraindica la trombólisis por riesgo de hemorragia; se evalúa la trombectomía.",
        "+No, la anticoagulación efectiva la contraindica; evalúo trombectomía|Riesgo de hemorragia.",
        "-Sí, siempre que esté en ventana|Hay contraindicaciones.",
        "-Sí, con el doble de dosis|Aumentaría el sangrado.",
        "-No hago nada|Puede haber alternativas."),
    ], ["Criterios y ventanas de trombólisis y trombectomía según la guía vigente."]),

    laboratorio: s("aha-acv", [
      t("A", "Urgente: glucemia (antes de todo), hemograma con plaquetas, coagulograma, función renal, ionograma, troponina; sin demorar la trombólisis salvo que se sospeche coagulopatía. Después, para la causa: perfil lipídico, hemoglobina glicosilada, estudios de trombofilia en jóvenes seleccionados."),
      q("B", "acv-lab-1", "diagnostico", 2, "¿Hay que esperar todos los resultados del laboratorio para trombolizar?", "No: solo la glucemia es obligatoria antes; el resto no debe demorar la trombólisis salvo sospecha de coagulopatía o anticoagulación.",
        "+No, salvo la glucemia y sospecha de coagulopatía|El tiempo es cerebro.",
        "-Sí, siempre todos los análisis|La demora reduce el beneficio.",
        "-Sí, el perfil lipídico|No cambia la conducta aguda.",
        "-Sí, la hemoglobina glicosilada|No cambia la conducta aguda."),
    ]),

    imagenes: s("aha-acv", [
      t("A", "Tomografía sin contraste: descarta hemorragia (hiperdensa) y puede mostrar signos tempranos de isquemia. Angiotomografía: muestra la oclusión de gran vaso. Tomografía de perfusión o resonancia: estiman núcleo y penumbra para seleccionar pacientes en ventanas extendidas. Resonancia con difusión: muy sensible para el infarto agudo. Ecodoppler de vasos del cuello y ecocardiograma: buscan la causa."),
      q("B", "acv-img-1", "diagnostico", 2, "¿Para qué se pide la angiotomografía en el ACV agudo?", "Para buscar la oclusión de un gran vaso, que define la indicación de trombectomía.",
        "+Para buscar oclusión de gran vaso y decidir trombectomía|Es la indicación principal.",
        "-Para descartar hemorragia|Eso lo hace la tomografía sin contraste.",
        "-Para ver el corazón|No es su objetivo.",
        "-Para medir la glucemia cerebral|No lo hace."),
    ]),

    diferenciales: s("harrison-acv argente-acv", [
      t("A", "Simuladores de ACV: hipoglucemia, convulsiones con parálisis de Todd, migraña con aura, tumores y abscesos, hematoma subdural, encefalopatía hipertensiva, trastornos funcionales, vértigo periférico, infecciones que reactivan un déficit previo."),
      q("B", "acv-dif-1", "diferencial", 2, "Un paciente con epilepsia tiene una convulsión y después debilidad de un brazo que mejora en horas. ¿Qué pensás?", "Parálisis de Todd: déficit transitorio posictal que simula un ACV.",
        "+Parálisis de Todd posictal|Mejora en horas.",
        "-ACV hemorrágico seguro|No es lo más probable.",
        "-Esclerosis múltiple|No explica el cuadro.",
        "-Hipotiroidismo|No explica el déficit focal."),
      q("C", "acv-dif-2", "diferencial", 3, "Vértigo agudo con ataxia, disartria y diplopía. ¿Por qué no lo tratás como un vértigo periférico?", "Porque los signos de tronco y cerebelo sugieren isquemia vertebrobasilar: es un ACV de circulación posterior.",
        "+Porque los signos de tronco sugieren ACV vertebrobasilar|El vértigo periférico no da signos focales.",
        "-Porque el vértigo periférico da siempre diplopía|El vértigo periférico no da diplopía.",
        "-Porque es una otitis|No explica los signos focales.",
        "-Porque es ansiedad|No explica los signos focales."),
    ]),

    "tto-no-farmacologico": s("aha-acv", [
      t("A", "Unidades de ACV con equipo especializado (reducen mortalidad y discapacidad), cabecera según tolerancia, evaluación de la deglución antes de dar comida o medicación por boca (prevención de neumonía aspirativa), control de glucemia y temperatura, prevención de trombosis venosa, movilización y rehabilitación temprana (kinesiología, fonoaudiología, terapia ocupacional). Trombectomía mecánica en la oclusión de gran vaso. En la hemorragia, evacuación quirúrgica en casos seleccionados (cerebelosa con compresión)."),
      q("A", "acv-tnf-1", "terapeutica", 1, "¿Qué hay que evaluar antes de darle de comer a un paciente con ACV?", "La deglución: la disfagia es frecuente y causa neumonía aspirativa.",
        "+La deglución|Previene la neumonía aspirativa.",
        "-El colesterol|No es necesario para comer.",
        "-La vista|No es lo prioritario.",
        "-Nada|La disfagia es frecuente."),
    ]),

    "tto-farmacologico": s("aha-acv goodman-acv esc-fa", [
      t("A", "Isquémico agudo: trombólisis endovenosa si está indicada; si no, aspirina en las primeras horas tras descartar hemorragia (24 horas después de la trombólisis). AIT de alto riesgo o ACV menor: doble antiagregación por un tiempo corto. Prevención secundaria: antiagregación en el no cardioembólico, anticoagulación en la fibrilación auricular, estatina de alta intensidad, antihipertensivos. Hemorrágico: control activo de la presión y reversión de la anticoagulación."),
      far("A", "alteplasa"),
      far("A", "aspirina"),
      q("A", "acv-tf-1", "terapeutica", 1, "¿Qué fármaco de prevención secundaria corresponde a un ACV cardioembólico por fibrilación auricular?", "Un anticoagulante: previene la formación de trombos en la aurícula. La aspirina no es suficiente.",
        "+Un anticoagulante|La aspirina no previene bien la embolia de la fibrilación auricular.",
        "-Aspirina sola|Es insuficiente en la fibrilación auricular.",
        "-Ningún fármaco|Tiene alto riesgo de recurrencia.",
        "-Un antibiótico|No tiene relación."),
      q("B", "acv-tf-2", "terapeutica", 2, "Hemorragia intraparenquimatosa en un paciente anticoagulado con warfarina. ¿Qué hacés?", "Revierto la anticoagulación de inmediato (vitamina K más concentrado de complejo protrombínico) y controlo la presión.",
        "+Revierto la anticoagulación y controlo la presión|Reduce el crecimiento del hematoma.",
        "-Sigo con la warfarina|Agranda el hematoma.",
        "-Doy trombólisis|Está contraindicada.",
        "-Agrego aspirina|Aumenta el sangrado."),
    ], ["Dosis y tiempos de aspirina, doble antiagregación, estatinas y reversión de anticoagulantes según la guía vigente."]),

    mecanismos: s("goodman-acv", [
      t("A", "La alteplasa activa el plasminógeno unido a la fibrina y disuelve el trombo. La aspirina bloquea de forma irreversible la ciclooxigenasa 1 plaquetaria y el tromboxano A2. El clopidogrel bloquea el receptor P2Y12 de ADP. Los anticoagulantes orales directos inhiben el factor Xa o la trombina; la warfarina bloquea la síntesis de factores dependientes de vitamina K. Las estatinas inhiben la HMG-CoA reductasa y estabilizan la placa."),
      q("B", "acv-mec-1", "terapeutica", 2, "¿Por qué el efecto de la aspirina sobre las plaquetas dura días?", "Porque inhibe la ciclooxigenasa de forma irreversible y la plaqueta, sin núcleo, no puede fabricar nueva enzima: el efecto dura su vida.",
        "+Porque la inhibición es irreversible y la plaqueta no tiene núcleo|Dura la vida de la plaqueta.",
        "-Porque se acumula en la grasa|No es el mecanismo.",
        "-Porque tiene vida media de semanas|Su vida media es corta.",
        "-No dura días|Dura la vida de la plaqueta."),
    ]),

    indicaciones: s("aha-acv esc-fa", [
      t("A", "Trombólisis: ACV isquémico en ventana sin contraindicaciones. Trombectomía: oclusión de gran vaso. Antiagregantes: ACV no cardioembólico y AIT. Anticoagulantes: fibrilación auricular y otras fuentes cardioembólicas, con un momento de inicio que depende del tamaño del infarto. Endarterectomía o stent carotídeo: estenosis sintomática significativa."),
      q("B", "acv-ind-1", "terapeutica", 2, "AIT con estenosis carotídea ipsilateral significativa. ¿Qué indicás además del tratamiento médico?", "Endarterectomía carotídea (o stent) temprana: reduce el riesgo de ACV en la estenosis sintomática significativa.",
        "+Endarterectomía o stent carotídeo temprano|Reduce la recurrencia.",
        "-Esperar a que tenga un ACV|La recurrencia temprana es alta.",
        "-Solo reposo|No previene la recurrencia.",
        "-Trombólisis|No está indicada en un AIT resuelto."),
    ], ["Grado de estenosis y plazos para la revascularización carotídea según la guía vigente."]),

    adversos: s("goodman-acv", [
      t("A", "Trombolíticos: hemorragia intracraneal sintomática, sangrados sistémicos, angioedema. Antiagregantes y anticoagulantes: sangrado digestivo e intracraneal. Estatinas: mialgias, elevación de transaminasas. La trombectomía: complicaciones del acceso y hemorragia."),
      q("B", "acv-adv-1", "terapeutica", 2, "Durante la infusión de alteplasa el paciente tiene cefalea intensa, vómitos y empeora el déficit. ¿Qué hacés?", "Sospecho hemorragia intracraneal: suspendo la infusión, pido tomografía urgente y revierto la fibrinólisis si se confirma.",
        "+Suspendo la infusión y pido tomografía urgente|Sospecha de hemorragia.",
        "-Aumento la dosis|Empeoraría el sangrado.",
        "-Doy aspirina|Aumenta el sangrado.",
        "-Sigo igual|Es una complicación grave."),
    ]),

    "comp-agudas": s("aha-acv", [
      t("A", "Edema cerebral con herniación (infartos extensos de la cerebral media, a veces con craniectomía descompresiva), transformación hemorrágica, convulsiones, neumonía aspirativa, infección urinaria, trombosis venosa y embolia pulmonar, úlceras por presión, hiperglucemia y fiebre que empeoran el pronóstico, hidrocefalia en hemorragias, vasoespasmo en la hemorragia subaracnoidea."),
      q("B", "acv-ca-1", "integracion", 2, "¿Cuál es una causa frecuente de fiebre en los primeros días de un ACV?", "La neumonía aspirativa por disfagia; también la infección urinaria.",
        "+Neumonía aspirativa por disfagia|Se previene evaluando la deglución.",
        "-Fiebre central siempre|Primero se buscan infecciones.",
        "-Reacción a la tomografía|No es lo habitual.",
        "-Gripe sin relación|Primero se busca la aspiración."),
    ]),

    "comp-cronicas": s("aha-acv harrison-acv", [
      t("A", "Discapacidad motora y del lenguaje, espasticidad, dolor central, hombro doloroso, depresión posterior al ACV (frecuente y tratable), deterioro cognitivo y demencia vascular, epilepsia, caídas, recurrencia."),
      q("A", "acv-cc-1", "integracion", 1, "¿Qué complicación psiquiátrica es frecuente después de un ACV?", "La depresión, frecuente y tratable, que empeora la rehabilitación si no se reconoce.",
        "+La depresión posterior al ACV|Es frecuente y tratable.",
        "-La esquizofrenia|No es la complicación típica.",
        "-La anorexia nerviosa|No es la complicación típica.",
        "-Ninguna|La depresión es frecuente."),
    ]),

    pronostico: s("aha-acv", [
      t("A", "Depende del tipo (la hemorragia tiene mayor mortalidad temprana), del tamaño y la localización, de la gravedad inicial (NIHSS), de la edad y de la rapidez del tratamiento. La recurrencia es alta en los días posteriores a un AIT o ACV menor."),
      q("A", "acv-pro-1", "conocimiento", 1, "¿Cuándo es mayor el riesgo de ACV después de un AIT?", "En los primeros días: el AIT se estudia y trata con urgencia.",
        "+En los primeros días|Requiere estudio y tratamiento urgentes.",
        "-Después de diez años|El riesgo mayor es temprano.",
        "-Nunca: el AIT no da riesgo|Anuncia un ACV.",
        "-Solo en verano|No es estacional."),
    ], ["Puntajes de riesgo tras el AIT según la guía vigente."]),

    prevencion: s("aha-acv esc-fa", [
      t("A", "Primaria: control de la hipertensión, anticoagulación en la fibrilación auricular según el riesgo, dejar de fumar, estatinas según el riesgo, actividad física, dieta, control de la diabetes, moderación del alcohol. Secundaria: según la causa (antiagregación, anticoagulación, revascularización carotídea), estatina, presión controlada."),
      q("B", "acv-pre-1", "integracion", 2, "Un hombre de 70 años hipertenso con fibrilación auricular y sin sangrados toma solo aspirina. ¿Qué le cambiás?", "Le indico anticoagulación, porque su riesgo embólico es alto; la aspirina no es una alternativa adecuada.",
        "+Anticoagulación en lugar de aspirina|Su riesgo embólico es alto.",
        "-Nada|La aspirina es insuficiente.",
        "-Agregar más aspirina|No mejora la protección.",
        "-Suspender todo|Queda sin protección."),
    ]),

    seguimiento: s("aha-acv", [
      t("A", "Rehabilitación continua, control de presión, lípidos y glucemia, adherencia a antitrombóticos, evaluación de depresión y cognición, seguridad en el hogar, reinserción laboral y apoyo a cuidadores. Revisar la indicación de conducir."),
      q("A", "acv-seg-1", "terapeutica", 1, "¿Qué controlás en el seguimiento de un paciente que tuvo un ACV isquémico?", "La presión, los lípidos y la glucemia, la adherencia al antitrombótico, la rehabilitación y el estado de ánimo.",
        "+Presión, lípidos, glucemia, adherencia, rehabilitación y ánimo|Previene recurrencias y discapacidad.",
        "-Solo el peso|Es insuficiente.",
        "-Nada después del alta|El seguimiento es clave.",
        "-Solo una tomografía anual|No es la base del seguimiento."),
    ]),

    comunitaria: s("aha-acv", [
      t("A", "La mayor parte del tiempo perdido está antes del hospital: reconocer los síntomas y llamar a la emergencia. Las campañas de reconocimiento (cara, brazo, habla, tiempo), las redes de derivación a centros con trombólisis y trombectomía, y el control de la hipertensión en el primer nivel son las herramientas comunitarias con más impacto."),
      q("A", "acv-com-1", "integracion", 1, "¿Qué debe hacer una persona que ve a alguien con la cara caída y dificultad para hablar de golpe?", "Llamar a la emergencia y anotar la hora de inicio: el tratamiento depende del tiempo.",
        "+Llamar a la emergencia y anotar la hora|El tiempo es cerebro.",
        "-Esperar a ver si mejora|Se pierde tiempo de tratamiento.",
        "-Darle una aspirina sin evaluar|Podría ser una hemorragia.",
        "-Darle agua y que se acueste|Puede aspirar y se pierde tiempo."),
    ]),

    integracion: s("harrison-acv esc-fa", [
      tab("A", "ACV en otras áreas", "Área|Qué hay que saber", [
        "Cardiología|Fibrilación auricular, infarto con trombo, endocarditis, foramen oval permeable",
        "Hipertensión|Principal factor de riesgo; manejo de la presión en el agudo",
        "Endocrinología|La hipoglucemia lo simula; la hiperglucemia empeora el pronóstico",
        "Obstetricia|Preeclampsia y eclampsia con ACV hemorrágico",
        "Hematología|Trombofilias, drepanocitosis",
        "Salud mental|Depresión posterior al ACV",
      ]),
      q("C", "acv-int-1", "integracion", 3, "Joven con ACV isquémico sin factores de riesgo y fiebre con soplo cardíaco nuevo. ¿Qué pensás?", "Endocarditis infecciosa con embolia séptica: se piden hemocultivos y ecocardiograma; la trombólisis está contraindicada.",
        "+Endocarditis con embolia séptica|Hemocultivos y ecocardiograma; no trombolizar.",
        "-Migraña|No explica la fiebre ni el soplo.",
        "-Aterosclerosis carotídea|Es poco probable en ese contexto.",
        "-Ansiedad|No explica el cuadro."),
    ]),

    casos: s("aha-acv", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Alberto, 67 años, hipertenso, llega 70 minutos después de comenzar con hemiparesia derecha y afasia. Glucemia 110, TA 175/95, NIHSS 14. ¿Qué hacés?", "Código ACV. Tomografía sin contraste urgente y angiotomografía. Si no hay hemorragia ni contraindicaciones, trombólisis endovenosa sin demorar; si hay oclusión de gran vaso, trombectomía. Presión por debajo del umbral, evaluación de la deglución, unidad de ACV."),
      trib("B", "Caso 2 (ficticio). Lidia, 72 años, con fibrilación auricular sin anticoagular, tuvo un AIT de 20 minutos. ¿Qué hacés?", "Estudio urgente (imagen cerebral y de vasos, electrocardiograma) y anticoagulación por la fibrilación auricular, que es la causa probable. Control de factores de riesgo y estatina según el caso."),
      trib("C", "Caso 3 (ficticio). Pedro, 58 años, cefalea brusca e intensa durante un esfuerzo, vómitos y rigidez de nuca. ¿Qué sospechás?", "Hemorragia subaracnoidea por rotura de aneurisma. Tomografía urgente (y punción lumbar si es negativa y la sospecha persiste), angiotomografía, control de la presión, nimodipina para prevenir el vasoespasmo y tratamiento del aneurisma."),
    ]),

    preguntas: s("guyton-acv goodman-acv aha-acv", [
      trib("B", "¿Por qué se dice que el tiempo es cerebro?", "Porque la penumbra se convierte en infarto con cada minuto de oclusión: cuanto antes se reperfunde, más tejido se salva y menos discapacidad queda."),
      trib("B", "¿Por qué se mide la glucemia antes de tratar un ACV?", "Porque la hipoglucemia puede producir déficits focales que simulan un ACV y se corrige en minutos; además la glucemia muy alta o muy baja contraindica la trombólisis hasta corregirla."),
      trib("C", "¿Por qué no se da aspirina a todo déficit focal agudo antes de la tomografía?", "Porque un porcentaje de los ACV son hemorrágicos y la aspirina aumentaría el sangrado. Primero se descarta la hemorragia."),
      trib("C", "¿Por qué la fibrilación auricular se trata con anticoagulantes y no con aspirina?", "Porque el trombo de la orejuela es rico en fibrina, por estasis: los anticoagulantes lo previenen mucho mejor que los antiagregantes."),
    ]),

    bibliografia: s("aha-acv esc-fa harrison-acv latarjet-acv guyton-acv goodman-acv argente-acv robbins", [
      t("A", "El manejo agudo sigue las guías de la Asociación Americana del Corazón y del ACV; la fibrilación auricular, las guías europeas; las bases, los tratados de anatomía, fisiología, patología y farmacología. Las ventanas y umbrales se cotejan con la edición vigente."),
    ]),
  },
};
