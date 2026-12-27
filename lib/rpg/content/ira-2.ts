import type { ExpedienteManual } from "../types";
import { cad, far, perla, q, s, t, tab, trib } from "./kit";

/* IRA en pediatría, segunda parte: tratamiento, evolución e integración. */
export const IRA_2: ExpedienteManual["secciones"] = {
  "tto-no-farmacologico": s("sap-ira aap-bronquiolitis", [
    t("A", "La bronquiolitis se trata con sostén: oxígeno si la saturación está por debajo de la meta, aspiración de secreciones nasales (sobre todo antes de alimentar), alimentación fraccionada y frecuente, hidratación (por sonda o endovenosa si no puede comer), posición semisentada y control de los signos de alarma. En la dificultad grave se escala a cánula nasal de alto flujo o ventilación."),
    t("B", "La kinesioterapia respiratoria de rutina no mejora la evolución de la bronquiolitis y molesta al lactante. Tampoco se recomiendan de rutina los descongestivos ni los antitusivos en niños pequeños.", "Lo que no suma"),
    q("A", "ira-tnf-1", "terapeutica", 1, "¿Cuál es la base del tratamiento de la bronquiolitis?", "El sostén: oxígeno si hace falta, aspiración nasal, alimentación fraccionada e hidratación, con vigilancia de los signos de alarma.",
      "+Sostén: oxígeno si hace falta, aspiración nasal, alimentación e hidratación|Es una infección viral autolimitada.",
      "-Antibióticos de rutina|La bronquiolitis es viral.",
      "-Corticoides de rutina|No mejoran la evolución.",
      "-Kinesioterapia respiratoria de rutina|No mejora la evolución."),
  ], ["Meta de saturación y criterios para cánula de alto flujo según la recomendación vigente."]),

  "tto-farmacologico": s("sap-ira aap-bronquiolitis goodman-ira", [
    tab("A", "Tratamiento según el cuadro", "Cuadro|Tratamiento|Lo que no se indica de rutina", [
      "Bronquiolitis|Sostén; prueba terapéutica con broncodilatador según la recomendación local, que se suspende si no hay respuesta|Antibióticos, corticoides, antivirales",
      "Neumonía bacteriana ambulatoria|Amoxicilina por vía oral|Macrólidos en el lactante sin sospecha de atípicos",
      "Neumonía internada|Ampicilina o penicilina endovenosa; ceftriaxona en casos seleccionados|Espectros amplios sin indicación",
      "Neumonía con derrame o empiema|Antibiótico más drenaje pleural|Antibiótico solo si hay empiema",
      "Neumonía atípica del escolar|Macrólido|Betalactámico solo",
    ]),
    t("B", "La amoxicilina cubre el neumococo, principal bacteria de la neumonía infantil. Se reevalúa a las 48–72 horas: si no hay mejoría se buscan complicaciones (derrame, empiema, neumatoceles) antes de cambiar el antibiótico. En la bronquiolitis, el broncodilatador se prueba y se continúa solo si mejora el puntaje.", "Neumonía y prueba terapéutica"),
    far("A", "amoxicilina"),
    far("B", "salbutamol"),
    q("A", "ira-tf-1", "terapeutica", 1, "Niña de 3 años con fiebre, taquipnea y foco de crepitantes, saturación de 96 %, buen estado. ¿Qué indicás?", "Amoxicilina por vía oral, que cubre el neumococo, con pautas de alarma y control a las 48–72 horas.",
      "+Amoxicilina oral con control a las 48–72 horas|Cubre el neumococo.",
      "-Ceftriaxona endovenosa ambulatoria|Es innecesaria.",
      "-Ningún tratamiento ni control|Necesita antibiótico y seguimiento.",
      "-Corticoides|No tratan la neumonía."),
    q("B", "ira-tf-2", "terapeutica", 2, "Un lactante con bronquiolitis recibe una prueba con salbutamol y el puntaje no mejora. ¿Qué hacés?", "Suspendo el broncodilatador: la prueba terapéutica se continúa solo si hay respuesta clínica.",
      "+Lo suspendo porque no hubo respuesta|Seguir no aporta beneficio y suma efectos adversos.",
      "-Duplico la dosis indefinidamente|Si no responde, no se insiste.",
      "-Agrego corticoides y antibióticos|No están indicados.",
      "-Lo sigo cada hora todo el día|Sin respuesta no se sostiene."),
  ], ["Lugar de la prueba terapéutica con broncodilatadores y de la solución salina hipertónica, dosis de amoxicilina y duración según la recomendación vigente."]),

  mecanismos: s("goodman-ira", [
    t("A", "El salbutamol es un agonista beta-2 de acción corta: activa la adenilato ciclasa, sube el AMP cíclico y relaja el músculo liso bronquial. Sirve cuando la obstrucción es por broncoespasmo (asma), y poco en la bronquiolitis, donde la obstrucción es sobre todo por edema, moco y detritos. La amoxicilina inhibe la síntesis de la pared bacteriana."),
    q("B", "ira-mec-1", "fisiopatologia", 2, "¿Por qué el salbutamol funciona poco en la mayoría de las bronquiolitis?", "Porque la obstrucción se debe sobre todo a edema, moco y detritos, no a contracción del músculo liso, que es donde actúa el broncodilatador.",
      "+Porque la obstrucción es por edema y moco, no por broncoespasmo|El broncodilatador relaja el músculo liso.",
      "-Porque el VSR destruye los receptores beta-2 siempre|No es la explicación.",
      "-Porque el lactante no tiene músculo liso bronquial|Sí lo tiene.",
      "-Porque el salbutamol es un antibiótico|Es un broncodilatador."),
  ]),

  indicaciones: s("goodman-ira sap-ira", [
    t("A", "Amoxicilina: neumonía bacteriana de la comunidad en el niño, otitis media aguda, faringitis estreptocócica. Salbutamol: crisis asmática y síndrome bronquial obstructivo con respuesta; en la bronquiolitis solo como prueba. Macrólidos: neumonía atípica del escolar y coqueluche. Oxígeno: saturación por debajo de la meta."),
    q("B", "ira-ind-1", "terapeutica", 2, "Lactante de 6 semanas con coqueluche confirmada. ¿Qué antibiótico usás y por qué es importante?", "Un macrólido (azitromicina en los menores de 1 mes por menor riesgo de estenosis pilórica): reduce el contagio. Se da profilaxis a los contactos.",
      "+Un macrólido, y profilaxis a los contactos|Reduce la transmisión.",
      "-Amoxicilina|No es la elección para Bordetella.",
      "-Ningún antibiótico|El tratamiento reduce el contagio.",
      "-Ceftriaxona|No es la elección."),
  ]),

  adversos: s("goodman-ira", [
    t("A", "Salbutamol: taquicardia, temblor, irritabilidad, hipopotasemia y, en la bronquiolitis, a veces empeoramiento transitorio de la saturación por alteración de la ventilación-perfusión. Amoxicilina: diarrea, erupciones (en la mononucleosis es característica), alergia. Macrólidos: vómitos, y en los recién nacidos la eritromicina se asocia a estenosis hipertrófica del píloro."),
    q("B", "ira-adv-1", "terapeutica", 2, "¿Qué efectos adversos vigilás al nebulizar salbutamol repetidamente?", "Taquicardia, temblor e hipopotasemia; en la bronquiolitis, descenso transitorio de la saturación.",
      "+Taquicardia, temblor e hipopotasemia|Por la estimulación beta.",
      "-Bradicardia e hiperpotasemia|Es lo contrario.",
      "-Hipoglucemia grave constante|No es su efecto característico.",
      "-Ninguno|Tiene efectos adversos."),
  ]),

  "comp-agudas": s("sap-ira nelson-ira", [
    t("A", "Bronquiolitis: apneas, insuficiencia respiratoria, deshidratación, neumotórax raro, sobreinfección bacteriana poco frecuente (otitis media es la más común). Neumonía: derrame pleural y empiema, neumonía necrotizante, absceso, neumatoceles (Staphylococcus aureus), neumotórax, sepsis."),
    cad("B", "Si la neumonía no mejora a las 48–72 horas", "Complicación|Derrame o empiema|Ecografía o radiografía; punción y drenaje.", "Germen|Staphylococcus aureus, atípicos, resistentes|Reconsiderar la cobertura.", "Diagnóstico|Cuerpo extraño, tuberculosis, cardiopatía|Revisar el cuadro.", "Huésped|Inmunodeficiencia, fibrosis quística|Si hay recurrencias."),
    q("B", "ira-ca-1", "integracion", 2, "Niño de 4 años con neumonía que sigue con fiebre al cuarto día de amoxicilina, con matidez en la base. ¿Qué buscás?", "Un derrame pleural o empiema: se confirma con ecografía y se punza; el empiema se drena.",
      "+Derrame pleural o empiema|La matidez y la fiebre persistente lo sugieren.",
      "-Nada: es esperable|Al cuarto día debería mejorar.",
      "-Una alergia a la amoxicilina|No explica la matidez.",
      "-Bronquiolitis|No corresponde a la edad ni al cuadro."),
  ]),

  "comp-cronicas": s("nelson-ira", [
    t("A", "La mayoría se recupera sin secuelas. Después de una bronquiolitis por VSR son frecuentes las sibilancias recurrentes en los años siguientes. El adenovirus puede dejar bronquiolitis obliterante; las neumonías graves o repetidas, bronquiectasias. El empiema bien tratado suele resolverse sin restricción en los niños."),
    q("B", "ira-cc-1", "integracion", 2, "¿Qué le explicás a una familia cuyo hijo tuvo una bronquiolitis por VSR?", "Que es común que tenga episodios de sibilancias en los años siguientes, y qué signos deben hacerla consultar.",
      "+Que puede tener sibilancias recurrentes en los años siguientes|Es una evolución frecuente.",
      "-Que ya es asmático para siempre|No se puede afirmar.",
      "-Que no puede volver a tener infecciones respiratorias|Puede tenerlas.",
      "-Que nunca más tendrá síntomas|Las sibilancias recurrentes son frecuentes."),
  ]),

  pronostico: s("sap-ira", [
    t("A", "La bronquiolitis es autolimitada: mejora en una a dos semanas, aunque la tos puede durar más. La mortalidad es baja con buen sostén, y se concentra en los grupos de riesgo y en los lugares con acceso tardío a oxígeno y atención. La neumonía bacteriana tratada a tiempo tiene buen pronóstico."),
    q("A", "ira-pro-1", "conocimiento", 1, "¿Cuánto dura habitualmente una bronquiolitis?", "Una a dos semanas, con un pico de gravedad entre el tercero y el quinto día; la tos puede persistir más.",
      "+Una a dos semanas, con pico entre el tercer y el quinto día|La tos puede durar más.",
      "-Un día|Dura bastante más que un día.",
      "-Seis meses|Es un cuadro agudo y autolimitado.",
      "-Toda la infancia|Es autolimitada."),
  ]),

  prevencion: s("msal-vacunas-ira sap-ira", [
    t("A", "Lavado de manos, lactancia materna, ambiente libre de humo, evitar el contacto de los lactantes pequeños con personas resfriadas y la exposición a braseros. Vacunas del Calendario Nacional: antineumocócica conjugada, contra Haemophilus influenzae tipo b, antigripal en los grupos indicados y triple bacteriana acelular en la embarazada (protege contra la coqueluche). Para el VSR hay vacunación de la embarazada y anticuerpos monoclonales para grupos de riesgo, según las indicaciones vigentes."),
    perla("B", "Vacunar a la embarazada protege al lactante en los primeros meses, cuando todavía no puede vacunarse: los anticuerpos pasan por la placenta. Así se previenen la coqueluche y, con la vacuna correspondiente, el VSR grave."),
    q("A", "ira-pre-1", "integracion", 1, "¿Cómo se protege a un recién nacido contra la coqueluche si todavía no puede vacunarse?", "Vacunando a la embarazada con triple bacteriana acelular: los anticuerpos pasan por la placenta.",
      "+Vacunando a la embarazada con triple bacteriana acelular|Los anticuerpos pasan al feto.",
      "-Con antibióticos preventivos a todos los recién nacidos|No es la estrategia.",
      "-No hay forma de protegerlo|La vacunación materna lo protege.",
      "-Con la BCG|No protege contra la coqueluche."),
    q("B", "ira-pre-2", "fisiopatologia", 2, "¿Por qué la vacunación materna protege al lactante pequeño?", "Porque la IgG materna atraviesa la placenta y da inmunidad pasiva en los primeros meses de vida.",
      "+Porque la IgG atraviesa la placenta y da inmunidad pasiva|Protege en los primeros meses.",
      "-Porque la IgM atraviesa la placenta|La IgM no la atraviesa.",
      "-Porque el lactante produce sus anticuerpos desde antes de nacer contra todo|Su sistema inmune todavía es inmaduro.",
      "-No protege|Sí protege."),
  ], ["Indicaciones vigentes de vacuna materna contra el VSR, anticuerpos monoclonales y esquemas del Calendario Nacional."]),

  seguimiento: s("sap-ira", [
    t("A", "Los tratados en casa se controlan a las 24–48 horas, o antes si aparecen signos de alarma. Se enseña a la familia a contar la respiración, mirar el tiraje, aspirar la nariz y reconocer cuándo volver: dificultad para respirar, rechazo del alimento, pausas, coloración morada, somnolencia. Se revisan las vacunas y la exposición al humo."),
    q("A", "ira-seg-1", "clinica", 1, "¿Cuál de estos signos obliga a la familia a volver de inmediato?", "Las pausas respiratorias o la coloración morada son signos de alarma inmediata.",
      "+Pausas respiratorias o coloración morada|Indican falla respiratoria.",
      "-Mocos transparentes|Son esperables.",
      "-Tos leve que persiste|Es esperable en la evolución.",
      "-Fiebre baja el primer día|Es esperable al comienzo."),
  ]),

  comunitaria: s("sap-ira msal-vacunas-ira", [
    t("A", "Cada invierno los servicios se saturan por IRAB: por eso existen las campañas de invierno, que refuerzan camas, oxígeno y personal en el primer nivel. La internación abreviada en centros de salud permite tratar el síndrome bronquial obstructivo durante algunas horas y decidir si derivar. Las desigualdades pesan: hacinamiento, frío, humo y distancia al centro de salud explican muertes evitables."),
    q("A", "ira-com-1", "integracion", 1, "¿Qué medida ambiental reduce las IRAB en los lactantes?", "Un ambiente libre de humo de tabaco y de braseros o combustión dentro del hogar, con ventilación adecuada.",
      "+Ambiente sin humo de tabaco ni de braseros|El humo daña el epitelio respiratorio.",
      "-Abrigar mucho al lactante sin ventilar|El ambiente cerrado y el humo empeoran.",
      "-Evitar la lactancia|La lactancia protege.",
      "-Antibióticos preventivos en invierno|No están indicados."),
  ]),

  integracion: s("nelson-ira sap-ira", [
    tab("A", "IRAB en otras áreas", "Área|Qué hay que saber", [
      "Neonatología|Los prematuros y con displasia broncopulmonar tienen bronquiolitis más graves",
      "Cardiología|Las cardiopatías congénitas con cortocircuito empeoran mucho con el VSR",
      "Obstetricia|La vacunación de la embarazada protege al lactante",
      "Infectología|Aislamiento por cohortes en la internación invernal",
      "Clínica de adultos|El neumococo y la gripe se previenen con vacunas en todas las edades",
      "Salud pública|Las IRAB son la principal causa de internación pediátrica en invierno",
    ]),
    q("C", "ira-int-1", "integracion", 3, "¿Por qué un lactante con una cardiopatía con cortocircuito de izquierda a derecha tolera mal una bronquiolitis?", "Porque ya tiene hiperflujo pulmonar y poca reserva: la hipoxemia y el aumento del trabajo respiratorio lo descompensan con insuficiencia cardíaca.",
      "+Porque tiene hiperflujo pulmonar y poca reserva, y se descompensa|Es un grupo de riesgo de bronquiolitis grave.",
      "-Porque el VSR infecta el corazón|No es el mecanismo.",
      "-No la tolera peor|Es un grupo de riesgo.",
      "-Porque recibe antibióticos|No es la explicación."),
  ]),

  casos: s("sap-ira", [
    t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
    trib("A", "Caso 1 (ficticio). Francesca, 4 meses, tres días de mocos y tos, ahora con sibilancias, FR 52, retracciones leves, saturación 95 %, come bien. ¿Qué hacés?", "Bronquiolitis leve. Sostén en casa: aspiración nasal antes de comer, alimentación fraccionada, posición semisentada, sin antibióticos ni corticoides. Pautas de alarma claras y control en 24–48 horas."),
    trib("B", "Caso 2 (ficticio). Tomás, 6 semanas, catarro y una pausa respiratoria con cianosis en casa. ¿Qué hacés?", "Bronquiolitis con apnea en un menor de 2 meses: internación con monitoreo, oxígeno si la saturación está por debajo de la meta, hidratación y aspiración. Considerar coqueluche si hay accesos de tos."),
    trib("C", "Caso 3 (ficticio). Lucía, 3 años, fiebre de 39 °C, taquipnea y crepitantes en la base derecha; al quinto día de amoxicilina sigue febril con matidez. ¿Qué pensás?", "Neumonía complicada con derrame o empiema. Ecografía pleural, punción y drenaje si hay empiema, y revisar la cobertura antibiótica pensando en neumococo y Staphylococcus aureus."),
  ]),

  preguntas: s("guyton-ira nelson-ira goodman-ira", [
    trib("B", "¿Por qué no se dan antibióticos en la bronquiolitis?", "Porque es viral: los antibióticos no la acortan ni la alivian, generan efectos adversos y resistencia. Se reservan para complicaciones bacterianas documentadas."),
    trib("B", "¿Por qué la vía aérea del lactante se obstruye tan fácil?", "Porque es de calibre pequeño: la resistencia aumenta con la cuarta potencia de la reducción del radio, y un poco de edema y moco la multiplica. Además la caja torácica es blanda y el lactante respira por la nariz."),
    trib("C", "¿Qué diferencia una bronquiolitis de una crisis de asma en el tratamiento?", "En la bronquiolitis la obstrucción es por edema y detritos y el tratamiento es de sostén; en el asma hay broncoespasmo e inflamación que responden a broncodilatadores y corticoides."),
    trib("C", "¿Qué hacés si un niño con neumonía no mejora a las 48–72 horas?", "Busco complicaciones (derrame, empiema, neumonía necrotizante), reviso el germen (Staphylococcus aureus, atípicos), el diagnóstico (cuerpo extraño, tuberculosis) y el huésped."),
  ]),

  bibliografia: s("sap-ira aap-bronquiolitis nelson-ira msal-vacunas-ira guyton-ira goodman-ira", [
    t("A", "El manejo sigue las recomendaciones de la Sociedad Argentina de Pediatría para las IRAB en menores de 2 años y la guía de bronquiolitis de la Academia Americana de Pediatría; las vacunas, el Calendario Nacional. Las dosis, metas y puntajes se cotejan con la edición vigente."),
  ]),
};
