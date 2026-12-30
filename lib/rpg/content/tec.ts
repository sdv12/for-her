import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de traumatismo de cráneo. Reglas de decisión, metas y dosis en "verificar".
 */

export const FARMACOS_TEC: Record<string, Farmaco> = {
  "terapia-hiperosmolar": {
    id: "terapia-hiperosmolar",
    nombre: "Terapia hiperosmolar (solución salina hipertónica, manitol)",
    grupo: "Agentes osmóticos para la hipertensión endocraneana",
    diana: "Gradiente osmótico entre la sangre y el tejido cerebral.",
    mecanismo: "Aumentan la osmolaridad de la sangre y sacan agua del tejido cerebral hacia los vasos a través de la barrera hematoencefálica, lo que reduce el edema y la presión intracraneana. El manitol además produce diuresis osmótica; la solución hipertónica expande el volumen y no baja la presión arterial.",
    efectos: "Bajan la presión intracraneana en minutos y sirven como puente a la cirugía o al tratamiento definitivo en la herniación.",
    indicaciones: "Signos de hipertensión endocraneana o de herniación en el traumatismo de cráneo grave, como medida temporal mientras se resuelve la causa, según la guía.",
    contraindicaciones: "Manitol: hipovolemia, hipotensión, insuficiencia renal, insuficiencia cardíaca. Solución hipertónica: hipernatremia grave, sobrecarga de volumen.",
    adversos: "Manitol: hipovolemia, hipotensión, lesión renal, alteraciones electrolíticas. Solución hipertónica: hipernatremia, sobrecarga, flebitis por vía periférica.",
    interacciones: "El manitol suma su efecto con otros diuréticos y aumenta la hipopotasemia.",
    eleccion: "Se eligen porque bajan rápido la presión intracraneana; en el trauma con hipotensión se prefiere la solución hipertónica porque no produce hipovolemia.",
    fuentes: ["atls-tec", "harrison-tec"],
    verificar: ["Concentración, dosis, metas de sodio y osmolaridad según la guía vigente."],
  },
};

