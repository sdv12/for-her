import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de anemias. Umbrales de hemoglobina, ferritina y transfusión, y dosis en "verificar".
 */

export const FARMACOS_ANEMIA: Record<string, Farmaco> = {
  "vitamina-b12": {
    id: "vitamina-b12",
    nombre: "Vitamina B12 (cianocobalamina, hidroxocobalamina)",
    grupo: "Vitaminas del complejo B (cobalaminas)",
    diana: "Enzimas metionina sintasa y metilmalonil-CoA mutasa, de las que es cofactor.",
    mecanismo: "La B12 es cofactor de la metionina sintasa, que regenera el tetrahidrofolato necesario para fabricar ADN, y de la metilmalonil-CoA mutasa, necesaria para la mielina. Sin ella, la síntesis de ADN se enlentece (megaloblastos) y se daña la mielina de la médula y los nervios.",
    efectos: "Corrige la anemia megaloblástica en semanas, con un pico de reticulocitos en la primera semana, y frena el daño neurológico, que puede ser irreversible si se trató tarde.",
    indicaciones: "Déficit de vitamina B12 por anemia perniciosa, gastrectomía, resección ileal, dieta vegana estricta, metformina prolongada u otras causas. En la anemia perniciosa por vía parenteral o en dosis orales altas, de por vida.",
    contraindicaciones: "Hipersensibilidad a la cobalamina, que es rara.",
    adversos: "Muy bien tolerada. Al inicio del tratamiento de una anemia grave puede bajar el potasio por la producción rápida de glóbulos rojos.",
    interacciones: "La metformina, los inhibidores de la bomba de protones y los antiácidos de uso prolongado reducen su absorción.",
    eleccion: "Se repone antes o junto con el ácido fólico, porque dar folato solo corrige la anemia pero deja avanzar el daño neurológico del déficit de B12.",
    fuentes: ["goodman-anemia", "harrison-anemia"],
    verificar: ["Dosis, vía y frecuencia según la causa y la guía vigente."],
  },
  "hierro-endovenoso": {
    id: "hierro-endovenoso",
    nombre: "Hierro endovenoso (carboximaltosa férrica, hierro sacarosa)",
    grupo: "Suplementos minerales: complejos de hierro parenterales",
    diana: "Macrófagos del sistema reticuloendotelial, que liberan el hierro a la transferrina.",
    mecanismo: "El complejo de hierro se capta en los macrófagos, que liberan el hierro de a poco a la transferrina para llevarlo a la médula. Evita la absorción intestinal, que está limitada por la hepcidina en la inflamación y en algunas enfermedades digestivas.",
    efectos: "Repone los depósitos de hierro más rápido que la vía oral, en una o pocas dosis, con aumento de la hemoglobina en semanas.",
    indicaciones: "Anemia ferropénica con intolerancia o falta de respuesta al hierro oral, malabsorción (enfermedad celíaca, cirugía bariátrica, enfermedad inflamatoria intestinal), pérdidas que superan lo que la vía oral repone, enfermedad renal crónica, insuficiencia cardíaca con ferropenia, segunda mitad del embarazo con anemia moderada a grave.",
    contraindicaciones: "Anemia no ferropénica, sobrecarga de hierro, reacción previa grave al hierro endovenoso, primer trimestre del embarazo, infección activa grave.",
    adversos: "Reacciones a la infusión (la mayoría leves; raras reacciones graves), hipofosfatemia con algunas formulaciones, manchas en la piel si se extravasa.",
    interacciones: "Se suspende el hierro oral durante el tratamiento endovenoso porque no suma beneficio.",
    eleccion: "Se elige cuando la vía oral no alcanza, no se tolera o no se absorbe, o cuando hace falta reponer rápido; se administra con monitoreo.",
    fuentes: ["goodman-anemia", "sah-guias"],
    verificar: ["Cálculo del déficit de hierro, dosis por formulación e indicaciones según la guía vigente."],
  },
};

