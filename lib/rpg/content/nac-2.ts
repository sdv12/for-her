import type { ExpedienteManual } from "../types";
import { cad, far, perla, q, s, t, tab, trib } from "./kit";

/* Neumonía, segunda parte: tratamiento, evolución e integración. */
export const NAC_2: ExpedienteManual["secciones"] = {
  "tto-no-farmacologico": s("sadi-nac ats-idsa", [
    t("A", "Oxígeno para mantener la saturación en la meta, hidratación, antitérmicos, kinesiología respiratoria cuando hay secreciones, movilización temprana y prevención de trombosis en internados. Dejar de fumar. Si hay derrame paraneumónico complicado o empiema, el drenaje pleural es parte del tratamiento: el antibiótico solo no alcanza."),
    t("B", "En la insuficiencia respiratoria se escala el soporte: oxígeno convencional, cánula nasal de alto flujo, ventilación no invasiva en casos seleccionados y ventilación mecánica. La demora en intubar a un paciente que se agota empeora el pronóstico.", "Soporte respiratorio"),
    q("A", "nac-tnf-1", "terapeutica", 1, "Una neumonía con empiema no mejora con antibióticos adecuados. ¿Qué falta?", "El drenaje pleural: el pus en la pleura es un foco cerrado que el antibiótico no esteriliza solo.",
      "+Drenar la pleura|El empiema es un foco que hay que evacuar.",
      "-Agregar un tercer antibiótico|Sin drenaje no se resuelve.",
      "-Corticoides en dosis altas|No resuelven el empiema.",
      "-Esperar dos semanas más|La demora favorece la organización del empiema."),
  ], ["Metas de saturación y criterios de ventilación según la guía vigente."]),

  "tto-farmacologico": s("sadi-nac ats-idsa goodman-nac", [
    tab("A", "Esquema empírico según gravedad (orientativo)", "Situación|Esquema habitual|Qué cubre", [
      "Ambulatorio sin comorbilidades|Amoxicilina|Neumococo",
      "Ambulatorio con comorbilidades|Amoxicilina-clavulánico o similar; agregar macrólido si se sospechan atípicos|Neumococo, Haemophilus productor de betalactamasa, atípicos",
      "Internado en sala|Betalactámico (ampicilina-sulbactam o ceftriaxona) con o sin macrólido|Neumococo, Haemophilus, atípicos",
      "Grave, en terapia intensiva|Ceftriaxona más macrólido (o una quinolona respiratoria)|Neumococo, Legionella y atípicos",
      "Riesgo de Staphylococcus aureus resistente o Pseudomonas|Agregar cobertura específica según factores de riesgo y epidemiología|Gérmenes resistentes",
    ], "Los esquemas cambian con la resistencia local; se cotejan con la guía vigente."),
    t("B", "Se empieza sin demora, en la guardia si el paciente se interna. Se pasa a vía oral cuando el paciente está estable (afebril, hemodinámicamente estable, tolera la vía oral). La duración suele ser corta en la neumonía que responde; se extiende en complicaciones o gérmenes particulares. En la neumonía grave se considera agregar corticoides según la evidencia vigente. En temporada de gripe, oseltamivir a los internados con sospecha de influenza.", "Inicio, pase a vía oral y duración"),
    far("A", "amoxicilina"),
    far("A", "ceftriaxona"),
    far("B", "macrolidos"),
    q("A", "nac-tf-1", "terapeutica", 1, "¿Qué antibiótico elegís para un adulto sano de 30 años con NAC leve que se trata en casa?", "Amoxicilina: cubre el neumococo, el germen más frecuente, con buena biodisponibilidad oral.",
      "+Amoxicilina|Cubre el neumococo, el germen más frecuente.",
      "-Ceftriaxona endovenosa en casa|Es innecesaria en la neumonía leve.",
      "-Ciprofloxacina|Cubre mal el neumococo.",
      "-Ningún antibiótico|La neumonía bacteriana se trata."),
    q("B", "nac-tf-2", "terapeutica", 2, "¿Por qué en la neumonía grave se agrega un macrólido a la ceftriaxona?", "Para cubrir Legionella y otros atípicos, que no cubre el betalactámico; en la neumonía grave además se asocia a mejor evolución, quizá por su efecto inmunomodulador.",
      "+Para cubrir atípicos, sobre todo Legionella, que el betalactámico no cubre|Las bacterias sin pared no responden a betalactámicos.",
      "-Para cubrir Pseudomonas|El macrólido no cubre Pseudomonas.",
      "-Para potenciar la ceftriaxona contra el neumococo resistente|No es el motivo principal.",
      "-Porque la ceftriaxona sola es tóxica|No es el motivo de la asociación."),
    q("B", "nac-tf-3", "terapeutica", 2, "¿Cuándo pasás de antibiótico endovenoso a oral?", "Cuando el paciente está estable: mejoría clínica, sin fiebre, hemodinámicamente estable y con tolerancia oral. No hace falta esperar la radiografía.",
      "+Cuando está clínicamente estable y tolera la vía oral|La radiografía no es la guía.",
      "-Cuando se normaliza la radiografía|Tarda semanas.",
      "-Siempre a los 10 días|La decisión es clínica.",
      "-Nunca: siempre se completa endovenoso|El pase a vía oral es seguro y acorta la internación."),
  ], ["Esquemas empíricos, dosis, duración y lugar de los corticoides según la guía vigente y la resistencia local."]),

  mecanismos: s("goodman-nac", [
    t("A", "Los betalactámicos (amoxicilina, ceftriaxona) inhiben la síntesis de la pared bacteriana uniéndose a las proteínas fijadoras de penicilina: son bactericidas y su efecto depende del tiempo por encima de la concentración inhibitoria mínima. Los macrólidos se unen a la subunidad 50S del ribosoma e inhiben la síntesis proteica; como actúan dentro de las células, cubren a los atípicos. Las quinolonas respiratorias inhiben la ADN girasa y la topoisomerasa IV."),
    t("B", "La resistencia del neumococo a la penicilina no se debe a betalactamasas sino a proteínas fijadoras de penicilina alteradas: por eso el ácido clavulánico no la vence, y en la neumonía se supera con dosis más altas.", "Resistencia del neumococo"),
    q("C", "nac-mec-1", "terapeutica", 3, "¿Por qué los betalactámicos no sirven contra Mycoplasma?", "Porque Mycoplasma no tiene pared celular: el blanco de los betalactámicos no existe.",
      "+Porque Mycoplasma no tiene pared celular|No hay peptidoglicano que inhibir.",
      "-Porque produce betalactamasas|No es el mecanismo.",
      "-Porque es un virus|Es una bacteria sin pared.",
      "-Porque los betalactámicos no llegan al pulmón|Alcanzan buenas concentraciones en el pulmón."),
    q("B", "nac-mec-2", "fisiopatologia", 2, "¿Por qué el clavulánico no mejora la acción contra el neumococo resistente a penicilina?", "La resistencia del neumococo se debe a proteínas fijadoras de penicilina alteradas, no a betalactamasas, que es lo que inhibe el clavulánico.",
      "+Porque su resistencia es por proteínas fijadoras alteradas, no por betalactamasas|El clavulánico solo inhibe betalactamasas.",
      "-Porque el clavulánico no llega al pulmón|No es el motivo.",
      "-Porque el neumococo no tiene pared|Sí la tiene.",
      "-Porque el neumococo es siempre sensible|Hay cepas con sensibilidad disminuida."),
  ]),

  indicaciones: s("goodman-nac sadi-nac", [
    t("A", "La elección depende de la gravedad, las comorbilidades, los antibióticos recibidos en los últimos meses (se prefiere otra familia), la alergia a betalactámicos, la posibilidad de tomar por boca, el riesgo de interacciones y la epidemiología local. En la alergia grave a penicilina se eligen alternativas de otra familia según la guía."),
    q("B", "nac-ind-1", "terapeutica", 2, "Un paciente recibió amoxicilina hace un mes por una sinusitis y ahora tiene una NAC. ¿Qué tenés en cuenta?", "El antibiótico reciente aumenta el riesgo de resistencia a esa familia: se elige un esquema distinto o de mayor espectro según la guía.",
      "+Que el antibiótico reciente aumenta la resistencia y conviene cambiar de familia o espectro|Es un factor de riesgo de resistencia.",
      "-Que hay que repetir exactamente lo mismo|Aumenta el riesgo de falla.",
      "-Que no puede recibir antibióticos|Puede recibirlos.",
      "-Nada: no importa|Es un dato que cambia la elección."),
  ]),

  adversos: s("goodman-nac", [
    t("A", "Betalactámicos: alergia (de la erupción a la anafilaxia), diarrea, colitis por Clostridioides difficile. Ceftriaxona: barro biliar. Macrólidos: intolerancia digestiva, prolongación del QT con riesgo de arritmias, interacciones por inhibición del citocromo P450 3A4 (claritromicina). Quinolonas: tendinitis y rotura tendinosa, prolongación del QT, alteraciones de la glucemia, efectos neurológicos, aneurisma aórtico; por eso se reservan."),
    q("B", "nac-adv-1", "terapeutica", 2, "Un paciente con QT prolongado que toma amiodarona necesita cobertura de atípicos. ¿Qué cuidás?", "Los macrólidos y las quinolonas prolongan el QT: se mide el QT, se corrigen el potasio y el magnesio, y se elige y vigila según el riesgo.",
      "+Que macrólidos y quinolonas prolongan el QT y suman riesgo de arritmias|Se mide el QT y se corrigen los electrolitos.",
      "-Nada: los antibióticos no afectan el corazón|Algunos prolongan el QT.",
      "-Que la amoxicilina prolonga el QT|No es un efecto característico.",
      "-Que hay que suspender la amiodarona siempre|La decisión es más compleja."),
  ]),

  "comp-agudas": s("sadi-nac harrison", [
    t("A", "Insuficiencia respiratoria, sepsis y shock séptico, derrame paraneumónico y empiema, absceso pulmonar, bacteriemia con focos a distancia (meningitis, endocarditis, artritis), descompensación cardíaca e infarto, lesión renal aguda. La falta de respuesta a las 48–72 horas obliga a pensar en complicaciones, germen no cubierto o diagnóstico equivocado."),
    cad("B", "Si no mejora a las 72 horas", "Revisar el diagnóstico|¿Es una neumonía?|Insuficiencia cardíaca, embolia, tuberculosis, cáncer.", "Revisar el germen|¿Está cubierto?|Resistentes, atípicos, virus, hongos.", "Buscar complicaciones|¿Hay empiema o absceso?|Ecografía, tomografía, punción pleural.", "Revisar el huésped|¿Hay inmunosupresión no conocida?|VIH, neoplasia, fármacos."),
    q("B", "nac-ca-1", "integracion", 2, "Un paciente con NAC no mejora al tercer día de un antibiótico adecuado. ¿Qué no hacés?", "No agregás antibióticos a ciegas: revisás diagnóstico, germen, complicaciones y huésped.",
      "+Agregar antibióticos a ciegas sin reevaluar|La falta de respuesta exige buscar la causa.",
      "-Buscar un derrame o empiema|Es parte de la reevaluación.",
      "-Revisar si el diagnóstico es correcto|Es el primer paso.",
      "-Considerar gérmenes no cubiertos|Es parte del análisis."),
  ]),

  "comp-cronicas": s("harrison", [
    t("A", "Después de una neumonía, sobre todo grave, aumenta el riesgo de eventos cardiovasculares y de mortalidad en los meses siguientes, y muchos adultos mayores pierden capacidad funcional. Las bronquiectasias pueden quedar como secuela de neumonías graves o repetidas. El empiema mal drenado puede dejar fibrotórax con restricción."),
    q("C", "nac-cc-1", "integracion", 3, "¿Qué deja a largo plazo un empiema que no se drenó a tiempo?", "La pleura se engrosa y fibrosa (fibrotórax), atrapa el pulmón y produce restricción; a veces requiere decorticación.",
      "+Fibrotórax con atrapamiento pulmonar y restricción|Puede requerir decorticación.",
      "-Asma alérgica|No es una secuela del empiema.",
      "-Nada, se reabsorbe siempre|El empiema organizado deja secuelas.",
      "-Hipertensión arterial|No tiene relación."),
  ]),

  pronostico: s("bts-curb sadi-nac", [
    t("A", "La mortalidad es baja en la neumonía ambulatoria y crece con el puntaje de gravedad, la edad, las comorbilidades y la necesidad de terapia intensiva. El tratamiento antibiótico temprano y adecuado y el reconocimiento de la sepsis cambian el pronóstico."),
    q("A", "nac-pro-1", "integracion", 1, "¿Qué datos empeoran el pronóstico de una NAC?", "La mayor puntuación de CURB-65, la edad, las comorbilidades, la hipoxemia, el shock y la necesidad de ventilación.",
      "+Puntaje de gravedad alto, edad, comorbilidades, hipoxemia y shock|Son los determinantes principales.",
      "-La tos productiva|No es un marcador pronóstico.",
      "-La fiebre de 38 °C|No define el pronóstico.",
      "-Haber recibido la vacuna antigripal|La vacuna protege, no empeora."),
  ]),

  prevencion: s("msal-vacunas-nac sadi-nac", [
    t("A", "Vacunación antigripal anual y antineumocócica en mayores de 65 años y en personas con factores de riesgo, según el Calendario Nacional de Vacunación. Dejar de fumar. Higiene oral y prevención de la aspiración en personas con disfagia (cabecera elevada, evaluación fonoaudiológica). Control de las enfermedades crónicas."),
    perla("B", "La gripe abre la puerta a la neumonía bacteriana: daña el epitelio, altera los cilios y facilita la adherencia del neumococo y del Staphylococcus aureus. Vacunar contra la gripe también previene neumonías bacterianas."),
    q("A", "nac-pre-1", "integracion", 1, "¿Qué vacunas previenen la neumonía en un adulto de 70 años?", "La antigripal anual y la antineumocócica, según el esquema del Calendario Nacional.",
      "+Antigripal anual y antineumocócica|Ambas reducen la neumonía y sus complicaciones.",
      "-Solo la vacuna contra la hepatitis B|No previene neumonía.",
      "-La BCG|No se usa para prevenir la neumonía en adultos.",
      "-Ninguna: no hay vacunas útiles|Sí las hay."),
    q("B", "nac-pre-2", "fisiopatologia", 2, "¿Por qué la vacuna antigripal previene también neumonías bacterianas?", "Porque la gripe daña el epitelio y los cilios y favorece la sobreinfección por neumococo y Staphylococcus aureus.",
      "+Porque la gripe daña el epitelio y facilita la sobreinfección bacteriana|Al evitar la gripe se evita la puerta de entrada.",
      "-Porque la vacuna contiene antibióticos|No los contiene.",
      "-Porque la vacuna antigripal incluye neumococo|No lo incluye.",
      "-No previene neumonías bacterianas|Las reduce."),
  ], ["Esquema antineumocócico vigente del Calendario Nacional de Vacunación."]),

  seguimiento: s("sadi-nac bts-curb", [
    t("A", "Control a las 48–72 horas en los tratados en casa (antes si empeoran). Pautas de alarma: falta de aire, dolor que aumenta, confusión, fiebre que no cede, imposibilidad de tomar la medicación. En mayores de 50 años y fumadores se controla con radiografía a las semanas para descartar una lesión subyacente. Al alta, revisar vacunas y tabaco."),
    q("A", "nac-seg-1", "terapeutica", 1, "¿Cuándo controlás a un paciente con NAC tratado en casa?", "A las 48–72 horas, o antes si aparecen signos de alarma.",
      "+A las 48–72 horas o antes si empeora|Es el tiempo en que se espera respuesta.",
      "-Al mes|Es demasiado tarde para detectar una falla.",
      "-No hace falta controlarlo|El control detecta la falta de respuesta.",
      "-Todos los días con radiografía|Es excesivo."),
  ]),

  comunitaria: s("msal-vacunas-nac sadi-nac", [
    t("A", "La neumonía es una enfermedad de la pobreza y del frío: hacinamiento, calefacción con combustión dentro del hogar, tabaquismo y desnutrición la favorecen. En el primer nivel se juega la cobertura de vacunas, la consulta temprana, el CRB-65 sin laboratorio para decidir derivación y el uso prudente de antibióticos para no generar resistencia."),
    q("A", "nac-com-1", "integracion", 1, "En un centro de salud sin laboratorio, ¿qué herramienta usás para decidir si derivar una NAC?", "El CRB-65: confusión, frecuencia respiratoria, presión y edad, sin la urea; más la saturación y el contexto.",
      "+El CRB-65 más la saturación y el contexto social|No necesita laboratorio.",
      "-Ninguna: siempre se deriva|No todas las neumonías requieren internación.",
      "-Solo la temperatura|No mide la gravedad.",
      "-Esperar a tener una tomografía|No es necesaria para decidir."),
  ]),

  integracion: s("sadi-nac mandell-nac harrison", [
    tab("A", "Neumonía en otras áreas", "Área|Qué hay que saber", [
      "Pediatría|La taquipnea según la edad es el mejor signo; los virus predominan en los menores",
      "Infectología|Pensar en VIH ante neumonías graves, recurrentes o por Pneumocystis",
      "Cardiología|Puede descompensar una insuficiencia cardíaca o precipitar un infarto",
      "Neurología|La disfagia tras un ACV es causa principal de neumonía aspirativa",
      "Obstetricia|La gripe en la embarazada es más grave; la vacuna se indica en el embarazo",
      "Terapia intensiva|Es la causa más frecuente de sepsis de foco respiratorio",
    ]),
    q("B", "nac-int-1", "integracion", 2, "Un hombre de 32 años tiene una neumonía bilateral intersticial con hipoxemia marcada y candidiasis oral. ¿Qué tenés que pensar?", "Infección por VIH con neumonía por Pneumocystis jirovecii: se pide serología y el tratamiento es específico.",
      "+VIH con neumonía por Pneumocystis|La candidiasis oral sugiere inmunosupresión celular.",
      "-NAC neumocócica típica|El patrón y la candidiasis no la sugieren.",
      "-Asma|No explica el infiltrado ni la candidiasis.",
      "-Insuficiencia cardíaca|No explica la candidiasis."),
  ]),

  casos: s("sadi-nac bts-curb", [
    t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
    trib("A", "Caso 1 (ficticio). Raúl, 45 años, sano, fiebre de 39 °C con escalofrío, tos con esputo herrumbroso y dolor en puntada en la base derecha de dos días. FR 22, saturación 95 %, lúcido, TA 130/80. ¿Qué hacés?", "Sospecho NAC típica; confirmo con radiografía. CRB-65 de 0, saturación normal y buena red: tratamiento ambulatorio con amoxicilina, pautas de alarma y control a las 48–72 horas."),
    trib("B", "Caso 2 (ficticio). Nélida, 78 años, EPOC, confusa, FR 32, TA 85/50, urea alta. ¿Dónde la tratás y con qué?", "CURB-65 de 4 con hipotensión: neumonía grave con sospecha de sepsis. Lactato y hemocultivos sin demorar, antibiótico en la primera hora (ceftriaxona más macrólido, considerando Pseudomonas por la EPOC si tiene factores de riesgo), cristaloides, oxígeno con meta prudente por la EPOC y evaluación para terapia intensiva."),
    trib("C", "Caso 3 (ficticio). Diego, 50 años, fumador, neumonía grave con diarrea, confusión y sodio de 125, tras un viaje con hotel. ¿Qué sospechás?", "Legionella: pido el antígeno urinario y me aseguro de cubrirla (macrólido o quinolona respiratoria). Corrijo la hiponatremia con cuidado."),
  ]),

  preguntas: s("guyton-nac robbins-nac goodman-nac", [
    trib("B", "¿Por qué la hipoxemia de la neumonía responde mal al oxígeno?", "Porque el mecanismo predominante es el cortocircuito: la sangre pasa por alvéolos llenos de exudado sin contacto con el aire, y aumentar la FiO2 no la oxigena."),
    trib("B", "¿Por qué no se repite la radiografía si el paciente mejora?", "Porque la imagen tarda semanas en resolverse: la respuesta se mide por la clínica. Se controla a distancia en mayores y fumadores para descartar una lesión subyacente."),
    trib("C", "¿Por qué no usar quinolonas de entrada en una neumonía leve?", "Porque son de espectro innecesariamente amplio, tienen efectos adversos serios (tendones, QT, aorta), generan resistencia y pueden enmascarar una tuberculosis."),
    trib("C", "¿Qué buscás si una neumonía no responde a las 72 horas?", "Reviso el diagnóstico (cardíaca, embolia, tuberculosis, cáncer), el germen (resistente, atípico, viral), las complicaciones (empiema, absceso) y el huésped (inmunosupresión no conocida)."),
  ]),

  bibliografia: s("sadi-nac ats-idsa bts-curb msal-vacunas-nac mandell-nac robbins-nac guyton-nac argente-nac goodman-nac harrison", [
    t("A", "El manejo sigue la guía argentina de neumonía de la comunidad y las guías internacionales; el CURB-65, la Sociedad Británica del Tórax; las vacunas, el Calendario Nacional. Los esquemas y duraciones se cotejan con la edición vigente y con la resistencia local."),
  ]),
};
