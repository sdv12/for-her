import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de infección urinaria. Esquemas, duraciones y umbrales de resistencia local en "verificar".
 */

export const FARMACOS_URINARIA: Record<string, Farmaco> = {
  nitrofurantoina: {
    id: "nitrofurantoina",
    nombre: "Nitrofurantoína",
    grupo: "Nitrofuranos",
    diana: "Ribosomas, ADN y enzimas bacterianas, a través de intermediarios reactivos.",
    mecanismo: "Las nitrorreductasas bacterianas la transforman en intermediarios reactivos que dañan ribosomas, ADN y enzimas del metabolismo. Al atacar varios blancos, la resistencia es poco frecuente. Se concentra en la orina y alcanza niveles bajos en sangre y tejidos.",
    efectos: "Bactericida en la orina frente a Escherichia coli y muchos otros uropatógenos; no logra niveles útiles en el riñón ni en la sangre.",
    indicaciones: "Cistitis aguda no complicada en la mujer como primera línea, y en el embarazo fuera del término. Profilaxis de infecciones urinarias recurrentes en casos seleccionados.",
    contraindicaciones: "Pielonefritis o sospecha de infección alta o bacteriemia (no alcanza el riñón), filtrado glomerular bajo, embarazo a término y recién nacidos por riesgo de hemólisis, déficit de glucosa-6-fosfato deshidrogenasa.",
    adversos: "Náuseas, cefalea, orina oscura. Raros pero graves con el uso prolongado: neumonitis aguda o fibrosis pulmonar, hepatitis, neuropatía periférica. Hemólisis en el déficit de glucosa-6-fosfato deshidrogenasa.",
    interacciones: "Los antiácidos con magnesio reducen su absorción. Se toma con comida para mejorar la tolerancia y la absorción.",
    eleccion: "Se elige en la cistitis porque se concentra en la orina, tiene poca resistencia y poco impacto en la flora; no sirve para la pielonefritis.",
    fuentes: ["goodman-sepsis", "rpg-idsa-itu"],
    verificar: ["Dosis, duración y umbral de filtrado según la guía vigente."],
  },
};