export const ANEMIA_ORAL: PreguntaOral[] = [
  oral("rane-or-enfoque", 1, "diagnostico", "¿Cómo encara el estudio de una anemia?",
    "Primero confirmo la anemia y veo si es aguda o crónica y si hay sangrado. Después miro el volumen corpuscular medio, que la clasifica en microcítica, normocítica o macrocítica, y el recuento de reticulocitos, que dice si la médula responde. Con reticulocitos bajos pienso en un problema de producción; con reticulocitos altos, en hemólisis o sangrado. Completo con el frotis, los estudios de hierro, B12 y folato según el caso.",
    "rane-or-micro",
    "Volumen corpuscular medio|volumen corpuscular medio|¿Qué índice usás para clasificarla?|El volumen corpuscular medio: microcítica, normocítica o macrocítica.",
    "Reticulocitos: producción o pérdida|reticulocitos|¿Qué te dice si la médula responde?|El recuento de reticulocitos: bajo en producción, alto en hemólisis o sangrado.",
    "Frotis y estudios dirigidos|frotis;hierro|¿Qué completás?|El frotis y los estudios de hierro, B12 y folato según el caso."),
  oral("rane-or-micro", 2, "diferenciales", "¿Cómo diferencia una anemia ferropénica de la anemia de los trastornos crónicos?",
    "En la ferropénica la ferritina está baja, que es el dato más específico, la transferrina y la capacidad de fijación están altas y la saturación baja. En la de los trastornos crónicos, la inflamación sube la hepcidina, que atrapa el hierro en los macrófagos: la ferritina es normal o alta porque además es reactante de fase aguda, y la capacidad de fijación está normal o baja. Pueden coexistir. La talasemia menor da microcitosis marcada con hierro normal.",
    "rane-or-ferro",
    "Ferropénica: ferritina baja|ferritina esta baja;ferritina|¿Qué dato es más específico?|La ferritina baja indica ferropenia.",
    "Trastornos crónicos: hepcidina alta|hepcidina;inflamacion|¿Qué mecanismo tiene la de trastornos crónicos?|La inflamación sube la hepcidina, que atrapa el hierro.",
    "Talasemia menor con hierro normal|talasemia|¿Qué otra microcítica pensás?|La talasemia menor, con hierro normal y microcitosis marcada."),
  oral("rane-or-ferro", 1, "etiologia", "Un hombre de 60 años tiene anemia ferropénica. ¿Qué hace?",
    "En un varón o una mujer posmenopáusica la anemia ferropénica es un sangrado digestivo hasta que se demuestre lo contrario. Hay que estudiar el tubo digestivo con endoscopía alta y colonoscopía para descartar un cáncer colorrectal o gástrico, una úlcera, angiodisplasias, y buscar también enfermedad celíaca. Mientras tanto repongo hierro.",
    null,
    "Sangrado digestivo hasta demostrar lo contrario|sangrado digestivo|¿Qué sospechás primero?|Un sangrado digestivo hasta que se demuestre lo contrario.",
    "Endoscopía alta y colonoscopía|endoscopia;colonoscopia|¿Qué estudios pedís?|Endoscopía alta y colonoscopía.",
    "Descartar cáncer y celíaca|cancer;celiaca|¿Qué causas buscás?|Cáncer colorrectal o gástrico, úlcera, angiodisplasias y enfermedad celíaca."),
  oral("rane-or-macro", 2, "fp-molecular", "¿Por qué el déficit de vitamina B12 produce anemia megaloblástica y daño neurológico?",
    "La B12 es cofactor de la metionina sintasa, que regenera el tetrahidrofolato necesario para fabricar ADN. Sin ella, el núcleo madura más lento que el citoplasma: aparecen megaloblastos y neutrófilos hipersegmentados, y la eritropoyesis es ineficaz. Además es cofactor de la metilmalonil-CoA mutasa: su falta acumula ácido metilmalónico y daña la mielina, con degeneración combinada subaguda de la médula, neuropatía y alteraciones cognitivas.",
    "rane-or-perniciosa",
    "Fallo en la síntesis de ADN|adn;tetrahidrofolato|¿Por qué falla la eritropoyesis?|Falta tetrahidrofolato para fabricar ADN y el núcleo madura lento.",
    "Megaloblastos y neutrófilos hipersegmentados|megaloblastos;hipersegmentados|¿Qué se ve en el frotis y la médula?|Megaloblastos y neutrófilos hipersegmentados.",
    "Daño de la mielina por ácido metilmalónico|mielina;metilmalonico|¿Por qué hay daño neurológico?|Se acumula ácido metilmalónico y se daña la mielina."),
  oral("rane-or-perniciosa", 3, "fp-molecular", "¿Qué es la anemia perniciosa?",
    "Es una gastritis atrófica autoinmune del cuerpo gástrico: anticuerpos contra las células parietales y contra el factor intrínseco destruyen la producción de factor intrínseco, que es necesario para absorber la vitamina B12 en el íleon terminal. Produce déficit de B12 con anemia megaloblástica y daño neurológico. Se asocia a otras enfermedades autoinmunes y a más riesgo de cáncer gástrico. Se trata con B12 parenteral o en dosis orales altas, de por vida.",
    null,
    "Gastritis atrófica autoinmune|autoinmune;gastritis atrofica|¿Qué es la anemia perniciosa?|Una gastritis atrófica autoinmune del cuerpo gástrico.",
    "Falta de factor intrínseco|factor intrinseco|¿Por qué falta la B12?|Sin factor intrínseco no se absorbe la B12 en el íleon.",
    "B12 de por vida|de por vida|¿Cómo se trata?|Con B12 parenteral o en dosis orales altas, de por vida."),
  oral("rane-or-hemo", 2, "laboratorio", "¿Qué datos de laboratorio sugieren hemólisis?",
    "Reticulocitos altos, porque la médula responde, con bilirrubina indirecta elevada, LDH alta y haptoglobina baja, porque se consume al unirse a la hemoglobina libre. El frotis orienta la causa: esferocitos, esquistocitos en la hemólisis microangiopática o drepanocitos. La prueba de Coombs directa separa la hemólisis autoinmune de las demás.",
    null,
    "Reticulocitos altos|reticulocitos altos|¿Cómo responde la médula?|Con reticulocitos altos, porque la médula responde.",
    "Bilirrubina indirecta, LDH alta y haptoglobina baja|ldh;haptoglobina|¿Qué marcadores de destrucción buscás?|Bilirrubina indirecta y LDH altas, haptoglobina baja.",
    "Frotis y Coombs directa|coombs;esquistocitos|¿Cómo orientás la causa?|Con el frotis y la prueba de Coombs directa."),
  oral("rane-or-transf", 2, "tto-no-farmacologico", "¿Cuándo indica una transfusión de glóbulos rojos?",
    "No por un número aislado. Uso una estrategia restrictiva: transfundo por debajo de un umbral bajo de hemoglobina en el paciente estable, o con un umbral algo más alto si hay cardiopatía isquémica activa, y siempre ante sangrado activo con inestabilidad o síntomas de hipoxia tisular. En las anemias carenciales estables trato la causa con hierro, B12 o folato, sin transfundir, porque responden en semanas.",
    null,
    "Estrategia restrictiva|restrictiva|¿Qué estrategia usás?|Una estrategia restrictiva, con umbral bajo en el paciente estable.",
    "Sangrado con inestabilidad o síntomas|inestabilidad;hipoxia|¿Cuándo transfundís sin dudar?|Ante sangrado activo con inestabilidad o hipoxia tisular.",
    "Carenciales: reponer y no transfundir|carenciales;no transfundo|¿Qué hacés en la carencial estable?|Repongo hierro, B12 o folato, sin transfundir."),
];

