import type { ExpedienteManual } from "../types";
import { cad, far, perla, q, s, t, tab, trib } from "./kit";

/*
 * Hipertensión, segunda parte: tratamiento, complicaciones, evolución e integración. Metas y esquemas en "verificar".
 */
export const HTA_2: ExpedienteManual["secciones"] = {
  "tto-no-farmacologico": s("consenso-hta-ar gapa msal-tabaco hearts", [
    t("A", "Los cambios de hábitos se indican a todos, con o sin fármacos: reducir la sal, bajar de peso si hay exceso, actividad física aeróbica regular, alimentación rica en frutas, verduras y lácteos descremados (patrón DASH), limitar el alcohol y dejar de fumar. En la hipertensión grado 1 de bajo riesgo pueden ser el único tratamiento inicial por unos meses."),
    tab("B", "Cuánto baja cada medida (orden de magnitud)", "Medida|Efecto aproximado sobre la sistólica", [
      "Bajar de peso|Alrededor de 1 mmHg por cada kilo perdido",
      "Patrón alimentario DASH|Varios mmHg, comparable a un fármaco",
      "Reducir la sal|Varios mmHg, más en personas sensibles a la sal",
      "Actividad física aeróbica regular|Varios mmHg",
      "Moderar el alcohol|Algunos mmHg",
    ], "Las cifras son aproximadas y varían entre estudios; los efectos se suman."),
    q("A", "hta-tnf-1", "terapeutica", 1, "¿A quién se le indican cambios en el estilo de vida?", "A todos los hipertensos: bajan la presión, potencian a los fármacos y reducen el riesgo cardiovascular global.",
      "+A todos, tomen o no medicación|Son la base del tratamiento.",
      "-Solo a quienes no toman fármacos|Se mantienen siempre.",
      "-Solo a los obesos|Sal, actividad, alcohol y alimentación sirven a todos.",
      "-A nadie, porque no bajan la presión|Bajan varios mmHg cada uno."),
  ], ["Metas de sodio diario y de actividad física según las guías nacionales vigentes."]),

  "tto-farmacologico": s("consenso-hta-ar esh hearts goodman-hta", [
    t("A", "Hay cuatro grupos de primera línea: IECA, ARA II, calcioantagonistas dihidropiridínicos (como la amlodipina) y diuréticos tiazídicos o símil tiazídicos. Los betabloqueantes se reservan para indicaciones específicas (cardiopatía isquémica, insuficiencia cardíaca, control de frecuencia). En la mayoría de los pacientes se empieza con dos fármacos en un solo comprimido, porque la monoterapia rara vez alcanza la meta."),
    cad("A", "Esquema escalonado habitual", "Paso 1|Dos fármacos combinados|IECA o ARA II más calcioantagonista o diurético, idealmente en un comprimido.", "Paso 2|Tres fármacos|IECA o ARA II más calcioantagonista más diurético.", "Paso 3|Hipertensión resistente|Se confirma la adherencia y la técnica, se descartan causas secundarias y se agrega espironolactona.", "Siempre|Hábitos y control|Los cambios de estilo de vida acompañan cada paso."),
    t("B", "En personas muy mayores o frágiles, o con presión apenas elevada, puede empezarse con un solo fármaco. Nunca se combinan IECA y ARA II: suman hiperpotasemia y daño renal sin beneficio.", "Excepciones"),
    far("A", "ieca"),
    far("A", "ara2"),
    far("A", "amlodipina"),
    far("A", "tiazidas"),
    q("B", "hta-tf-1", "terapeutica", 2, "¿Por qué las guías actuales empiezan con dos fármacos en un comprimido en la mayoría de los pacientes?", "La mayoría necesita más de un fármaco para llegar a la meta; combinar a dosis bajas suma eficacia con menos efectos adversos, y un solo comprimido mejora la adherencia.",
      "+Porque la monoterapia rara vez alcanza la meta y el comprimido único mejora la adherencia|Mecanismos complementarios a dosis bajas.",
      "-Porque un solo fármaco es peligroso|No es peligroso, es insuficiente en la mayoría.",
      "-Porque así se evita medir la presión|El seguimiento sigue siendo necesario.",
      "-Porque los fármacos solos no tienen efecto|Tienen efecto, pero limitado."),
    q("B", "hta-tf-2", "terapeutica", 2, "¿Qué combinación no se usa nunca?", "IECA más ARA II: doble bloqueo del sistema renina-angiotensina sin beneficio y con más hiperpotasemia e insuficiencia renal.",
      "+IECA más ARA II|Doble bloqueo del mismo sistema.",
      "-IECA más amlodipina|Es una combinación de primera línea.",
      "-ARA II más tiazida|Es una combinación de primera línea.",
      "-Amlodipina más tiazida|Es una combinación válida y frecuente."),
  ], ["Esquema inicial (doble o simple) y fármacos de primera línea según el consenso argentino y la guía nacional vigentes."]),

  mecanismos: s("goodman-hta guyton-hta", [
    tab("A", "Dónde actúa cada grupo", "Grupo|Diana|Efecto principal", [
      "IECA (enalapril, ramipril)|Enzima convertidora de angiotensina|Menos angiotensina II: vasodilatación, menos aldosterona; más bradicinina",
      "ARA II (losartán, valsartán)|Receptor AT1|Bloquean los efectos de la angiotensina II",
      "Calcioantagonistas dihidropiridínicos (amlodipina)|Canales de calcio tipo L del músculo liso vascular|Vasodilatación arteriolar",
      "Tiazidas y símil tiazidas (hidroclorotiazida, clortalidona, indapamida)|Cotransportador sodio-cloro del túbulo distal|Natriuresis al inicio; después, menor resistencia periférica",
      "Antagonistas de la aldosterona (espironolactona)|Receptor de mineralocorticoides|Natriuresis con ahorro de potasio",
      "Betabloqueantes|Receptores beta-1|Menos gasto cardíaco y menos renina",
    ]),
    q("A", "hta-mec-1", "terapeutica", 1, "¿Dónde actúan los diuréticos tiazídicos?", "Inhiben el cotransportador sodio-cloro del túbulo contorneado distal.",
      "+En el cotransportador sodio-cloro del túbulo distal|Por eso pierden potencia con filtrados muy bajos (salvo clortalidona e indapamida en parte).",
      "-En el asa de Henle|Ahí actúan los diuréticos de asa como la furosemida.",
      "-En el túbulo colector bloqueando la aldosterona|Es la espironolactona.",
      "-En el túbulo proximal|Ahí actúan los inhibidores de la anhidrasa carbónica y de SGLT2."),
  ]),

  indicaciones: s("consenso-hta-ar esh", [
    tab("A", "Fármaco preferido según la situación", "Situación|Preferir|Por qué", [
      "Diabetes o enfermedad renal con albuminuria|IECA o ARA II|Bajan la presión dentro del glomérulo y la albuminuria",
      "Insuficiencia cardíaca con fracción de eyección reducida|IECA o ARA II (o sacubitrilo-valsartán), betabloqueante, antagonista de la aldosterona|Mejoran la sobrevida",
      "Cardiopatía isquémica|Betabloqueante e IECA|Menos consumo de oxígeno; protección vascular",
      "Persona mayor con sistólica aislada|Calcioantagonista o diurético|Buena eficacia en rigidez arterial",
      "Embarazo|Labetalol, nifedipina de acción prolongada, alfametildopa|Seguridad fetal conocida",
      "Hipertensión resistente|Agregar espironolactona|Hay aldosterona inapropiada en muchos casos",
    ]),
    q("B", "hta-ind-1", "terapeutica", 2, "Una mujer hipertensa de 30 años está embarazada de 10 semanas y toma enalapril. ¿Qué hacés?", "Los IECA y ARA II están contraindicados en el embarazo por toxicidad fetal: se cambian por labetalol, nifedipina o alfametildopa.",
      "+Suspender el enalapril y cambiar por labetalol, nifedipina o alfametildopa|Son los de seguridad conocida en el embarazo.",
      "-Seguir con el enalapril porque está controlada|Es fetotóxico.",
      "-Suspender todo tratamiento|La hipertensión no tratada también es riesgosa.",
      "-Cambiar a losartán|Los ARA II tienen la misma contraindicación."),
  ]),

  adversos: s("goodman-hta", [
    tab("A", "Efectos adversos que hay que conocer", "Grupo|Efectos adversos|Qué controlar", [
      "IECA|Tos seca, angioedema, hiperpotasemia, aumento de creatinina, fetotoxicidad|Potasio y creatinina a las 1–2 semanas",
      "ARA II|Hiperpotasemia, aumento de creatinina, fetotoxicidad (sin tos)|Potasio y creatinina",
      "Calcioantagonistas dihidropiridínicos|Edemas de tobillos, cefalea, rubor|Los edemas no responden a diuréticos",
      "Tiazidas|Hipopotasemia, hiponatremia, hiperuricemia (gota), hiperglucemia leve|Ionograma",
      "Espironolactona|Hiperpotasemia, ginecomastia|Potasio y función renal",
      "Betabloqueantes|Bradicardia, fatiga, broncoespasmo (no selectivos), enmascaran hipoglucemias|Frecuencia cardíaca",
    ]),
    t("B", "Un aumento de la creatinina de hasta un 30% al iniciar un IECA o ARA II es esperable (baja la presión intraglomerular) y no obliga a suspender. Si sube más, se sospecha estenosis bilateral de arterias renales o depleción de volumen.", "La creatinina que sube"),
    q("B", "hta-adv-1", "terapeutica", 2, "Un paciente empieza con amlodipina y a las semanas tiene edemas de tobillos. ¿Por qué no se van con furosemida?", "Son edemas por vasodilatación arteriolar con aumento de la presión capilar, no por retención de sodio: no responden a diuréticos. Mejoran bajando la dosis o agregando un IECA o ARA II, que dilatan la vénula.",
      "+Porque se deben a vasodilatación arteriolar, no a retención de agua y sal|Sube la presión capilar en las piernas.",
      "-Porque son por insuficiencia cardíaca|No es el mecanismo.",
      "-Porque la furosemida está contraindicada con amlodipina|No lo está.",
      "-Porque son alérgicos|No son alérgicos: el mecanismo es hemodinámico."),
    q("C", "hta-adv-2", "terapeutica", 3, "Tras iniciar enalapril, la creatinina de un hombre de 70 años sube de 1,0 a 1,9 mg/dL. ¿Qué sospechás?", "Un aumento mayor del 30% sugiere que la filtración dependía de la angiotensina II: estenosis bilateral de arterias renales (o depleción de volumen). Se suspende y se estudia.",
      "+Estenosis bilateral de arterias renales o depleción de volumen|El riñón dependía de la vasoconstricción eferente.",
      "-Efecto esperable sin importancia|Supera el aumento tolerable.",
      "-Alergia al enalapril|No es una reacción alérgica.",
      "-Nefritis por tiazidas|No toma tiazidas en el caso."),
  ]),

  "comp-agudas": s("consenso-hta-ar harrison", [
    t("A", "La emergencia hipertensiva es presión muy elevada con daño de órgano agudo: encefalopatía hipertensiva, ACV, síndrome coronario agudo, edema agudo de pulmón, disección aórtica, lesión renal aguda, eclampsia. Se trata en internación con fármacos intravenosos, y la meta y la velocidad dependen del órgano afectado."),
    tab("B", "Metas según la emergencia (orientativas)", "Situación|Qué se busca", [
      "Mayoría de las emergencias|Bajar la media no más de alrededor de un 25% en la primera hora y después de forma gradual",
      "Disección aórtica|Bajar rápido la sistólica y la frecuencia cardíaca (betabloqueante intravenoso primero)",
      "Edema agudo de pulmón|Vasodilatador (nitroglicerina) y diurético",
      "ACV isquémico|No bajar salvo valores muy altos o si se va a trombolizar",
      "Eclampsia o preeclampsia grave|Sulfato de magnesio y antihipertensivos aptos en el embarazo",
    ]),
    cad("B", "Por qué no se baja de golpe", "Causa|Hipertensión crónica|El cerebro adapta la autorregulación a presiones más altas.", "Mecanismo|Curva de autorregulación desplazada|El flujo cerebral se mantiene con presiones altas pero cae con presiones «normales».", "Alteración funcional|Hipoperfusión si se baja rápido|La presión cae por debajo del límite inferior adaptado.", "Complicación|Isquemia cerebral, coronaria o renal|Se produce daño por bajar de más."),
    q("B", "hta-ca-1", "terapeutica", 2, "¿Por qué en una emergencia hipertensiva no se normaliza la presión en minutos (salvo excepciones)?", "La autorregulación está adaptada a presiones altas: bajar de golpe produce hipoperfusión de cerebro, corazón y riñón.",
      "+Porque la autorregulación adaptada hace que una baja brusca produzca isquemia|Se baja de forma controlada.",
      "-Porque los fármacos intravenosos no actúan rápido|Actúan en minutos.",
      "-Porque no hace falta tratarla|Es una urgencia vital.",
      "-Porque la presión alta protege del ACV|No lo protege."),
    q("C", "hta-ca-2", "terapeutica", 3, "Hombre de 60 años con 210/120, dolor torácico desgarrante que irradia a la espalda y diferencia de presión entre brazos. ¿Qué es lo primero?", "Sospecha de disección aórtica: betabloqueante intravenoso para bajar frecuencia y fuerza de eyección, luego vasodilatador, y angiotomografía.",
      "+Betabloqueante intravenoso y angiotomografía de aorta|Baja la fuerza de cizallamiento sobre la pared.",
      "-Trombolíticos|Están contraindicados en la disección.",
      "-Solo un vasodilatador sin betabloqueante|La taquicardia refleja empeora la disección.",
      "-Esperar y medir de nuevo en una hora|Es una emergencia."),
  ], ["Metas de descenso y fármacos intravenosos de elección por tipo de emergencia según la guía vigente."]),

  "comp-cronicas": s("robbins-hta harrison", [
    t("A", "La hipertensión daña corazón (hipertrofia, insuficiencia cardíaca, cardiopatía isquémica, fibrilación auricular), cerebro (ACV isquémico y hemorrágico, deterioro cognitivo vascular), riñón (nefroesclerosis, enfermedad renal crónica), retina y arterias (aterosclerosis, aneurisma y disección de aorta, enfermedad arterial periférica)."),
    perla("B", "El ACV es la complicación más ligada a la presión: su riesgo sube de forma casi lineal con la sistólica y baja claramente con el tratamiento. Por eso el control de la presión es la medida de prevención de ACV más eficaz."),
    q("A", "hta-cc-1", "clinica", 1, "¿Cuál de estas complicaciones se relaciona de forma más estrecha con la presión arterial?", "El ACV es la complicación más fuertemente ligada a la presión y la que más se reduce con el tratamiento.",
      "+ACV|Su riesgo sube casi linealmente con la presión.",
      "-Cataratas|No tienen relación directa.",
      "-Gota|Puede asociarse por diuréticos, no es una complicación directa.",
      "-Diabetes|No es una complicación de la hipertensión."),
  ]),

  pronostico: s("consenso-hta-ar esh", [
    t("A", "El pronóstico depende del riesgo cardiovascular global, no solo de la presión: edad, tabaco, diabetes, lípidos, enfermedad renal y daño de órgano. Tratar y controlar la presión reduce de forma marcada ACV, insuficiencia cardíaca e infarto."),
    q("B", "hta-pro-1", "integracion", 2, "¿Por qué dos personas con la misma presión pueden tener pronósticos muy distintos?", "El riesgo depende de todos los factores juntos (edad, diabetes, tabaco, lípidos, daño de órgano): se estima el riesgo global.",
      "+Porque el riesgo depende de la suma de factores y del daño de órgano|Se usa una estimación de riesgo global.",
      "-Porque la presión no importa|Importa, pero no es lo único.",
      "-Por el tipo de tensiómetro|No es la explicación.",
      "-Porque una mide de mañana y otra de tarde|No explica el pronóstico."),
  ]),

  prevencion: s("gapa hearts msal-hta", [
    t("A", "Prevención primaria: menos sal en la población, alimentación saludable, actividad física, peso adecuado, menos alcohol, no fumar. Detección: medir la presión en toda consulta de adultos, al menos cada cierto tiempo aun sin factores de riesgo y con más frecuencia si los hay."),
    q("A", "hta-pre-1", "integracion", 1, "¿Qué medida poblacional baja la presión de toda la comunidad?", "Reducir el sodio de los alimentos procesados (reformulación y etiquetado) baja la presión media de la población.",
      "+Reducir el sodio de los alimentos procesados|Actúa sobre la fuente principal de sal.",
      "-Indicar un antihipertensivo a toda la población|No es prevención poblacional ni es seguro.",
      "-Hacer ecocardiogramas a todos|No baja la presión.",
      "-Prohibir el café|No tiene efecto sostenido relevante."),
  ], ["Frecuencia de medición recomendada en adultos sin hipertensión según la guía nacional."]),

  seguimiento: s("consenso-hta-ar hearts", [
    t("A", "Al iniciar o cambiar fármacos se controla en semanas hasta llegar a la meta; después, cada pocos meses. Con IECA, ARA II, diuréticos o espironolactona se controlan potasio y creatinina. El automonitoreo domiciliario con un equipo validado mejora el control y la adherencia."),
    t("B", "Si no se llega a la meta, antes de agregar un fármaco se revisan: adherencia (la causa más frecuente), técnica de medición, sal, alcohol, AINE y otros fármacos que suben la presión, y causas secundarias.", "Cuando no se controla"),
    q("B", "hta-seg-1", "terapeutica", 2, "Una paciente con tres antihipertensivos sigue con 158/95. ¿Qué revisás primero?", "Antes de rotularla como resistente: adherencia, técnica, sal, AINE y otros fármacos, y medición fuera del consultorio para descartar guardapolvo blanco.",
      "+Adherencia, técnica, sal, AINE y medición fuera del consultorio|La pseudoresistencia es frecuente.",
      "-Agregar un cuarto fármaco sin más|Primero se descartan causas de falso fracaso.",
      "-Suspender todo|No corresponde.",
      "-Pedir una resonancia de cerebro|No es el paso siguiente."),
  ], ["Meta de presión según edad y comorbilidades en la guía vigente."]),

  comunitaria: s("hearts msal-hta enfr-hta", [
    t("A", "La hipertensión es el ejemplo de enfermedad que se controla mejor desde la atención primaria: protocolos simples, medicación disponible y gratuita, equipos que miden y registran, y seguimiento activo de quienes abandonan. La iniciativa HEARTS propone exactamente eso."),
    q("A", "hta-com-1", "integracion", 1, "¿Qué propone la iniciativa HEARTS para mejorar el control de la hipertensión?", "Protocolos estandarizados y simples en el primer nivel, medicamentos disponibles, trabajo en equipo y registro para el seguimiento.",
      "+Protocolos simples en atención primaria, medicación disponible y seguimiento por equipos|Ataca la cascada de diagnóstico, tratamiento y control.",
      "-Derivar a todos los hipertensos al cardiólogo|Satura el sistema y no mejora el control.",
      "-Tratar solo a los que tienen síntomas|La mayoría no los tiene.",
      "-Reemplazar los fármacos por dieta|Los fármacos siguen siendo necesarios."),
  ]),

  integracion: s("consenso-hta-ar williams kdigo-erc", [
    tab("A", "Hipertensión en otras áreas", "Área|Qué hay que saber", [
      "Obstetricia|Hipertensión crónica, gestacional y preeclampsia; IECA y ARA II contraindicados",
      "Nefrología|Causa y consecuencia de la enfermedad renal crónica; IECA o ARA II si hay albuminuria",
      "Endocrinología|Aldosteronismo, feocromocitoma, Cushing, hipertiroidismo; diabetes como multiplicador de riesgo",
      "Neurología|ACV isquémico y hemorrágico; manejo de la presión en el ACV agudo",
      "Pediatría|Se mide desde los 3 años; en niños la causa secundaria es más frecuente (renal, coartación)",
      "Farmacología|AINE, corticoides, anticonceptivos con estrógenos y descongestivos suben la presión",
      "Neumonología|Apnea del sueño como causa de hipertensión resistente",
    ]),
    perla("B", "Los AINE suben la presión y reducen el efecto de IECA, ARA II y diuréticos. La combinación IECA o ARA II más diurético más AINE es la «triple amenaza» para el riñón."),
    q("B", "hta-int-1", "integracion", 2, "¿Qué combinación de fármacos se conoce como «triple amenaza» para el riñón?", "IECA o ARA II, diurético y AINE: menos perfusión glomerular por tres mecanismos a la vez, con alto riesgo de lesión renal aguda.",
      "+IECA o ARA II, diurético y AINE|Cada uno reduce la filtración por un mecanismo distinto.",
      "-Amlodipina, estatina y aspirina|No es una combinación de riesgo renal particular.",
      "-Metformina e insulina|No es la triple amenaza.",
      "-Betabloqueante y calcioantagonista|No afecta así al riñón."),
    q("C", "hta-int-2", "integracion", 3, "¿Por qué en un niño hipertenso se buscan causas secundarias con más empeño que en un adulto?", "En la infancia la hipertensión secundaria (renal, renovascular, coartación) es proporcionalmente más frecuente, sobre todo cuanto más chico es el niño.",
      "+Porque en niños la causa secundaria es más frecuente|Renal, renovascular y coartación son las principales.",
      "-Porque en niños nunca hay hipertensión primaria|Existe, sobre todo en adolescentes con obesidad.",
      "-Porque los niños no toleran fármacos|Toleran fármacos; el motivo es otro.",
      "-Porque la presión en niños no se puede medir|Se mide con manguitos adecuados y tablas por edad, sexo y talla."),
  ]),

  casos: s("consenso-hta-ar msal-hta", [
    t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
    trib("A", "Caso 1 (ficticio). Raúl, 52 años, fumador, con sobrepeso. En dos consultas tuvo 152/96 y 148/94. Sin síntomas. ¿Cómo seguís?", "Confirmar con monitoreo domiciliario o MAPA si es posible; estudios iniciales (creatinina, potasio, glucemia, lípidos, orina con albuminuria, ECG); estimar el riesgo global. Hábitos para todos, con énfasis en dejar de fumar, sal y peso. Si se confirma, empezar con dos fármacos en un comprimido (por ejemplo, ARA II más amlodipina) y controlar en semanas."),
    trib("B", "Caso 2 (ficticio). Marta, 68 años, diabética con albuminuria, toma amlodipina y tiene 150/88. ¿Qué cambiarías?", "Con diabetes y albuminuria corresponde un IECA o ARA II, que bajan la presión intraglomerular y la albuminuria. Se agrega (o se reemplaza según la presión) y se controlan potasio y creatinina en 1 a 2 semanas."),
    trib("C", "Caso 3 (ficticio). Diego, 34 años, hipertensión de difícil control con potasio 3,0 sin diuréticos. ¿Qué buscás y cómo?", "Hiperaldosteronismo primario: relación aldosterona/renina en condiciones adecuadas (corrigiendo el potasio y ajustando fármacos que interfieren). Si es positiva, prueba confirmatoria y estudio de imagen de suprarrenales con eventual cateterismo de venas suprarrenales."),
  ]),

  preguntas: s("guyton-hta goodman-hta robbins-hta", [
    trib("B", "¿Por qué el riñón es el regulador a largo plazo de la presión?", "Porque ajusta el volumen eliminando más o menos sodio y agua según la presión (natriuresis por presión). Mientras el riñón necesite una presión más alta para eliminar el sodio que se consume, la presión se mantiene alta."),
    trib("B", "¿Por qué la tos por IECA no aparece con ARA II?", "Porque la ECA también degrada bradicinina: al inhibirla, la bradicinina se acumula. Los ARA II bloquean el receptor AT1 y no tocan la enzima."),
    trib("C", "¿Por qué no se combinan IECA con ARA II?", "Porque bloquean el mismo sistema: no reducen más los eventos y aumentan la hiperpotasemia y la insuficiencia renal."),
    trib("C", "¿Por qué una persona con hipertensión crónica puede tener un ACV si se le baja la presión a valores normales en minutos?", "Porque su autorregulación cerebral está desplazada hacia presiones más altas: con una presión «normal» el flujo cerebral cae por debajo de lo necesario."),
  ]),

  bibliografia: s("guyton-hta robbins-hta goodman-hta argente-hta consenso-hta-ar esh msal-hta hearts", [
    t("A", "La fisiología, la anatomía patológica y la farmacología se estudian en los textos clásicos. Los umbrales, las metas y los esquemas de tratamiento cambian entre guías y ediciones: se cotejan con el consenso argentino y la guía nacional vigentes."),
    t("B", "En el examen conviene aclarar qué umbral se usa (140/90 o 130/80) y por qué difieren las guías: una prioriza el riesgo relativo y la otra el balance entre beneficio y sobretratamiento.", "Guías que no coinciden"),
  ]),
};