export const URINARIA_ORAL: PreguntaOral[] = [
  oral("itu-or-cla", 1, "clasificacion", "¿Cómo clasifica las infecciones urinarias?",
    "Por la localización, en baja, que es la cistitis, y alta, que es la pielonefritis. Por el contexto, en no complicada, que es la de la mujer sana no embarazada con vía urinaria normal, y complicada, en varones, embarazadas, con anomalías o instrumentación de la vía urinaria, inmunosupresión o sonda. Y aparte está la bacteriuria asintomática, que en general no se trata.",
    "itu-or-fp",
    "Baja y alta: cistitis y pielonefritis|cistitis;pielonefritis|¿Por la localización?|Baja, la cistitis, y alta, la pielonefritis.",
    "No complicada y complicada|no complicada;complicada|¿Por el contexto?|No complicada en la mujer sana; complicada en varones, embarazadas, anomalías o sonda.",
    "Bacteriuria asintomática|bacteriuria asintomatica|¿Y si no tiene síntomas?|Bacteriuria asintomática, que en general no se trata."),
  oral("itu-or-fp", 2, "fp-molecular", "¿Cómo llegan las bacterias a la vía urinaria y por qué es más frecuente en la mujer?",
    "La vía principal es ascendente: bacterias de la flora intestinal, sobre todo Escherichia coli, colonizan el periné y el introito y ascienden por la uretra a la vejiga, y desde ahí por los uréteres al riñón. Escherichia coli uropatógena se adhiere al urotelio con fimbrias. La mujer tiene más riesgo porque su uretra es corta y está cerca del ano, y la actividad sexual favorece el ascenso.",
    "itu-or-cis",
    "Vía ascendente desde la flora intestinal|ascendente;flora intestinal|¿Por dónde llegan las bacterias?|Por vía ascendente desde la flora intestinal y el periné.",
    "Adherencia por fimbrias de Escherichia coli|fimbria;adhesin;adhier|¿Cómo se quedan en la vejiga?|Escherichia coli se adhiere al urotelio con fimbrias.",
    "Uretra corta en la mujer|uretra es corta;uretra corta|¿Por qué más en la mujer?|Porque la uretra es corta y está cerca del ano."),
  oral("itu-or-cis", 1, "tto-farmacologico", "¿Cómo diagnostica y trata una cistitis aguda no complicada en una mujer?",
    "El diagnóstico es clínico: disuria, polaquiuria y urgencia, sin fiebre ni dolor lumbar, en una mujer sana no embarazada; la tira reactiva puede apoyar y no hace falta urocultivo salvo en recurrencias o falla. La trato con un antibiótico de primera línea según la resistencia local, como nitrofurantoína o fosfomicina, en esquema corto. Evito las quinolonas en la cistitis simple.",
    "itu-or-pielo",
    "Diagnóstico clínico sin urocultivo de rutina|clinico;sin urocultivo;no hace falta urocultivo|¿Cómo la diagnosticás?|Clínicamente; el urocultivo no es necesario en la cistitis simple.",
    "Nitrofurantoína o fosfomicina en esquema corto|nitrofurantoina;fosfomicina|¿Qué antibiótico das?|Nitrofurantoína o fosfomicina, en esquema corto, según la resistencia local.",
    "Evitar quinolonas en la cistitis simple|quinolona|¿Qué evitás?|Las quinolonas, por sus efectos adversos y la resistencia."),
  oral("itu-or-pielo", 2, "manifestaciones", "¿Cómo reconoce y trata una pielonefritis aguda?",
    "Se presenta con fiebre, escalofríos, dolor lumbar y puño percusión positiva, a veces con náuseas y síntomas de cistitis. Pido urocultivo antes del antibiótico y, si está grave, hemocultivos. La trato con un antibiótico que alcance el riñón, como una cefalosporina o según la resistencia local, ambulatoria si está estable y tolera la vía oral, o internada si está grave, embarazada o vomita. Si no mejora en 48 a 72 horas, ecografía para descartar obstrucción o absceso.",
    null,
    "Fiebre, dolor lumbar y puño percusión|fiebre;lumbar;puno percusion|¿Cómo la reconocés?|Fiebre, escalofríos, dolor lumbar y puño percusión positiva.",
    "Urocultivo antes del antibiótico|urocultivo|¿Qué estudio pedís?|Urocultivo antes del antibiótico, y hemocultivos si está grave.",
    "Antibiótico con llegada renal; internación si es grave|cefalosporina;internad;rinon|¿Cómo la tratás?|Con un antibiótico que alcance el riñón, internada si está grave.",
    "Ecografía si no mejora|ecografia;obstruccion;absceso|¿Y si no mejora?|Ecografía para descartar obstrucción o absceso."),
  oral("itu-or-bac", 2, "tto-farmacologico", "¿Cuándo trata la bacteriuria asintomática?",
    "En general no se trata, porque no mejora la evolución y aumenta la resistencia y los efectos adversos: no se trata en mujeres no embarazadas, personas mayores, diabéticos ni pacientes con sonda. Se busca y se trata en el embarazo, porque reduce la pielonefritis y el parto prematuro, y antes de procedimientos urológicos con sangrado de la mucosa.",
    null,
    "En general no se trata|no se trata|¿Se trata habitualmente?|No: no mejora la evolución y genera resistencia.",
    "Sí en el embarazo|embarazo|¿En quién sí?|En la embarazada, para prevenir pielonefritis y parto prematuro.",
    "Sí antes de procedimientos urológicos|procedimiento;urologic|¿En qué otra situación?|Antes de procedimientos urológicos con sangrado de la mucosa."),
  oral("itu-or-comp", 2, "comp-agudas", "¿Qué complicaciones tiene la infección urinaria alta y cuándo sospecha una?",
    "Puede complicarse con urosepsis y shock séptico, con pielonefritis obstructiva por un cálculo, con absceso renal o perinéfrico, y con pielonefritis enfisematosa en diabéticos. La sospecho cuando no mejora en 48 a 72 horas de antibiótico adecuado, cuando hay dolor tipo cólico o antecedente de litiasis, o cuando el paciente está grave. La obstrucción infectada necesita desobstrucción urgente.",
    null,
    "Urosepsis|sepsis;shock|¿Cuál es la complicación más grave?|La urosepsis y el shock séptico.",
    "Obstrucción y absceso|obstruc;absceso|¿Qué complicaciones locales?|Pielonefritis obstructiva, absceso renal o perinéfrico.",
    "Sospechar si no mejora a las 48–72 horas|48;no mejora|¿Cuándo sospechás?|Si no mejora a las 48–72 horas o hay litiasis."),
  oral("itu-or-lab", 1, "laboratorio", "¿Cómo interpreta la tira reactiva y el urocultivo?",
    "En la tira, la leucocito esterasa indica piuria y los nitritos indican bacterias que reducen nitratos, como las enterobacterias; los nitritos son específicos pero poco sensibles. El urocultivo confirma el germen y la sensibilidad, y se interpreta según el recuento de colonias y el contexto clínico, con muestra del chorro medio. Un urocultivo positivo sin síntomas es bacteriuria asintomática, no infección.",
    null,
    "Leucocito esterasa y nitritos|leucocito esterasa;nitritos|¿Qué buscás en la tira?|Leucocito esterasa por piuria y nitritos por enterobacterias.",
    "Urocultivo con recuento y sensibilidad|urocultivo;recuento;sensibilidad|¿Qué aporta el urocultivo?|El germen, el recuento de colonias y la sensibilidad.",
    "Positivo sin síntomas no es infección|sin sintomas;asintomatica|¿Un cultivo positivo es siempre infección?|No: sin síntomas es bacteriuria asintomática."),
  oral("itu-or-emb", 2, "integracion", "¿Qué particularidades tiene la infección urinaria en la embarazada?",
    "El embarazo dilata la vía urinaria por la progesterona y la compresión del útero, y favorece el ascenso de bacterias, así que la bacteriuria tiene más riesgo de progresar a pielonefritis, que se asocia a parto prematuro. Por eso se hace urocultivo de rastreo en el control prenatal y se trata la bacteriuria asintomática con antibióticos seguros en el embarazo, con urocultivo de control. La pielonefritis en la embarazada se interna.",
    null,
    "Dilatación de la vía urinaria por progesterona|progesterona;dilata|¿Qué cambia en el embarazo?|La vía urinaria se dilata por la progesterona y la compresión.",
    "Rastreo con urocultivo y tratamiento de la bacteriuria|rastreo;urocultivo;bacteriuria|¿Qué hacés en el control prenatal?|Urocultivo de rastreo y tratamiento de la bacteriuria asintomática.",
    "Pielonefritis: internación y riesgo de prematurez|prematur;intern|¿Por qué es grave la pielonefritis?|Se asocia a parto prematuro y se interna."),
];