export const TEC_ORAL: PreguntaOral[] = [
  oral("rtec-or-inicial", 1, "tto-no-farmacologico", "¿Cómo es la atención inicial de un traumatismo de cráneo?",
    "Sigo la evaluación primaria del trauma: vía aérea con protección de la columna cervical, respiración con oxígeno para evitar la hipoxia y circulación para evitar la hipotensión, porque ambas empeoran el daño cerebral secundario. Evalúo el estado neurológico con la escala de coma de Glasgow y las pupilas, y busco signos de herniación. Controlo la glucemia y la temperatura, inmovilizo la columna y busco otras lesiones.",
    "rtec-or-glasgow",
    "Proteger la columna cervical|columna cervical|¿Qué protegés con la vía aérea?|La columna cervical durante el manejo de la vía aérea.",
    "Evitar hipoxia e hipotensión|hipoxia;hipotension|¿Qué tenés que evitar?|La hipoxia y la hipotensión, que empeoran el daño secundario.",
    "Escala de Glasgow y pupilas|glasgow;pupilas|¿Cómo evaluás el estado neurológico?|Con la escala de coma de Glasgow y las pupilas.",
    "Glucemia y temperatura|glucemia|¿Qué más controlás?|La glucemia y la temperatura del paciente."),
  oral("rtec-or-glasgow", 1, "clasificacion", "¿Cómo se usa la escala de Glasgow en el traumatismo de cráneo?",
    "La escala evalúa tres respuestas: la apertura ocular de 1 a 4, la respuesta verbal de 1 a 5 y la respuesta motora de 1 a 6, con un total de 3 a 15. Se registra cada componente por separado, no solo la suma. Según el puntaje, el traumatismo se clasifica en leve de 13 a 15, moderado de 9 a 12 y grave de 8 o menos. Con 8 o menos el paciente suele necesitar intubación para proteger la vía aérea.",
    null,
    "Tres respuestas|tres respuestas|¿Qué evalúa la escala de Glasgow?|Tres respuestas: ocular, verbal y motora.",
    "Total de 3 a 15|3 a 15|¿Cuál es el rango del puntaje?|El puntaje total va de 3 a 15 puntos.",
    "Leve, moderado y grave|leve de 13 a 15|¿Cómo clasifica el traumatismo?|Leve de 13 a 15, moderado de 9 a 12 y grave de 8 o menos.",
    "Intubar con 8 o menos|8 o menos|¿Qué hacés con 8 o menos?|Suelo intubar para proteger la vía aérea."),
  oral("rtec-or-tomografia", 2, "imagenes", "¿Cuándo pide una tomografía en un traumatismo de cráneo leve?",
    "Uso reglas de decisión validadas, como las de NICE o la canadiense en adultos y la PECARN en niños, para no irradiar de más ni pasar por alto lesiones. Pido tomografía si el Glasgow es menor de 15 después de un tiempo, si hay sospecha de fractura abierta o deprimida, signos de fractura de base de cráneo, convulsión, vómitos repetidos, déficit neurológico, amnesia prolongada, mecanismo peligroso, edad avanzada o tratamiento anticoagulante.",
    null,
    "Reglas de decisión validadas|reglas de decision|¿Qué usás para decidir?|Reglas validadas como las de NICE, la canadiense o PECARN.",
    "PECARN en niños|pecarn|¿Qué regla usás en niños?|La regla PECARN, para no irradiar de más.",
    "Base de cráneo o convulsión|base de craneo|¿Qué signos la indican?|Signos de fractura de base de cráneo, convulsión o déficit.",
    "Anticoagulación|anticoagulante|¿Qué antecedente la indica aunque esté bien?|El tratamiento anticoagulante o antiagregante."),
  oral("rtec-or-epidural", 2, "comp-agudas", "¿Qué es el hematoma epidural y cómo se presenta?",
    "Es una acumulación de sangre entre el hueso y la duramadre, generalmente por lesión de la arteria meníngea media en una fractura temporal. Típicamente hay una pérdida breve de conciencia, un intervalo lúcido en que la persona parece estar bien, y luego un deterioro rápido con cefalea, vómitos, somnolencia, pupila dilatada del mismo lado y debilidad del lado opuesto. En la tomografía tiene forma de lente biconvexa. Es una emergencia neuroquirúrgica.",
    null,
    "Entre hueso y duramadre|entre el hueso y la duramadre|¿Dónde está la sangre?|La sangre está entre el hueso y la duramadre.",
    "Arteria meníngea media|arteria meningea media|¿Qué vaso suele lesionarse?|La arteria meníngea media en una fractura temporal.",
    "Intervalo lúcido|intervalo lucido|¿Qué evolución es típica?|Un intervalo lúcido seguido de deterioro rápido.",
    "Lente biconvexa|biconvexa|¿Cómo se ve en la tomografía?|Tiene forma de lente biconvexa en la tomografía."),
  oral("rtec-or-herniacion", 3, "fp-sistemica", "¿Qué es la herniación cerebral y cómo se reconoce?",
    "Es el desplazamiento del tejido cerebral por el aumento de la presión intracraneana, que comprime estructuras vitales. En la herniación del uncus se comprime el tercer par y aparece una pupila dilatada que no reacciona del mismo lado, con debilidad del lado contrario y caída del Glasgow. La tríada de Cushing, con hipertensión, bradicardia y respiración irregular, indica compresión del tronco. Se eleva la cabecera, se optimiza la ventilación, se da terapia hiperosmolar y se consulta a neurocirugía.",
    null,
    "Desplazamiento por presión alta|presion intracraneana|¿Qué es la herniación cerebral?|El desplazamiento del cerebro por la presión intracraneana alta.",
    "Pupila dilatada del mismo lado|pupila dilatada|¿Qué signo ocular aparece?|Una pupila dilatada que no reacciona del mismo lado.",
    "Tríada de Cushing|triada de cushing|¿Qué tríada indica compresión del tronco?|Hipertensión, bradicardia y respiración irregular.",
    "Terapia hiperosmolar y neurocirugía|terapia hiperosmolar|¿Qué hacés ante una herniación?|Elevo la cabecera, doy terapia hiperosmolar y consulto a neurocirugía."),
  oral("rtec-or-alta", 2, "seguimiento", "¿Qué indicaciones da al alta de un traumatismo de cráneo leve?",
    "Doy el alta solo si el paciente está con Glasgow 15, sin signos de alarma y con un adulto responsable que lo acompañe. Explico por escrito los signos de alarma para volver: cefalea que empeora, vómitos repetidos, somnolencia o dificultad para despertarse, confusión, convulsiones, debilidad, pupilas desiguales o salida de líquido por la nariz u oídos. Indico paracetamol, reposo relativo y retorno gradual a las actividades, y evito el alcohol y los sedantes.",
    null,
    "Glasgow 15 y adulto responsable|adulto responsable|¿Cuándo das el alta?|Con Glasgow 15, sin alarmas y con un adulto responsable.",
    "Signos de alarma por escrito|por escrito|¿Cómo explicás las alarmas?|Por escrito, para que la familia sepa cuándo volver.",
    "Vómitos y somnolencia|vomitos repetidos;somnolencia|¿Qué signos de alarma enseñás?|Vómitos repetidos, somnolencia, confusión y convulsiones.",
    "Retorno gradual sin alcohol|retorno gradual|¿Qué indicás para la recuperación?|Retorno gradual a las actividades, sin alcohol ni sedantes."),
];

