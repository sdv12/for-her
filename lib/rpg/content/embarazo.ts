import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de embarazo normal y control prenatal. Calendario de controles, dosis, semanas de vacunas y umbrales en "verificar".
 */

export const FARMACOS_EMBARAZO: Record<string, Farmaco> = {
  "acido-folico": {
    id: "acido-folico",
    nombre: "Ácido fólico",
    grupo: "Vitaminas del complejo B (folatos)",
    diana: "Metabolismo de un carbono: síntesis de purinas, timidilato y metilación, a través del tetrahidrofolato.",
    mecanismo: "El ácido fólico se reduce a tetrahidrofolato, que aporta grupos de un carbono para fabricar ADN y para el ciclo de la metionina. En las primeras semanas del embarazo, cuando el tubo neural se cierra, la demanda de división celular es enorme y la falta de folato favorece los defectos de cierre.",
    efectos: "Tomado desde antes de la concepción reduce mucho los defectos del tubo neural, como la espina bífida y la anencefalia. Previene y trata la anemia megaloblástica por déficit de folato.",
    indicaciones: "Toda persona que puede quedar embarazada, desde antes de la concepción y durante el primer trimestre; dosis más altas si hubo un hijo con defecto del tubo neural, en la epilepsia con ciertos fármacos, la diabetes o la obesidad, según la guía. Anemia megaloblástica por déficit de folato.",
    contraindicaciones: "Anemia megaloblástica sin descartar el déficit de vitamina B12: el folato corrige la anemia pero no frena el daño neurológico por falta de B12.",
    adversos: "Muy bien tolerado. En dosis altas puede enmascarar un déficit de vitamina B12.",
    interacciones: "Algunos antiepilépticos (fenitoína, carbamazepina, valproato) y el metotrexato y el trimetoprima interfieren con el metabolismo del folato y aumentan la necesidad.",
    eleccion: "Se elige porque el tubo neural se cierra en las primeras semanas, muchas veces antes de saber del embarazo: por eso se indica desde antes de la concepción.",
    fuentes: ["goodman-emb", "msal-prenatal", "oms-prenatal"],
    verificar: ["Dosis habitual y dosis alta en grupos de riesgo, y tiempo de inicio y duración según la guía vigente."],
  },
  "sulfato-ferroso": {
    id: "sulfato-ferroso",
    nombre: "Hierro oral (sulfato ferroso)",
    grupo: "Suplementos minerales: sales de hierro",
    diana: "Transportador de metales divalentes del enterocito del duodeno, para su absorción, y la hemoglobina como destino final.",
    mecanismo: "El hierro ferroso se absorbe en el duodeno y se incorpora a la transferrina, que lo lleva a la médula ósea para formar hemoglobina. La hepcidina regula su absorción: con dosis frecuentes sube y la frena, por eso a veces se dan días alternos.",
    efectos: "Repone los depósitos y corrige la anemia ferropénica. En el embarazo la necesidad de hierro aumenta por la expansión de la masa de glóbulos rojos, la placenta y el feto.",
    indicaciones: "Suplementación en el embarazo según la guía, y tratamiento de la anemia ferropénica en cualquier etapa.",
    contraindicaciones: "Sobrecarga de hierro (hemocromatosis), anemias que no son por déficit de hierro, transfusiones repetidas.",
    adversos: "Náuseas, dolor epigástrico, constipación, materia fecal oscura (no es sangrado). La intoxicación accidental en niños es grave: hay que guardarlo fuera de su alcance.",
    interacciones: "El calcio, los antiácidos, los inhibidores de la bomba de protones, el té, el café y los lácteos reducen su absorción; la vitamina C la aumenta. Reduce la absorción de levotiroxina, tetraciclinas y quinolonas.",
    eleccion: "Se elige por vía oral como primera opción por su eficacia y costo; el hierro endovenoso se reserva para la intolerancia, la falta de respuesta o la anemia grave cerca del parto.",
    fuentes: ["goodman-emb", "msal-prenatal", "oms-prenatal"],
    verificar: ["Dosis de suplementación y de tratamiento, y umbrales de hemoglobina en el embarazo según la guía vigente."],
  },
};