export const ANEMIA_EXPEDIENTE: ExpedienteManual = {
  id: "anemia",
  campaign: "anemia",
  resumen:
    "Disminución de la hemoglobina que reduce el transporte de oxígeno. Se ordena con el volumen corpuscular medio y los reticulocitos. La más frecuente es la ferropénica: en varones y en la posmenopausia obliga a buscar un sangrado digestivo. La macrocítica por B12 puede dañar los nervios. La hemólisis se reconoce por reticulocitos, LDH y bilirrubina altos con haptoglobina baja. Se trata la causa, y se transfunde con criterio restrictivo.",
  relacionados: ["erc", "embarazo", "cancer-colorrectal", "ulcera", "consumo-alcohol"],
  oral: ANEMIA_ORAL,
  secciones: {
    definicion: s("harrison-anemia sah-guias", [
      t("A", "La anemia es la disminución de la concentración de hemoglobina por debajo del valor de referencia para la edad, el sexo, el embarazo y la altura sobre el nivel del mar. Reduce la capacidad de la sangre para transportar oxígeno. Es un signo, no un diagnóstico: siempre hay que buscar la causa."),
      q("A", "rane-def-1", "conocimiento", 1, "¿Por qué se dice que la anemia es un signo y no un diagnóstico?", "Porque siempre tiene una causa que hay que buscar: sangrado, carencia, hemólisis, enfermedad crónica o falla medular.",
        "+Porque siempre tiene una causa que hay que buscar|El tratamiento depende de la causa.",
        "-Porque no tiene importancia clínica|Puede ser grave.",
        "-Porque siempre es genética|Hay muchas causas adquiridas.",
        "-Porque se cura sola siempre|No se cura sin tratar la causa."),
    ], ["Umbrales de hemoglobina por edad, sexo y embarazo según la guía vigente."]),

    clasificacion: s("harrison-anemia", [
      tab("A", "Clasificación por el volumen corpuscular medio", "Tipo|Causas principales", [
        "Microcítica|Ferropenia, talasemias, trastornos crónicos (a veces), sideroblástica",
        "Normocítica|Trastornos crónicos, enfermedad renal, sangrado agudo, hemólisis, falla medular",
        "Macrocítica|Déficit de B12 o folato, alcohol, hepatopatía, hipotiroidismo, fármacos, mielodisplasia",
      ], "Los reticulocitos separan la anemia por falta de producción (bajos) de la anemia por pérdida o destrucción (altos)."),
      q("A", "rane-cla-1", "diagnostico", 1, "Anemia microcítica en una mujer joven con menstruaciones abundantes. ¿Qué sospechás?", "Anemia ferropénica por pérdidas menstruales.",
        "+Ferropénica por pérdidas menstruales|Es la causa más frecuente en mujeres jóvenes.",
        "-Megaloblástica por B12|Sería macrocítica.",
        "-Hemolítica autoinmune|No es lo más probable con ese contexto.",
        "-Aplasia medular|No es lo más probable."),
    ]),

    epidemiologia: s("harrison-anemia sah-guias", [
      t("A", "La anemia es muy frecuente en el mundo; la ferropénica es la más común, sobre todo en niños pequeños, mujeres en edad fértil y embarazadas. En los adultos mayores es frecuente la anemia de los trastornos crónicos y la de la enfermedad renal. La anemia empeora el pronóstico de la insuficiencia cardíaca, la enfermedad renal y la cirugía."),
      q("A", "rane-epi-1", "integracion", 1, "¿Qué grupos tienen más riesgo de anemia ferropénica?", "Niños pequeños, mujeres en edad fértil y embarazadas.",
        "+Niños pequeños, mujeres en edad fértil y embarazadas|Por crecimiento, menstruación y embarazo.",
        "-Varones jóvenes sanos|Tienen menos riesgo.",
        "-Solo los deportistas de élite|No es el grupo principal.",
        "-Nadie: es una anemia rara|Es la más frecuente."),
    ]),

    etiologia: s("harrison-anemia robbins-anemia", [
      t("A", "Por pérdida: sangrado agudo o crónico (digestivo, ginecológico). Por destrucción: hemólisis hereditaria (esferocitosis, déficit de glucosa-6-fosfato deshidrogenasa, drepanocitosis, talasemias) o adquirida (autoinmune, microangiopática, infecciosa, mecánica). Por falta de producción: carencias (hierro, B12, folato), enfermedad renal, trastornos crónicos, hipotiroidismo, infiltración o falla de la médula (leucemias, mieloma, aplasia, mielodisplasia)."),
      q("B", "rane-eti-1", "diagnostico", 2, "Anemia con plaquetas y glóbulos blancos bajos. ¿Qué pensás?", "Un compromiso de la médula ósea (aplasia, infiltración, mielodisplasia) o un déficit grave de B12 o folato, entre otras causas: se estudia con frotis y a menudo médula.",
        "+Compromiso medular o carencia grave de B12 o folato|Afecta las tres series.",
        "-Ferropenia simple siempre|No suele bajar las tres series.",
        "-Talasemia menor|No baja las tres series.",
        "-Sangrado menstrual|No explica la pancitopenia."),
    ]),

    factores: s("harrison-anemia", [
      t("A", "Menstruaciones abundantes, embarazo, dieta pobre en hierro o vegana estricta sin suplementos, cirugía bariátrica o gastrectomía, enfermedad celíaca, consumo de antiinflamatorios y anticoagulantes, alcoholismo, enfermedad renal o inflamatoria crónica, fármacos (metformina, inhibidores de la bomba de protones, metotrexato), parásitos intestinales en zonas endémicas, antecedentes familiares de anemias hereditarias."),
      q("B", "rane-fac-1", "integracion", 2, "Un diabético que toma metformina hace años tiene macrocitosis y hormigueos en los pies. ¿Qué buscás?", "Un déficit de vitamina B12, que la metformina reduce al afectar su absorción.",
        "+Un déficit de vitamina B12|La metformina reduce su absorción.",
        "-Solo neuropatía diabética|Hay que descartar el déficit de B12.",
        "-Ferropenia|Daría microcitosis.",
        "-Talasemia|No explica el cuadro."),
    ]),

    anatomia: s("guyton-anemia", [
      t("A", "El hierro de la dieta se absorbe en el duodeno; la B12, unida al factor intrínseco producido por las células parietales del cuerpo gástrico, se absorbe en el íleon terminal; el folato, en el yeyuno. Por eso la gastrectomía, la resección ileal y la enfermedad celíaca producen anemias carenciales distintas."),
      corr("B", "Íleon terminal", "Absorbe la vitamina B12 unida al factor intrínseco", "Resección ileal o enfermedad de Crohn", "Déficit de B12 con anemia megaloblástica"),
      q("B", "rane-ana-1", "integracion", 2, "¿Qué déficit esperás en un paciente con resección del íleon terminal por enfermedad de Crohn?", "Déficit de vitamina B12, porque se absorbe en el íleon terminal.",
        "+Déficit de vitamina B12|Se absorbe en el íleon terminal.",
        "-Déficit de hierro exclusivamente|El hierro se absorbe en el duodeno.",
        "-Exceso de folato|No es lo esperable.",
        "-Ningún déficit|La B12 se ve afectada."),
    ]),

    histologia: s("robbins-anemia", [
      t("A", "En el frotis: microcitosis e hipocromía en la ferropenia (a veces con plaquetas altas), dianocitos en la talasemia, macroovalocitos y neutrófilos hipersegmentados en la megaloblástica, esferocitos en la esferocitosis y la hemólisis autoinmune, esquistocitos en la hemólisis microangiopática, drepanocitos en la drepanocitosis. En la médula megaloblástica hay hipercelularidad con asincronía madurativa núcleo citoplasma."),
      q("B", "rane-his-1", "diagnostico", 2, "¿Qué hallazgo del frotis sugiere una hemólisis microangiopática?", "Los esquistocitos, glóbulos rojos fragmentados al pasar por microvasos con trombos.",
        "+Esquistocitos|Glóbulos rojos fragmentados.",
        "-Neutrófilos hipersegmentados|Orientan a megaloblástica.",
        "-Dianocitos|Orientan a talasemia o hepatopatía.",
        "-Glóbulos rojos normales|No orientan a hemólisis."),
    ]),

    fisiologia: s("guyton-anemia", [
      t("A", "La eritropoyetina, producida en el riñón ante la hipoxia, estimula la producción de glóbulos rojos. El glóbulo rojo vive alrededor de 120 días y lo eliminan los macrófagos del bazo. Ante la anemia el organismo compensa: aumenta el gasto cardíaco, redistribuye el flujo y sube el 2,3-difosfoglicerato, que desplaza la curva de disociación de la hemoglobina a la derecha y libera más oxígeno en los tejidos."),
      q("B", "rane-fis-1", "fisiopatologia", 2, "¿Por qué una anemia crónica puede tolerarse con hemoglobina baja y una aguda igual de baja no?", "Porque en la crónica hay tiempo para compensar: aumento del gasto, del 2,3-difosfoglicerato y del volumen plasmático. En la aguda falta además volumen.",
        "+Porque en la crónica hay tiempo para compensar|En la aguda falta además volumen.",
        "-Porque la anemia crónica no baja el oxígeno|Lo baja, pero compensada.",
        "-Porque la aguda siempre es leve|La aguda puede ser grave e inestable.",
        "-No hay diferencia|La velocidad de instalación importa mucho."),
    ]),

    bioquimica: s("guyton-anemia robbins-anemia", [
      t("A", "El hierro circula unido a la transferrina y se almacena como ferritina. La hepcidina, producida en el hígado, bloquea la ferroportina y frena la salida del hierro del enterocito y del macrófago; sube con la inflamación y baja con la ferropenia. La síntesis del hemo requiere hierro y protoporfirina. El folato y la B12 son necesarios para fabricar ADN."),
      q("B", "rane-bio-1", "fisiopatologia", 2, "¿Por qué la inflamación produce anemia aunque haya hierro en el cuerpo?", "Porque sube la hepcidina, que bloquea la ferroportina y atrapa el hierro en los macrófagos y el enterocito: no llega a la médula.",
        "+Porque la hepcidina atrapa el hierro y no llega a la médula|El hierro está pero no disponible.",
        "-Porque la inflamación destruye el hierro|No lo destruye.",
        "-Porque se pierde todo el hierro por la orina|No es el mecanismo.",
        "-No produce anemia|La anemia inflamatoria es frecuente."),
    ]),

    "fp-molecular": s("robbins-anemia guyton-anemia", [
      cad("A", "De la pérdida crónica de sangre a la microcitosis", "Pérdida|Sangrado crónico|Cada mililitro lleva hierro.", "Depósitos|Se agota la ferritina|Primer dato de laboratorio.", "Transporte|Baja la saturación de transferrina|Sube la capacidad de fijación.", "Síntesis|Falta hierro para el hemo|Glóbulos rojos con menos hemoglobina.", "Morfología|Microcitosis e hipocromía|Anemia ferropénica establecida."),
      q("A", "rane-fpm-1", "diagnostico", 1, "¿Cuál es el primer parámetro que baja en la ferropenia?", "La ferritina, que refleja los depósitos, antes de que aparezca la anemia.",
        "+La ferritina|Refleja los depósitos y baja primero.",
        "-La hemoglobina|Baja más tarde.",
        "-El volumen corpuscular medio|Baja cuando la ferropenia avanza.",
        "-Los glóbulos blancos|No tienen relación."),
    ]),

    "fp-sistemica": s("guyton-anemia harrison-anemia", [
      cad("A", "Efectos de la anemia", "Oxígeno|Menos transporte a los tejidos|Cansancio y disnea.", "Corazón|Aumenta el gasto cardíaco|Taquicardia, soplo funcional.", "Cardiopatía|Más demanda en corazón enfermo|Angina o insuficiencia cardíaca.", "Cerebro|Menos oxígeno|Mareos, menor concentración.", "Piel|Vasoconstricción periférica|Palidez."),
      q("B", "rane-fps-1", "clinica", 2, "¿Por qué una anemia puede desencadenar angina en un paciente coronario?", "Porque reduce el aporte de oxígeno y obliga a aumentar el gasto cardíaco, lo que sube la demanda del miocardio.",
        "+Porque baja el aporte y sube la demanda del miocardio|El desequilibrio produce isquemia.",
        "-Porque la anemia obstruye las coronarias|No las obstruye.",
        "-Porque baja la frecuencia cardíaca|La aumenta.",
        "-No puede desencadenarla|Puede hacerlo."),
    ]),

    "anatomia-patologica": s("robbins-anemia", [
      t("A", "Médula hipercelular eritroide en las anemias por pérdida o destrucción; hipocelular en la aplasia; infiltrada en leucemias, linfomas, mieloma o metástasis; megaloblástica en el déficit de B12 o folato. En la anemia perniciosa, gastritis atrófica del cuerpo con metaplasia intestinal. En la esferocitosis, esplenomegalia con congestión de los cordones."),
      q("C", "rane-ap-1", "integracion", 3, "¿Por qué la esplenectomía mejora la esferocitosis hereditaria?", "Porque el bazo es donde se destruyen los esferocitos, que son poco deformables: sin bazo viven más, aunque persisten.",
        "+Porque el bazo destruye los esferocitos poco deformables|Sin bazo viven más.",
        "-Porque el bazo produce los esferocitos|No los produce.",
        "-Porque corrige el defecto de la membrana|El defecto persiste.",
        "-No la mejora|Suele mejorarla."),
    ]),

    manifestaciones: s("argente-anemia harrison-anemia", [
      t("A", "Cansancio, disnea de esfuerzo, palpitaciones, mareos, cefalea, menor tolerancia al ejercicio, palidez, angina en coronarios. Ferropenia: uñas en cuchara, glositis, queilitis, pica (ganas de comer hielo o tierra), piernas inquietas. Déficit de B12: glositis, parestesias, alteración de la sensibilidad profunda, ataxia, deterioro cognitivo. Hemólisis: ictericia, coluria, esplenomegalia, cálculos biliares."),
      perla("B", "Las ganas irrefrenables de comer hielo (pagofagia) son muy sugestivas de ferropenia."),
      q("A", "rane-man-1", "clinica", 1, "¿Qué síntoma neurológico orienta a déficit de B12 y no a ferropenia?", "Las parestesias con alteración de la sensibilidad profunda y la ataxia.",
        "+Parestesias con alteración de la sensibilidad profunda|Por daño de la mielina.",
        "-La pica|Es más propia de la ferropenia.",
        "-Las uñas en cuchara|Son propias de la ferropenia.",
        "-El cansancio aislado|Aparece en todas las anemias."),
    ]),

    semiologia: s("argente-anemia", [
      t("A", "Palidez de piel, mucosas y lechos ungueales, taquicardia, soplo sistólico funcional, ictericia (hemólisis), esplenomegalia (hemólisis, hiperesplenismo, enfermedades hematológicas), adenopatías (linfomas), glositis, coiloniquia, examen neurológico con sensibilidad vibratoria y posicional (B12), signos de hepatopatía, tacto rectal y búsqueda de sangre en materia fecal."),
      q("B", "rane-sem-1", "clinica", 2, "Anemia con ictericia y esplenomegalia. ¿Qué mecanismo sospechás?", "Hemólisis: la destrucción de glóbulos rojos sube la bilirrubina indirecta y el bazo crece por su trabajo.",
        "+Hemólisis|Sube la bilirrubina indirecta y crece el bazo.",
        "-Ferropenia por sangrado|No produce ictericia.",
        "-Déficit de folato aislado|No es lo más probable con esplenomegalia.",
        "-Anemia de la enfermedad renal|No produce ictericia."),
    ]),

    diagnostico: s("harrison-anemia sah-guias", [
      cad("A", "Estudio de la anemia", "Confirmar|Hemoglobina y hematocrito|Valorar velocidad e inestabilidad.", "Clasificar|Volumen corpuscular medio|Micro, normo o macrocítica.", "Respuesta medular|Reticulocitos|Producción o pérdida.", "Frotis|Morfología de las tres series|Orienta la causa.", "Dirigidos|Ferritina, B12, folato, hemólisis, función renal, tiroides|Médula ósea si hace falta."),
      q("A", "rane-dx-1", "diagnostico", 1, "¿Qué estudio separa una anemia por falta de producción de una por pérdida o destrucción?", "El recuento de reticulocitos, que muestra si la médula responde.",
        "+El recuento de reticulocitos|Bajo en producción, alto en pérdida o destrucción.",
        "-La glucemia|No tiene relación.",
        "-La radiografía de tórax|No responde la pregunta.",
        "-El colesterol|No tiene relación."),
    ]),

    criterios: s("sah-guias harrison-anemia", [
      t("A", "La anemia se define con umbrales de hemoglobina que varían por edad, sexo y embarazo. La ferropenia se apoya en una ferritina baja; en presencia de inflamación se usa un umbral de ferritina más alto o la saturación de transferrina. El déficit de B12 se confirma con niveles bajos y, en casos dudosos, con ácido metilmalónico y homocisteína elevados."),
      q("B", "rane-cri-1", "diagnostico", 2, "Un paciente con artritis activa tiene ferritina en rango normal bajo. ¿Descartás la ferropenia?", "No: la ferritina es reactante de fase aguda y sube con la inflamación; se usa un umbral más alto y la saturación de transferrina.",
        "+No, porque la inflamación sube la ferritina|Se usa umbral más alto y saturación.",
        "-Sí, siempre la descarta|La inflamación la eleva.",
        "-Sí, la artritis no afecta al hierro|La inflamación sube la ferritina.",
        "-No se puede estudiar|Hay parámetros complementarios."),
    ], ["Umbrales de hemoglobina, ferritina y saturación de transferrina según la guía vigente."]),

    laboratorio: s("harrison-anemia sah-guias", [
      tab("A", "Laboratorio orientativo", "Anemia|Hallazgos", [
        "Ferropénica|Ferritina baja, saturación baja, capacidad de fijación alta",
        "Trastornos crónicos|Ferritina normal o alta, capacidad de fijación normal o baja",
        "Talasemia menor|Microcitosis marcada con hierro normal; electroforesis de hemoglobina",
        "Megaloblástica|Volumen alto, B12 o folato bajos, LDH alta",
        "Hemolítica|Reticulocitos altos, bilirrubina indirecta y LDH altas, haptoglobina baja",
      ]),
      q("B", "rane-lab-1", "diagnostico", 2, "Microcitosis marcada, glóbulos rojos aumentados y ferritina normal. ¿Qué sospechás?", "Talasemia menor: se confirma con electroforesis de hemoglobina.",
        "+Talasemia menor|Se confirma con electroforesis.",
        "-Ferropenia grave|La ferritina está normal.",
        "-Anemia megaloblástica|Sería macrocítica.",
        "-Aplasia medular|No es lo esperable."),
    ]),

    imagenes: s("harrison-anemia", [
      t("A", "Las imágenes se piden según la causa sospechada: ecografía abdominal para esplenomegalia, hepatopatía o cálculos pigmentarios; estudios endoscópicos del tubo digestivo en la ferropenia sin causa clara en varones y posmenopáusicas; ecografía ginecológica en el sangrado uterino; tomografía en la sospecha de linfoma o cáncer."),
      q("A", "rane-img-1", "diagnostico", 1, "¿Qué estudio pedís en una mujer posmenopáusica con anemia ferropénica sin causa aparente?", "Endoscopía alta y colonoscopía, para buscar un sangrado digestivo.",
        "+Endoscopía alta y colonoscopía|Para buscar el sangrado digestivo.",
        "-Solo hierro sin estudiar|Puede ocultar un cáncer.",
        "-Una resonancia de rodilla|No responde la pregunta.",
        "-Un electrocardiograma solamente|No busca la causa."),
    ]),

    diferenciales: s("harrison-anemia", [
      t("A", "La anemia ferropénica se diferencia de la talasemia menor, la anemia de trastornos crónicos y la sideroblástica. La macrocitosis por B12 o folato se diferencia del alcohol, la hepatopatía, el hipotiroidismo, los fármacos y la mielodisplasia. La hemólisis se diferencia del sangrado oculto (ambos con reticulocitos altos) y de la enfermedad de Gilbert (bilirrubina alta sin anemia)."),
      q("B", "rane-dif-1", "diferencial", 2, "Macrocitosis leve sin anemia en un bebedor importante. ¿Qué pensás primero?", "El efecto tóxico del alcohol sobre la médula, aunque se descarta déficit de folato o B12 y hepatopatía.",
        "+Efecto del alcohol, descartando carencias y hepatopatía|Es una causa frecuente.",
        "-Talasemia|Da microcitosis.",
        "-Ferropenia|Da microcitosis.",
        "-Esferocitosis|No es lo más probable."),
    ]),

    "tto-no-farmacologico": s("harrison-anemia sah-guias", [
      t("A", "Tratar la causa (sangrado, celíaca, parásitos, menorragia), alimentación con hierro hemínico (carnes) y vitamina C para mejorar la absorción, evitar té o café con las comidas ricas en hierro, educación en la dieta vegana (suplementar B12), transfusión con criterio restrictivo cuando corresponde, esplenectomía en casos seleccionados de hemólisis."),
      q("A", "rane-tnf-1", "terapeutica", 1, "¿Qué consejo mejora la absorción del hierro de los alimentos?", "Acompañarlo con vitamina C y evitar té o café con las comidas.",
        "+Acompañarlo con vitamina C y evitar té o café|Mejora la absorción.",
        "-Tomarlo con leche siempre|El calcio la reduce.",
        "-Tomarlo con antiácidos|Reducen la absorción.",
        "-No hay nada que influya|Varios factores influyen."),
    ]),

    "tto-farmacologico": s("goodman-anemia sah-guias", [
      tab("A", "Tratamiento según la causa (orientativo)", "Anemia|Tratamiento|Notas", [
        "Ferropénica|Hierro oral; endovenoso si no tolera, no absorbe o urge|Buscar y tratar la causa",
        "Déficit de B12|B12 parenteral u oral en dosis altas|De por vida si es perniciosa",
        "Déficit de folato|Ácido fólico oral|Descartar antes déficit de B12",
        "Enfermedad renal|Hierro y agentes estimulantes de la eritropoyesis|Meta moderada",
        "Hemolítica autoinmune|Corticoides y otros inmunosupresores|Según el tipo",
        "Sangrado agudo con inestabilidad|Transfusión y control del sangrado|Criterio clínico",
      ]),
      far("A", "sulfato-ferroso"),
      far("B", "hierro-endovenoso"),
      far("A", "vitamina-b12"),
      far("A", "acido-folico"),
      far("C", "eritropoyetina"),
      q("A", "rane-tf-1", "terapeutica", 1, "¿Cuánto tiempo se continúa el hierro oral después de normalizar la hemoglobina?", "Varios meses más, para reponer los depósitos (ferritina).",
        "+Varios meses más, hasta reponer los depósitos|La hemoglobina se normaliza antes que la ferritina.",
        "-Se suspende el día que se normaliza|Quedan los depósitos vacíos.",
        "-Una semana en total|Es insuficiente.",
        "-De por vida siempre|No es necesario si se corrige la causa."),
      q("B", "rane-tf-2", "terapeutica", 2, "¿Por qué no se da ácido fólico solo ante una anemia megaloblástica sin medir la B12?", "Porque el folato corrige la anemia pero no frena el daño neurológico del déficit de B12, que puede volverse irreversible.",
        "+Porque corrige la anemia y deja avanzar el daño neurológico|Se descarta primero el déficit de B12.",
        "-Porque el folato es tóxico|Es muy seguro.",
        "-Porque el folato no corrige ninguna anemia|Corrige la anemia por déficit de folato.",
        "-Sí se puede dar siempre sin medir nada|Hay riesgo neurológico."),
      q("B", "rane-tf-3", "terapeutica", 2, "Una paciente con enfermedad celíaca no responde al hierro oral. ¿Qué indicás?", "Hierro endovenoso, porque la malabsorción duodenal limita la vía oral, además de la dieta sin gluten.",
        "+Hierro endovenoso y dieta sin gluten|La malabsorción limita la vía oral.",
        "-Duplicar el hierro oral indefinidamente|La absorción está limitada.",
        "-Transfusión mensual|No es el tratamiento adecuado.",
        "-Vitamina K|No corrige la ferropenia."),
    ], ["Dosis, esquemas y criterios de transfusión según la guía vigente."]),

    mecanismos: s("goodman-anemia", [
      t("A", "El hierro oral se absorbe como ferroso en el duodeno y se incorpora a la transferrina. El hierro endovenoso se capta en macrófagos que lo liberan a la transferrina. La B12 es cofactor de la metionina sintasa y de la metilmalonil-CoA mutasa. El folato aporta grupos de un carbono para el ADN. La eritropoyetina estimula los progenitores eritroides."),
      q("B", "rane-mec-1", "terapeutica", 2, "¿Por qué algunos esquemas indican hierro oral en días alternos?", "Porque una dosis sube la hepcidina durante horas y reduce la absorción de la dosis siguiente: espaciarlas mejora la absorción y la tolerancia.",
        "+Porque cada dosis sube la hepcidina y frena la siguiente|Espaciar mejora la absorción.",
        "-Porque el hierro es tóxico todos los días|No es el motivo principal.",
        "-Porque el intestino descansa los domingos|No tiene sentido fisiológico.",
        "-No existe ese esquema|Se usa en algunos casos."),
    ]),

    indicaciones: s("goodman-anemia sah-guias", [
      t("A", "Hierro oral: ferropenia en general. Hierro endovenoso: intolerancia, malabsorción, pérdidas mayores a la reposición oral, enfermedad renal, insuficiencia cardíaca con ferropenia, embarazo avanzado con anemia moderada a grave. B12: déficit confirmado o sospecha fuerte con daño neurológico. Folato: déficit confirmado, embarazo, hemólisis crónica. Transfusión: sangrado con inestabilidad o anemia grave sintomática."),
      q("B", "rane-ind-1", "terapeutica", 2, "Un paciente con insuficiencia cardíaca y ferropenia, sin anemia grave, ¿puede beneficiarse del hierro endovenoso?", "Sí: en la insuficiencia cardíaca con ferropenia mejora los síntomas y la capacidad de ejercicio.",
        "+Sí, mejora síntomas y capacidad de ejercicio|Está indicado en ese grupo.",
        "-No, el hierro solo sirve con anemia grave|La ferropenia sola ya es indicación en ese grupo.",
        "-No, empeora la insuficiencia cardíaca|No la empeora: mejora los síntomas.",
        "-Solo por vía oral siempre|La endovenosa tiene evidencia en ese grupo."),
    ]),

    adversos: s("goodman-anemia", [
      t("A", "Hierro oral: náuseas, epigastralgia, constipación, materia fecal oscura; intoxicación grave en niños si lo ingieren accidentalmente. Hierro endovenoso: reacciones a la infusión, hipofosfatemia. B12: muy segura; hipopotasemia al inicio en anemias graves. Transfusión: reacciones febriles y alérgicas, sobrecarga de volumen, hemólisis por incompatibilidad, infecciones (raras), sobrecarga de hierro con transfusiones repetidas."),
      q("A", "rane-adv-1", "terapeutica", 1, "Un paciente con hierro oral consulta por materia fecal negra sin otros síntomas. ¿Qué le explicás?", "Que el hierro oscurece la materia fecal; si tiene síntomas de sangrado o la materia es pegajosa y maloliente, consulta, porque podría ser melena.",
        "+Que el hierro la oscurece, pero consulte si hay signos de sangrado|Hay que diferenciarla de la melena.",
        "-Que es siempre una hemorragia digestiva|El hierro la oscurece.",
        "-Que suspenda el hierro para siempre|No es necesario.",
        "-Que es una infección intestinal|No es lo más probable."),
    ]),

    "comp-agudas": s("harrison-anemia", [
      t("A", "Insuficiencia cardíaca de alto gasto, angina e infarto en coronarios, síncope y caídas, crisis hemolíticas con ictericia y lesión renal (hemoglobinuria), crisis aplásicas por parvovirus B19 en pacientes con hemólisis crónica, crisis vasooclusivas en la drepanocitosis, reacciones transfusionales."),
      q("C", "rane-ca-1", "integracion", 3, "Un niño con esferocitosis hereditaria tiene una caída brusca de la hemoglobina con reticulocitos muy bajos después de un cuadro viral. ¿Qué pensás?", "Una crisis aplásica por parvovirus B19, que infecta los progenitores eritroides y frena la producción.",
        "+Crisis aplásica por parvovirus B19|Frena la producción eritroide.",
        "-Una crisis hemolítica|Tendría reticulocitos altos.",
        "-Ferropenia aguda|No es lo esperable.",
        "-Error de laboratorio|El cuadro es típico."),
    ]),

    "comp-cronicas": s("harrison-anemia robbins-anemia", [
      t("A", "Ferropenia en la infancia: alteraciones del desarrollo cognitivo. Déficit de B12: daño neurológico irreversible si se trata tarde. Hemólisis crónica: cálculos biliares pigmentarios, úlceras de piernas, sobrecarga de hierro por transfusiones. Anemia crónica: empeora la insuficiencia cardíaca y la calidad de vida."),
      q("B", "rane-cc-1", "integracion", 2, "¿Qué complicación biliar es típica de la hemólisis crónica?", "Los cálculos biliares pigmentarios, por el exceso de bilirrubina.",
        "+Cálculos biliares pigmentarios|Por el exceso de bilirrubina.",
        "-Cálculos de colesterol siempre|No son los típicos de la hemólisis.",
        "-Colangitis esclerosante|No es la típica.",
        "-Ninguna|Es frecuente."),
    ]),

    pronostico: s("harrison-anemia", [
      t("A", "Depende de la causa: las anemias carenciales tratadas a tiempo tienen excelente pronóstico, aunque el daño neurológico por B12 puede persistir si se trató tarde. La anemia por cáncer, falla medular o hemólisis grave tiene el pronóstico de la enfermedad de base. En los mayores, la anemia se asocia a más mortalidad y fragilidad."),
      q("A", "rane-pro-1", "clinica", 1, "¿Qué secuela del déficit de B12 puede no revertir con el tratamiento?", "El daño neurológico, si el tratamiento fue tardío.",
        "+El daño neurológico si se trató tarde|Por eso se trata rápido.",
        "-La anemia|La anemia revierte con B12.",
        "-La macrocitosis|Revierte con el tratamiento.",
        "-Ninguna|El daño neurológico puede persistir."),
    ]),

    prevencion: s("sah-guias harrison-anemia", [
      t("A", "Suplementación de hierro en lactantes según la guía, alimentos fortificados, suplementación de hierro y ácido fólico en el embarazo, clampeo tardío del cordón umbilical, desparasitación en zonas endémicas, B12 en veganos y después de cirugía bariátrica, control de la menorragia, uso prudente de antiinflamatorios y anticoagulantes."),
      q("A", "rane-pre-1", "integracion", 1, "¿Qué práctica del parto reduce la anemia ferropénica del lactante?", "El clampeo tardío del cordón umbilical, que aumenta los depósitos de hierro del recién nacido.",
        "+El clampeo tardío del cordón|Aumenta los depósitos del recién nacido.",
        "-La cesárea de rutina|No reduce la anemia.",
        "-Dar leche de vaca desde el nacimiento|Favorece la anemia.",
        "-Suspender la lactancia|No la previene."),
    ]),

    seguimiento: s("sah-guias", [
      t("A", "En la ferropenia tratada, control de hemoglobina y reticulocitos en las primeras semanas (los reticulocitos suben en días) y de ferritina al terminar; si no responde, revisar adherencia, pérdidas, malabsorción o diagnóstico equivocado. En el déficit de B12, control clínico neurológico y hematológico. En las crónicas, seguimiento de la causa."),
      q("B", "rane-seg-1", "terapeutica", 2, "Una paciente con anemia ferropénica no mejora después de semanas de hierro oral. ¿Qué revisás?", "La adherencia, si continúan las pérdidas, la malabsorción (celíaca, Helicobacter pylori, gastritis atrófica) y si el diagnóstico es correcto.",
        "+Adherencia, pérdidas, malabsorción y diagnóstico|Son las causas de falta de respuesta.",
        "-Nada, solo duplico la dosis para siempre|Hay que buscar la causa.",
        "-La transfundo todos los meses|No resuelve la causa.",
        "-Le indico vitamina D|No es la causa."),
    ]),

    comunitaria: s("sah-guias harrison-anemia", [
      t("A", "La anemia ferropénica infantil afecta el desarrollo cognitivo y el rendimiento escolar; las políticas de fortificación de harinas con hierro y ácido fólico, la suplementación en el embarazo y la primera infancia, y el acceso a una alimentación adecuada reducen su frecuencia. La fortificación con ácido fólico también redujo los defectos del tubo neural."),
      q("A", "rane-com-1", "integracion", 1, "¿Qué política alimentaria redujo la anemia y los defectos del tubo neural?", "La fortificación de las harinas con hierro y ácido fólico.",
        "+La fortificación de harinas con hierro y ácido fólico|Llega a toda la población.",
        "-Prohibir la carne|No tiene sentido.",
        "-Agregar sal a los alimentos|No reduce la anemia.",
        "-Ninguna|La fortificación tiene impacto demostrado."),
    ]),

    integracion: s("harrison-anemia williams-gine", [
      tab("A", "Anemia en otras áreas", "Área|Qué hay que saber", [
        "Ginecología|Menorragia como causa de ferropenia",
        "Gastroenterología|Sangrado oculto, celíaca, gastritis atrófica, Helicobacter pylori",
        "Nefrología|Déficit de eritropoyetina",
        "Obstetricia|Anemia por dilución y ferropenia",
        "Cardiología|Angina e insuficiencia cardíaca agravadas",
        "Oncología|Anemia por cáncer y quimioterapia",
      ]),
      q("B", "rane-int-1", "integracion", 2, "¿Por qué hay que preguntar por la menstruación en toda mujer con anemia ferropénica?", "Porque la menorragia es la causa más frecuente de ferropenia en mujeres en edad fértil y tiene tratamiento propio.",
        "+Porque la menorragia es la causa más frecuente en edad fértil|Tiene tratamiento propio.",
        "-Porque la menstruación cura la anemia|La menstruación abundante la causa.",
        "-Por costumbre sin importancia|Tiene importancia diagnóstica.",
        "-No hace falta preguntar|Es fundamental."),
    ]),

    casos: s("sah-guias harrison-anemia", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Sofía, 28 años, menstruaciones abundantes, cansancio, ganas de comer hielo, anemia microcítica con ferritina baja. ¿Qué hacés?", "Anemia ferropénica por pérdidas menstruales: hierro oral (o endovenoso si no tolera), estudio y tratamiento de la menorragia con ginecología, y control de la respuesta y la ferritina."),
      trib("B", "Caso 2 (ficticio). Roberto, 67 años, anemia microcítica con ferritina baja, sin síntomas digestivos. ¿Qué hacés?", "Ferropenia en un varón mayor: es un sangrado digestivo hasta demostrar lo contrario. Endoscopía alta y colonoscopía, serología de celíaca, y reposición de hierro mientras tanto."),
      trib("C", "Caso 3 (ficticio). Elena, 72 años, anemia macrocítica, hormigueos en los pies, inestabilidad al caminar, hipotiroidismo. ¿Qué hacés?", "Sospecha de anemia perniciosa con daño neurológico: dosaje de B12 (y ácido metilmalónico si es dudoso), anticuerpos contra factor intrínseco, B12 parenteral de inmediato y de por vida, y endoscopía por el riesgo gástrico."),
    ]),

    preguntas: s("guyton-anemia robbins-anemia", [
      trib("B", "¿Por qué la ferropenia produce glóbulos rojos chicos?", "Porque sin hierro se sintetiza menos hemoglobina, y el eritroblasto hace divisiones extra hasta alcanzar la concentración que detiene su división: termina más chico."),
      trib("B", "¿Por qué la haptoglobina baja en la hemólisis?", "Porque se une a la hemoglobina libre en el plasma y el complejo se elimina en el hígado: se consume."),
      trib("C", "¿Por qué el folato no frena el daño neurológico del déficit de B12?", "Porque el daño de la mielina depende de la metilmalonil-CoA mutasa, que necesita B12 y no folato."),
      trib("C", "¿Por qué la ferritina puede ser normal en una persona con ferropenia e inflamación?", "Porque la ferritina es un reactante de fase aguda y sube con la inflamación, enmascarando el déficit."),
    ]),

    bibliografia: s("sah-guias harrison-anemia guyton-anemia robbins-anemia goodman-anemia argente-anemia williams-gine", [
      t("A", "El manejo sigue las guías de la Sociedad Argentina de Hematología y los tratados de medicina interna, fisiología, patología, farmacología, semiología y ginecología. Los umbrales y las dosis se cotejan con la edición vigente."),
    ]),
  },
};