export const URINARIA_EXPEDIENTE: ExpedienteManual = {
  id: "urinaria",
  campaign: "urinaria",
  resumen:
    "Infección de la vía urinaria, casi siempre por Escherichia coli que asciende desde el periné. Va de la cistitis simple de la mujer, que se trata con esquemas cortos, a la pielonefritis y la urosepsis. La bacteriuria sin síntomas no se trata, salvo en el embarazo y antes de procedimientos urológicos.",
  relacionados: ["sepsis", "embarazo", "erc", "lesion-renal-aguda", "diabetes"],
  oral: URINARIA_ORAL,
  secciones: {
    definicion: s("rpg-idsa-itu mandell", [
      t("A", "La infección urinaria es la invasión de la vía urinaria por microorganismos con respuesta inflamatoria y síntomas. La cistitis es la infección de la vejiga (disuria, polaquiuria, urgencia, dolor suprapúbico, sin fiebre). La pielonefritis es la infección del riñón (fiebre, dolor lumbar, compromiso general). La bacteriuria asintomática es el urocultivo positivo sin síntomas atribuibles."),
      q("A", "itu-def-1", "conocimiento", 1, "¿Qué es la bacteriuria asintomática?", "Un urocultivo positivo sin síntomas urinarios atribuibles: no es una infección que deba tratarse en la mayoría de los casos.",
        "+Urocultivo positivo sin síntomas urinarios|En general no se trata.",
        "-Una cistitis sin fiebre|La cistitis tiene síntomas.",
        "-Una pielonefritis leve|La pielonefritis tiene síntomas.",
        "-Orina turbia con olor fuerte|No define infección ni bacteriuria."),
    ]),

    clasificacion: s("rpg-idsa-itu mandell", [
      tab("A", "Clasificación práctica", "Tipo|Quiénes|Implicancia", [
        "Cistitis no complicada|Mujer sana, no embarazada, con vía urinaria normal|Esquemas cortos, sin urocultivo de rutina",
        "Pielonefritis no complicada|Mismo grupo, con fiebre y dolor lumbar|Urocultivo y antibiótico con llegada renal",
        "Infección complicada|Varones, embarazadas, anomalías, litiasis, sonda, inmunosupresión, insuficiencia renal|Urocultivo, más duración, buscar la causa",
        "Recurrente|Varios episodios en un año|Evaluar factores y prevención",
        "Asociada a sonda|Pacientes con catéter vesical|Cambiar o retirar la sonda",
      ]),
      q("B", "itu-cla-1", "conocimiento", 2, "¿Por qué una infección urinaria en un varón se considera complicada?", "Porque en el varón suele haber una causa anatómica o funcional (próstata, obstrucción) y puede comprometer la próstata: necesita urocultivo y más duración.",
        "+Porque suele haber una causa anatómica y puede comprometer la próstata|Se estudia y se trata más tiempo.",
        "-Porque los varones no tienen uretra|La tienen, más larga.",
        "-Porque es siempre de transmisión sexual|No siempre.",
        "-No se considera complicada|Se considera complicada."),
    ]),

    epidemiologia: s("mandell harrison", [
      t("A", "Es una de las infecciones bacterianas más frecuentes. Muchas mujeres tienen al menos un episodio en la vida, y una parte tiene recurrencias. En los niños es frecuente en el primer año (más en varones) y luego en niñas. En los mayores y en los internados con sonda aumenta la frecuencia y la gravedad. Es causa frecuente de sepsis."),
      q("A", "itu-epi-1", "conocimiento", 1, "¿En qué grupo la infección urinaria es más frecuente en la edad adulta?", "En las mujeres, por la anatomía de la uretra.",
        "+En las mujeres|La uretra corta facilita el ascenso.",
        "-En los varones jóvenes|Es poco frecuente en ellos.",
        "-En los adolescentes varones|Es rara en ellos.",
        "-Es igual en todos|Es más frecuente en mujeres."),
    ]),

    etiologia: s("mandell rpg-idsa-itu", [
      t("A", "Escherichia coli causa la gran mayoría de las infecciones comunitarias. Otros: Staphylococcus saprophyticus (mujeres jóvenes), Klebsiella, Proteus (orina alcalina y cálculos de estruvita), Enterococcus. En las complicadas, intrahospitalarias o con sonda: Pseudomonas, enterobacterias resistentes, Candida."),
      q("A", "itu-eti-1", "conocimiento", 1, "¿Cuál es el germen más frecuente de la infección urinaria comunitaria?", "Escherichia coli, que asciende desde la flora intestinal.",
        "+Escherichia coli|Causa la gran mayoría de los casos comunitarios.",
        "-Pseudomonas aeruginosa|Es más típica de infecciones complicadas.",
        "-Streptococcus pneumoniae|No es un uropatógeno habitual.",
        "-Candida albicans|Aparece en pacientes con sonda o antibióticos."),
      q("B", "itu-eti-2", "integracion", 2, "Infección urinaria con orina alcalina y cálculos coraliformes. ¿Qué germen sospechás?", "Proteus: tiene ureasa, alcaliniza la orina y favorece los cálculos de estruvita.",
        "+Proteus, productor de ureasa|Forma cálculos de estruvita.",
        "-Escherichia coli sin ureasa|No es la asociación típica.",
        "-Staphylococcus saprophyticus|No es la asociación típica.",
        "-Virus|No causan cálculos."),
    ]),

    factores: s("mandell rpg-idsa-itu", [
      t("A", "Sexo femenino, actividad sexual, uso de espermicidas y diafragma, menopausia (cae el estrógeno y cambia la flora vaginal), embarazo, diabetes, obstrucción (próstata, cálculos, estenosis), vejiga neurógena con residuo, reflujo vesicoureteral en niños, sonda vesical, instrumentación urológica, inmunosupresión."),
      q("B", "itu-fac-1", "fisiopatologia", 2, "¿Por qué la menopausia aumenta las infecciones urinarias?", "La caída de estrógenos reduce los lactobacilos vaginales, sube el pH y favorece la colonización por enterobacterias.",
        "+Porque baja el estrógeno, se pierden lactobacilos y colonizan enterobacterias|Por eso se usan estrógenos vaginales.",
        "-Porque la uretra se alarga|No cambia de ese modo.",
        "-Porque aumenta la diuresis|No es el mecanismo.",
        "-No las aumenta|Es un factor de riesgo."),
    ]),

    anatomia: s("latarjet-abd guyton-erc", [
      t("A", "La vía urinaria comprende riñones, uréteres, vejiga y uretra. La uretra femenina es corta y cercana al ano y la vagina; la masculina es larga y atraviesa la próstata. La unión vesicoureteral funciona como válvula que impide el reflujo de orina hacia el riñón. El riñón está en el retroperitoneo, por eso duele en la región lumbar."),
      corr("B", "Unión vesicoureteral", "Válvula que impide el reflujo de orina al uréter", "Reflujo vesicoureteral", "Las bacterias de la vejiga suben al riñón: pielonefritis recurrentes y cicatrices renales en niños"),
      q("B", "itu-ana-1", "integracion", 2, "¿Por qué el reflujo vesicoureteral favorece las pielonefritis en niños?", "Porque la orina de la vejiga refluye al uréter y al riñón, llevando bacterias: puede dejar cicatrices renales.",
        "+Porque la orina infectada refluye al riñón|Puede dejar cicatrices renales.",
        "-Porque acelera la eliminación de bacterias|Es al revés.",
        "-Porque produce cálculos|No es el mecanismo.",
        "-No las favorece|Es un factor de riesgo."),
    ]),

    histologia: s("robbins", [
      t("A", "La vía urinaria está revestida por urotelio (epitelio de transición) cubierto por glucosaminoglucanos y uroplaquinas, que dificultan la adherencia bacteriana. En la pielonefritis aguda hay infiltrado de neutrófilos en el intersticio y los túbulos, con cilindros leucocitarios."),
      q("B", "itu-his-1", "diagnostico", 2, "¿Qué hallazgo del sedimento indica compromiso renal en una infección urinaria?", "Los cilindros leucocitarios: se forman en los túbulos y localizan la infección en el riñón.",
        "+Cilindros leucocitarios|Se forman en los túbulos renales.",
        "-Cristales de oxalato|No indican infección.",
        "-Células epiteliales escamosas|Indican contaminación de la muestra.",
        "-Cilindros hialinos aislados|Son inespecíficos."),
    ]),

    fisiologia: s("guyton-erc", [
      t("A", "Las defensas normales son el flujo de orina y el vaciado completo de la vejiga (arrastran las bacterias), la acidez y la osmolaridad de la orina, la capa de glucosaminoglucanos del urotelio, la proteína de Tamm-Horsfall que atrapa bacterias, la válvula vesicoureteral y, en la mujer, los lactobacilos vaginales."),
      q("A", "itu-fis-1", "fisiopatologia", 1, "¿Por qué el residuo vesical aumenta el riesgo de infección?", "Porque la orina que queda en la vejiga no arrastra las bacterias, que se multiplican.",
        "+Porque la orina retenida deja que las bacterias se multipliquen|El vaciado completo es una defensa.",
        "-Porque diluye las bacterias|La estasis favorece su crecimiento.",
        "-Porque aumenta la acidez de la orina|No es el mecanismo.",
        "-No aumenta el riesgo|Es un factor de riesgo."),
    ]),

    bioquimica: s("mandell", [
      t("A", "Las enterobacterias reducen los nitratos de la orina a nitritos, lo que se detecta en la tira reactiva; para eso la orina debe estar varias horas en la vejiga. Enterococcus y Staphylococcus saprophyticus no producen nitritos. La leucocito esterasa de los neutrófilos indica piuria. Proteus produce ureasa, que hidroliza la urea a amoníaco y alcaliniza la orina."),
      q("B", "itu-bio-1", "diagnostico", 2, "¿Por qué una tira reactiva con nitritos negativos no descarta la infección?", "Porque algunos gérmenes no reducen nitratos y la orina necesita horas en la vejiga para que se formen nitritos.",
        "+Porque algunos gérmenes no forman nitritos y hace falta tiempo en la vejiga|Los nitritos son específicos pero poco sensibles.",
        "-Porque los nitritos solo aparecen con virus|Los virus no producen nitritos.",
        "-Sí la descarta siempre|Los nitritos son poco sensibles.",
        "-Porque los nitritos se forman en el riñón|Se forman en la orina por las bacterias."),
    ]),

    "fp-molecular": s("mandell robbins", [
      cad("A", "Del periné a la vejiga y al riñón", "Colonización|Escherichia coli del intestino coloniza el periné y el introito|Favorecida por la pérdida de lactobacilos.", "Ascenso|Sube por la uretra a la vejiga|La actividad sexual y la sonda lo facilitan.", "Adherencia|Fimbrias tipo 1 y P se unen al urotelio|Resisten el arrastre de la orina.", "Invasión|Inflamación de la vejiga (cistitis)|Disuria, polaquiuria, urgencia.", "Ascenso renal|Por los uréteres al riñón (pielonefritis)|Las fimbrias P favorecen la infección renal."),
    ]),

    "fp-sistemica": s("mandell harrison", [
      cad("A", "De la pielonefritis a la urosepsis", "Causa|Infección del parénquima renal|Muy vascularizado.", "Mecanismo|Bacterias y endotoxina pasan a la sangre|Más si hay obstrucción.", "Alteración|Respuesta inflamatoria sistémica|Puede ser desregulada.", "Manifestación|Fiebre alta, escalofríos, hipotensión|Sepsis de foco urinario.", "Clave|Si hay obstrucción, desobstruir|El antibiótico solo no alcanza."),
      q("B", "itu-fps-1", "terapeutica", 2, "Una mujer con pielonefritis tiene un cálculo que obstruye el uréter y está hipotensa. ¿Qué agregás al antibiótico?", "La desobstrucción urgente de la vía urinaria (catéter ureteral o nefrostomía): es el control del foco.",
        "+Desobstrucción urgente de la vía urinaria|La orina infectada a presión mantiene la sepsis.",
        "-Más días del mismo antibiótico|Sin desobstrucción no mejora.",
        "-Un diurético|No resuelve la obstrucción.",
        "-Esperar que el cálculo pase solo|La demora es peligrosa."),
    ]),

    "anatomia-patologica": s("robbins", [
      t("A", "Cistitis: mucosa congestiva con infiltrado de neutrófilos. Pielonefritis aguda: abscesos y estrías amarillentas del intersticio, neutrófilos en los túbulos. Pielonefritis crónica: cicatrices corticales con deformación de los cálices, atrofia tubular (aspecto «tiroidizado»), asociada a reflujo u obstrucción; puede llevar a enfermedad renal crónica."),
      q("C", "itu-ap-1", "integracion", 3, "¿Qué lesión deja la pielonefritis crónica por reflujo?", "Cicatrices corticales con deformación de los cálices y atrofia tubular: puede llevar a hipertensión y enfermedad renal crónica.",
        "+Cicatrices corticales con cálices deformados|Puede llevar a enfermedad renal crónica.",
        "-Glomérulos con semilunas|No es la lesión típica.",
        "-Quistes múltiples hereditarios|Es la poliquistosis.",
        "-Ninguna lesión|Deja cicatrices."),
    ]),

    manifestaciones: s("argente mandell", [
      t("A", "Cistitis: disuria, polaquiuria, urgencia, dolor suprapúbico, a veces hematuria, sin fiebre. Pielonefritis: fiebre, escalofríos, dolor lumbar, náuseas y vómitos, con o sin síntomas de cistitis. En los mayores puede presentarse solo con confusión o caídas; en los lactantes, con fiebre sin foco, irritabilidad o mala alimentación."),
      perla("B", "Un lactante con fiebre sin foco claro necesita un análisis de orina bien tomado: la infección urinaria es la infección bacteriana grave más frecuente a esa edad."),
      q("A", "itu-man-1", "clinica", 1, "¿Qué datos separan una pielonefritis de una cistitis?", "La fiebre, los escalofríos y el dolor lumbar con puño percusión positiva indican compromiso renal.",
        "+Fiebre, escalofríos y dolor lumbar|Indican compromiso renal.",
        "-Disuria|Está en ambas.",
        "-Polaquiuria|Está en ambas.",
        "-Orina turbia|No las distingue."),
    ]),

    semiologia: s("argente", [
      t("A", "Puño percusión lumbar (dolor al golpear suavemente sobre la fosa renal), puntos ureterales, palpación suprapúbica y de un globo vesical, tacto rectal en el varón para evaluar la próstata (dolorosa y caliente en la prostatitis aguda; no se masajea), examen genital para descartar vaginitis o uretritis."),
      q("B", "itu-sem-1", "diferencial", 2, "Una mujer joven con disuria tiene flujo vaginal y prurito, sin polaquiuria. ¿Qué pensás?", "Una vaginitis o uretritis: el flujo y el prurito sin polaquiuria la hacen menos probable que una cistitis.",
        "+Vaginitis o uretritis más que cistitis|El flujo y el prurito orientan a otra causa.",
        "-Cistitis segura|El flujo la hace menos probable.",
        "-Pielonefritis|No hay fiebre ni dolor lumbar.",
        "-Cálculo renal|No explica el flujo."),
    ]),

    diagnostico: s("rpg-idsa-itu mandell", [
      cad("A", "Enfoque", "Clínica|¿Cistitis, pielonefritis o bacteriuria?|Los síntomas definen.", "Contexto|¿No complicada o complicada?|Varón, embarazo, sonda, anomalías.", "Estudios|Tira reactiva y sedimento|En la cistitis simple, el diagnóstico es clínico.", "Urocultivo|En pielonefritis, complicadas, embarazo, recurrencias o falla|Antes del antibiótico.", "Imágenes|Si no mejora, si hay obstrucción o en varones y niños según el caso|Ecografía de entrada."),
      q("A", "itu-dx-1", "diagnostico", 1, "¿Hace falta urocultivo en una mujer sana con cistitis típica?", "No de rutina: el diagnóstico es clínico y se trata empíricamente; se pide en recurrencias, falla o embarazo.",
        "+No de rutina: el diagnóstico es clínico|Se pide en recurrencias, falla o embarazo.",
        "-Sí, siempre, y esperar el resultado|Demora un tratamiento eficaz.",
        "-Sí, con tomografía|Es innecesaria.",
        "-Sí, con hemocultivos|No están indicados."),
    ]),

    criterios: s("mandell rpg-idsa-itu", [
      t("A", "El urocultivo se interpreta según la forma de obtener la muestra y el contexto: en el chorro medio se usan umbrales de recuento más altos que en la punción suprapúbica o la sonda. En una mujer con síntomas, recuentos menores pueden ser significativos. El crecimiento de varios gérmenes sugiere contaminación."),
      q("B", "itu-cri-1", "diagnostico", 2, "Un urocultivo de chorro medio crece tres gérmenes distintos. ¿Qué pensás?", "Probable contaminación de la muestra: se repite con buena técnica si hay síntomas.",
        "+Contaminación de la muestra|Se repite con buena técnica.",
        "-Infección por tres gérmenes que hay que tratar a todos|Lo más probable es contaminación.",
        "-Pielonefritis segura|No se puede afirmar.",
        "-Tuberculosis urinaria|No es lo que sugiere."),
    ], ["Umbrales de recuento según la forma de toma de la muestra y el contexto en la guía vigente."]),

    laboratorio: s("mandell", [
      t("A", "Tira reactiva (leucocito esterasa y nitritos), sedimento (piuria, bacterias, hematíes, cilindros leucocitarios), urocultivo con antibiograma. En la pielonefritis grave: hemograma, función renal, PCR, hemocultivos, lactato si hay sospecha de sepsis. La toma correcta (chorro medio con higiene previa, o sonda o punción en los niños pequeños) evita la contaminación."),
      q("A", "itu-lab-1", "diagnostico", 1, "¿Qué indican los nitritos positivos en la tira reactiva?", "Bacterias que reducen nitratos, típicamente enterobacterias: son específicos de infección.",
        "+Bacterias reductoras de nitratos, como enterobacterias|Son específicos.",
        "-Deshidratación|No es su significado.",
        "-Diabetes|La glucosuria es otro parámetro.",
        "-Cálculo renal|No es su significado."),
    ]),

    imagenes: s("mandell harrison", [
      t("A", "No se necesitan en la cistitis ni en la pielonefritis no complicada que mejora. La ecografía renal se pide si no mejora en 48–72 horas, si hay sospecha de obstrucción, cálculo o absceso, en la sepsis, en varones según el caso y en niños con la primera infección febril. La tomografía, para absceso, pielonefritis enfisematosa o dudas. En niños, la cistouretrografía miccional busca reflujo en casos seleccionados."),
      q("B", "itu-img-1", "diagnostico", 2, "Una mujer con pielonefritis sigue febril a las 72 horas de antibiótico adecuado. ¿Qué pedís?", "Ecografía renal para buscar obstrucción o absceso.",
        "+Ecografía renal para buscar obstrucción o absceso|La falta de respuesta obliga a buscar una complicación.",
        "-Nada: hay que esperar dos semanas|Requiere evaluación.",
        "-Resonancia de cerebro|No responde la pregunta.",
        "-Cistoscopía urgente|No es el primer paso."),
    ]),

    diferenciales: s("argente harrison", [
      t("A", "Disuria sin infección: vaginitis, uretritis por transmisión sexual (Chlamydia, gonococo), cistitis intersticial, cálculos, irritantes. Dolor lumbar con fiebre: neumonía basal, colecistitis, apendicitis retrocecal, absceso del psoas. En el varón joven con disuria, pensar en uretritis de transmisión sexual; en el mayor, prostatitis."),
      q("B", "itu-dif-1", "diferencial", 2, "Varón de 24 años con disuria y secreción uretral, urocultivo negativo. ¿Qué pensás?", "Uretritis de transmisión sexual (gonococo o Chlamydia): se estudia y trata a la persona y a sus parejas.",
        "+Uretritis de transmisión sexual|Gonococo o Chlamydia.",
        "-Cistitis por Escherichia coli|El urocultivo es negativo y hay secreción.",
        "-Pielonefritis|No hay fiebre ni dolor lumbar.",
        "-Cálculo vesical|No explica la secreción uretral."),
    ]),

    "tto-no-farmacologico": s("mandell rpg-idsa-itu", [
      t("A", "Hidratación adecuada, vaciado vesical completo y frecuente, retirar o cambiar la sonda vesical en la infección asociada a catéter, tratar la obstrucción (desobstrucción urgente si hay infección), control de la diabetes. En las recurrentes: evaluar factores (espermicidas, micción poscoital, estrógenos vaginales en la menopausia)."),
      q("A", "itu-tnf-1", "terapeutica", 1, "Paciente con sonda vesical y pielonefritis asociada. ¿Qué hacés con la sonda?", "Retirarla o cambiarla, porque el biofilm de la sonda mantiene la infección.",
        "+Retirarla o cambiarla|El biofilm mantiene la infección.",
        "-Dejarla igual|El biofilm mantiene la infección.",
        "-Lavarla con antibiótico|No resuelve el biofilm.",
        "-Agregar una segunda sonda|No tiene sentido."),
    ]),

    "tto-farmacologico": s("rpg-idsa-itu mandell goodman-sepsis", [
      tab("A", "Tratamiento según el cuadro (orientativo)", "Cuadro|Opciones habituales|Notas", [
        "Cistitis no complicada|Nitrofurantoína o fosfomicina|Esquema corto; según resistencia local",
        "Pielonefritis ambulatoria|Cefalosporina oral o según antibiograma|Urocultivo previo; nitrofurantoína no sirve",
        "Pielonefritis internada o urosepsis|Ceftriaxona u otro según riesgo de resistentes|Ajustar con el antibiograma",
        "Embarazo|Antibióticos seguros (cefalosporinas, nitrofurantoína fuera del término)|Urocultivo de control",
        "Varón|Antibiótico con llegada a la próstata según cultivo|Duración más larga",
      ], "La resistencia local de Escherichia coli a trimetoprima-sulfametoxazol y a quinolonas condiciona la elección."),
      far("A", "nitrofurantoina"),
      far("A", "ceftriaxona"),
      q("A", "itu-tf-1", "terapeutica", 1, "¿Por qué no se usa nitrofurantoína en la pielonefritis?", "Porque se concentra en la orina pero no alcanza niveles útiles en el riñón ni en la sangre.",
        "+Porque no alcanza niveles útiles en el riñón ni en la sangre|Solo sirve para la cistitis.",
        "-Porque es muy tóxica para el riñón en todos los casos|El problema es la falta de llegada.",
        "-Porque no cubre Escherichia coli|Sí la cubre en la orina.",
        "-Sí se usa en la pielonefritis|No es adecuada."),
      q("B", "itu-tf-2", "terapeutica", 2, "Una mujer de 80 años sin síntomas urinarios tiene un urocultivo positivo pedido de rutina. ¿Qué hacés?", "No la trato: es bacteriuria asintomática. Tratarla no mejora la evolución y aumenta la resistencia y los efectos adversos.",
        "+No la trato: es bacteriuria asintomática|No mejora la evolución.",
        "-La trato con quinolonas por 14 días|Es un sobretratamiento.",
        "-La interno|No hay infección.",
        "-Le coloco una sonda|Aumenta el riesgo de infección."),
      q("B", "itu-tf-3", "terapeutica", 2, "¿Por qué se evitan las quinolonas en la cistitis simple?", "Porque tienen efectos adversos serios (tendones, QT, sistema nervioso), alto impacto en la resistencia y deben reservarse para infecciones más graves.",
        "+Por sus efectos adversos y para preservarlas para infecciones graves|Hay opciones de menor impacto.",
        "-Porque no cubren Escherichia coli nunca|Pueden cubrirla, pero con resistencia creciente.",
        "-Porque son muy baratas|No es el motivo.",
        "-Porque no se absorben por boca|Se absorben bien."),
    ], ["Esquemas, dosis y duraciones según la guía vigente y la resistencia local."]),

    mecanismos: s("goodman-sepsis", [
      t("A", "La nitrofurantoína genera intermediarios reactivos que dañan varios blancos bacterianos y se concentra en la orina. La fosfomicina inhibe el primer paso de la síntesis de la pared (enzima MurA) y alcanza concentraciones urinarias altas con una dosis. Las cefalosporinas inhiben la síntesis de pared y alcanzan el parénquima renal. El trimetoprima-sulfametoxazol inhibe la síntesis de folato."),
      q("C", "itu-mec-1", "terapeutica", 3, "¿Por qué la resistencia a la nitrofurantoína es poco frecuente?", "Porque actúa sobre múltiples blancos a la vez (ribosomas, ADN, enzimas) mediante intermediarios reactivos: una sola mutación no alcanza para resistirla.",
        "+Porque ataca múltiples blancos a la vez|Una mutación no alcanza.",
        "-Porque se usa muy poco|Se usa mucho.",
        "-Porque es un betalactámico|Es un nitrofurano, no un betalactámico.",
        "-Porque solo actúa sobre virus|Actúa sobre bacterias."),
    ]),

    indicaciones: s("rpg-idsa-itu goodman-sepsis", [
      t("A", "Nitrofurantoína y fosfomicina: cistitis. Cefalosporinas: pielonefritis y embarazo. Trimetoprima-sulfametoxazol y quinolonas: según antibiograma o resistencia local baja. En el embarazo se evitan las quinolonas y, cerca del término, la nitrofurantoína y el trimetoprima-sulfametoxazol."),
      q("B", "itu-ind-1", "terapeutica", 2, "¿Qué antibiótico evitás en una embarazada de 38 semanas con cistitis?", "La nitrofurantoína cerca del término, por riesgo de hemólisis en el recién nacido; también las quinolonas.",
        "+Nitrofurantoína y quinolonas|Riesgo de hemólisis neonatal y toxicidad.",
        "-Cefalexina|Es segura en el embarazo.",
        "-Amoxicilina según sensibilidad|Puede usarse si el germen es sensible.",
        "-Ninguno: todos son seguros|Hay antibióticos a evitar."),
    ]),

    adversos: s("goodman-sepsis", [
      t("A", "Nitrofurantoína: náuseas, toxicidad pulmonar y hepática con el uso prolongado, neuropatía, hemólisis en el déficit de glucosa-6-fosfato deshidrogenasa. Trimetoprima-sulfametoxazol: alergias cutáneas graves, hiperpotasemia, citopenias. Quinolonas: tendinopatía, QT largo, neuropatía, disglucemias, aneurisma aórtico. Todos: Clostridioides difficile y selección de resistencia."),
      q("B", "itu-adv-1", "terapeutica", 2, "Una mujer que toma nitrofurantoína como profilaxis desde hace meses tiene tos seca y disnea. ¿Qué pensás?", "Toxicidad pulmonar por nitrofurantoína (neumonitis o fibrosis): se suspende el fármaco.",
        "+Toxicidad pulmonar por nitrofurantoína|Se suspende.",
        "-Asma de comienzo tardío sin relación|Hay que pensar en el fármaco.",
        "-Una cistitis más|No explica la disnea.",
        "-Efecto esperado y benigno|Es un efecto adverso grave."),
    ]),

    "comp-agudas": s("mandell harrison", [
      t("A", "Urosepsis y shock séptico, pielonefritis obstructiva, absceso renal y perinéfrico, pielonefritis enfisematosa (diabéticos), necrosis papilar (diabéticos, consumo de analgésicos, drepanocitosis), prostatitis aguda en el varón, lesión renal aguda, parto prematuro en la embarazada."),
      q("C", "itu-ca-1", "integracion", 3, "Diabético con pielonefritis grave y gas en el parénquima renal en la tomografía. ¿Qué es?", "Pielonefritis enfisematosa: infección necrotizante por gérmenes productores de gas; requiere antibiótico y drenaje o nefrectomía.",
        "+Pielonefritis enfisematosa|Es una urgencia.",
        "-Cálculo renal simple|No explica el gas.",
        "-Quiste renal|No explica el cuadro.",
        "-Artefacto de la tomografía|Es un hallazgo real."),
    ]),

    "comp-cronicas": s("robbins harrison", [
      t("A", "Infecciones recurrentes, pielonefritis crónica con cicatrices (sobre todo por reflujo en la infancia u obstrucción), hipertensión y enfermedad renal crónica, cálculos de estruvita con infección persistente."),
      q("B", "itu-cc-1", "integracion", 2, "¿Por qué se estudia a un niño con infecciones urinarias febriles repetidas?", "Para buscar reflujo vesicoureteral u otras anomalías, que pueden dejar cicatrices renales y enfermedad renal.",
        "+Para buscar reflujo u otras anomalías que dejan cicatrices renales|Prevenir el daño renal.",
        "-Porque siempre es abuso|No es lo habitual, aunque se considera.",
        "-No hace falta estudiarlo|Las recurrencias febriles se estudian.",
        "-Para descartar diabetes solamente|No es el objetivo principal."),
    ]),

    pronostico: s("mandell", [
      t("A", "La cistitis tiene excelente pronóstico. La pielonefritis no complicada responde bien a un antibiótico adecuado. El pronóstico empeora con la sepsis, la obstrucción no resuelta, la edad avanzada, la diabetes y la inmunosupresión."),
      q("A", "itu-pro-1", "conocimiento", 1, "¿Qué empeora el pronóstico de una infección urinaria alta?", "La sepsis, la obstrucción no resuelta, la edad avanzada, la diabetes y la inmunosupresión.",
        "+Sepsis, obstrucción no resuelta, edad y diabetes|Son los factores de mal pronóstico.",
        "-La disuria intensa|No es un factor pronóstico.",
        "-Tomar mucha agua|No empeora el pronóstico.",
        "-El sexo femenino|No es un factor pronóstico."),
    ]),

    prevencion: s("rpg-idsa-itu mandell", [
      t("A", "Hidratación, no retener la orina, micción después de las relaciones sexuales, evitar espermicidas, estrógenos vaginales en la posmenopausia con recurrencias, profilaxis antibiótica en casos seleccionados, uso de sonda solo cuando es necesaria y por el menor tiempo posible, con técnica estéril y sistema cerrado."),
      q("A", "itu-pre-1", "integracion", 1, "¿Cuál es la medida más eficaz para prevenir la infección urinaria asociada a sonda?", "Evitar las sondas innecesarias y retirarlas lo antes posible.",
        "+Evitar sondas innecesarias y retirarlas pronto|El riesgo crece cada día con sonda.",
        "-Dar antibióticos profilácticos a todos los sondados|Genera resistencia sin beneficio.",
        "-Cambiar la sonda cada día|No es la medida principal.",
        "-Tomar cultivos de orina diarios|No previene la infección."),
    ]),

    seguimiento: s("mandell", [
      t("A", "En la cistitis no hace falta urocultivo de control si se resuelven los síntomas. En la embarazada sí, después del tratamiento. En la pielonefritis se controla la respuesta clínica a las 48–72 horas. Las recurrencias se evalúan con urocultivo y, según el caso, imágenes y medidas de prevención."),
      q("B", "itu-seg-1", "clinica", 2, "¿En quién pedís urocultivo de control después del tratamiento?", "En la embarazada, para confirmar la erradicación: la bacteriuria persistente aumenta el riesgo de pielonefritis.",
        "+En la embarazada|Para confirmar la erradicación.",
        "-En toda mujer con cistitis curada|No hace falta si se resuelven los síntomas.",
        "-En nadie|En la embarazada se indica.",
        "-Solo en varones jóvenes sin síntomas|No es la indicación."),
    ]),

    comunitaria: s("mandell rpg-idsa-itu", [
      t("A", "La infección urinaria es una de las principales razones de uso de antibióticos, y la resistencia de Escherichia coli crece. Tratar la bacteriuria asintomática, usar quinolonas en cistitis simples y prolongar innecesariamente los tratamientos alimentan la resistencia. Los programas de uso racional de antimicrobianos y el conocimiento de la resistencia local orientan la elección."),
      q("A", "itu-com-1", "integracion", 1, "¿Qué práctica alimenta la resistencia antibiótica en las infecciones urinarias?", "Tratar la bacteriuria asintomática y usar antibióticos de amplio espectro en cistitis simples.",
        "+Tratar bacteriurias asintomáticas y usar amplio espectro en cistitis simples|Son usos innecesarios.",
        "-Usar esquemas cortos en la cistitis|Reducen la presión de selección.",
        "-Conocer la resistencia local|Ayuda a elegir bien.",
        "-Retirar sondas innecesarias|Reduce infecciones."),
    ]),

    integracion: s("mandell williams harrison", [
      tab("A", "Infección urinaria en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Rastreo y tratamiento de la bacteriuria asintomática; la pielonefritis se asocia a parto prematuro",
        "Pediatría|Fiebre sin foco en lactantes; reflujo vesicoureteral",
        "Urología|Obstrucción, litiasis, hiperplasia prostática",
        "Geriatría|Presentación atípica; no tratar la bacteriuria asintomática",
        "Endocrinología|Diabetes: más complicaciones; los inhibidores de SGLT2 aumentan las infecciones genitales",
        "Terapia intensiva|Urosepsis; infección asociada a sonda",
      ]),
      q("B", "itu-int-1", "integracion", 2, "¿Por qué se busca la bacteriuria asintomática en la embarazada y no en otras personas?", "Porque en el embarazo la dilatación de la vía urinaria favorece la progresión a pielonefritis, que se asocia a parto prematuro.",
        "+Porque en el embarazo progresa a pielonefritis y parto prematuro|Tratarla reduce esas complicaciones.",
        "-Porque la embarazada no tiene defensas|No es la explicación.",
        "-Por costumbre sin evidencia|Tiene evidencia de beneficio.",
        "-No se busca en el embarazo|Sí se busca."),
    ]),

    casos: s("rpg-idsa-itu mandell", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Valentina, 25 años, disuria y polaquiuria de un día, sin fiebre ni flujo. ¿Qué hacés?", "Cistitis aguda no complicada. Diagnóstico clínico, sin urocultivo de rutina. Nitrofurantoína o fosfomicina en esquema corto según la resistencia local, hidratación y pautas de alarma (fiebre, dolor lumbar)."),
      trib("B", "Caso 2 (ficticio). Marta, 32 años, embarazada de 24 semanas, fiebre de 39 °C, dolor lumbar derecho y vómitos. ¿Qué hacés?", "Pielonefritis en el embarazo: internación, urocultivo y hemocultivos, cefalosporina endovenosa, hidratación, control obstétrico por riesgo de parto prematuro, ecografía si no mejora y urocultivo de control."),
      trib("C", "Caso 3 (ficticio). Héctor, 74 años, con sonda vesical permanente, fiebre, hipotensión y confusión. ¿Qué hacés?", "Sospecha de urosepsis asociada a sonda. Lactato, hemocultivos y urocultivo de una sonda nueva, antibiótico de amplio espectro en la primera hora cubriendo resistentes según la epidemiología, reanimación y cambio de la sonda. Ecografía para descartar obstrucción."),
    ]),

    preguntas: s("mandell guyton-erc", [
      trib("B", "¿Por qué la infección urinaria es más frecuente en la mujer?", "Porque su uretra es corta y está cerca del ano y la vagina: las enterobacterias del periné ascienden con facilidad, y la actividad sexual favorece el ascenso."),
      trib("B", "¿Por qué no se trata la bacteriuria asintomática en una persona mayor?", "Porque no reduce las infecciones sintomáticas ni la mortalidad, y sí aumenta la resistencia, los efectos adversos y la infección por Clostridioides difficile."),
      trib("C", "¿Por qué la obstrucción convierte una pielonefritis en una urgencia?", "Porque la orina infectada a presión no drena, las bacterias pasan a la sangre y el antibiótico no esteriliza el foco: hay que desobstruir."),
      trib("C", "¿Por qué un nitrito negativo no descarta la infección?", "Porque algunos gérmenes no reducen nitratos y se necesitan horas de orina en la vejiga: el nitrito es específico pero poco sensible."),
    ]),

    bibliografia: s("rpg-idsa-itu mandell harrison robbins guyton-erc argente goodman-sepsis williams latarjet-abd", [
      t("A", "El manejo sigue la guía internacional de cistitis y pielonefritis y los tratados de infectología y medicina interna. Los esquemas se cotejan con la edición vigente y con la resistencia local de Escherichia coli."),
    ]),
  },
};
