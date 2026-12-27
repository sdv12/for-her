import type { ExpedienteManual } from "../types";
import { cad, far, perla, q, s, t, tab, trib } from "./kit";

/* Sepsis, segunda parte: tratamiento, complicaciones, evolución e integración. */
export const SEPSIS_2: ExpedienteManual["secciones"] = {
  "tto-no-farmacologico": s("ssc sati", [
    t("A", "El control del foco es parte central del tratamiento y no lo reemplaza ningún antibiótico: drenar abscesos y colecciones, desobstruir la vía urinaria o biliar, desbridar tejidos necróticos, retirar catéteres infectados. Se hace lo antes posible, con el procedimiento menos invasivo que sea eficaz."),
    t("B", "Soporte de órganos: oxígeno y ventilación mecánica protectora si hay distrés (volúmenes corrientes bajos), terapia de reemplazo renal si hace falta, nutrición temprana por vía enteral cuando sea posible, prevención de trombosis y de úlceras por estrés, y movilización temprana.", "Soporte"),
    q("A", "sep-tnf-1", "terapeutica", 1, "Un paciente con colangitis y shock recibe antibióticos adecuados pero no mejora. ¿Qué falta?", "El control del foco: la vía biliar obstruida infectada se drena (habitualmente por endoscopía). Sin drenaje el antibiótico no alcanza.",
      "+Drenar la vía biliar (control del foco)|La obstrucción mantiene la infección.",
      "-Agregar otro antibiótico|Sin control del foco no mejora.",
      "-Suspender los líquidos|No resuelve la causa.",
      "-Esperar 72 horas|La demora empeora el pronóstico."),
  ]),

  "tto-farmacologico": s("ssc sadi sati goodman-sepsis", [
    cad("A", "Primera hora: lo que no se puede demorar", "Medir|Lactato|Y repetirlo si está elevado.", "Cultivar|Hemocultivos antes del antibiótico|Sin demorarlo.", "Tratar la infección|Antibiótico de amplio espectro|Lo antes posible; en el shock o la sepsis probable, dentro de la primera hora.", "Reanimar|Cristaloides si hay hipotensión o lactato alto|Con reevaluación frecuente de la respuesta.", "Sostener la presión|Vasopresor (noradrenalina) si sigue hipotenso|Meta inicial de presión media de 65 mmHg."),
    t("B", "El antibiótico empírico se elige según el foco, el lugar de adquisición, los antecedentes del paciente (cultivos previos, antibióticos recientes) y la epidemiología local. Se ajusta a las 48–72 horas con los cultivos (desescalamiento) y se limita la duración. Se prefieren cristaloides balanceados; la albúmina se considera cuando se necesitan grandes volúmenes. Si se requieren vasopresores de forma sostenida, se agrega hidrocortisona.", "Antibiótico, líquidos y corticoides"),
    far("A", "noradrenalina"),
    far("A", "piperacilina-tazobactam"),
    q("A", "sep-tf-1", "terapeutica", 1, "¿Cuál es el vasopresor de primera elección en el shock séptico?", "La noradrenalina: vasoconstrictor alfa con algo de efecto beta-1, que sube la presión con poca taquicardia.",
      "+Noradrenalina|Es la de primera línea.",
      "-Dopamina|Produce más arritmias.",
      "-Adrenalina|Se usa como segunda línea o agregada.",
      "-Furosemida|No es un vasopresor."),
    q("B", "sep-tf-2", "terapeutica", 2, "¿Por qué la demora del antibiótico importa tanto en el shock séptico?", "Cada hora de demora en el shock se asocia a más mortalidad: la carga del germen y la respuesta desregulada siguen avanzando.",
      "+Porque cada hora de demora en el shock aumenta la mortalidad|Es una urgencia tiempo-dependiente.",
      "-No importa si se toman cultivos|El cultivo no reemplaza el tratamiento.",
      "-Porque el antibiótico sube la presión|No es un vasopresor.",
      "-Porque después de una hora ya no funciona|Funciona, pero tarde."),
    q("B", "sep-tf-3", "terapeutica", 2, "¿Qué es el desescalamiento antibiótico?", "Con los cultivos y la evolución, se pasa del amplio espectro a uno más dirigido, para reducir toxicidad y resistencia.",
      "+Ajustar a un antibiótico de espectro más estrecho según cultivos|Reduce resistencia y efectos adversos.",
      "-Suspender el antibiótico al bajar la fiebre|Eso es suspender, no desescalar.",
      "-Agregar más antibióticos|Es escalar.",
      "-Bajar la dosis a la mitad|No es el concepto."),
  ], ["Tiempo meta del antibiótico según la probabilidad de sepsis y la presencia de shock; volumen inicial de cristaloides (orientativo 30 mL/kg) y meta de presión media según la Surviving Sepsis Campaign vigente.", "Esquemas empíricos según la epidemiología local y las recomendaciones de la Sociedad Argentina de Infectología."]),

  mecanismos: s("goodman-sepsis", [
    tab("A", "Fármacos de la reanimación", "Fármaco|Mecanismo|Efecto buscado", [
      "Noradrenalina|Agonista alfa-1 potente con algo de beta-1|Vasoconstricción y presión media",
      "Vasopresina|Receptores V1 del músculo liso|Segundo vasopresor; ahorra noradrenalina",
      "Adrenalina|Agonista alfa y beta|Vasopresor e inotrópico",
      "Dobutamina|Agonista beta-1|Inotrópico si hay disfunción cardíaca con hipoperfusión",
      "Hidrocortisona|Glucocorticoide con efecto mineralocorticoide|Restituye la respuesta vascular a las catecolaminas",
      "Betalactámicos|Inhiben la síntesis de la pared bacteriana|Bactericidas; dependen del tiempo sobre la concentración inhibitoria",
    ]),
    q("C", "sep-mec-1", "terapeutica", 3, "¿Por qué los betalactámicos en la sepsis se dan a veces en infusión prolongada?", "Su eficacia depende del tiempo que la concentración se mantiene por encima de la concentración inhibitoria mínima, no del pico.",
      "+Porque su efecto depende del tiempo sobre la concentración inhibitoria mínima|La infusión prolongada aumenta ese tiempo.",
      "-Porque dan menos alergia|No es el motivo.",
      "-Porque su efecto depende del pico de concentración|Eso es para aminoglucósidos.",
      "-Porque son más baratos así|No es la razón."),
  ]),

  indicaciones: s("ssc sadi", [
    tab("A", "Empírico según el foco (orientativo, ajustar a la epidemiología local)", "Foco|Cobertura que hay que asegurar", [
      "Neumonía de la comunidad grave|Neumococo y atípicos (betalactámico más macrólido)",
      "Urinario|Enterobacterias (según resistencia local)",
      "Abdominal|Enterobacterias y anaerobios",
      "Piel y partes blandas necrotizante|Estreptococo, Staphylococcus aureus, anaerobios; cirugía urgente",
      "Asociada al cuidado de la salud con riesgo de multirresistentes|Pseudomonas, gramnegativos productores de betalactamasas, SAMR según riesgo",
      "Meningitis|Neumococo y meningococo, con dosis meníngeas",
    ]),
    q("B", "sep-ind-1", "terapeutica", 2, "¿Cuándo agregás cobertura para Staphylococcus aureus resistente a meticilina en el empírico?", "Cuando hay factores de riesgo o una alta prevalencia local: colonización previa, internación reciente, catéteres, piel y partes blandas grave.",
      "+Si hay factores de riesgo o alta prevalencia local|Se ajusta con los cultivos.",
      "-Siempre, en todos los pacientes|Aumenta toxicidad y resistencia sin necesidad.",
      "-Nunca|En pacientes de riesgo puede ser necesario.",
      "-Solo si el paciente es joven|La edad no es el criterio."),
  ], ["Esquemas empíricos y umbrales de resistencia locales."]),

  adversos: s("goodman-sepsis ssc", [
    t("A", "Vasopresores: isquemia periférica y digital, arritmias, necrosis si se extravasa una vía periférica (se pasan a vía central en cuanto se pueda). Líquidos en exceso: edema pulmonar, hipertensión abdominal, peor evolución; la solución fisiológica en grandes volúmenes produce acidosis hiperclorémica. Antibióticos: nefrotoxicidad (aminoglucósidos, vancomicina), alergia, diarrea por Clostridioides difficile, selección de resistencia."),
    q("B", "sep-adv-1", "terapeutica", 2, "¿Por qué se prefieren cristaloides balanceados a grandes volúmenes de solución fisiológica?", "El cloro alto de la fisiológica produce acidosis hiperclorémica y se asocia a más lesión renal cuando se dan volúmenes grandes.",
      "+Por la acidosis hiperclorémica y el daño renal con grandes volúmenes de fisiológica|Los balanceados tienen menos cloro.",
      "-Porque la fisiológica no expande el volumen|Lo expande.",
      "-Porque los balanceados tienen glucosa|No es la razón.",
      "-Porque la fisiológica produce hipopotasemia grave|No es el principal problema."),
  ]),

  "comp-agudas": s("ssc sati harrison", [
    t("A", "Complicaciones agudas: shock refractario, síndrome de distrés respiratorio agudo, lesión renal aguda, coagulación intravascular diseminada, insuficiencia hepática, encefalopatía, miocardiopatía séptica, hiperglucemia, hemorragia digestiva por estrés, disfunción multiorgánica."),
    q("B", "sep-ca-1", "clinica", 2, "Un paciente séptico presenta plaquetas que caen, tiempo de protrombina prolongado, fibrinógeno bajo y sangrado por los sitios de punción. ¿Qué tiene?", "Coagulación intravascular diseminada: consumo de factores y plaquetas por activación sistémica de la coagulación.",
      "+Coagulación intravascular diseminada|Microtrombosis con consumo y sangrado.",
      "-Hemofilia|Es congénita y no explica el cuadro.",
      "-Púrpura trombocitopénica inmune|No altera los tiempos ni el fibrinógeno.",
      "-Déficit de vitamina B12|No produce este cuadro."),
  ]),

  "comp-cronicas": s("ssc harrison", [
    t("A", "Síndrome post-sepsis: debilidad adquirida en terapia intensiva, deterioro cognitivo, ansiedad, depresión y estrés postraumático, enfermedad renal crónica, más reinternaciones y mortalidad aumentada en el año siguiente."),
    q("A", "sep-cc-1", "integracion", 1, "¿Qué se le explica a un paciente que sobrevivió a un shock séptico al alta?", "Que puede tener debilidad, problemas de memoria y del ánimo y más riesgo de reinternación: se planifica rehabilitación y seguimiento.",
      "+Que puede tener secuelas físicas, cognitivas y emocionales, y necesita seguimiento|Es el síndrome post-sepsis.",
      "-Que queda igual que antes|Muchos no recuperan el estado previo.",
      "-Que no puede volver a infectarse|Tiene más riesgo.",
      "-Que debe tomar antibióticos de por vida|No corresponde."),
  ]),

  pronostico: s("sepsis-3 ssc", [
    t("A", "Empeoran el pronóstico: shock, lactato alto que no desciende, número de órganos en falla, demora del antibiótico y del control del foco, edad avanzada y comorbilidades. El SOFA alto y su aumento en los primeros días se asocian a mayor mortalidad."),
    q("B", "sep-pro-1", "clinica", 2, "¿Qué dato de evolución indica buen pronóstico en las primeras horas de un shock séptico?", "El descenso del lactato y la menor necesidad de vasopresores indican que la perfusión mejora.",
      "+Descenso del lactato y menos vasopresor|La perfusión mejora.",
      "-Aumento de la fiebre|No es un marcador de buena evolución.",
      "-Más necesidad de noradrenalina|Indica empeoramiento.",
      "-Diuresis que cae|Indica peor perfusión renal."),
  ]),

  prevencion: s("msal-vacunas ssc sadi", [
    t("A", "Vacunación (neumococo, influenza, meningococo y Haemophilus en quienes corresponde), higiene de manos, uso racional de dispositivos y retiro temprano de catéteres y sondas, uso prudente de antibióticos y tratamiento oportuno de las infecciones comunes."),
    q("A", "sep-pre-1", "integracion", 1, "¿Qué medida reduce la sepsis asociada a catéteres?", "Indicar el catéter solo si hace falta, colocarlo con técnica estéril, cuidarlo y retirarlo cuanto antes.",
      "+Usar catéteres solo si hacen falta y retirarlos cuanto antes|Menos días de catéter, menos infecciones.",
      "-Dar antibióticos profilácticos a todos|Selecciona resistencia.",
      "-Cambiarlos todos los días|No es la medida recomendada.",
      "-No lavarse las manos para no irritarlas|La higiene de manos es central."),
  ], ["Indicaciones de vacunas según el calendario nacional vigente."]),

  seguimiento: s("ssc sati", [
    t("A", "Durante la reanimación se reevalúa con frecuencia: presión, frecuencia, estado mental, diuresis, relleno capilar y lactato. Se buscan signos de respuesta a líquidos antes de cada bolo para no sobrecargar. Se revisa a diario la necesidad de cada antibiótico y dispositivo."),
    q("B", "sep-seg-1", "terapeutica", 2, "¿Por qué no se dan líquidos sin reevaluar después de la reanimación inicial?", "Después de la carga inicial, más líquido solo ayuda si el paciente responde; el exceso produce edema pulmonar y empeora la evolución.",
      "+Porque el exceso de líquidos daña y solo sirve si hay respuesta|Se usan pruebas dinámicas de respuesta.",
      "-Porque los líquidos son caros|No es el motivo.",
      "-Porque los líquidos bajan la presión|Los líquidos no bajan la presión.",
      "-Porque no tienen efecto|Tienen efecto en quienes responden."),
  ]),

  comunitaria: s("ssc msal-vacunas", [
    t("A", "La sepsis se gana en las primeras horas, muchas veces fuera de la terapia intensiva: en la guardia, la sala o el primer nivel. Reconocerla temprano (programas de detección y alerta), derivar a tiempo y empezar el antibiótico sin demora salva vidas. La resistencia antimicrobiana es un problema de salud pública que se combate con uso prudente."),
    q("A", "sep-com-1", "integracion", 1, "¿Dónde se juega gran parte del pronóstico de la sepsis?", "En el reconocimiento temprano en la guardia, la sala y el primer nivel: la demora del tratamiento empeora la mortalidad.",
      "+En el reconocimiento y tratamiento tempranos, antes de llegar a terapia|Es tiempo-dependiente.",
      "-Solo en la terapia intensiva|Muchos pacientes empiezan en otros lugares.",
      "-En la autopsia|No cambia el pronóstico.",
      "-En el laboratorio de microbiología solamente|Los cultivos tardan días."),
  ]),

  integracion: s("ssc mandell williams", [
    tab("A", "Sepsis en otras áreas", "Área|Qué hay que saber", [
      "Obstetricia|Sepsis materna (endometritis, aborto séptico, pielonefritis); los cambios fisiológicos del embarazo enmascaran los signos",
      "Pediatría|Taquicardia y relleno capilar lento son tempranos; la hipotensión es tardía",
      "Oncología|Neutropenia febril: antibiótico de amplio espectro en la primera hora",
      "Cirugía|Peritonitis, colecciones y fascitis necrotizante requieren cirugía urgente",
      "Nefrología|Causa frecuente de lesión renal aguda; ajustar antibióticos al filtrado",
      "Neurología|Encefalopatía séptica; meningitis como foco",
    ]),
    perla("B", "En pediatría la presión se mantiene hasta muy tarde por vasoconstricción intensa: un niño taquicárdico, con relleno capilar lento y frío, está en shock aunque la presión sea normal."),
    q("B", "sep-int-1", "integracion", 2, "Un paciente en quimioterapia tiene fiebre y 300 neutrófilos/mm³. ¿Qué hacés?", "Neutropenia febril: es una emergencia; se toman cultivos y se da un antibiótico de amplio espectro con actividad antipseudomonas sin demora.",
      "+Cultivos y antibiótico de amplio espectro antipseudomonas sin demora|Sin neutrófilos la infección progresa en horas.",
      "-Esperar el resultado de los cultivos|La demora aumenta la mortalidad.",
      "-Antitérmicos y control ambulatorio sin evaluación|Requiere evaluación inmediata.",
      "-Suspender la quimioterapia y nada más|Hay que tratar la posible infección."),
    q("C", "sep-int-2", "integracion", 3, "¿Por qué en un niño en shock séptico la presión normal no tranquiliza?", "Los niños compensan con vasoconstricción y taquicardia hasta muy tarde: la hipotensión es un signo tardío y preterminal.",
      "+Porque compensan con vasoconstricción y la hipotensión es tardía|Hay que mirar frecuencia, relleno capilar y estado mental.",
      "-Porque los niños no hacen shock|Los niños sí hacen shock séptico.",
      "-Porque el tensiómetro es inexacto en niños|El problema es fisiológico.",
      "-Porque la fiebre baja la presión|No es la explicación."),
  ]),

  casos: s("ssc sadi", [
    t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
    trib("A", "Caso 1 (ficticio). Elsa, 72 años, diabética, llega con fiebre, disuria, confusión, TA 85/50, FC 118, FR 26. ¿Qué hacés en la primera hora?", "Sospecha de sepsis de foco urinario con hipotensión. Lactato, hemocultivos y urocultivo sin demorar, antibiótico empírico de amplio espectro según la epidemiología local, cristaloides con reevaluación, y noradrenalina si sigue hipotensa. Ecografía renal para descartar obstrucción, que se desobstruye de urgencia si existe."),
    trib("B", "Caso 2 (ficticio). Omar, 58 años, operado de colon hace 5 días, con fiebre, dolor abdominal y lactato 5. Recibe antibióticos y no mejora. ¿Qué falta?", "Control del foco: tomografía de abdomen para buscar una dehiscencia de la anastomosis o una colección, y reintervención o drenaje. Cubrir enterobacterias y anaerobios, con cobertura de gérmenes intrahospitalarios."),
    trib("C", "Caso 3 (ficticio). Paula, 30 años, celulitis de pierna con dolor desproporcionado, ampollas violáceas y shock. ¿Qué sospechás?", "Fascitis necrotizante: es una emergencia quirúrgica. Desbridamiento urgente, antibióticos de amplio espectro con cobertura de estreptococo, estafilococo y anaerobios (incluida clindamicina por su efecto antitoxina) y soporte en terapia intensiva."),
  ]),

  preguntas: s("abbas guyton-sepsis ssc", [
    trib("B", "¿Por qué el lactato alto no siempre significa falta de oxígeno?", "Porque además de la hipoperfusión, las catecolaminas aumentan la glucólisis en el músculo y el hígado depura menos lactato. Es un marcador de gravedad que se sigue en el tiempo."),
    trib("B", "¿Por qué se prefiere la noradrenalina a la dopamina?", "Porque sube la presión con menos taquicardia y arritmias, y se asoció a mejor evolución."),
    trib("C", "¿Por qué el paciente séptico puede infectarse de nuevo durante la internación?", "Porque después de la fase inflamatoria aparece inmunosupresión: apoptosis de linfocitos y menor respuesta. Aparecen infecciones secundarias y reactivaciones virales."),
    trib("C", "¿Qué le contestás al tribunal si te pregunta para qué sirve la hidrocortisona en el shock séptico?", "Para los pacientes que siguen necesitando vasopresores: restituye la respuesta vascular a las catecolaminas y acorta el shock. No se da para todos los pacientes con sepsis."),
  ]),

  bibliografia: s("sepsis-3 ssc sadi sati mandell harrison abbas goodman-sepsis", [
    t("A", "Las definiciones vienen del consenso Sepsis-3; el manejo, de la Surviving Sepsis Campaign y de las sociedades argentinas de infectología y terapia intensiva. Los tiempos, volúmenes y esquemas se actualizan: se cotejan con la edición vigente y con la epidemiología local."),
  ]),
};