export const TEC_EXPEDIENTE: ExpedienteManual = {
  id: "traumatismo-craneo",
  campaign: "traumatismo-craneo",
  resumen:
    "El traumatismo de cráneo es una causa principal de muerte y discapacidad en jóvenes. El daño primario ocurre en el impacto; el secundario, que se puede prevenir, empeora con la hipoxia, la hipotensión, la hipoglucemia y la hipertensión endocraneana. Se clasifica con la escala de Glasgow. La tomografía en el traumatismo leve se decide con reglas validadas (NICE, canadiense, PECARN). El hematoma epidural da intervalo lúcido y es quirúrgico. La herniación se reconoce por la pupila dilatada y la tríada de Cushing. Al alta se enseñan los signos de alarma.",
  relacionados: ["trauma", "fracturas", "delirium", "consumo-alcohol", "epilepsia"],
  oral: TEC_ORAL,
  secciones: {
    definicion: s("atls-tec harrison-tec", [
      t("A", "El traumatismo de cráneo es una lesión de la cabeza por una fuerza externa que puede afectar el cuero cabelludo, el cráneo, las meninges y el cerebro, con alteración de la función cerebral. Se distingue el daño primario, que ocurre en el momento del impacto, del daño secundario, que aparece después por hipoxia, hipotensión, edema, hipertensión endocraneana, convulsiones o hipoglucemia, y que el tratamiento busca prevenir."),
      q("A", "rtec-def-1", "conocimiento", 1, "¿Qué daño cerebral puede prevenir el tratamiento?", "El daño secundario, que aparece después del impacto por hipoxia, hipotensión o hipertensión endocraneana.",
        "+El daño secundario|Por hipoxia, hipotensión o presión alta.",
        "-El daño primario del impacto|Ya ocurrió en el momento del golpe.",
        "-Ninguno|El daño secundario se puede prevenir.",
        "-Solo el de la piel|El cerebral también."),
    ]),

    clasificacion: s("atls-tec", [
      tab("A", "Clasificación por gravedad", "Gravedad|Glasgow|Conducta inicial", [
        "Leve|13 a 15|Reglas para tomografía y observación",
        "Moderado|9 a 12|Tomografía e internación",
        "Grave|8 o menos|Vía aérea, tomografía, neurocirugía, terapia intensiva",
      ]),
      q("B", "rtec-cla-1", "clinica", 2, "¿Qué puntaje de Glasgow define un traumatismo de cráneo grave?", "Un puntaje de 8 o menos, que suele requerir intubación.",
        "+Un puntaje de 8 o menos|Suele requerir intubación.",
        "-Un puntaje de 15|Es el puntaje normal.",
        "-Un puntaje de 13|Corresponde a un traumatismo leve.",
        "-Un puntaje de 11|Corresponde a un traumatismo moderado."),
    ]),

    epidemiologia: s("oms-tec", [
      t("A", "El traumatismo de cráneo es una causa principal de muerte y discapacidad en personas jóvenes, sobre todo por siniestros viales (motociclistas sin casco), caídas y violencias. En adultos mayores predominan las caídas, a menudo con anticoagulantes. En niños pequeños predominan las caídas y hay que pensar en maltrato."),
      q("A", "rtec-epi-1", "integracion", 1, "¿Cuál es la causa principal de traumatismo de cráneo en adultos mayores?", "Las caídas, muchas veces en personas anticoaguladas.",
        "+Las caídas, a menudo con anticoagulantes|Aumentan el riesgo de sangrado.",
        "-Los deportes extremos|No es lo más frecuente a esa edad.",
        "-Las peleas callejeras|No es lo más frecuente a esa edad.",
        "-Los accidentes de avión|Son muy raros."),
    ]),

    etiologia: s("atls-tec", [
      t("A", "Mecanismos: impacto directo, aceleración y desaceleración (siniestros viales, caídas de altura, sacudida en lactantes), penetrantes (armas de fuego), explosiones. Las fuerzas de aceleración y rotación producen lesión axonal difusa; los impactos producen contusiones, fracturas y hematomas."),
      q("B", "rtec-eti-1", "fisiopatologia", 2, "¿Qué lesión producen las fuerzas de rotación y aceleración?", "La lesión axonal difusa, por estiramiento y ruptura de los axones.",
        "+La lesión axonal difusa|Por estiramiento de los axones.",
        "-Un hematoma epidural siempre|Se asocia más al impacto con fractura.",
        "-Una fractura de fémur|No es una lesión cerebral.",
        "-Ninguna|Producen lesión axonal."),
    ]),

    factores: s("nice-tec", [
      t("A", "Factores de riesgo de lesión intracraneana: edad mayor de 65 años, anticoagulantes y antiagregantes, trastornos de la coagulación, mecanismo peligroso (atropellamiento, eyección del vehículo, caída de más de un metro o cinco escalones), consumo de alcohol, cirugía cerebral previa. Factores de riesgo de sufrir el traumatismo: no usar casco ni cinturón, alcohol al volante, caídas en adultos mayores."),
      perla("B", "Un adulto mayor anticoagulado que se golpeó la cabeza necesita tomografía aunque esté perfecto: el sangrado puede aparecer después."),
      q("B", "rtec-fac-1", "diagnostico", 2, "¿Por qué la anticoagulación cambia la conducta en un traumatismo de cráneo leve?", "Porque aumenta mucho el riesgo de sangrado intracraneano, por eso se pide tomografía aunque el examen sea normal.",
        "+Aumenta el riesgo de sangrado intracraneano|Se pide tomografía aunque esté bien.",
        "-Porque protege del sangrado|Al contrario, lo aumenta.",
        "-No cambia nada|Cambia la conducta.",
        "-Porque produce convulsiones siempre|No es el motivo."),
    ]),

    anatomia: s("latarjet-tec", [
      t("A", "El cerebro está protegido por el cuero cabelludo, el cráneo y las meninges: duramadre, aracnoides y piamadre. La arteria meníngea media corre por la cara interna del hueso temporal, delgado, y su lesión da un hematoma epidural. Las venas puente cruzan del cerebro a los senos durales y se rompen en el hematoma subdural, más en adultos mayores con atrofia. El tentorio separa los compartimentos y el uncus puede herniarse a través de él."),
      corr("B", "Venas puente", "Cruzan del cerebro a los senos de la duramadre", "Se estiran y rompen con la atrofia cerebral", "Hematoma subdural, a menudo crónico en adultos mayores"),
      q("B", "rtec-ana-1", "fisiopatologia", 2, "¿Por qué los adultos mayores tienen más hematomas subdurales?", "Porque la atrofia cerebral estira las venas puente, que se rompen con traumatismos leves.",
        "+La atrofia estira las venas puente|Se rompen con golpes leves.",
        "-Porque tienen el cráneo más grueso|No es el motivo.",
        "-Porque no tienen venas|Sí tienen venas.",
        "-No tienen más hematomas|Tienen más subdurales."),
    ]),

    histologia: s("harrison-tec", [
      t("A", "La contusión es una zona de hemorragia y necrosis en la corteza, más frecuente en los polos frontales y temporales. La lesión axonal difusa muestra axones con bulbos de retracción. El edema puede ser citotóxico, con células hinchadas, o vasogénico, por ruptura de la barrera. La isquemia agrega muerte neuronal."),
      q("B", "rtec-his-1", "integracion", 2, "¿En qué zonas del cerebro son más frecuentes las contusiones?", "En los polos frontales y temporales, por el roce con las salientes óseas de la base del cráneo.",
        "+En los polos frontales y temporales|Por el roce con la base del cráneo.",
        "-Solo en el cerebelo|No es lo más frecuente.",
        "-En la médula espinal|No es una contusión cerebral.",
        "-En los riñones|No tiene relación."),
    ]),

    fisiologia: s("guyton-tec", [
      t("A", "El cráneo es una caja rígida con cerebro, sangre y líquido cefalorraquídeo: si uno aumenta, otro debe disminuir para mantener la presión (doctrina de Monro-Kellie). La presión de perfusión cerebral es la presión arterial media menos la presión intracraneana. Si cae la presión arterial o sube la intracraneana, baja la perfusión y hay isquemia. El dióxido de carbono dilata los vasos cerebrales."),
      q("C", "rtec-fis-1", "fisiopatologia", 3, "¿Por qué la hipotensión es tan peligrosa en el traumatismo de cráneo?", "Porque reduce la presión de perfusión cerebral y produce isquemia, sobre todo si la presión intracraneana está alta.",
        "+Reduce la perfusión cerebral y causa isquemia|Agrava el daño secundario.",
        "-Porque baja la presión intracraneana a cero|No es el mecanismo.",
        "-No es peligrosa|Es muy peligrosa.",
        "-Porque produce fiebre|No es el mecanismo."),
    ]),

    bioquimica: s("harrison-tec", [
      t("A", "Después del impacto se libera glutamato en exceso, que entra calcio a las neuronas y activa enzimas que las dañan (excitotoxicidad). Hay estrés oxidativo, inflamación y falla de la producción de energía. La hiperglucemia y la hipoglucemia empeoran el daño. La fiebre aumenta el consumo de oxígeno del cerebro."),
      q("B", "rtec-bio-1", "fisiopatologia", 2, "¿Por qué hay que evitar la fiebre en el traumatismo de cráneo grave?", "Porque aumenta el consumo de oxígeno del cerebro y empeora el daño secundario.",
        "+Aumenta el consumo de oxígeno cerebral|Empeora el daño secundario.",
        "-Porque baja la presión arterial|No es el motivo principal.",
        "-No hay que evitarla|Debe evitarse.",
        "-Porque cura el edema|La fiebre no cura el edema."),
    ]),

    "fp-molecular": s("harrison-tec", [
      cad("A", "Daño secundario", "Impacto|Daño primario|Contusión, lesión axonal.", "Excitotoxicidad|Glutamato y calcio|Muerte neuronal.", "Edema|Citotóxico y vasogénico|Sube la presión.", "Isquemia|Hipotensión, hipoxia, presión alta|Más daño.", "Herniación|Desplazamiento del cerebro|Compresión del tronco."),
      q("C", "rtec-fpm-1", "fisiopatologia", 3, "¿Qué es la excitotoxicidad?", "El daño de las neuronas por exceso de glutamato, que hace entrar calcio y activa enzimas destructivas.",
        "+El daño por exceso de glutamato y calcio|Activa enzimas destructivas.",
        "-Un estado de euforia|Es un mecanismo de daño neuronal.",
        "-Una infección cerebral|Es un mecanismo de daño neuronal.",
        "-Una alergia|Es un daño por glutamato."),
    ]),

    "fp-sistemica": s("atls-tec guyton-tec", [
      cad("A", "Hipertensión endocraneana", "Lesión con masa o edema|Aumenta el volumen|Monro-Kellie.", "Compensación|Sale líquido y sangre venosa|Hasta un límite.", "Descompensación|La presión sube rápido|Cae la perfusión.", "Herniación|Uncus o amígdalas|Pupila dilatada.", "Cushing|Hipertensión, bradicardia, respiración irregular|Compresión del tronco."),
      q("B", "rtec-fps-1", "clinica", 2, "¿Qué indica la tríada de Cushing?", "Una hipertensión endocraneana grave con compresión del tronco cerebral, que es una emergencia.",
        "+Hipertensión endocraneana con compresión del tronco|Es una emergencia.",
        "-Una buena evolución|Indica gravedad.",
        "-Una hipoglucemia|No es lo que indica.",
        "-Una ansiedad|No es lo que indica."),
    ]),

    "anatomia-patologica": s("harrison-tec", [
      t("A", "Hematoma epidural: lente biconvexa que no cruza las suturas. Hematoma subdural: semiluna que cruza las suturas, agudo o crónico. Hemorragia subaracnoidea traumática. Contusiones y hematomas intraparenquimatosos. Lesión axonal difusa con microhemorragias. Fracturas lineales, deprimidas y de base de cráneo."),
      q("B", "rtec-ap-1", "diagnostico", 2, "¿Qué forma tiene el hematoma subdural en la tomografía?", "Forma de semiluna que se extiende sobre el hemisferio y cruza las suturas.",
        "+Forma de semiluna que cruza las suturas|Por las venas puente.",
        "-Lente biconvexa que no cruza las suturas|Es el epidural.",
        "-Forma de estrella|No es lo típico.",
        "-No se ve en la tomografía|Se ve bien en la tomografía."),
    ]),

    manifestaciones: s("atls-tec", [
      t("A", "Pérdida de conciencia, amnesia del evento, cefalea, vómitos, confusión, somnolencia, convulsiones, déficit focal, pupilas desiguales. Signos de fractura de base de cráneo: hematoma alrededor de los ojos (ojos de mapache), hematoma detrás de la oreja (signo de Battle), salida de líquido cefalorraquídeo por la nariz u oídos, sangre detrás del tímpano. Conmoción: síntomas transitorios sin lesión en la tomografía."),
      q("A", "rtec-man-1", "clinica", 1, "¿Qué es el signo de Battle?", "Un hematoma detrás de la oreja que sugiere fractura de base de cráneo.",
        "+Un hematoma detrás de la oreja|Sugiere fractura de base de cráneo.",
        "-Un hematoma en la rodilla|No tiene relación.",
        "-Una pupila pequeña|No es el signo de Battle.",
        "-Una herida en el mentón|No es el signo de Battle."),
    ]),

    semiologia: s("atls-tec", [
      t("A", "Escala de Glasgow con sus tres componentes, pupilas (tamaño, simetría y reacción), movimientos de los miembros, signos de fractura de base y de fractura abierta o deprimida, examen de la columna cervical, signos vitales, glucemia, búsqueda de intoxicación y de otras lesiones. Reevaluaciones frecuentes para detectar deterioro."),
      q("A", "rtec-sem-1", "clinica", 1, "¿Por qué se reevalúa el Glasgow con frecuencia?", "Para detectar un deterioro, como el de un hematoma que crece, y actuar rápido.",
        "+Para detectar un deterioro a tiempo|Como un hematoma que crece.",
        "-Para pasar el tiempo|No es el motivo.",
        "-No hace falta reevaluar|Es fundamental reevaluar.",
        "-Para elegir la dieta|No es el motivo."),
    ]),

    diagnostico: s("nice-tec pecarn-tec", [
      cad("A", "Ante un traumatismo de cráneo", "Primaria|Vía aérea, ventilación, circulación|Evitar hipoxia e hipotensión.", "Neurológico|Glasgow, pupilas, foco|Gravedad.", "Riesgo|Reglas de decisión|NICE, canadiense, PECARN.", "Tomografía|Si las reglas la indican|Lesiones quirúrgicas.", "Destino|Alta, observación, neurocirugía|Según los hallazgos."),
      q("B", "rtec-dx-1", "diagnostico", 2, "¿Para qué sirve la regla PECARN?", "Para decidir qué niños con traumatismo de cráneo leve necesitan tomografía y evitar radiación innecesaria.",
        "+Para decidir la tomografía en niños|Evita radiación innecesaria.",
        "-Para elegir el antibiótico|No es su función.",
        "-Para calcular líquidos|No es su función.",
        "-Para operar|No es su función."),
    ], ["Criterios de las reglas según la versión vigente."]),

    criterios: s("nice-tec", [
      t("A", "Las reglas de decisión indican tomografía, entre otros, ante Glasgow menor de 13 al inicio o menor de 15 a las dos horas, sospecha de fractura abierta o deprimida, signos de fractura de base, convulsión postraumática, déficit focal, más de un vómito, y en ciertos casos amnesia o mecanismo peligroso con pérdida de conciencia, edad avanzada o anticoagulación."),
      q("B", "rtec-cri-1", "diagnostico", 2, "¿Un vómito repetido después de un golpe en la cabeza indica tomografía?", "Sí: los vómitos repetidos son un criterio de las reglas de decisión.",
        "+Sí, es un criterio de las reglas|Sugiere lesión intracraneana.",
        "-No, nunca|Es un criterio.",
        "-Solo si tiene fiebre|No es el criterio.",
        "-Solo si es de noche|No es el criterio."),
    ], ["Umbrales exactos según la guía vigente."]),

    laboratorio: s("atls-tec", [
      t("A", "Glucemia capilar inmediata, hemograma, coagulación (sobre todo con anticoagulantes), ionograma con sodio, gases si hay compromiso respiratorio, alcoholemia y tóxicos según el contexto, grupo y factor ante cirugía. Control seriado del sodio con terapia hiperosmolar."),
      q("B", "rtec-lab-1", "diagnostico", 2, "¿Por qué medís la glucemia a un paciente confuso tras un golpe en la cabeza?", "Porque la hipoglucemia puede causar o agravar la confusión y empeora el daño cerebral.",
        "+La hipoglucemia confunde y empeora el daño|Es fácil de corregir.",
        "-No hace falta|Es fundamental.",
        "-Para ver si comió|No es el motivo.",
        "-Para calcular la dieta|No es el motivo."),
    ]),

    imagenes: s("nice-tec", [
      t("A", "La tomografía de cerebro sin contraste es el estudio de elección: detecta sangre, fracturas, edema y desviación de la línea media. Se agrega tomografía de columna cervical según las reglas. La resonancia detecta mejor la lesión axonal difusa en etapas posteriores. La radiografía de cráneo no se recomienda para decidir."),
      q("B", "rtec-img-1", "diagnostico", 2, "¿Qué estudio es de elección en el traumatismo de cráneo agudo?", "La tomografía de cerebro sin contraste.",
        "+La tomografía de cerebro sin contraste|Detecta sangre y fracturas rápido.",
        "-La radiografía de cráneo|No se recomienda para decidir.",
        "-La ecografía abdominal|No evalúa el cerebro.",
        "-El electrocardiograma|No evalúa el cerebro."),
    ]),

    diferenciales: s("harrison-tec", [
      t("A", "Ante un paciente confuso con un golpe: intoxicación por alcohol o drogas, hipoglucemia, estado posconvulsivo, ACV que causó la caída, síncope cardíaco, infecciones del sistema nervioso, encefalopatías metabólicas. Siempre preguntar qué pasó antes de la caída."),
      q("B", "rtec-dif-1", "diferencial", 2, "¿Por qué hay que preguntar qué pasó antes de la caída en un adulto mayor?", "Porque la caída puede deberse a un síncope, un ACV, una arritmia o una hipoglucemia que también hay que tratar.",
        "+Porque la causa de la caída también se trata|Síncope, ACV, arritmia o hipoglucemia.",
        "-No importa|Importa mucho.",
        "-Para completar el formulario|Tiene un motivo clínico.",
        "-Porque siempre es por tropezar|Puede haber una causa médica."),
    ]),

    "tto-no-farmacologico": s("atls-tec", [
      t("A", "Oxígeno y ventilación adecuada, intubación con Glasgow de 8 o menos o vía aérea comprometida, evitar la hipotensión con reposición, cabecera elevada a 30 grados con cuello alineado, normotermia, normoglucemia, sedación y analgesia, evitar la hiperventilación prolongada (solo transitoria ante herniación), cirugía para evacuar hematomas o descomprimir, monitoreo de la presión intracraneana en casos graves."),
      q("A", "rtec-tnf-1", "terapeutica", 1, "¿En qué posición se coloca a un paciente con hipertensión endocraneana?", "Con la cabecera elevada a 30 grados y el cuello alineado, para facilitar el drenaje venoso.",
        "+Cabecera a 30 grados con cuello alineado|Facilita el drenaje venoso.",
        "-Cabeza más baja que los pies|Aumenta la presión.",
        "-Cuello muy flexionado|Dificulta el drenaje venoso.",
        "-Boca abajo|No es la indicación."),
    ]),

    "tto-farmacologico": s("atls-tec harrison-tec", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Hipertensión endocraneana o herniación|Terapia hiperosmolar|Puente a la cirugía",
        "Hipotensión|Cristaloides isotónicos|Evitar soluciones hipotónicas",
        "Sangrado en trauma con riesgo|Ácido tranexámico temprano|Según la guía",
        "Convulsiones tempranas|Antiepilépticos como levetiracetam|Profilaxis en casos graves",
        "Anticoagulados con sangrado|Revertir la anticoagulación|Según el fármaco",
      ]),
      far("A", "terapia-hiperosmolar"),
      far("B", "cristaloides"),
      far("B", "acido-tranexamico"),
      far("C", "levetiracetam"),
      q("A", "rtec-tf-1", "terapeutica", 1, "¿Qué hacés con un paciente anticoagulado que tiene un hematoma intracraneano?", "Revierto la anticoagulación lo antes posible según el fármaco que toma.",
        "+Revierto la anticoagulación según el fármaco|Lo antes posible.",
        "-Aumento la dosis del anticoagulante|Empeora el sangrado.",
        "-No hago nada|Hay que revertir.",
        "-Le doy aspirina|Empeora el sangrado."),
      q("B", "rtec-tf-2", "terapeutica", 2, "¿Por qué se evitan las soluciones hipotónicas en el traumatismo de cráneo?", "Porque bajan el sodio y aumentan el edema cerebral.",
        "+Bajan el sodio y aumentan el edema|Empeoran la presión intracraneana.",
        "-Porque son caras|No es el motivo.",
        "-Porque suben la glucemia siempre|No es el motivo principal.",
        "-No se evitan|Deben evitarse."),
      q("C", "rtec-tf-3", "terapeutica", 3, "¿Por qué la hiperventilación solo se usa de forma transitoria?", "Porque baja el dióxido de carbono y contrae los vasos cerebrales, lo que reduce la presión pero puede producir isquemia.",
        "+Porque la vasoconstricción puede producir isquemia|Solo sirve como puente.",
        "-Porque aumenta la presión|La baja de forma transitoria.",
        "-Porque es muy cómoda|No es el motivo.",
        "-Se usa siempre de forma prolongada|Debe ser transitoria."),
    ], ["Dosis, metas y reversión de anticoagulantes según la guía vigente."]),

    mecanismos: s("harrison-tec", [
      t("A", "Terapia hiperosmolar: saca agua del cerebro por gradiente osmótico. Hiperventilación: vasoconstricción por baja del dióxido de carbono. Sedación: reduce el consumo de oxígeno y la presión. Levetiracetam: se une a la proteína de las vesículas sinápticas y reduce las descargas. Ácido tranexámico: inhibe la fibrinólisis. Reversores: vitamina K y complejo protrombínico para la warfarina, antídotos específicos para los anticoagulantes directos."),
      q("B", "rtec-mec-1", "terapeutica", 2, "¿Cómo baja la presión intracraneana la solución salina hipertónica?", "Sacando agua del tejido cerebral hacia los vasos por gradiente osmótico.",
        "+Saca agua del cerebro por gradiente osmótico|Reduce el edema.",
        "-Agregando agua al cerebro|Hace lo contrario.",
        "-Contrayendo el cráneo|No es el mecanismo.",
        "-Matando bacterias|No es un antibiótico."),
    ]),

    indicaciones: s("atls-tec", [
      t("A", "Intubación: Glasgow de 8 o menos, vía aérea comprometida, hipoxia refractaria. Tomografía: según reglas. Neurocirugía: hematoma epidural o subdural con efecto de masa, fractura deprimida, lesiones penetrantes, hipertensión endocraneana refractaria. Internación: tomografía anormal, Glasgow menor de 15, alarmas, falta de acompañante."),
      q("A", "rtec-ind-1", "terapeutica", 1, "¿Qué lesión de la tomografía suele requerir cirugía urgente?", "Un hematoma epidural o subdural con efecto de masa.",
        "+Un hematoma con efecto de masa|Requiere evacuación.",
        "-Una tomografía normal|No requiere cirugía.",
        "-Un chichón del cuero cabelludo|No requiere cirugía.",
        "-Un resfrío|No tiene relación."),
    ]),

    adversos: s("harrison-tec", [
      t("A", "Manitol: hipovolemia, hipotensión, lesión renal. Solución hipertónica: hipernatremia, sobrecarga. Sedantes: hipotensión y depresión respiratoria. Levetiracetam: somnolencia, irritabilidad. Ácido tranexámico: trombosis rara. Hiperventilación prolongada: isquemia cerebral. Tomografías repetidas en niños: radiación acumulada."),
      q("B", "rtec-adv-1", "terapeutica", 2, "¿Por qué se cuidan las tomografías en los niños?", "Porque son más sensibles a la radiación y tienen más años de vida para desarrollar efectos.",
        "+Son más sensibles a la radiación|Por eso se usan reglas como PECARN.",
        "-Porque no se ven bien los huesos|No es el motivo.",
        "-Porque son caras solamente|No es el motivo principal.",
        "-No hay que cuidarlas|Hay que cuidarlas."),
    ]),

    "comp-agudas": s("atls-tec", [
      t("A", "Hematomas que crecen, herniación, convulsiones, hipertensión endocraneana, aspiración, neumonía, hipoxia, hipotensión, alteraciones del sodio (síndrome de secreción inadecuada, diabetes insípida, pérdida cerebral de sal), coagulopatía, fístula de líquido cefalorraquídeo con meningitis, lesiones cervicales asociadas."),
      q("C", "rtec-ca-1", "clinica", 3, "Un paciente con traumatismo de cráneo orina mucho y tiene el sodio alto. ¿Qué pensás?", "Una diabetes insípida central por lesión del eje hipotálamo-hipófisis.",
        "+Una diabetes insípida central|Por lesión del hipotálamo o la hipófisis.",
        "-Una diabetes mellitus tipo 2|No explica el cuadro.",
        "-Una infección urinaria siempre|No explica el sodio alto.",
        "-Una deshidratación por calor|No es lo más probable en ese contexto."),
    ]),

    "comp-cronicas": s("harrison-tec", [
      t("A", "Síndrome posconmocional con cefalea, mareos, problemas de concentración e irritabilidad; deterioro cognitivo; epilepsia postraumática; trastornos del ánimo y del sueño; hematoma subdural crónico en adultos mayores semanas después; discapacidad motora; encefalopatía traumática crónica tras traumatismos repetidos en deportistas."),
      q("B", "rtec-cc-1", "clinica", 2, "Un adulto mayor que se golpeó hace tres semanas está más confuso y con debilidad leve. ¿Qué pensás?", "Un hematoma subdural crónico, que se busca con tomografía.",
        "+Un hematoma subdural crónico|Se busca con tomografía.",
        "-Algo normal de la edad|Es un cambio que debe estudiarse.",
        "-Una gripe|No explica la debilidad focal.",
        "-Una alergia|No explica el cuadro."),
    ]),

    pronostico: s("harrison-tec", [
      t("A", "La mayoría de los traumatismos leves se recuperan por completo, aunque algunos tienen síntomas posconmocionales prolongados. El pronóstico del grave depende del Glasgow inicial, de la reactividad pupilar, de la edad, de las lesiones en la tomografía y de los episodios de hipoxia e hipotensión. La rehabilitación temprana mejora la función."),
      q("A", "rtec-pro-1", "clinica", 1, "¿Qué factores empeoran el pronóstico del traumatismo de cráneo grave?", "El Glasgow bajo, las pupilas que no reaccionan, la edad avanzada y la hipoxia o hipotensión.",
        "+Glasgow bajo, pupilas arreactivas y edad|Y la hipoxia o hipotensión.",
        "-El color de ojos|No influye en el pronóstico.",
        "-La estatura|No influye en el pronóstico.",
        "-La ropa que llevaba|No influye en el pronóstico."),
    ]),

    prevencion: s("oms-tec sap-tec", [
      t("A", "Uso de casco en motos y bicicletas, cinturón de seguridad, sillitas para niños en el auto, control del alcohol al volante, prevención de caídas en adultos mayores (revisar fármacos, visión, hogar), protecciones en ventanas y escaleras para niños, prevención del maltrato y del síndrome del bebé sacudido, protocolos de conmoción en el deporte."),
      q("A", "rtec-pre-1", "integracion", 1, "¿Qué medida reduce mucho las muertes por traumatismo de cráneo en motociclistas?", "El uso correcto del casco, que reduce mucho las muertes y la discapacidad.",
        "+El uso correcto del casco|Reduce mucho las muertes.",
        "-Andar más rápido|Aumenta el riesgo.",
        "-Llevar anteojos de sol|No protege el cráneo.",
        "-Nada|El casco es muy eficaz."),
    ]),

    seguimiento: s("nice-tec", [
      t("A", "Observación con reevaluaciones neurológicas en las primeras horas, alta con un adulto responsable y signos de alarma por escrito, retorno gradual a la escuela, el trabajo y el deporte, control de síntomas posconmocionales, rehabilitación cognitiva y motora en los moderados y graves, atención de la salud mental."),
      q("B", "rtec-seg-1", "terapeutica", 2, "¿Cuándo vuelve un deportista con conmoción a competir?", "Con un retorno gradual, por etapas, solo cuando no tiene síntomas y con aval médico.",
        "+Retorno gradual sin síntomas y con aval médico|Se avanza por etapas.",
        "-En el mismo partido|Aumenta el riesgo de lesión grave.",
        "-Al día siguiente sin evaluación|No es seguro sin evaluación.",
        "-Nunca más|Puede volver con un retorno gradual."),
    ]),

    comunitaria: s("oms-tec", [
      t("A", "Los siniestros viales son la principal causa de traumatismo de cráneo grave en jóvenes. Las leyes de casco obligatorio, cinturón, alcohol cero al volante y control de velocidad reducen las muertes. Los sistemas de emergencias y el traslado rápido a centros con neurocirugía mejoran el pronóstico. La rehabilitación y el apoyo a las familias son necesidades frecuentemente no cubiertas."),
      q("A", "rtec-com-1", "integracion", 1, "¿Qué política pública reduce los traumatismos de cráneo graves?", "El casco obligatorio, el cinturón y el control del alcohol y la velocidad al volante.",
        "+Casco, cinturón, alcohol y velocidad controlados|Reducen las muertes.",
        "-Eliminar los controles de tránsito|Aumenta los siniestros.",
        "-Permitir el alcohol al volante|Aumenta los siniestros.",
        "-Nada|Hay medidas eficaces."),
    ]),

    integracion: s("atls-tec harrison-tec", [
      tab("A", "Traumatismo de cráneo en otras áreas", "Área|Qué hay que saber", [
        "Trauma|Evaluación primaria y columna cervical",
        "Toxicología|Alcohol que enmascara lesiones",
        "Hematología|Anticoagulantes y reversión",
        "Endocrinología|Diabetes insípida y alteraciones del sodio",
        "Pediatría|PECARN y maltrato",
      ]),
      q("B", "rtec-int-1", "integracion", 2, "¿Por qué no se atribuye la confusión al alcohol en un paciente con golpe en la cabeza?", "Porque el alcohol puede enmascarar un hematoma; si no mejora como se espera, se pide tomografía.",
        "+Porque el alcohol puede enmascarar un hematoma|Se pide tomografía si no mejora.",
        "-Porque el alcohol protege el cerebro|No lo protege.",
        "-Siempre es el alcohol|Puede haber un hematoma oculto.",
        "-No importa|Importa mucho."),
    ]),

    casos: s("atls-tec nice-tec pecarn-tec", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Mariano, 22 años, motociclista sin casco, Glasgow 7, pupila derecha dilatada. ¿Qué hacés?", "Intubo protegiendo la columna, oxigeno y evito la hipotensión, elevo la cabecera, doy terapia hiperosmolar, tomografía urgente y neurocirugía por probable hematoma con herniación."),
      trib("B", "Caso 2 (ficticio). Haydée, 80 años, anticoagulada, se golpeó la cabeza al caerse y está bien. ¿Qué hacés?", "Pido tomografía por la anticoagulación aunque esté bien, pregunto por la causa de la caída, considero observación y reviso la anticoagulación."),
      trib("C", "Caso 3 (ficticio). Lucía, 3 años, se cayó de la cama, lloró enseguida, está jugando y sin signos de alarma. ¿Qué hacés?", "Aplico la regla PECARN: si es de bajo riesgo, no pido tomografía, la observo, explico los signos de alarma por escrito y evalúo que el relato coincida con la lesión."),
    ]),

    preguntas: s("guyton-tec harrison-tec", [
      trib("B", "¿Por qué el intervalo lúcido del hematoma epidural es peligroso?", "Porque el paciente parece bien y puede ser dado de alta antes del deterioro."),
      trib("B", "¿Por qué la hipoxia empeora el daño cerebral?", "Porque el cerebro dañado necesita oxígeno y su falta agrava la isquemia."),
      trib("C", "¿Por qué la pupila se dilata del mismo lado en la herniación del uncus?", "Porque se comprime el tercer par craneal, que lleva las fibras que contraen la pupila."),
      trib("C", "¿Qué dice la doctrina de Monro-Kellie?", "Que en el cráneo rígido el aumento de un componente debe compensarse con la disminución de otro."),
    ]),

    bibliografia: s("atls-tec nice-tec pecarn-tec sap-tec latarjet-tec guyton-tec harrison-tec oms-tec", [
      t("A", "El contenido sigue el curso de soporte vital avanzado en trauma, la guía de NICE sobre traumatismo de cráneo, la regla PECARN, las recomendaciones de la Sociedad Argentina de Pediatría y de la OMS, y los tratados de anatomía, fisiología y medicina interna. Las reglas y dosis se cotejan con la edición vigente."),
    ]),
  },
};