export const EMBARAZO_ORAL: PreguntaOral[] = [
  oral("remb-or-dx", 1, "diagnostico", "¿Cómo diagnostica y fecha un embarazo?",
    "Lo sospecho por la amenorrea y los síntomas, y lo confirmo con la subunidad beta de la gonadotrofina coriónica en orina o en sangre. Lo fecho con la fecha de la última menstruación, usando la regla de Naegele para la fecha probable de parto, y con la ecografía del primer trimestre, que es el método más preciso para la edad gestacional. La ecografía temprana además confirma que el embarazo está en el útero.",
    "remb-or-control",
    "Confirmación con gonadotrofina coriónica|gonadotrofina|¿Cómo lo confirmás?|Con la subunidad beta de la gonadotrofina coriónica en orina o sangre.",
    "Regla de Naegele con la última menstruación|naegele;ultima menstruacion|¿Cómo calculás la fecha de parto?|Con la regla de Naegele a partir de la última menstruación.",
    "Ecografía del primer trimestre para fechar|ecografia del primer trimestre|¿Cuál es el método más preciso?|La ecografía del primer trimestre, que además confirma la ubicación."),
  oral("remb-or-control", 1, "seguimiento", "¿Qué busca en la primera consulta del control prenatal?",
    "Busco que la primera consulta sea temprana, en el primer trimestre. Hago la historia clínica con antecedentes obstétricos y la fórmula obstétrica, el examen con peso, talla y presión arterial, y evalúo el riesgo. Pido grupo y factor, hemograma, glucemia, orina y urocultivo, y serologías de sífilis, VIH, hepatitis B, toxoplasmosis y Chagas. Indico ácido fólico, reviso las vacunas y doy pautas de alarma.",
    "remb-or-lab",
    "Consulta temprana en el primer trimestre|temprana;primer trimestre|¿Cuándo tiene que ser la primera consulta?|Temprana, en el primer trimestre.",
    "Historia, presión arterial y evaluación del riesgo|presion arterial;riesgo|¿Qué evaluás en el examen?|Antecedentes, peso, presión arterial y el riesgo del embarazo.",
    "Laboratorio y serologías|serologias;sifilis;vih|¿Qué pedís?|Grupo y factor, hemograma, glucemia, urocultivo y serologías.",
    "Ácido fólico y vacunas|acido folico;vacunas|¿Qué indicás?|Ácido fólico, revisar vacunas y pautas de alarma."),
  oral("remb-or-lab", 2, "laboratorio", "¿Por qué se piden las serologías de sífilis, VIH y Chagas en el embarazo?",
    "Porque son infecciones que pueden pasar al hijo y que tienen intervenciones eficaces. La sífilis se trata con penicilina y se evita la sífilis congénita, tratando también a la pareja. Con VIH, el tratamiento antirretroviral y las medidas en el parto y la lactancia reducen mucho la transmisión. En el Chagas, el recién nacido se estudia y se trata, lo que cura casi siempre, y la madre se trata después del embarazo.",
    null,
    "Transmisión al hijo con intervenciones eficaces|transmision;hijo|¿Por qué se buscan?|Porque pasan al hijo y hay intervenciones que lo evitan o lo curan.",
    "Sífilis: penicilina y tratar a la pareja|penicilina;pareja|¿Qué hacés con la sífilis?|Penicilina a la embarazada y tratamiento de la pareja.",
    "VIH: tratamiento antirretroviral|antirretroviral|¿Y con VIH?|Tratamiento antirretroviral y medidas en el parto y la lactancia.",
    "Chagas: estudiar y tratar al recién nacido|chagas;recien nacido|¿Y con Chagas?|Se estudia y se trata al recién nacido; la madre después del embarazo."),
  oral("remb-or-fisio", 2, "fisiologia", "¿Qué cambios fisiológicos del embarazo debe conocer para no confundirlos con enfermedad?",
    "El volumen plasmático aumenta más que la masa de glóbulos rojos y hay una anemia por dilución. El gasto cardíaco y la frecuencia suben, y la presión baja en el segundo trimestre. Aumenta la ventilación por la progesterona y hay una leve alcalosis respiratoria. El filtrado glomerular sube y la creatinina baja, así que una creatinina normal para una no embarazada puede ser alta. Hay un estado de hipercoagulabilidad y resistencia a la insulina en la segunda mitad.",
    null,
    "Anemia por dilución|dilucion;volumen plasmatico|¿Qué pasa con la hemoglobina?|Baja por dilución: el plasma aumenta más que los glóbulos rojos.",
    "Gasto cardíaco alto y presión baja en el segundo trimestre|gasto cardiaco;presion baja|¿Qué cambia en lo cardiovascular?|Sube el gasto cardíaco y baja la presión en el segundo trimestre.",
    "Filtrado alto y creatinina baja|filtrado;creatinina|¿Qué pasa con el riñón?|Sube el filtrado y baja la creatinina.",
    "Hipercoagulabilidad y resistencia a la insulina|hipercoagulabilidad;resistencia a la insulina|¿Qué otros cambios importan?|Hipercoagulabilidad y resistencia a la insulina en la segunda mitad."),
  oral("remb-or-farm", 2, "tto-farmacologico", "¿Qué tiene en cuenta al indicar fármacos en el embarazo?",
    "Evalúo el beneficio y el riesgo para la madre y el feto, y uso el fármaco más estudiado en la menor dosis eficaz. El período más sensible para malformaciones es la organogénesis, en las primeras semanas. Evito fármacos conocidos como teratogénicos, como el valproato, la isotretinoína, la warfarina, los inhibidores de la enzima convertidora y los antagonistas del receptor de angiotensina. Evito los antiinflamatorios en el tercer trimestre por el cierre del ductus. Para el dolor y la fiebre uso paracetamol.",
    null,
    "Organogénesis: período más sensible|organogenesis|¿Cuándo hay más riesgo de malformaciones?|En la organogénesis, durante las primeras semanas.",
    "Evitar teratógenos conocidos|teratogenic;valproato;isotretinoina|¿Qué fármacos evitás?|Teratógenos conocidos como valproato, isotretinoína, warfarina e IECA.",
    "Antiinflamatorios no en el tercer trimestre|antiinflamatorios;ductus|¿Por qué evitás antiinflamatorios al final?|Por el cierre prematuro del ductus arterioso.",
    "Paracetamol para dolor y fiebre|paracetamol|¿Qué analgésico usás?|Paracetamol para el dolor y la fiebre."),
  oral("remb-or-alarma", 1, "manifestaciones", "¿Qué signos de alarma le enseña a una embarazada?",
    "Que consulte de inmediato si tiene sangrado vaginal, pérdida de líquido, contracciones regulares antes de término, disminución de los movimientos fetales, fiebre, dolor abdominal intenso, o cefalea intensa, visión borrosa, dolor en la boca del estómago o hinchazón brusca de cara y manos, que pueden ser preeclampsia.",
    null,
    "Sangrado o pérdida de líquido|sangrado;perdida de liquido|¿Qué pérdidas son alarma?|El sangrado vaginal y la pérdida de líquido.",
    "Menos movimientos fetales|movimientos fetales|¿Qué cambio del bebé es alarma?|La disminución de los movimientos fetales.",
    "Síntomas de preeclampsia|preeclampsia;cefalea;vision borrosa|¿Qué síntomas de presión alta?|Cefalea intensa, visión borrosa, dolor epigástrico y edema brusco."),
  oral("remb-or-dg", 2, "comp-cronicas", "¿Por qué se rastrea la diabetes gestacional y cuándo?",
    "Porque en la segunda mitad del embarazo la placenta produce hormonas que aumentan la resistencia a la insulina, como el lactógeno placentario, y si el páncreas no compensa aparece hiperglucemia. La glucosa pasa al feto, que produce más insulina y crece de más, con riesgo de macrosomía, trauma en el parto e hipoglucemia neonatal. Se pide glucemia en ayunas al inicio y una prueba de tolerancia oral a la glucosa en el segundo trimestre, según la guía.",
    null,
    "Resistencia a la insulina por hormonas placentarias|resistencia a la insulina;placenta|¿Por qué aparece?|Por hormonas placentarias que aumentan la resistencia a la insulina.",
    "Hiperinsulinismo fetal y macrosomía|macrosomia;hipoglucemia neonatal|¿Qué le pasa al feto?|Produce más insulina, crece de más y tiene hipoglucemia al nacer.",
    "Prueba de tolerancia en el segundo trimestre|tolerancia oral;segundo trimestre|¿Cuándo rastreás?|Glucemia al inicio y prueba de tolerancia en el segundo trimestre."),
];

