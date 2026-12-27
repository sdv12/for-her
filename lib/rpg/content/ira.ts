import type { ExpedienteManual } from "../types";
import { IRA_2 } from "./ira-2";
import { IRA_ORAL } from "./ira-oral";
import { cad, corr, perla, q, s, t, tab } from "./kit";

/*
 * Expediente de infecciones respiratorias agudas bajas en pediatría (bronquiolitis y neumonía). Puntos de corte del
 * puntaje de Tal, metas de saturación, frecuencias por edad y dosis en "verificar".
 */
export const IRA_EXPEDIENTE: ExpedienteManual = {
  id: "ira",
  campaign: "ira",
  resumen:
    "Las infecciones respiratorias agudas bajas son la principal causa de consulta e internación pediátrica en invierno. En los menores de 2 años predomina la bronquiolitis viral, que se trata con sostén; la neumonía bacteriana se sospecha por fiebre, taquipnea y foco, y se trata con amoxicilina.",
  relacionados: ["nac", "asma", "sepsis", "diarrea"],
  oral: IRA_ORAL,
  secciones: {
    definicion: s("sap-ira nelson-ira", [
      t("A", "Las infecciones respiratorias agudas bajas (IRAB) afectan la vía aérea por debajo de la laringe: bronquiolitis, neumonía, bronquitis y el síndrome bronquial obstructivo. La bronquiolitis es el primer episodio de sibilancias en un menor de 2 años, precedido por un cuadro catarral de vía aérea superior, con signos de obstrucción bronquiolar. La neumonía es la infección del parénquima, con fiebre, taquipnea y foco clínico o radiológico."),
      t("B", "Que la bronquiolitis se defina como el primer episodio importa: un niño con sibilancias repetidas ya no tiene «bronquiolitis» sino un síndrome bronquial obstructivo recurrente, que obliga a pensar en asma del lactante u otras causas.", "Por qué «primer episodio»"),
      q("A", "ira-def-1", "conocimiento", 1, "¿Qué define a la bronquiolitis?", "El primer episodio de sibilancias en un menor de 2 años, precedido por un cuadro catarral, con signos de obstrucción bronquiolar.",
        "+Primer episodio de sibilancias en menor de 2 años tras un cuadro catarral|Es una definición clínica.",
        "-Fiebre alta con consolidación lobar|Corresponde a una neumonía bacteriana.",
        "-Sibilancias repetidas en un niño de 5 años|Sugiere asma o síndrome bronquial obstructivo recurrente.",
        "-Tos de más de tres semanas|Es tos crónica, no bronquiolitis."),
      q("B", "ira-def-2", "diferencial", 2, "Un niño de 18 meses tiene su cuarto episodio de sibilancias este año. ¿Es una bronquiolitis?", "No: la bronquiolitis es el primer episodio. Las sibilancias recurrentes obligan a pensar en asma del lactante y otras causas.",
        "+No, es un síndrome bronquial obstructivo recurrente|La recurrencia cambia el enfoque.",
        "-Sí, porque tiene menos de 2 años|La edad sola no la define.",
        "-Sí, si tiene fiebre|La fiebre no la define.",
        "-Es una neumonía sin dudas|No hay datos de neumonía."),
    ]),

    clasificacion: s("sap-ira", [
      tab("A", "Infecciones respiratorias bajas en pediatría", "Cuadro|Edad típica|Rasgo principal", [
        "Bronquiolitis|Menores de 2 años, sobre todo menores de 6 meses|Primer episodio de sibilancias tras un catarro",
        "Neumonía|Todas las edades|Fiebre, taquipnea, foco; viral en los menores, bacteriana más frecuente después",
        "Síndrome bronquial obstructivo recurrente|Lactantes y preescolares|Sibilancias repetidas",
        "Laringitis (crup)|6 meses a 3 años|Estridor, tos perruna, disfonía; es alta, pero se confunde",
      ]),
      t("B", "La gravedad se clasifica con un puntaje clínico (en la Argentina, el puntaje de Tal modificado: frecuencia respiratoria, sibilancias, retracciones y saturación u oxigenación) en leve, moderada y grave. El puntaje decide dónde se trata y si necesita oxígeno.", "Gravedad"),
      q("B", "ira-cla-1", "clinica", 2, "¿Qué evalúa el puntaje de Tal modificado?", "Frecuencia respiratoria, sibilancias, uso de músculos accesorios (retracciones) y saturación de oxígeno: clasifica la obstrucción en leve, moderada o grave.",
        "+Frecuencia respiratoria, sibilancias, retracciones y saturación|Clasifica la gravedad de la obstrucción.",
        "-Fiebre, tos y leucocitos|No son sus componentes.",
        "-Solo la radiografía|No incluye imagen.",
        "-Peso, talla y edad|No miden la gravedad respiratoria."),
    ], ["Componentes, puntajes y cortes del puntaje de Tal modificado según la recomendación vigente."]),

    epidemiologia: s("sap-ira msal-vacunas-ira", [
      t("A", "Las IRAB son la primera causa de consulta y de internación en pediatría durante el invierno, y una causa importante de mortalidad infantil evitable. La bronquiolitis tiene un pico estacional (otoño e invierno) ligado al virus sincicial respiratorio. Los más graves son los menores de 3 meses, los prematuros, los que tienen cardiopatías congénitas o enfermedad pulmonar crónica y los inmunodeficientes."),
      q("A", "ira-epi-1", "conocimiento", 1, "¿Qué lactantes tienen más riesgo de bronquiolitis grave?", "Los menores de 3 meses, los prematuros y los que tienen cardiopatía congénita, enfermedad pulmonar crónica o inmunodeficiencia.",
        "+Menores de 3 meses, prematuros, cardiópatas y con enfermedad pulmonar crónica|Son los grupos de riesgo.",
        "-Los niños de 5 años sanos|La bronquiolitis es de menores de 2 años.",
        "-Los que tienen sobrepeso|No es el factor principal.",
        "-Los que viven en clima cálido|El riesgo es mayor en invierno."),
    ], ["Datos de internación y mortalidad según la vigilancia nacional vigente."]),

    etiologia: s("sap-ira nelson-ira", [
      t("A", "La bronquiolitis es viral: el virus sincicial respiratorio (VSR) es el principal; también rinovirus, metapneumovirus, influenza, parainfluenza, adenovirus y SARS-CoV-2. En la neumonía de los menores de 2 años predominan los virus; con la edad aumentan las bacterianas: neumococo (el más frecuente), Haemophilus, Staphylococcus aureus y, en escolares, Mycoplasma pneumoniae."),
      t("B", "El adenovirus puede dar cuadros graves con secuelas (bronquiolitis obliterante); el Staphylococcus aureus da neumonías con neumatoceles y empiema que progresan rápido.", "Dos que hay que recordar"),
      q("A", "ira-eti-1", "conocimiento", 1, "¿Cuál es el principal agente de la bronquiolitis?", "El virus sincicial respiratorio.",
        "+Virus sincicial respiratorio|Es el más frecuente y el de los picos invernales.",
        "-Neumococo|Causa neumonía bacteriana, no bronquiolitis.",
        "-Mycoplasma pneumoniae|Es más frecuente en escolares.",
        "-Bordetella pertussis|Causa coqueluche, otro cuadro."),
      q("B", "ira-eti-2", "integracion", 2, "Escolar de 8 años con fiebre moderada, tos seca persistente, cefalea y buen estado general. ¿Qué germen sospechás?", "Mycoplasma pneumoniae, frecuente en escolares, con cuadro de neumonía atípica; se trata con un macrólido.",
        "+Mycoplasma pneumoniae|Neumonía atípica del escolar.",
        "-Virus sincicial respiratorio|Es más típico del lactante.",
        "-Staphylococcus aureus|Da cuadros más graves y rápidos.",
        "-Neumococo resistente siempre|No es lo que sugiere el cuadro."),
    ]),

    factores: s("sap-ira", [
      t("A", "Del niño: prematurez, bajo peso al nacer, edad menor de 3 meses, cardiopatía congénita, displasia broncopulmonar, inmunodeficiencia, desnutrición, falta de lactancia materna, vacunas incompletas. Del ambiente: tabaquismo en el hogar, hacinamiento, contaminación domiciliaria (braseros, calefacción a leña), asistencia a guardería, hermanos en edad escolar, bajo nivel socioeconómico."),
      q("B", "ira-fac-1", "integracion", 2, "¿Por qué la lactancia materna protege de las IRAB?", "Aporta anticuerpos (IgA secretora), factores antimicrobianos y nutrición: disminuye la frecuencia y la gravedad de las infecciones respiratorias.",
        "+Aporta IgA secretora y factores antiinfecciosos|Reduce frecuencia y gravedad.",
        "-Porque la leche materna es estéril y nada más|El efecto es inmunológico.",
        "-No protege|Es un factor protector demostrado.",
        "-Porque evita las vacunas|No reemplaza a las vacunas."),
    ]),

    anatomia: s("nelson-ira guyton-ira", [
      t("A", "La vía aérea del lactante es más estrecha, más corta y más colapsable: los bronquiolos tienen poco calibre, la caja torácica es blanda y el diafragma es el músculo principal. Respiran preferentemente por la nariz en los primeros meses. Por eso la obstrucción nasal y el edema bronquiolar comprometen mucho la ventilación."),
      corr("B", "Bronquiolo del lactante", "Calibre muy pequeño", "Edema, moco y detritos en la luz", "Por la ley de Poiseuille, un poco de edema aumenta mucho la resistencia: sibilancias, atrapamiento aéreo y dificultad respiratoria"),
      perla("B", "Aspirar las secreciones nasales antes de alimentar al lactante mejora la ventilación y la ingesta: el lactante pequeño respira por la nariz."),
      q("B", "ira-ana-1", "fisiopatologia", 2, "¿Por qué un edema leve de la vía aérea compromete tanto al lactante?", "Porque la resistencia aumenta con la cuarta potencia de la reducción del radio: en un bronquiolo pequeño, un poco de edema la multiplica.",
        "+Porque la resistencia aumenta mucho al reducirse un radio que ya es pequeño|Ley de Poiseuille.",
        "-Porque el lactante tiene más alvéolos|Tiene menos que el adulto.",
        "-Porque la vía aérea del lactante es más rígida|Es más colapsable.",
        "-Porque respira por la boca|Respira preferentemente por la nariz."),
    ]),

    histologia: s("nelson-ira", [
      t("A", "En la bronquiolitis el virus infecta el epitelio ciliado de los bronquiolos: hay necrosis epitelial, pérdida de cilios, infiltrado linfocitario peribronquiolar, edema de la submucosa y tapones de moco y detritos. La regeneración del epitelio tarda semanas y explica la tos que persiste."),
      q("A", "ira-his-1", "fisiopatologia", 1, "¿Por qué la tos de la bronquiolitis dura varias semanas?", "Porque el epitelio ciliado dañado tarda semanas en regenerarse.",
        "+Porque el epitelio ciliado tarda semanas en regenerarse|No indica fracaso del tratamiento.",
        "-Porque se sobreinfecta siempre|No es la regla.",
        "-Porque necesita antibióticos|La causa es viral.",
        "-Porque se transformó en asma|No es la explicación habitual."),
    ]),

    fisiologia: s("guyton-ira nelson-ira", [
      t("A", "Los valores normales cambian con la edad: el lactante tiene frecuencia respiratoria más alta. Por eso la taquipnea se define por edad. El lactante tiene menos reserva: consume más oxígeno por kilo, su capacidad residual funcional es baja y sus músculos se fatigan antes."),
      tab("B", "Taquipnea según la edad (referencia de la OMS)", "Edad|Taquipnea", [
        "Menos de 2 meses|60 o más por minuto",
        "2 a 11 meses|50 o más por minuto",
        "1 a 4 años|40 o más por minuto",
      ]),
      q("A", "ira-fis-1", "clinica", 1, "Un lactante de 6 meses tiene frecuencia respiratoria de 56. ¿Tiene taquipnea?", "Sí: entre los 2 y los 11 meses se considera taquipnea una frecuencia de 50 o más.",
        "+Sí, a esa edad el corte es 50 por minuto|La taquipnea se define por edad.",
        "-No, porque es menor de 60|El corte de 60 es para menores de 2 meses.",
        "-No, en lactantes es normal hasta 80|No es correcto.",
        "-Depende de si tiene fiebre|El corte por edad es independiente."),
    ], ["Puntos de corte de frecuencia respiratoria por edad según la recomendación vigente."]),

    bioquimica: s("guyton-ira", [
      t("A", "La obstrucción con atrapamiento produce alteración ventilación-perfusión e hipoxemia. Al principio el niño hiperventila y la PaCO2 es baja; cuando se fatiga, la PaCO2 sube y aparece acidosis respiratoria, señal de falla inminente. El lactante con bronquiolitis puede tener apneas, sobre todo los menores de 2 meses y los prematuros."),
      q("B", "ira-bio-1", "diagnostico", 2, "Lactante con bronquiolitis, quejido, menos esfuerzo y PaCO2 de 58. ¿Qué indica?", "Fatiga respiratoria con hipercapnia: insuficiencia respiratoria que puede requerir soporte ventilatorio.",
        "+Fatiga e insuficiencia respiratoria con hipercapnia|El menor esfuerzo no es mejoría.",
        "-Mejoría porque respira con menos esfuerzo|Con hipercapnia es agotamiento.",
        "-Alcalosis respiratoria|La PaCO2 alta indica acidosis.",
        "-Un hallazgo esperable sin importancia|Es un signo de gravedad."),
    ]),

    "fp-molecular": s("nelson-ira", [
      cad("A", "Del virus a la obstrucción bronquiolar", "Entrada|El VSR infecta el epitelio nasal y desciende|Se adhiere con la proteína G y se fusiona con la proteína F.", "Daño|Necrosis del epitelio ciliado y formación de sincicios|Se pierden cilios y la limpieza mucociliar.", "Inflamación|Linfocitos, neutrófilos y edema de la submucosa|Más secreción de moco.", "Obstrucción|Tapones de moco y detritos en bronquiolos pequeños|Obstrucción parcial (atrapamiento) o total (atelectasias)."),
      t("B", "La proteína F del VSR es el blanco de los anticuerpos monoclonales y de las vacunas: sin fusión el virus no entra ni forma sincicios.", "La proteína F"),
      q("C", "ira-fpm-1", "fisiopatologia", 3, "¿Por qué la proteína F del VSR es el blanco de la prevención?", "Media la fusión del virus con la célula y la formación de sincicios: los anticuerpos contra ella impiden la entrada y la propagación.",
        "+Porque media la fusión y la entrada del virus|Bloquearla impide la infección.",
        "-Porque es la toxina del virus|No es una toxina.",
        "-Porque da resistencia a los antibióticos|Los antibióticos no actúan sobre virus.",
        "-Porque es la que produce la fiebre|No es la explicación."),
    ]),

    "fp-sistemica": s("guyton-ira nelson-ira", [
      cad("A", "Fisiopatología de la bronquiolitis", "Causa|Obstrucción bronquiolar por edema, moco y detritos|Sobre bronquiolos de calibre pequeño.", "Mecanismo|Atrapamiento aéreo y atelectasias|Mecanismo valvular: entra aire y sale menos.", "Alteración funcional|Alteración ventilación-perfusión|Hipoxemia; más trabajo respiratorio.", "Manifestación|Taquipnea, retracciones, aleteo, sibilancias, crepitantes|Dificultad para alimentarse.", "Complicación|Fatiga, apneas, insuficiencia respiratoria, deshidratación|Sobre todo en los menores de 3 meses."),
      q("B", "ira-fps-1", "fisiopatologia", 2, "¿Por qué el lactante con bronquiolitis come menos y se deshidrata?", "Porque la taquipnea y el esfuerzo respiratorio no le permiten coordinar la succión con la respiración, y además pierde agua por la respiración rápida.",
        "+Porque la taquipnea le impide succionar y pierde agua al respirar|Es un motivo frecuente de internación.",
        "-Porque el virus le quita el hambre siempre|El mecanismo es respiratorio.",
        "-Porque la madre deja de amamantarlo|No es la explicación.",
        "-Por los antibióticos|No están indicados."),
    ]),

    "anatomia-patologica": s("nelson-ira", [
      t("A", "Bronquiolitis: necrosis del epitelio bronquiolar, infiltrado peribronquiolar, tapones de moco, atrapamiento y atelectasias. Neumonía bacteriana: consolidación alveolar con neutrófilos; la estafilocócica forma abscesos, neumatoceles y empiema. El adenovirus puede dejar bronquiolitis obliterante, con obstrucción fija de la vía aérea pequeña."),
      q("C", "ira-ap-1", "integracion", 3, "Un niño tuvo una neumonía grave por adenovirus y meses después sigue con sibilancias fijas, hipoxemia y mala tolerancia al ejercicio. ¿Qué secuela sospechás?", "Bronquiolitis obliterante postinfecciosa: obstrucción fija de la vía aérea pequeña por fibrosis.",
        "+Bronquiolitis obliterante postinfecciosa|Es una secuela del adenovirus.",
        "-Asma alérgica común|La obstrucción fija y el antecedente no lo apoyan.",
        "-Cuerpo extraño|No explica el antecedente ni el curso.",
        "-Fibrosis quística adquirida|La fibrosis quística es genética."),
    ]),

    manifestaciones: s("sap-ira nelson-ira", [
      t("A", "Bronquiolitis: uno a tres días de rinorrea, tos y fiebre baja; después taquipnea, tos, sibilancias, dificultad respiratoria y para alimentarse. En los menores de 2 meses y prematuros puede comenzar con apneas. Neumonía: fiebre (a veces alta), taquipnea, tos, quejido, dolor abdominal o torácico, decaimiento; en los lactantes la taquipnea puede ser el único signo."),
      tab("B", "Signos de alarma", "Signo|Por qué importa", [
        "Apneas o cianosis|Falla respiratoria; prioridad máxima",
        "Quejido, aleteo, retracciones marcadas|Trabajo respiratorio grave",
        "Rechazo del alimento o vómitos|Riesgo de deshidratación",
        "Somnolencia o irritabilidad|Hipoxemia o sepsis",
        "Saturación baja|Necesita oxígeno",
      ]),
      q("A", "ira-man-1", "clinica", 1, "Un lactante de 5 semanas con catarro hace una pausa respiratoria con cianosis. ¿Qué significa?", "Apnea: en los menores de 2 meses la bronquiolitis puede presentarse así y es un criterio de internación.",
        "+Apnea, signo de gravedad que obliga a internar|Es una presentación típica en menores de 2 meses.",
        "-Un hipo sin importancia|La cianosis lo descarta.",
        "-Un reflujo leve que no requiere evaluación|Debe evaluarse como apnea.",
        "-Algo normal a esa edad|No es normal."),
    ]),

    semiologia: s("sap-ira nelson-ira", [
      t("A", "Con el niño tranquilo y descubierto: contar la frecuencia respiratoria durante un minuto entero, observar las retracciones (subcostales, intercostales, supraesternales), el aleteo nasal y el quejido, medir la saturación. En la bronquiolitis se auscultan sibilancias y rales finos bilaterales; en la neumonía, a veces un foco con crepitantes y soplo, aunque en el lactante el examen puede ser pobre."),
      perla("B", "El tiraje subcostal en un lactante con tos es un signo que el personal de salud del primer nivel debe saber reconocer: define neumonía grave en las estrategias de atención integral."),
      q("B", "ira-sem-1", "clinica", 2, "¿Por qué se cuenta la frecuencia respiratoria durante un minuto entero en el lactante?", "Porque la respiración del lactante es irregular: contar menos tiempo sobreestima o subestima la taquipnea.",
        "+Porque su respiración es irregular y contar menos tiempo da errores|La taquipnea es un signo clave.",
        "-Por costumbre, sin motivo|Tiene un motivo fisiológico.",
        "-Porque respira muy lento|Respira más rápido que el adulto.",
        "-No hace falta contarla|Es uno de los signos más importantes."),
    ]),

    diagnostico: s("sap-ira aap-bronquiolitis", [
      cad("A", "Enfoque del niño con IRAB", "Reconocer|Edad, catarro previo, sibilancias, fiebre, taquipnea|Bronquiolitis o neumonía.", "Gravedad|Puntaje clínico, saturación, signos de alarma, ingesta|Decide el lugar de tratamiento.", "Riesgo|Edad menor de 3 meses, prematurez, cardiopatía, enfermedad pulmonar|Baja el umbral de internación.", "Estudios|La bronquiolitis típica no los necesita|Radiografía o laboratorio solo ante dudas o gravedad.", "Tratar|Sostén en la bronquiolitis; amoxicilina en la neumonía bacteriana|Con pautas de alarma y control."),
      q("A", "ira-dx-1", "diagnostico", 1, "Lactante de 4 meses con bronquiolitis típica leve, saturación de 96 % y buena ingesta. ¿Pedís radiografía y laboratorio?", "No: el diagnóstico de bronquiolitis es clínico; los estudios no cambian la conducta y pueden llevar a antibióticos innecesarios.",
        "+No, el diagnóstico es clínico|Los estudios no cambian la conducta en la típica.",
        "-Sí, siempre radiografía y hemograma|Llevan a sobretratamiento.",
        "-Sí, hemocultivos|No están indicados.",
        "-Sí, una tomografía|Es innecesaria."),
    ]),

    criterios: s("sap-ira aap-bronquiolitis", [
      tab("A", "Criterios de internación", "Criterio|Ejemplo", [
        "Gravedad|Puntaje de Tal moderado que no mejora o grave; saturación baja",
        "Edad y riesgo|Menor de 3 meses, prematuro, cardiopatía, enfermedad pulmonar crónica",
        "Signos de alarma|Apneas, cianosis, quejido, letargo",
        "Alimentación|Rechazo del alimento, deshidratación",
        "Contexto|Dificultad para volver a control o para cuidarlo en el hogar",
      ]),
      q("B", "ira-cri-1", "terapeutica", 2, "Lactante de 2 meses con bronquiolitis, saturación de 93 %, que come bien y vive lejos del centro de salud. ¿Lo mandás a casa?", "Conviene internarlo: por la edad menor de 3 meses tiene riesgo de apneas y empeoramiento, y la distancia dificulta el control.",
        "+No, lo interno por la edad y la dificultad para el control|El contexto también es criterio.",
        "-Sí, porque come bien|La edad y el contexto pesan.",
        "-Sí, con antibióticos|No necesita antibióticos.",
        "-Sí, con corticoides orales|No están indicados."),
    ], ["Criterios de internación y meta de saturación según la recomendación vigente."]),

    laboratorio: s("sap-ira", [
      t("A", "En la bronquiolitis típica no se piden. En internados se puede buscar el virus en secreciones nasofaríngeas (inmunofluorescencia o PCR) para aislamiento por cohortes y vigilancia. En la neumonía grave o internada: hemograma, reactantes de fase aguda, hemocultivo, y si hay derrame, punción pleural con cultivo. En los menores de 3 meses con fiebre se evalúa el riesgo de infección bacteriana grave."),
      q("B", "ira-lab-1", "diagnostico", 2, "¿Para qué sirve buscar el virus en un lactante internado con bronquiolitis?", "No cambia el tratamiento, pero permite el aislamiento por cohortes, evita estudios y antibióticos innecesarios y sirve para la vigilancia epidemiológica.",
        "+Para aislar por cohortes, evitar antibióticos innecesarios y vigilancia|No cambia el tratamiento de sostén.",
        "-Para elegir el antiviral de rutina|No hay antiviral de rutina para el VSR.",
        "-Para decidir el antibiótico|La bronquiolitis es viral.",
        "-No sirve para nada|Tiene utilidad hospitalaria y epidemiológica."),
    ]),

    imagenes: s("sap-ira nelson-ira", [
      t("A", "La radiografía no se pide en la bronquiolitis típica: muestra atrapamiento aéreo, engrosamiento peribronquial y atelectasias que suelen interpretarse como neumonía y llevan a antibióticos. Se pide en la neumonía grave o que no mejora, si se sospecha una complicación (derrame, neumotórax) o ante dudas diagnósticas. La ecografía pulmonar es útil para el derrame y cada vez más para la consolidación."),
      q("B", "ira-img-1", "diagnostico", 2, "En la radiografía de un lactante con bronquiolitis aparece una opacidad en el lóbulo superior derecho. ¿Qué es lo más probable?", "Una atelectasia por tapón de moco, frecuente en la bronquiolitis; se suele confundir con neumonía.",
        "+Una atelectasia por tapón de moco|Frecuente en la bronquiolitis.",
        "-Una neumonía bacteriana que exige antibióticos siempre|Es una interpretación errónea frecuente.",
        "-Un tumor|No es lo esperable.",
        "-Tuberculosis|No es lo esperable en este contexto."),
    ]),

    diferenciales: s("sap-ira nelson-ira", [
      tab("A", "Diferenciales del lactante con sibilancias o dificultad respiratoria", "Diagnóstico|Pista", [
        "Asma del lactante o síndrome bronquial obstructivo recurrente|Episodios repetidos, atopía, respuesta al broncodilatador",
        "Cuerpo extraño en la vía aérea|Comienzo brusco con atragantamiento, signos unilaterales",
        "Insuficiencia cardíaca por cardiopatía congénita|Soplo, hepatomegalia, sudoración al comer, poco aumento de peso",
        "Coqueluche|Accesos de tos con apneas o cianosis, sin fiebre, linfocitosis",
        "Fibrosis quística|Infecciones respiratorias repetidas, mal progreso de peso, diarrea grasa",
        "Laringitis|Estridor y tos perruna: obstrucción alta, no bronquiolar",
      ]),
      q("B", "ira-dif-1", "diferencial", 2, "Niño de 2 años que comía maníes, tuvo un atragantamiento brusco y ahora tiene sibilancias solo del lado derecho. ¿Qué sospechás?", "Cuerpo extraño en la vía aérea: comienzo brusco con atragantamiento y signos unilaterales. Requiere broncoscopía.",
        "+Cuerpo extraño en la vía aérea|El atragantamiento y la unilateralidad son la clave.",
        "-Bronquiolitis|No hay catarro previo y es unilateral.",
        "-Asma|El comienzo y la unilateralidad no lo apoyan.",
        "-Laringitis|Daría estridor, no sibilancias unilaterales."),
      q("C", "ira-dif-2", "diferencial", 3, "Lactante de 6 semanas, sin fiebre, con accesos de tos que terminan en cianosis y apnea, y linfocitosis marcada. ¿Qué pensás?", "Coqueluche (tos convulsa): es grave en los menores de 6 meses; se trata con macrólido y se estudia a los contactos.",
        "+Coqueluche|Grave en lactantes pequeños; se previene vacunando a la embarazada.",
        "-Bronquiolitis típica|No explica los accesos de tos con linfocitosis marcada.",
        "-Reflujo gastroesofágico|No explica la linfocitosis.",
        "-Neumonía neumocócica|Tendría fiebre y otro cuadro."),
    ]),

    ...IRA_2,
  },
};