export const EMBARAZO_EXPEDIENTE: ExpedienteManual = {
  id: "embarazo",
  campaign: "embarazo",
  resumen:
    "Embarazo normal y control prenatal. Se confirma con la gonadotrofina coriónica y se fecha con la última menstruación y la ecografía del primer trimestre. El control empieza temprano, con evaluación del riesgo, laboratorio y serologías, ácido fólico, hierro y vacunas. Conocer los cambios fisiológicos evita tratar lo normal y permite reconocer a tiempo los signos de alarma.",
  relacionados: ["preeclampsia", "anticoncepcion", "urinaria", "chagas", "tev"],
  oral: EMBARAZO_ORAL,
  secciones: {
    definicion: s("schwarcz williams", [
      t("A", "El embarazo es el período desde la implantación hasta el parto, de alrededor de 40 semanas contadas desde la fecha de la última menstruación. El embarazo a término va de las 37 a las 41 semanas y 6 días; antes de las 37 es pretérmino y desde las 42, postérmino. El control prenatal es el conjunto de consultas y acciones para cuidar la salud de la persona gestante y del feto y detectar los riesgos a tiempo."),
      q("A", "remb-def-1", "conocimiento", 1, "¿Desde qué semana un embarazo se considera a término?", "Desde las 37 semanas hasta las 41 semanas y 6 días.",
        "+Desde las 37 semanas hasta las 41 y 6 días|Antes es pretérmino y después postérmino.",
        "-Desde las 28 semanas|Sería pretérmino.",
        "-Solo a las 40 semanas exactas|El término es un rango.",
        "-Desde las 42 semanas|Eso es postérmino."),
    ]),

    clasificacion: s("msal-prenatal schwarcz", [
      tab("A", "Términos básicos", "Término|Qué significa", [
        "Fórmula obstétrica|Gestas, partos, cesáreas y abortos previos",
        "Primer trimestre|Hasta la semana 13 aproximadamente",
        "Segundo trimestre|De la semana 14 a la 27 aproximadamente",
        "Tercer trimestre|Desde la semana 28",
        "Embarazo de bajo riesgo|Sin factores que requieran seguimiento especializado",
        "Embarazo de alto riesgo|Con factores maternos, fetales u obstétricos que requieren otro nivel",
      ]),
      q("B", "remb-cla-1", "conocimiento", 2, "Una mujer cursa su tercer embarazo, tuvo un parto y un aborto. ¿Cuál es su fórmula obstétrica?", "Gestas 3, partos 1, abortos 1: el embarazo actual cuenta como gesta.",
        "+Gestas 3, partos 1, abortos 1|El embarazo actual cuenta como gesta.",
        "-Gestas 2, partos 1, abortos 1|No contó el embarazo actual.",
        "-Gestas 3, partos 2, abortos 0|No coincide con los datos.",
        "-Gestas 1, partos 1, abortos 1|No coincide con los datos."),
    ]),

    epidemiologia: s("msal-prenatal oms-prenatal", [
      t("A", "La mayoría de las muertes maternas son evitables. Las principales causas son la hemorragia, los trastornos hipertensivos, las infecciones, el aborto inseguro y las enfermedades previas que se agravan. El control prenatal temprano y adecuado, el acceso al parto institucional y la anticoncepción reducen la mortalidad materna y perinatal."),
      q("A", "remb-epi-1", "integracion", 1, "¿Qué característica tienen la mayoría de las muertes maternas?", "Son evitables con control prenatal adecuado, parto institucional y atención oportuna de las complicaciones.",
        "+Son evitables con atención adecuada|El control prenatal y el parto institucional las reducen.",
        "-Son inevitables por causas genéticas|La mayoría son evitables.",
        "-Ocurren solo en mujeres mayores de 40 años|Ocurren en todas las edades.",
        "-Son por accidentes de tránsito|No son la causa principal."),
    ]),

    etiologia: s("williams guyton-emb", [
      t("A", "La fecundación ocurre en la trompa; el embrión llega al útero y se implanta alrededor de una semana después. El trofoblasto produce gonadotrofina coriónica, que mantiene el cuerpo lúteo y su progesterona hasta que la placenta toma esa función. La placenta intercambia gases y nutrientes y produce hormonas (progesterona, estrógenos, lactógeno placentario)."),
      q("B", "remb-eti-1", "fisiopatologia", 2, "¿Para qué sirve la gonadotrofina coriónica al comienzo del embarazo?", "Mantiene el cuerpo lúteo, que produce la progesterona que sostiene el endometrio hasta que la placenta asume esa función.",
        "+Mantiene el cuerpo lúteo y su progesterona|Sostiene el endometrio al inicio.",
        "-Produce la leche materna|Eso lo hace la prolactina.",
        "-Inicia el trabajo de parto|No es su función.",
        "-No tiene función|Es esencial al inicio."),
    ]),

    factores: s("msal-prenatal oms-prenatal", [
      t("A", "Factores de riesgo del embarazo: edad menor de 18 o mayor de 35 años, enfermedades previas (hipertensión, diabetes, epilepsia, cardiopatías, enfermedad renal), antecedentes obstétricos adversos (preeclampsia, parto prematuro, cesáreas, muerte perinatal), embarazo múltiple, obesidad o bajo peso, consumo de tabaco, alcohol u otras sustancias, violencia, situación social vulnerable, falta de controles."),
      q("A", "remb-fac-1", "integracion", 1, "¿Qué cantidad de alcohol es segura en el embarazo?", "Ninguna: no hay una cantidad segura conocida; el alcohol puede producir el trastorno del espectro alcohólico fetal.",
        "+Ninguna: no hay una cantidad segura conocida|Puede dañar el desarrollo fetal.",
        "-Una copa por día|No es segura.",
        "-Cualquier cantidad después del primer trimestre|El daño puede ocurrir en todo el embarazo.",
        "-Solo cerveza sin límite|No hay bebida alcohólica segura."),
    ]),

    anatomia: s("williams schwarcz", [
      t("A", "El útero crece de órgano pélvico a abdominal: alrededor de las 12 semanas sobresale de la sínfisis, cerca de las 20 llega al ombligo y al final se acerca al apéndice xifoides. La altura uterina medida en centímetros desde la sínfisis se relaciona con la edad gestacional en la segunda mitad. Después de la mitad del embarazo, el útero puede comprimir la vena cava inferior en decúbito dorsal."),
      corr("B", "Vena cava inferior", "Devuelve la sangre de la mitad inferior del cuerpo al corazón", "Compresión por el útero en decúbito dorsal", "Hipotensión, mareo y menor flujo placentario: se indica decúbito lateral izquierdo"),
      q("A", "remb-ana-1", "clinica", 1, "Una embarazada de 32 semanas se marea acostada boca arriba. ¿Qué le indicás?", "Acostarse sobre el lado izquierdo, para liberar la compresión de la vena cava por el útero.",
        "+Decúbito lateral izquierdo|Libera la compresión de la vena cava.",
        "-Quedarse boca arriba con las piernas elevadas|Mantiene la compresión de la vena cava.",
        "-Tomar un antihipertensivo|No es hipertensión.",
        "-Tomar sal|No resuelve la compresión."),
    ]),

    histologia: s("williams guyton-emb", [
      t("A", "La placenta está formada por vellosidades coriónicas, revestidas por sincitiotrofoblasto y citotrofoblasto, que flotan en la sangre materna del espacio intervelloso. El sincitiotrofoblasto produce las hormonas placentarias. El citotrofoblasto invade y remodela las arterias espirales del útero para que lleven mucho flujo con baja resistencia; si esa invasión falla, puede aparecer preeclampsia y restricción del crecimiento."),
      q("C", "remb-his-1", "integracion", 3, "¿Qué falla de la placentación se asocia a la preeclampsia?", "La invasión insuficiente del trofoblasto en las arterias espirales, que quedan de alta resistencia y reducen el flujo placentario.",
        "+La invasión insuficiente de las arterias espirales|Quedan de alta resistencia.",
        "-El exceso de líquido amniótico|No es el mecanismo principal.",
        "-La falta de gonadotrofina coriónica|No es el mecanismo.",
        "-Una infección viral de la placenta|No es el mecanismo principal."),
    ]),

    fisiologia: s("guyton-emb williams", [
      tab("A", "Cambios fisiológicos del embarazo", "Sistema|Cambio|Implicancia", [
        "Sangre|Aumenta más el plasma que los glóbulos rojos|Anemia por dilución",
        "Corazón|Sube el gasto y la frecuencia cardíaca|Soplo sistólico funcional",
        "Presión|Baja en el segundo trimestre|Una presión normal alta puede ser anormal",
        "Respiración|Aumenta la ventilación por progesterona|Alcalosis respiratoria leve, disnea fisiológica",
        "Riñón|Sube el filtrado glomerular|La creatinina baja; dilatación de la vía urinaria",
        "Coagulación|Aumentan los factores de coagulación|Más riesgo de trombosis",
        "Metabolismo|Resistencia a la insulina en la segunda mitad|Riesgo de diabetes gestacional",
      ]),
      q("B", "remb-fis-1", "fisiopatologia", 2, "¿Por qué la creatinina de 1 mg/dL puede ser anormal en una embarazada?", "Porque el filtrado glomerular aumenta en el embarazo y la creatinina normal baja: un valor que sería normal fuera del embarazo puede indicar daño renal.",
        "+Porque el filtrado sube y la creatinina normal es más baja|Un valor normal fuera del embarazo puede ser alto.",
        "-Porque el feto produce creatinina|No es el motivo.",
        "-Porque la embarazada come más proteínas|No es el mecanismo principal.",
        "-Nunca es anormal|Puede serlo."),
    ]),

    bioquimica: s("guyton-emb goodman-emb", [
      t("A", "En la primera mitad predomina un estado anabólico con depósito de grasa; en la segunda mitad, el lactógeno placentario, la progesterona y otras hormonas aumentan la resistencia a la insulina para dejar más glucosa disponible para el feto, que la recibe por difusión facilitada. La insulina materna no atraviesa la placenta. El feto necesita mucho hierro, folato, yodo y calcio."),
      q("B", "remb-bio-1", "fisiopatologia", 2, "¿Por qué la hiperglucemia materna produce macrosomía fetal?", "Porque la glucosa atraviesa la placenta, el páncreas fetal produce más insulina y la insulina es una hormona de crecimiento para el feto.",
        "+Porque la glucosa pasa y la insulina fetal estimula el crecimiento|El feto crece de más.",
        "-Porque la insulina materna pasa al feto|La insulina materna no atraviesa la placenta.",
        "-Porque el feto produce menos insulina|Produce más.",
        "-No produce macrosomía|Es una complicación conocida."),
    ]),

    "fp-molecular": s("guyton-emb williams", [
      cad("A", "Del óvulo fecundado a la placenta", "Fecundación|En la trompa uterina|Se forma el cigoto.", "Implantación|El blastocisto se implanta en el endometrio|Alrededor de una semana después.", "Gonadotrofina|El trofoblasto produce gonadotrofina coriónica|Mantiene el cuerpo lúteo.", "Placentación|El trofoblasto remodela las arterias espirales|Flujo alto y de baja resistencia.", "Placenta|Intercambio y producción hormonal|Toma la función del cuerpo lúteo."),
      q("B", "remb-fpm-1", "fisiopatologia", 2, "¿Por qué las náuseas suelen ser más intensas al final del primer trimestre?", "Porque coinciden con el pico de gonadotrofina coriónica, que se asocia a las náuseas y los vómitos del embarazo.",
        "+Por el pico de gonadotrofina coriónica|Se asocia a las náuseas.",
        "-Porque el útero comprime el estómago desde el inicio|El útero todavía es pélvico.",
        "-Porque baja la progesterona|No es el mecanismo principal.",
        "-Porque el feto se mueve mucho|No es el mecanismo."),
    ]),

    "fp-sistemica": s("guyton-emb williams", [
      cad("A", "Adaptación materna", "Hormonas|Progesterona y estrógenos aumentan|Relajan el músculo liso.", "Circulación|Vasodilatación y aumento del volumen|Sube el gasto cardíaco.", "Respiración|La progesterona estimula el centro respiratorio|Baja la PaCO2.", "Digestivo|Se enlentece el vaciado y relaja el esfínter esofágico|Pirosis y constipación.", "Urinario|Dilatación de uréteres|Más riesgo de pielonefritis."),
      q("A", "remb-fps-1", "clinica", 1, "¿Por qué la embarazada tiene más pirosis?", "Porque la progesterona relaja el esfínter esofágico inferior y el útero aumenta la presión abdominal.",
        "+Porque la progesterona relaja el esfínter y el útero aumenta la presión|Es un síntoma fisiológico frecuente.",
        "-Porque siempre tiene una úlcera|No es lo habitual.",
        "-Porque produce más ácido por el feto|No es el mecanismo.",
        "-No tiene más pirosis|Es frecuente."),
    ]),

    "anatomia-patologica": s("williams", [
      t("A", "La placenta normal pesa alrededor de una sexta parte del peso fetal, con cara materna en cotiledones y cara fetal lisa con el cordón inserto. El estudio de la placenta aporta información en la muerte fetal, la restricción del crecimiento, la preeclampsia y la infección (corioamnionitis con infiltrado de neutrófilos en las membranas). El cordón normal tiene dos arterias y una vena."),
      q("B", "remb-ap-1", "diagnostico", 2, "¿Qué estructuras tiene un cordón umbilical normal?", "Dos arterias y una vena; la arteria umbilical única se asocia con más frecuencia a malformaciones.",
        "+Dos arterias y una vena|La arteria única se asocia a malformaciones.",
        "-Una arteria y dos venas|Es al revés.",
        "-Una arteria y una vena|Sería arteria umbilical única.",
        "-Tres venas|No es la anatomía normal."),
    ]),

    manifestaciones: s("schwarcz williams", [
      t("A", "Síntomas habituales: amenorrea, náuseas y vómitos en el primer trimestre, tensión mamaria, polaquiuria, cansancio, pirosis, constipación, lumbalgia, edemas leves de los tobillos al final del día, várices, calambres. Los movimientos fetales se perciben desde la mitad del embarazo, antes en las multíparas. Signos de alarma: sangrado, pérdida de líquido, contracciones antes de término, menos movimientos fetales, fiebre, cefalea intensa, visión borrosa, edema brusco."),
      perla("B", "Los vómitos que impiden alimentarse, con pérdida de peso o deshidratación, no son normales: es la hiperemesis gravídica y se trata."),
      q("A", "remb-man-1", "clinica", 1, "¿Cuál de estos síntomas obliga a consultar de inmediato?", "La disminución de los movimientos fetales, que puede indicar compromiso del bienestar fetal.",
        "+La disminución de los movimientos fetales|Puede indicar compromiso fetal.",
        "-Edemas leves de tobillos al final del día|Son frecuentes y fisiológicos.",
        "-Pirosis después de comer|Es un síntoma frecuente.",
        "-Polaquiuria sin otros síntomas|Es frecuente en el embarazo."),
    ]),

    semiologia: s("schwarcz msal-prenatal", [
      t("A", "En cada consulta: peso, presión arterial con técnica correcta, altura uterina, frecuencia cardíaca fetal (con Doppler desde el final del primer trimestre o con estetoscopio de Pinard más tarde), movimientos fetales, edemas. En el tercer trimestre, las maniobras de Leopold para la situación, la presentación y la posición fetal."),
      q("B", "remb-sem-1", "clinica", 2, "A las 30 semanas la altura uterina es mucho menor que lo esperado. ¿Qué pensás?", "Restricción del crecimiento fetal, poco líquido amniótico o error en la edad gestacional: se pide ecografía.",
        "+Restricción del crecimiento, poco líquido o error de fecha|Se pide ecografía.",
        "-Es normal y no hace falta nada|Hay que estudiarlo.",
        "-Embarazo gemelar|Daría una altura mayor.",
        "-Polihidramnios|Daría una altura mayor."),
    ]),

    diagnostico: s("schwarcz williams", [
      cad("A", "Diagnosticar y fechar", "Sospecha|Amenorrea y síntomas|En toda persona en edad fértil con retraso.", "Confirmación|Subunidad beta de gonadotrofina coriónica|En orina o sangre.", "Fecha probable de parto|Regla de Naegele|Última menstruación más siete días menos tres meses.", "Ecografía temprana|Confirma ubicación, vitalidad y número|Es la más precisa para fechar.", "Riesgo|Evaluar factores de riesgo|Define el nivel de atención."),
      q("A", "remb-dx-1", "diagnostico", 1, "Última menstruación el 10 de marzo. ¿Cuál es la fecha probable de parto según Naegele?", "El 17 de diciembre: se suman siete días y se restan tres meses (o se suman nueve).",
        "+El 17 de diciembre|Siete días más y tres meses menos.",
        "-El 10 de diciembre|Faltan los siete días.",
        "-El 3 de diciembre|Restó los días en lugar de sumarlos.",
        "-El 17 de enero|Contó un mes de más."),
    ]),

    criterios: s("msal-prenatal oms-prenatal", [
      t("A", "Las guías definen el número mínimo de controles y su calendario, los momentos para cada estudio y los umbrales de los análisis en el embarazo (hemoglobina para anemia, glucemia para diabetes gestacional, presión para hipertensión). La ecografía del primer trimestre redefine la edad gestacional si difiere de la menstrual más allá de cierto margen."),
      q("B", "remb-cri-1", "diagnostico", 2, "La fecha de la última menstruación y la ecografía del primer trimestre difieren mucho. ¿Cuál usás para fechar?", "La ecografía del primer trimestre, que es la más precisa; se redefine la edad gestacional según el margen de la guía.",
        "+La ecografía del primer trimestre|Es la más precisa.",
        "-Siempre la última menstruación|Puede ser incierta.",
        "-Una ecografía del tercer trimestre|Es menos precisa para fechar.",
        "-El promedio de ambas sin criterio|Hay una regla definida."),
    ], ["Número y calendario de controles, umbrales de hemoglobina, glucemia y presión, y márgenes para redefinir la edad gestacional según la guía vigente."]),

    laboratorio: s("msal-prenatal mandell-emb msal-egb", [
      tab("A", "Estudios del control prenatal (orientativo)", "Estudio|Para qué", [
        "Grupo y factor, anticuerpos irregulares|Prevenir la enfermedad hemolítica por Rh",
        "Hemograma|Detectar anemia",
        "Glucemia y prueba de tolerancia|Diabetes previa y gestacional",
        "Orina y urocultivo|Bacteriuria asintomática",
        "Sífilis, VIH, hepatitis B|Prevenir la transmisión vertical",
        "Toxoplasmosis y Chagas|Diagnóstico y tratamiento oportuno",
        "Estreptococo del grupo B al final|Profilaxis intraparto",
      ]),
      q("A", "remb-lab-1", "integracion", 1, "¿Para qué se pide el grupo y factor en el control prenatal?", "Para identificar a las Rh negativas y prevenir la enfermedad hemolítica del recién nacido con inmunoglobulina anti-D.",
        "+Para prevenir la enfermedad hemolítica con inmunoglobulina anti-D|En las Rh negativas.",
        "-Para elegir el sexo del bebé|No tiene relación.",
        "-Para diagnosticar diabetes|No es su objetivo.",
        "-No hace falta|Es un estudio básico."),
    ], ["Momentos de cada estudio y de la inmunoglobulina anti-D según la guía vigente."]),

    imagenes: s("msal-prenatal williams", [
      t("A", "Ecografía del primer trimestre: confirma la ubicación, la vitalidad, el número de embriones y la edad gestacional; puede incluir marcadores de riesgo de alteraciones cromosómicas. Ecografía del segundo trimestre: morfología fetal y ubicación de la placenta. En el tercer trimestre se pide según la indicación: crecimiento, líquido amniótico, presentación."),
      q("B", "remb-img-1", "diagnostico", 2, "¿Para qué sirve la ecografía morfológica del segundo trimestre?", "Para evaluar la anatomía fetal y detectar malformaciones, y ver la ubicación de la placenta.",
        "+Evaluar la anatomía fetal y la placenta|Detecta malformaciones.",
        "-Fechar el embarazo con más precisión que la del primer trimestre|Es menos precisa para fechar.",
        "-Diagnosticar el embarazo|Se diagnostica antes.",
        "-No sirve|Tiene un objetivo preciso."),
    ], ["Semanas recomendadas para cada ecografía según la guía vigente."]),

    diferenciales: s("williams schwarcz", [
      t("A", "En el primer trimestre, el dolor o el sangrado obligan a descartar embarazo ectópico, aborto en curso y enfermedad trofoblástica. Las náuseas graves se diferencian de la hiperemesis, la gastroenteritis, la pielonefritis y la hepatitis. Los síntomas normales del embarazo (disnea leve, edemas, soplo funcional) se diferencian de la insuficiencia cardíaca, la trombosis y la preeclampsia."),
      q("B", "remb-dif-1", "diferencial", 2, "Mujer con retraso menstrual, dolor abdominal unilateral, sangrado escaso y prueba de embarazo positiva. ¿Qué descartás primero?", "Un embarazo ectópico: se pide ecografía transvaginal y gonadotrofina cuantitativa.",
        "+Un embarazo ectópico|Puede romperse y sangrar.",
        "-Un embarazo normal sin estudios|Hay que descartar el ectópico.",
        "-Una gastroenteritis|No explica el cuadro.",
        "-Una infección urinaria baja|No explica el dolor unilateral con prueba positiva."),
    ]),

    "tto-no-farmacologico": s("oms-prenatal msal-prenatal", [
      t("A", "Alimentación variada y segura (evitar carnes crudas o poco cocidas, lácteos no pasteurizados y agua no segura por toxoplasmosis y Listeria), actividad física moderada, aumento de peso según el índice de masa corporal previo, dejar el tabaco, el alcohol y otras sustancias, salud bucal, preparación para el parto y la lactancia, detección de violencia y de depresión."),
      q("A", "remb-tnf-1", "integracion", 1, "¿Qué consejo previene la toxoplasmosis en una embarazada no inmune?", "Comer carnes bien cocidas, lavar frutas y verduras, usar guantes para la tierra y evitar limpiar la piedra del gato.",
        "+Carnes bien cocidas, lavar verduras, guantes y no limpiar la piedra del gato|Previenen la infección.",
        "-No tocar perros|No es la fuente principal.",
        "-Tomar antibióticos preventivos|No es la medida.",
        "-Evitar el sol|No tiene relación."),
    ]),

    "tto-farmacologico": s("msal-prenatal goodman-emb msal-vacunas-emb", [
      tab("A", "Suplementos y vacunas (orientativo)", "Indicación|Para qué|Notas", [
        "Ácido fólico|Prevenir defectos del tubo neural|Desde antes de la concepción",
        "Hierro|Prevenir y tratar la anemia ferropénica|Según la guía",
        "Vacuna antigripal|Proteger a la gestante y al lactante|En cualquier trimestre en temporada",
        "Vacuna triple bacteriana acelular|Proteger al recién nacido de la tos convulsa|En la segunda mitad del embarazo",
        "Otras según calendario|Hepatitis B, virus sincicial respiratorio y otras según indicación|Según el calendario vigente",
        "Paracetamol|Dolor y fiebre|Analgésico de elección",
      ], "Las vacunas a virus vivos (triple viral, varicela, fiebre amarilla salvo excepciones) no se aplican en el embarazo."),
      far("A", "acido-folico"),
      far("A", "sulfato-ferroso"),
      q("A", "remb-tf-1", "terapeutica", 1, "¿Cuándo conviene empezar el ácido fólico?", "Antes de la concepción, porque el tubo neural se cierra en las primeras semanas, a menudo antes de saber del embarazo.",
        "+Antes de la concepción|El tubo neural se cierra muy temprano.",
        "-En el tercer trimestre|Es demasiado tarde para el tubo neural.",
        "-Solo si hay anemia|Se indica a todas.",
        "-Después del parto|No previene los defectos."),
      q("B", "remb-tf-2", "terapeutica", 2, "¿Por qué se vacuna a la embarazada contra la tos convulsa?", "Porque los anticuerpos pasan por la placenta y protegen al recién nacido en los primeros meses, antes de que reciba sus vacunas.",
        "+Porque los anticuerpos pasan al feto y protegen al recién nacido|Antes de sus propias vacunas.",
        "-Porque la tos convulsa es más grave en la embarazada que en el bebé|El más afectado es el lactante.",
        "-Porque reemplaza las vacunas del bebé|No las reemplaza.",
        "-No se vacuna|Está indicada."),
      q("B", "remb-tf-3", "terapeutica", 2, "Una embarazada con dolor de cabeza quiere tomar ibuprofeno en la semana 34. ¿Qué le decís?", "Que use paracetamol: los antiinflamatorios en el tercer trimestre pueden cerrar el ductus arterioso y reducir el líquido amniótico. Y que consulte si la cefalea es intensa, por la preeclampsia.",
        "+Que use paracetamol y consulte si la cefalea es intensa|Los antiinflamatorios se evitan al final.",
        "-Que tome ibuprofeno sin problema|Puede cerrar el ductus.",
        "-Que tome aspirina en dosis altas|No es lo indicado.",
        "-Que no tome nada y espere|Puede usar paracetamol y consultar."),
    ], ["Dosis de ácido fólico y hierro, y semanas de cada vacuna según la guía y el calendario vigentes."]),

    mecanismos: s("goodman-emb", [
      t("A", "El ácido fólico aporta grupos de un carbono para fabricar ADN. El hierro se incorpora a la hemoglobina. Las vacunas inactivadas generan anticuerpos IgG que atraviesan la placenta por receptores específicos, sobre todo en el tercer trimestre, y protegen al recién nacido. El paso de fármacos por la placenta depende del tamaño, la liposolubilidad y la unión a proteínas: la heparina no la atraviesa y la warfarina sí."),
      q("B", "remb-mec-1", "integracion", 2, "¿Por qué los anticuerpos IgG maternos protegen al recién nacido y los IgM no?", "Porque la IgG atraviesa la placenta por un receptor específico y la IgM, que es muy grande, no.",
        "+Porque la IgG atraviesa la placenta y la IgM no|La IgG usa un receptor específico.",
        "-Porque la IgM es más pequeña|Es más grande.",
        "-Porque el feto produce IgG materna|No la produce.",
        "-Ambas atraviesan igual|Solo la IgG atraviesa."),
    ]),

    indicaciones: s("msal-prenatal goodman-emb", [
      t("A", "Ácido fólico: todas, desde antes de la concepción; dosis mayor en grupos de riesgo. Hierro: según la guía y la hemoglobina. Inmunoglobulina anti-D: Rh negativas no sensibilizadas en los momentos indicados y después de eventos con sangrado. Antihipertensivos seguros, insulina y antibióticos seguros según la enfermedad. Aspirina en dosis baja para prevenir la preeclampsia en mujeres de alto riesgo."),
      q("B", "remb-ind-1", "terapeutica", 2, "¿Qué embarazada tiene indicación de una dosis mayor de ácido fólico?", "La que tuvo un hijo con defecto del tubo neural, o usa ciertos antiepilépticos, entre otros grupos de riesgo.",
        "+La que tuvo un hijo con defecto del tubo neural o usa ciertos antiepilépticos|Son grupos de riesgo.",
        "-Todas las de más de 20 años|No es el criterio.",
        "-Las que tienen náuseas|No es el criterio.",
        "-Ninguna|Hay grupos de riesgo."),
    ], ["Grupos con dosis alta de ácido fólico e indicaciones de aspirina en dosis baja según la guía vigente."]),

    adversos: s("goodman-emb", [
      t("A", "Hierro oral: náuseas, constipación, materia fecal oscura. Ácido fólico: muy bien tolerado; en dosis altas puede ocultar el déficit de B12. Fármacos teratogénicos a evitar: valproato, isotretinoína, warfarina, inhibidores de la enzima convertidora y antagonistas de la angiotensina, metotrexato, talidomida, algunas tetraciclinas. Antiinflamatorios en el tercer trimestre: cierre del ductus y menos líquido amniótico."),
      q("B", "remb-adv-1", "terapeutica", 2, "Una mujer hipertensa que toma enalapril queda embarazada. ¿Qué hacés?", "Lo cambio por un antihipertensivo seguro en el embarazo, como labetalol, alfametildopa o nifedipina, porque los inhibidores de la enzima convertidora dañan el riñón fetal.",
        "+Lo cambio por un antihipertensivo seguro|Los IECA dañan el riñón fetal.",
        "-Lo mantengo sin cambios|Es fetotóxico.",
        "-Suspendo toda medicación sin reemplazo|La hipertensión debe tratarse.",
        "-Agrego un antagonista de la angiotensina|También es fetotóxico."),
    ]),

    "comp-agudas": s("williams schwarcz", [
      t("A", "Del primer trimestre: aborto espontáneo, embarazo ectópico, hiperemesis. De la segunda mitad: trastornos hipertensivos y preeclampsia, diabetes gestacional, parto prematuro, rotura prematura de membranas, placenta previa y desprendimiento de placenta, restricción del crecimiento, pielonefritis, trombosis. En el parto y el puerperio: hemorragia posparto, infección, trombosis, depresión."),
      q("A", "remb-ca-1", "clinica", 1, "Una embarazada de 33 semanas tiene sangrado rojo indoloro. ¿Qué evitás hasta conocer la ubicación de la placenta?", "El tacto vaginal: puede ser una placenta previa y el tacto puede aumentar el sangrado.",
        "+El tacto vaginal, por posible placenta previa|Primero ecografía.",
        "-La ecografía|Es el estudio indicado.",
        "-Controlar la presión|Se controla siempre.",
        "-Escuchar los latidos fetales|Se controlan."),
    ]),

    "comp-cronicas": s("sad-dg williams", [
      t("A", "La diabetes gestacional aumenta el riesgo de diabetes tipo 2 en la madre en los años siguientes, y de obesidad en el hijo. La preeclampsia aumenta el riesgo cardiovascular de la madre a largo plazo. El aumento excesivo de peso puede persistir. Por eso el control posparto incluye glucemia y presión."),
      q("B", "remb-cc-1", "integracion", 2, "¿Qué control hacés en el posparto a una mujer que tuvo diabetes gestacional?", "Una prueba de glucemia o tolerancia en las semanas siguientes al parto y controles periódicos, por el riesgo de diabetes tipo 2.",
        "+Una prueba de glucemia o tolerancia después del parto y controles|Tiene riesgo de diabetes tipo 2.",
        "-Ninguno: la diabetes gestacional desaparece para siempre|Queda el riesgo.",
        "-Solo un hemograma|No evalúa la glucemia.",
        "-Insulina de por vida|No corresponde."),
    ], ["Momento y prueba de reclasificación posparto según la guía vigente."]),

    pronostico: s("oms-prenatal msal-prenatal", [
      t("A", "La mayoría de los embarazos controlados evolucionan sin complicaciones. El control prenatal adecuado, la detección de riesgos y la derivación oportuna mejoran los resultados maternos y perinatales. Los peores resultados se concentran en quienes no se controlan o llegan tarde."),
      q("A", "remb-pro-1", "integracion", 1, "¿Qué se asocia a peores resultados en el embarazo?", "La falta de control prenatal o el inicio tardío.",
        "+La falta de control o el inicio tardío|Impiden detectar riesgos a tiempo.",
        "-Hacer actividad física moderada|Es beneficiosa.",
        "-Tomar ácido fólico|Es preventivo.",
        "-Vacunarse|Es protector."),
    ]),

    prevencion: s("msal-prenatal msal-vacunas-emb msal-egb", [
      t("A", "Consulta preconcepcional (ácido fólico, vacunas, control de enfermedades previas, ajuste de fármacos), vacunación durante el embarazo, rastreo de infecciones transmisibles al hijo, profilaxis del estreptococo del grupo B, prevención de la isoinmunización Rh, aspirina en dosis baja en alto riesgo de preeclampsia, detección de violencia y depresión, anticoncepción después del parto."),
      q("A", "remb-pre-1", "integracion", 1, "¿Qué aporta la consulta preconcepcional?", "Permite empezar ácido fólico, actualizar vacunas, controlar enfermedades previas y cambiar fármacos teratogénicos antes del embarazo.",
        "+Ácido fólico, vacunas, control de enfermedades y ajuste de fármacos|Se actúa antes del embarazo.",
        "-Nada: alcanza con la primera consulta prenatal|Llega tarde para algunas medidas.",
        "-Solo sirve para elegir el nombre|No es su objetivo.",
        "-Para indicar reposo|No es su objetivo."),
    ]),

    seguimiento: s("msal-prenatal oms-prenatal", [
      t("A", "Controles periódicos con más frecuencia al final del embarazo: presión, peso, altura uterina, latidos fetales, movimientos, laboratorio en los momentos indicados, ecografías, vacunas y educación. En el puerperio: control de la madre (sangrado, infección, presión, ánimo, lactancia, anticoncepción) y del recién nacido."),
      q("B", "remb-seg-1", "integracion", 2, "¿Qué evaluás en el control del puerperio además del sangrado y la infección?", "La presión arterial, el estado de ánimo (depresión posparto), la lactancia y la anticoncepción.",
        "+Presión, ánimo, lactancia y anticoncepción|Son parte del control puerperal.",
        "-Solo el peso|Es insuficiente.",
        "-Nada: termina con el parto|El puerperio necesita control.",
        "-Solo el recién nacido|La madre también se controla."),
    ]),

    comunitaria: s("msal-prenatal oms-prenatal", [
      t("A", "El acceso al control prenatal temprano y gratuito, el parto institucional en lugares con capacidad resolutiva, la vacunación, el rastreo de sífilis y Chagas, y la anticoncepción son políticas centrales de salud pública. La sífilis congénita y el Chagas congénito son prevenibles o curables con detección oportuna."),
      q("A", "remb-com-1", "integracion", 1, "¿Por qué la sífilis congénita es un indicador de calidad del control prenatal?", "Porque es prevenible con rastreo y tratamiento con penicilina de la embarazada y su pareja: cada caso marca una falla del sistema.",
        "+Porque es prevenible con rastreo y tratamiento|Cada caso marca una falla del sistema.",
        "-Porque no tiene tratamiento|Se trata con penicilina.",
        "-Porque es muy rara|No es tan rara y es prevenible.",
        "-No es un indicador|Es un indicador reconocido."),
    ]),

    integracion: s("williams mandell-emb", [
      tab("A", "Embarazo en otras áreas", "Área|Qué hay que saber", [
        "Farmacología|Teratógenos y fármacos seguros",
        "Infectología|Transmisión vertical: sífilis, VIH, hepatitis B, Chagas, toxoplasmosis",
        "Hematología|Anemia por dilución y ferropénica; hipercoagulabilidad",
        "Endocrinología|Diabetes gestacional; tiroides",
        "Nefrología|Filtrado alto; bacteriuria y pielonefritis",
        "Salud mental|Depresión perinatal",
      ]),
      q("B", "remb-int-1", "integracion", 2, "¿Por qué la embarazada tiene más riesgo de trombosis?", "Por el aumento de los factores de coagulación, la compresión venosa por el útero y, en el puerperio, la lesión vascular del parto.",
        "+Por más factores de coagulación, estasis y lesión en el parto|Cumple la tríada de Virchow.",
        "-Porque tiene menos plaquetas siempre|No es el mecanismo.",
        "-Porque toma ácido fólico|No aumenta el riesgo.",
        "-No tiene más riesgo|Tiene más riesgo."),
    ]),

    casos: s("msal-prenatal schwarcz", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Florencia, 26 años, retraso menstrual de seis semanas y náuseas. ¿Qué hacés?", "Confirmo con gonadotrofina coriónica, calculo la fecha probable de parto, pido ecografía temprana, laboratorio y serologías del primer control, indico ácido fólico, reviso vacunas, doy pautas de alarma y evalúo el riesgo."),
      trib("B", "Caso 2 (ficticio). Julieta, 30 años, embarazada de 26 semanas, con serología de sífilis reactiva. ¿Qué hacés?", "Confirmo con una prueba treponémica según el algoritmo y trato con penicilina benzatínica en el esquema indicado, trato a la pareja, controlo la respuesta y aviso al equipo neonatal para evaluar al recién nacido."),
      trib("C", "Caso 3 (ficticio). Rocío, 34 años, toma valproato por epilepsia y planea embarazarse. ¿Qué hacés?", "Consulta preconcepcional con neurología para cambiar a un antiepiléptico con menor riesgo si es posible, ácido fólico en dosis alta desde antes de la concepción, y control estrecho en el embarazo."),
    ]),

    preguntas: s("guyton-emb williams", [
      trib("B", "¿Por qué baja la hemoglobina en el embarazo normal?", "Porque el volumen plasmático aumenta más que la masa de glóbulos rojos: es una anemia por dilución, aunque también hay que buscar ferropenia."),
      trib("B", "¿Por qué el ácido fólico tiene que empezar antes de la concepción?", "Porque el tubo neural se cierra en las primeras semanas, cuando muchas veces todavía no se sabe del embarazo."),
      trib("C", "¿Por qué la embarazada se marea boca arriba al final del embarazo?", "Porque el útero comprime la vena cava inferior, cae el retorno venoso y el gasto cardíaco: se alivia con el decúbito lateral izquierdo."),
      trib("C", "¿Por qué la insulina materna no explica la macrosomía?", "Porque no atraviesa la placenta: la glucosa sí pasa, y es la insulina del feto la que estimula su crecimiento."),
    ]),

    bibliografia: s("msal-prenatal oms-prenatal msal-vacunas-emb msal-egb sad-dg schwarcz williams guyton-emb goodman-emb mandell-emb", [
      t("A", "El manejo sigue la guía nacional de atención del embarazo, las recomendaciones de la OMS sobre atención prenatal, el calendario nacional de vacunación para embarazadas, las recomendaciones de estreptococo del grupo B y de diabetes gestacional, y los tratados de obstetricia, fisiología, farmacología e infectología. Los calendarios y umbrales se cotejan con la edición vigente."),
    ]),
  },
};
