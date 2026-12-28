import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de EPOC. Grupos GOLD, metas de oxígeno, dosis y criterios de oxigenoterapia crónica en "verificar".
 */

export const FARMACOS_EPOC: Record<string, Farmaco> = {
  lama: {
    id: "lama",
    nombre: "Antimuscarínicos de acción prolongada (tiotropio, umeclidinio, glicopirronio)",
    grupo: "Broncodilatadores: antagonistas muscarínicos de acción prolongada",
    diana: "Receptores muscarínicos M3 del músculo liso bronquial y de las glándulas submucosas.",
    mecanismo: "Bloquean la acetilcolina liberada por el nervio vago sobre los receptores M3, que es el principal determinante del tono broncoconstrictor en la EPOC. Se disocian lentamente del receptor, lo que permite una dosis al día. Por vía inhalada tienen poca absorción sistémica.",
    efectos: "Broncodilatación sostenida, menos hiperinsuflación y disnea, mejor tolerancia al ejercicio y menos exacerbaciones.",
    indicaciones: "Tratamiento de mantenimiento de la EPOC, solos o combinados con un agonista beta 2 de acción prolongada; asma grave como agregado en el escalón alto.",
    contraindicaciones: "Hipersensibilidad. Precaución en glaucoma de ángulo estrecho y en retención urinaria por hiperplasia prostática.",
    adversos: "Boca seca, que es el más frecuente; retención urinaria, constipación, visión borrosa si el polvo toca los ojos, taquicardia ocasional.",
    interacciones: "Otros anticolinérgicos (antihistamínicos de primera generación, antidepresivos tricíclicos, antiespasmódicos) suman efectos anticolinérgicos.",
    eleccion: "Se eligen como base del mantenimiento porque el tono vagal es el componente reversible principal de la obstrucción en la EPOC; reducen las exacerbaciones más que los agonistas beta 2 solos.",
    fuentes: ["goodman-epoc", "gold-epoc"],
    verificar: ["Combinaciones y dispositivos recomendados según GOLD vigente."],
  },
  vareniclina: {
    id: "vareniclina",
    nombre: "Vareniclina",
    grupo: "Tratamiento de la dependencia al tabaco: agonista parcial nicotínico",
    diana: "Receptor nicotínico de acetilcolina alfa 4 beta 2 del área tegmental ventral.",
    mecanismo: "Es un agonista parcial: estimula en parte el receptor nicotínico y libera algo de dopamina en el circuito de recompensa, lo que alivia la abstinencia y el deseo de fumar. Al mismo tiempo ocupa el receptor y bloquea a la nicotina, por lo que fumar da menos placer.",
    efectos: "Duplica o más la probabilidad de dejar de fumar frente al placebo, y es de los tratamientos farmacológicos más eficaces para la cesación.",
    indicaciones: "Cesación tabáquica en adultos que quieren dejar de fumar, junto con consejo y apoyo conductual. Es la medida que más cambia la evolución de la EPOC.",
    contraindicaciones: "Hipersensibilidad. Precaución en enfermedad psiquiátrica grave no controlada, epilepsia, insuficiencia renal grave (ajuste de dosis), embarazo.",
    adversos: "Náuseas, que son las más frecuentes; sueños vívidos, insomnio, cefalea. Se vigilan cambios del ánimo o de la conducta.",
    interacciones: "Pocas interacciones farmacológicas. Al dejar de fumar, sube el nivel de fármacos que el humo inducía, como la teofilina, la clozapina y la warfarina.",
    eleccion: "Se elige por su eficacia; también son opciones el reemplazo con nicotina y el bupropión. Se fija una fecha para dejar de fumar dentro de las primeras semanas del tratamiento.",
    fuentes: ["msal-epoc", "goodman-epoc"],
    verificar: ["Esquema de titulación, duración y disponibilidad según la guía nacional vigente."],
  },
};

export const EPOC_ORAL: PreguntaOral[] = [
  oral("repo-or-def", 1, "definicion", "¿Qué es la EPOC y cómo se diagnostica?",
    "Es una enfermedad pulmonar heterogénea con síntomas respiratorios crónicos, como disnea, tos y expectoración, por alteraciones de la vía aérea, que es la bronquitis y la bronquiolitis, o de los alvéolos, que es el enfisema, y que produce una obstrucción persistente y en general progresiva. La causa principal es el tabaco. El diagnóstico se confirma con espirometría: una relación VEF1 sobre CVF menor de 0,7 después del broncodilatador.",
    "repo-or-fp",
    "Síntomas crónicos con obstrucción persistente|obstruccion persistente;cronicos|¿Qué la define?|Síntomas respiratorios crónicos con obstrucción persistente y progresiva.",
    "Vía aérea y enfisema|enfisema;bronquiolitis|¿Qué estructuras afecta?|La vía aérea, con bronquitis y bronquiolitis, y los alvéolos, con enfisema.",
    "Espirometría posbroncodilatador menor de 0,7|espirometria;0,7|¿Cómo se confirma?|Con espirometría: VEF1 sobre CVF menor de 0,7 después del broncodilatador."),
  oral("repo-or-fp", 2, "fp-molecular", "¿Cómo produce el tabaco la EPOC?",
    "El humo activa macrófagos y neutrófilos en la vía aérea, que liberan proteasas como la elastasa y las metaloproteinasas, y genera estrés oxidativo. Las proteasas superan a las antiproteasas, como la alfa 1 antitripsina, y destruyen las paredes alveolares, que es el enfisema. En la vía aérea pequeña hay inflamación, fibrosis y moco que la estrechan. Al perderse la tracción elástica, la vía aérea colapsa en la espiración y el aire queda atrapado.",
    "repo-or-exa",
    "Macrófagos y neutrófilos con proteasas|proteasas;neutrofilos|¿Qué células y enzimas intervienen?|Macrófagos y neutrófilos que liberan elastasa y metaloproteinasas.",
    "Desequilibrio con la alfa 1 antitripsina|antiproteasas;alfa 1 antitripsina|¿Qué equilibrio se rompe?|Las proteasas superan a las antiproteasas como la alfa 1 antitripsina.",
    "Pérdida de tracción elástica y atrapamiento|traccion elastica;atrapado|¿Por qué queda atrapado el aire?|Se pierde la tracción elástica y la vía aérea colapsa en la espiración."),
  oral("repo-or-exa", 1, "comp-agudas", "¿Cómo trata una exacerbación de EPOC?",
    "Aumento los broncodilatadores de acción corta, salbutamol con o sin ipratropio. Doy un corticoide sistémico en un curso corto. Indico antibiótico si aumenta la purulencia del esputo con más disnea o más volumen, o si necesita ventilación. Doy oxígeno controlado con una meta de saturación más baja que en otros pacientes, por el riesgo de hipercapnia, y controlo con gasometría. Si hay acidosis respiratoria, uso ventilación no invasiva.",
    "repo-or-o2",
    "Broncodilatadores de acción corta|salbutamol;ipratropio|¿Qué broncodilatador?|Salbutamol con o sin ipratropio, de acción corta.",
    "Corticoide sistémico en curso corto|corticoide sistemico|¿Qué antiinflamatorio?|Un corticoide sistémico en un curso corto.",
    "Antibiótico si el esputo es purulento|antibiotico;purulencia|¿Cuándo das antibiótico?|Si aumenta la purulencia del esputo con más disnea o volumen.",
    "Oxígeno controlado y ventilación no invasiva|oxigeno controlado;ventilacion no invasiva|¿Cómo manejás la falla respiratoria?|Oxígeno controlado y ventilación no invasiva si hay acidosis."),
  oral("repo-or-o2", 3, "fp-sistemica", "¿Por qué el oxígeno en exceso puede empeorar a un paciente con EPOC hipercápnico?",
    "Porque sube la PaCO2 por varios mecanismos. El oxígeno libera la vasoconstricción pulmonar hipóxica y aumenta el flujo a zonas mal ventiladas, empeorando la relación ventilación perfusión. Además, por el efecto Haldane, la hemoglobina oxigenada transporta menos CO2. En menor medida baja el estímulo hipóxico. Por eso se busca una saturación moderada y no la máxima.",
    null,
    "Se libera la vasoconstricción hipóxica|vasoconstriccion pulmonar hipoxica|¿Qué pasa en la circulación pulmonar?|Se libera la vasoconstricción hipóxica y llega sangre a zonas mal ventiladas.",
    "Efecto Haldane|haldane|¿Qué pasa con el transporte de CO2?|Por el efecto Haldane la hemoglobina oxigenada transporta menos CO2.",
    "Meta de saturación moderada|saturacion moderada|¿Qué meta usás?|Una saturación moderada, no la máxima, controlada con gasometría."),
  oral("repo-or-tto", 2, "tto-farmacologico", "¿Cómo plantea el tratamiento estable de la EPOC?",
    "Lo más importante es dejar de fumar, que es lo que cambia la evolución. Indico vacunas, actividad física y rehabilitación respiratoria. Como fármacos, broncodilatadores de acción prolongada: un antimuscarínico o un agonista beta 2, o los dos juntos si hay muchos síntomas o exacerbaciones. Agrego corticoide inhalado solo si hay exacerbaciones frecuentes con eosinófilos altos, porque aumenta las neumonías. Oxígeno crónico si hay hipoxemia grave en reposo.",
    null,
    "Dejar de fumar|dejar de fumar|¿Qué es lo más importante?|Dejar de fumar, que cambia la evolución.",
    "Broncodilatadores de acción prolongada|antimuscarinico;accion prolongada|¿Qué fármacos de base?|Broncodilatadores de acción prolongada, antimuscarínico, beta 2 o ambos.",
    "Corticoide inhalado si hay eosinófilos y exacerbaciones|eosinofilos;neumonias|¿Cuándo corticoide inhalado?|Con exacerbaciones frecuentes y eosinófilos altos, por el riesgo de neumonía.",
    "Oxígeno crónico en hipoxemia grave|oxigeno cronico;hipoxemia|¿Cuándo oxígeno domiciliario?|Si hay hipoxemia grave en reposo."),
  oral("repo-or-asma", 2, "diferenciales", "¿Cómo diferencia la EPOC del asma?",
    "La EPOC empieza después de los 40 años en un fumador o expuesto a humo de biomasa, con síntomas progresivos y obstrucción que no se normaliza con el broncodilatador. El asma suele empezar en la infancia o la juventud, con atopia, síntomas variables y obstrucción reversible. Pueden coexistir; en ese caso se trata como asma, con corticoide inhalado.",
    null,
    "EPOC: fumador mayor de 40 con obstrucción persistente|fumador;40;persistente|¿Cómo es la EPOC?|Fumador o expuesto, mayor de 40, con obstrucción que no se normaliza.",
    "Asma: joven, atópico, reversible|atopia;reversible|¿Y el asma?|Comienzo temprano, atopia, síntomas variables y obstrucción reversible.",
    "Si coexisten, corticoide inhalado|coexistir;corticoide inhalado|¿Y si tiene las dos?|Se trata como asma, con corticoide inhalado."),
  oral("repo-or-cor", 3, "comp-cronicas", "¿Qué es el cor pulmonale en la EPOC?",
    "Es la falla del ventrículo derecho por hipertensión pulmonar secundaria a la enfermedad pulmonar. La hipoxemia crónica produce vasoconstricción pulmonar y remodelado de las arteriolas, y el enfisema destruye el lecho capilar. El ventrículo derecho se hipertrofia y luego falla, con edemas, hepatomegalia e ingurgitación yugular. La oxigenoterapia crónica en los hipoxémicos frena esa progresión y mejora la supervivencia.",
    null,
    "Falla del ventrículo derecho por hipertensión pulmonar|ventriculo derecho;hipertension pulmonar|¿Qué es el cor pulmonale?|La falla del ventrículo derecho por hipertensión pulmonar.",
    "Vasoconstricción por hipoxemia crónica|vasoconstriccion;hipoxemia cronica|¿Cuál es el mecanismo?|La hipoxemia crónica produce vasoconstricción y remodelado arteriolar.",
    "Oxigenoterapia crónica mejora la supervivencia|oxigenoterapia cronica;supervivencia|¿Qué lo frena?|La oxigenoterapia crónica en hipoxémicos mejora la supervivencia."),
];

export const EPOC_EXPEDIENTE: ExpedienteManual = {
  id: "epoc",
  campaign: "epoc",
  resumen:
    "Obstrucción persistente y progresiva del flujo aéreo, sobre todo por tabaco, con bronquitis, enfermedad de la vía aérea pequeña y enfisema. Se confirma con espirometría posbroncodilatador. Dejar de fumar es lo que cambia la evolución. Se trata con broncodilatadores de acción prolongada y rehabilitación. En las exacerbaciones, el oxígeno es controlado por el riesgo de hipercapnia.",
  relacionados: ["asma", "nac", "ic", "onco", "coronaria"],
  oral: EPOC_ORAL,
  secciones: {
    definicion: s("gold-epoc harrison-epoc", [
      t("A", "La enfermedad pulmonar obstructiva crónica es una enfermedad heterogénea caracterizada por síntomas respiratorios crónicos (disnea, tos, expectoración, exacerbaciones) por alteraciones de la vía aérea (bronquitis, bronquiolitis) o de los alvéolos (enfisema), que causan una obstrucción del flujo aéreo persistente y a menudo progresiva. Es prevenible y tratable."),
      q("A", "repo-def-1", "conocimiento", 1, "¿Qué rasgo de la obstrucción caracteriza a la EPOC?", "Es persistente: no se normaliza con el broncodilatador, y suele progresar.",
        "+Es persistente y no se normaliza con broncodilatador|Es el rasgo que la define en la espirometría.",
        "-Es totalmente reversible|Eso es más propio del asma.",
        "-Solo aparece durante el ejercicio|La obstrucción está también en reposo.",
        "-Se localiza en la laringe|Es de la vía aérea inferior."),
    ]),

    clasificacion: s("gold-epoc", [
      tab("A", "Gravedad de la obstrucción (VEF1 posbroncodilatador, orientativo)", "Grado|VEF1 respecto del predicho", [
        "1 leve|Normal o casi normal",
        "2 moderada|Moderadamente reducido",
        "3 grave|Muy reducido",
        "4 muy grave|Extremadamente reducido",
      ], "Además se clasifica por síntomas y por exacerbaciones del último año para elegir el tratamiento."),
      q("B", "repo-cla-1", "clinica", 2, "¿Qué dos datos, además de la espirometría, guían el tratamiento inicial de la EPOC?", "La carga de síntomas (disnea, cuestionarios) y las exacerbaciones del último año, sobre todo las que requirieron internación.",
        "+Los síntomas y las exacerbaciones del último año|Definen el grupo de tratamiento.",
        "-La edad y el peso solamente|No definen el grupo de tratamiento.",
        "-El color del esputo en la consulta|No define el tratamiento de base.",
        "-La radiografía de tórax|No define el tratamiento de base."),
    ], ["Puntos de corte de VEF1 y grupos de tratamiento según GOLD vigente."]),

    epidemiologia: s("gold-epoc harrison-epoc", [
      t("A", "Es una de las principales causas de muerte en el mundo y de discapacidad. Está muy subdiagnosticada: muchos pacientes atribuyen la disnea a la edad o al cigarrillo. Su frecuencia aumenta con la edad y con el consumo acumulado de tabaco. En zonas rurales, la exposición al humo de leña y biomasa en espacios cerrados es una causa importante, sobre todo en mujeres."),
      q("A", "repo-epi-1", "integracion", 1, "¿Por qué la EPOC está subdiagnosticada?", "Porque los síntomas se atribuyen a la edad o al cigarrillo y no se hace espirometría a los fumadores con síntomas.",
        "+Porque los síntomas se naturalizan y no se pide espirometría|Hay que buscarla en fumadores con síntomas.",
        "-Porque es una enfermedad rarísima|Es muy frecuente en el mundo.",
        "-Porque no existe un estudio para diagnosticarla|La espirometría la confirma.",
        "-Porque solo afecta a menores de 20 años|Afecta sobre todo a mayores de 40."),
    ]),

    etiologia: s("gold-epoc robbins-epoc", [
      t("A", "La causa principal es el tabaquismo. Otras: humo de biomasa (leña, carbón) en ambientes cerrados, exposición laboral a polvos y gases, contaminación ambiental, infecciones respiratorias graves en la infancia, desarrollo pulmonar incompleto (prematurez, bajo peso al nacer), asma crónica y déficit de alfa 1 antitripsina, que da enfisema precoz panacinar en las bases."),
      q("B", "repo-eti-1", "diagnostico", 2, "Un hombre de 38 años, poco fumador, tiene enfisema en las bases pulmonares. ¿Qué estudiás?", "Un déficit de alfa 1 antitripsina, que causa enfisema precoz panacinar de predominio basal.",
        "+Un déficit de alfa 1 antitripsina|Da enfisema precoz de las bases.",
        "-Una tuberculosis antigua|No es el patrón típico.",
        "-Un asma alérgica|No explica el enfisema basal precoz.",
        "-Nada, es normal a esa edad|No es esperable a los 38 años."),
    ]),

    factores: s("gold-epoc harrison-epoc", [
      t("A", "Consumo acumulado de tabaco (paquetes por año), tabaquismo pasivo, humo de biomasa, exposición laboral, edad, factores genéticos (alfa 1 antitripsina), infecciones respiratorias en la infancia, bajo nivel socioeconómico, hiperreactividad bronquial y asma. No todos los fumadores desarrollan EPOC: la susceptibilidad individual importa."),
      q("A", "repo-fac-1", "conocimiento", 1, "¿Qué exposición no tabáquica es una causa frecuente de EPOC en zonas rurales?", "El humo de biomasa (leña, carbón) en espacios cerrados, sobre todo en mujeres que cocinan.",
        "+El humo de biomasa en espacios cerrados|Afecta sobre todo a mujeres que cocinan con leña.",
        "-El consumo de lácteos|No es un factor de riesgo.",
        "-El ejercicio al aire libre|No es un factor de riesgo.",
        "-El agua de pozo|No es un factor respiratorio."),
    ]),

    anatomia: s("guyton-epoc robbins-epoc", [
      t("A", "La vía aérea pequeña (bronquiolos de menos de 2 mm, sin cartílago) es el sitio principal de la obstrucción en la EPOC: se mantiene abierta por la tracción de los tabiques alveolares que la rodean. El acino es la unidad distal al bronquiolo terminal: bronquiolo respiratorio, conductos y sacos alveolares. El enfisema centroacinar (tabaco) afecta la parte central del acino en los lóbulos superiores; el panacinar (alfa 1 antitripsina), todo el acino en las bases."),
      corr("B", "Tabiques alveolares", "Traccionan desde afuera y mantienen abiertos los bronquiolos sin cartílago", "Destrucción por enfisema", "Los bronquiolos colapsan en la espiración: atrapamiento aéreo e hiperinsuflación"),
      q("B", "repo-ana-1", "integracion", 2, "¿Qué tipo de enfisema produce el tabaco y dónde predomina?", "El centroacinar, que predomina en los lóbulos superiores.",
        "+Centroacinar, en los lóbulos superiores|Es el patrón típico del fumador.",
        "-Panacinar en las bases|Es más propio del déficit de alfa 1 antitripsina.",
        "-Paraseptal exclusivo de las bases|No es el patrón típico del tabaco.",
        "-No produce enfisema|El tabaco es la causa principal."),
    ]),

    histologia: s("robbins-epoc", [
      t("A", "Bronquitis crónica: hiperplasia de glándulas submucosas (índice de Reid aumentado) y de células caliciformes, metaplasia escamosa, inflamación con neutrófilos y linfocitos CD8. Vía aérea pequeña: fibrosis peribronquiolar, tapones de moco. Enfisema: destrucción de las paredes alveolares sin fibrosis importante, con espacios aéreos agrandados y pérdida del lecho capilar."),
      q("C", "repo-his-1", "fisiopatologia", 3, "¿Por qué el enfisema reduce la difusión del monóxido de carbono?", "Porque destruye las paredes alveolares y con ellas la superficie y el lecho capilar disponibles para el intercambio.",
        "+Porque destruye superficie alveolar y lecho capilar|Hay menos área para el intercambio.",
        "-Porque engrosa la membrana con fibrosis|Eso es más propio de la fibrosis pulmonar.",
        "-Porque aumenta la hemoglobina|La policitemia no reduce la difusión.",
        "-No la reduce|Es un hallazgo típico del enfisema."),
    ]),

    fisiologia: s("guyton-epoc", [
      t("A", "En la espiración la presión alrededor de la vía aérea aumenta; en la EPOC, con menos tracción elástica y la pared engrosada, la vía aérea se cierra antes y el aire queda atrapado. Esto produce hiperinsuflación: el diafragma queda aplanado y en desventaja mecánica, y aumenta el trabajo respiratorio. La relación ventilación perfusión alterada produce hipoxemia, y en la enfermedad avanzada hipercapnia."),
      q("B", "repo-fis-1", "fisiopatologia", 2, "¿Por qué el paciente con EPOC se fatiga más con la taquipnea del ejercicio?", "Porque al acortarse la espiración no alcanza a vaciar el pulmón, aumenta la hiperinsuflación dinámica y el diafragma trabaja en peor posición.",
        "+Por la hiperinsuflación dinámica al acortarse la espiración|El diafragma queda en desventaja.",
        "-Porque el ejercicio dilata los alvéolos y mejora todo|El ejercicio empeora el atrapamiento.",
        "-Porque baja la producción de CO2|Aumenta con el ejercicio.",
        "-No se fatiga más|La disnea de esfuerzo es su síntoma principal."),
    ]),

    bioquimica: s("robbins-epoc guyton-epoc", [
      t("A", "La alfa 1 antitripsina, producida en el hígado, es la principal inhibidora de la elastasa de los neutrófilos en el pulmón. El humo oxida e inactiva la alfa 1 antitripsina y aumenta los neutrófilos, desequilibrando la balanza. En la hipercapnia crónica, el riñón retiene bicarbonato para compensar la acidosis respiratoria."),
      q("B", "repo-bio-1", "diagnostico", 2, "Un paciente con EPOC tiene PaCO2 alta, pH casi normal y bicarbonato alto. ¿Qué interpretás?", "Acidosis respiratoria crónica compensada por el riñón, que retuvo bicarbonato.",
        "+Acidosis respiratoria crónica compensada|El riñón retuvo bicarbonato.",
        "-Acidosis metabólica pura|El bicarbonato está alto, no bajo.",
        "-Alcalosis respiratoria aguda|La PaCO2 está alta.",
        "-Gasometría normal|La PaCO2 está alta."),
    ]),

    "fp-molecular": s("robbins-epoc", [
      cad("A", "Del humo al enfisema", "Exposición|El humo irrita la vía aérea|Activa el epitelio y los macrófagos.", "Inflamación|Llegan neutrófilos y linfocitos CD8|Liberan mediadores.", "Proteasas|Elastasa y metaloproteinasas|Superan a la alfa 1 antitripsina.", "Oxidantes|Estrés oxidativo|Inactiva antiproteasas y daña células.", "Destrucción|Se pierden paredes alveolares|Enfisema y pérdida de tracción elástica."),
      q("B", "repo-fpm-1", "fisiopatologia", 2, "¿Por qué el déficit de alfa 1 antitripsina produce enfisema?", "Porque sin ese inhibidor la elastasa de los neutrófilos destruye sin freno las paredes alveolares.",
        "+Porque la elastasa queda sin freno y destruye las paredes|El equilibrio proteasa-antiproteasa se rompe.",
        "-Porque aumenta la producción de surfactante|No es el mecanismo.",
        "-Porque produce fibrosis|El enfisema no es fibrótico.",
        "-Porque infecta los alvéolos|No es una infección."),
    ]),

    "fp-sistemica": s("guyton-epoc harrison-epoc", [
      cad("A", "Efectos fuera del pulmón", "Hipoxemia crónica|Vasoconstricción pulmonar|Hipertensión pulmonar y cor pulmonale.", "Policitemia|Más eritropoyetina por hipoxia|Aumenta el hematocrito.", "Inflamación sistémica|Citoquinas circulantes|Pérdida de masa muscular y peso.", "Músculo|Disfunción muscular periférica|Limita el ejercicio.", "Comorbilidades|Cardiopatía, osteoporosis, ansiedad, depresión, cáncer de pulmón|Empeoran el pronóstico."),
      q("B", "repo-fps-1", "clinica", 2, "Un paciente con EPOC avanzada tiene edemas, hepatomegalia y yugulares ingurgitadas. ¿Qué pensás?", "Cor pulmonale: falla del ventrículo derecho por hipertensión pulmonar secundaria a la hipoxemia crónica.",
        "+Cor pulmonale por hipertensión pulmonar|Falla del ventrículo derecho.",
        "-Cirrosis sin relación|Los datos sugieren falla derecha.",
        "-Síndrome nefrótico|No explica la ingurgitación yugular.",
        "-Una exacerbación leve sin importancia|Es una complicación grave."),
    ]),

    "anatomia-patologica": s("robbins-epoc", [
      t("A", "Pulmones voluminosos e hiperinsuflados, con bullas en el enfisema avanzado. Las bullas subpleurales pueden romperse y producir neumotórax. En la bronquitis crónica, vías aéreas con moco abundante. Corazón con hipertrofia del ventrículo derecho en el cor pulmonale. Es frecuente encontrar carcinoma de pulmón asociado por el tabaco."),
      q("B", "repo-ap-1", "clinica", 2, "Un paciente con enfisema bulloso tiene dolor torácico súbito y disnea intensa. ¿Qué sospechás?", "Un neumotórax por rotura de una bulla subpleural.",
        "+Un neumotórax por rotura de una bulla|Se confirma con imagen y puede requerir drenaje.",
        "-Una crisis de ansiedad|Hay que descartar el neumotórax.",
        "-Un resfrío común|No explica el cuadro súbito.",
        "-Una gastritis|No explica la disnea."),
    ]),

    manifestaciones: s("harrison-epoc gold-epoc", [
      t("A", "Disnea progresiva, primero de esfuerzo y persistente, tos crónica, a veces intermitente, expectoración crónica, sibilancias y opresión. Exacerbaciones: empeoramiento agudo de la disnea, la tos y el esputo, a menudo por infecciones virales o bacterianas. En la avanzada: pérdida de peso, fatiga, edemas, ansiedad y depresión."),
      perla("B", "La disnea que el paciente atribuye «a la edad» en un fumador de más de 40 años es una indicación de espirometría."),
      q("A", "repo-man-1", "clinica", 1, "¿Cuál es el síntoma que más limita al paciente con EPOC?", "La disnea progresiva de esfuerzo.",
        "+La disnea progresiva de esfuerzo|Es el síntoma principal y más limitante.",
        "-El dolor abdominal|No es característico.",
        "-La fiebre persistente|No es característica de la EPOC estable.",
        "-La cefalea matinal siempre|Puede aparecer con hipercapnia, pero no es lo principal."),
    ]),

    semiologia: s("harrison-epoc", [
      t("A", "En la enfermedad avanzada: tórax en tonel, uso de músculos accesorios, respiración con labios fruncidos (aumenta la presión en la vía aérea y retrasa su colapso), espiración prolongada, murmullo vesicular disminuido, hipersonoridad, sibilancias, posición de trípode. Signos de cor pulmonale: edemas, ingurgitación yugular, hepatomegalia. Los dedos en palillo de tambor no son propios de la EPOC: sugieren cáncer de pulmón u otra causa."),
      q("B", "repo-sem-1", "diferencial", 2, "Un paciente con EPOC desarrolla dedos en palillo de tambor. ¿Qué buscás?", "Otra causa, sobre todo un cáncer de pulmón, porque el hipocratismo digital no es propio de la EPOC.",
        "+Otra causa, sobre todo cáncer de pulmón|El hipocratismo no es propio de la EPOC.",
        "-Nada: es esperable en la EPOC|El hipocratismo no es propio de la EPOC.",
        "-Una exacerbación viral|No produce hipocratismo.",
        "-Una alergia a los inhaladores|No tiene relación."),
    ]),

    diagnostico: s("gold-epoc", [
      cad("A", "Diagnóstico", "Sospecha|Disnea, tos o expectoración crónicas con exposición|Fumador o biomasa, más de 40 años.", "Espirometría|VEF1 sobre CVF menor de 0,7 posbroncodilatador|Confirma la obstrucción persistente.", "Evaluación|Grado de obstrucción, síntomas y exacerbaciones|Define el tratamiento.", "Estudios|Radiografía, hemograma, saturación, alfa 1 antitripsina|Comorbilidades y diferenciales.", "Comorbilidades|Cardiopatía, cáncer, osteoporosis, depresión|Se buscan activamente."),
      q("A", "repo-dx-1", "diagnostico", 1, "¿Qué estudio es indispensable para confirmar la EPOC?", "La espirometría con prueba broncodilatadora.",
        "+La espirometría con prueba broncodilatadora|Confirma la obstrucción persistente.",
        "-La tomografía de tórax|Ayuda, pero no confirma la obstrucción.",
        "-El hemograma|No confirma el diagnóstico.",
        "-La radiografía de tórax|No confirma la obstrucción."),
    ]),

    criterios: s("gold-epoc", [
      t("A", "El criterio espirométrico usado por GOLD es una relación VEF1 sobre CVF menor de 0,7 después del broncodilatador, en un paciente con síntomas o exposición. Este corte fijo puede sobrediagnosticar en mayores y subdiagnosticar en jóvenes; algunos usan el límite inferior de la normalidad. La disnea se gradúa con escalas como la mMRC y el impacto con cuestionarios como el CAT."),
      q("B", "repo-cri-1", "diagnostico", 2, "¿Qué limitación tiene el corte fijo de 0,7 para diagnosticar EPOC?", "Puede sobrediagnosticar en personas mayores, porque la relación baja con la edad, y subdiagnosticar en jóvenes.",
        "+Sobrediagnostica en mayores y subdiagnostica en jóvenes|La relación cambia con la edad.",
        "-Ninguna: es perfecto para todas las edades|Tiene limitaciones conocidas.",
        "-Solo sirve en niños|Se usa en adultos.",
        "-No se usa en la EPOC|Es el criterio de GOLD."),
    ], ["Criterio espirométrico, escalas de síntomas y puntos de corte según GOLD vigente."]),

    laboratorio: s("gold-epoc harrison-epoc", [
      t("A", "Saturación de oxígeno y gasometría arterial en la enfermedad grave o en la exacerbación (hipoxemia, hipercapnia, pH). Hemograma: policitemia por hipoxia crónica, anemia que empeora la disnea, eosinófilos para decidir el corticoide inhalado. Dosaje de alfa 1 antitripsina en todos según la guía o en jóvenes y con antecedentes familiares. Cultivo de esputo en exacerbaciones graves o que no responden."),
      q("B", "repo-lab-1", "terapeutica", 2, "¿Para qué sirven los eosinófilos en sangre en la EPOC?", "Para predecir la respuesta al corticoide inhalado: con eosinófilos altos y exacerbaciones, el beneficio es mayor.",
        "+Para predecir la respuesta al corticoide inhalado|Con eosinófilos altos el beneficio es mayor.",
        "-Para diagnosticar la EPOC|No la diagnostican.",
        "-Para elegir el antibiótico|No es su utilidad.",
        "-No sirven para nada en la EPOC|Orientan el tratamiento."),
    ], ["Umbrales de eosinófilos para indicar corticoide inhalado según GOLD vigente."]),

    imagenes: s("harrison-epoc gold-epoc", [
      t("A", "Radiografía: hiperinsuflación, diafragmas aplanados, aumento del espacio retroesternal, bullas; sirve sobre todo para diferenciales y complicaciones (neumonía, neumotórax, insuficiencia cardíaca, tumor). Tomografía: cuantifica el enfisema, muestra bronquiectasias y nódulos, y se usa para el rastreo de cáncer de pulmón en fumadores de alto riesgo y para evaluar cirugía o válvulas de reducción de volumen."),
      q("A", "repo-img-1", "diagnostico", 1, "¿Qué muestra la radiografía de tórax en un enfisema avanzado?", "Hiperinsuflación con diafragmas aplanados y aumento del espacio retroesternal.",
        "+Hiperinsuflación y diafragmas aplanados|Por el atrapamiento aéreo.",
        "-Cardiomegalia siempre|No es el hallazgo típico.",
        "-Derrame pleural bilateral|No es lo típico.",
        "-Una consolidación lobar|Sugeriría neumonía."),
    ]),

    diferenciales: s("harrison-epoc gina-epoc", [
      tab("A", "Diferenciales", "Cuadro|Datos que orientan", [
        "Asma|Comienzo temprano, atopia, obstrucción reversible",
        "Insuficiencia cardíaca|Cardiomegalia, edema pulmonar, BNP alto, restricción",
        "Bronquiectasias|Mucho esputo purulento, dilatación bronquial en la tomografía",
        "Tuberculosis|Fiebre, pérdida de peso, cavidades, zona endémica",
        "Bronquiolitis obliterante|Antecedente de trasplante o exposición tóxica",
        "Cáncer de pulmón|Hemoptisis, pérdida de peso, imagen nodular",
      ]),
      q("B", "repo-dif-1", "diferencial", 2, "Un fumador con EPOC tiene tos con sangre y pérdida de peso. ¿Qué descartás?", "Un cáncer de pulmón, que comparte factor de riesgo y es más frecuente en la EPOC.",
        "+Un cáncer de pulmón|Comparte el factor de riesgo.",
        "-Una exacerbación habitual sin estudiar|La hemoptisis con pérdida de peso obliga a estudiar.",
        "-Un asma de comienzo tardío|No explica el cuadro.",
        "-Una gastritis|No explica la hemoptisis."),
    ]),

    "tto-no-farmacologico": s("gold-epoc msal-epoc", [
      t("A", "Cesación tabáquica en cada consulta (consejo breve, apoyo conductual y fármacos), rehabilitación respiratoria (ejercicio, educación, nutrición), actividad física, vacunación (gripe, neumococo, COVID-19 y otras según el calendario), técnica inhalatoria, plan de acción para las exacerbaciones, oxigenoterapia crónica en hipoxemia grave, ventilación no invasiva domiciliaria en hipercapnia seleccionada, cuidados paliativos en la enfermedad avanzada."),
      q("A", "repo-tnf-1", "terapeutica", 1, "¿Qué intervención reduce la disnea y mejora la calidad de vida en la EPOC además de los fármacos?", "La rehabilitación respiratoria con ejercicio supervisado y educación.",
        "+La rehabilitación respiratoria|Mejora la disnea, el ejercicio y la calidad de vida.",
        "-El reposo en cama prolongado|Empeora la condición muscular.",
        "-Evitar toda actividad física|Empeora la evolución.",
        "-Los antibióticos permanentes en todos|No están indicados en todos."),
    ]),

    "tto-farmacologico": s("gold-epoc goodman-epoc", [
      tab("A", "Tratamiento farmacológico (orientativo)", "Situación|Opción|Notas", [
        "Pocos síntomas, pocas exacerbaciones|Un broncodilatador|Acción corta o prolongada",
        "Más síntomas|Antimuscarínico más beta 2 de acción prolongada|Doble broncodilatación",
        "Exacerbaciones con eosinófilos altos|Agregar corticoide inhalado|Más riesgo de neumonía",
        "Exacerbación aguda|Acción corta, corticoide oral, antibiótico si hay purulencia|Oxígeno controlado",
        "Hipoxemia grave crónica|Oxigenoterapia de largo plazo|Muchas horas por día",
        "Tabaquismo|Vareniclina, bupropión o reemplazo nicotínico|Con apoyo conductual",
      ]),
      far("A", "lama"),
      far("A", "laba"),
      far("A", "salbutamol"),
      far("B", "corticoides-inhalados"),
      far("B", "corticoides-sistemicos"),
      far("A", "vareniclina"),
      q("A", "repo-tf-1", "terapeutica", 1, "¿Cuál es la base del tratamiento farmacológico de mantenimiento en la EPOC sintomática?", "Los broncodilatadores de acción prolongada, antimuscarínicos y agonistas beta 2, solos o combinados.",
        "+Broncodilatadores de acción prolongada|Antimuscarínicos y beta 2, solos o juntos.",
        "-Corticoides orales permanentes|Tienen mucha toxicidad y no se indican.",
        "-Antibióticos diarios en todos|No se indican de rutina.",
        "-Antitusivos|No tratan la obstrucción."),
      q("B", "repo-tf-2", "terapeutica", 2, "¿Por qué no se indica corticoide inhalado a todos los pacientes con EPOC?", "Porque aumenta el riesgo de neumonía y solo tiene beneficio claro en quienes tienen exacerbaciones con eosinófilos altos.",
        "+Porque aumenta las neumonías y beneficia solo a un grupo|Se reserva para exacerbadores con eosinófilos.",
        "-Porque empeora la obstrucción|No es el motivo.",
        "-Porque es muy caro|No es el motivo principal.",
        "-Sí se indica a todos|Se indica a un grupo seleccionado."),
      q("B", "repo-tf-3", "terapeutica", 2, "¿Qué tratamiento aumenta la supervivencia en la EPOC con hipoxemia grave en reposo?", "La oxigenoterapia de largo plazo durante muchas horas al día; también dejar de fumar cambia la evolución.",
        "+La oxigenoterapia de largo plazo|Usada muchas horas por día.",
        "-El salbutamol a demanda|No aumenta la supervivencia.",
        "-Los antitusivos|No cambian la supervivencia.",
        "-Los mucolíticos|No aumentan la supervivencia."),
    ], ["Esquemas, combinaciones, metas de saturación y criterios de oxigenoterapia según GOLD vigente."]),

    mecanismos: s("goodman-epoc", [
      t("A", "Los antimuscarínicos bloquean el receptor M3 y el tono vagal broncoconstrictor. Los agonistas beta 2 aumentan el AMP cíclico y relajan el músculo liso. Los corticoides inhalados reducen la inflamación, con menos efecto en la EPOC que en el asma, salvo con eosinófilos altos. El roflumilast inhibe la fosfodiesterasa 4. La azitromicina en uso crónico reduce exacerbaciones por efecto antiinflamatorio. La vareniclina es agonista parcial nicotínico."),
      q("B", "repo-mec-1", "fisiopatologia", 2, "¿Por qué los antimuscarínicos son especialmente útiles en la EPOC?", "Porque el tono vagal colinérgico es el principal componente reversible de la obstrucción en la EPOC.",
        "+Porque el tono vagal es el componente reversible principal|Bloquearlo broncodilata.",
        "-Porque destruyen el moco|No es su mecanismo.",
        "-Porque son antibióticos|Son broncodilatadores anticolinérgicos.",
        "-Porque reparan el enfisema|El enfisema no se repara."),
    ]),

    indicaciones: s("gold-epoc goodman-epoc", [
      t("A", "Broncodilatadores de acción corta: rescate y exacerbaciones. De acción prolongada: mantenimiento. Doble broncodilatación: síntomas importantes o exacerbaciones. Corticoide inhalado: exacerbaciones con eosinófilos altos o asma asociada. Corticoide sistémico: exacerbaciones, en cursos cortos. Antibiótico: exacerbación con esputo purulento o ventilación. Oxígeno crónico: hipoxemia grave en reposo."),
      q("B", "repo-ind-1", "terapeutica", 2, "¿Cuándo indicás antibiótico en una exacerbación de EPOC?", "Cuando aumenta la purulencia del esputo con más disnea o más volumen, o si necesita ventilación.",
        "+Con esputo purulento y más disnea o volumen, o si necesita ventilación|Sugiere causa bacteriana.",
        "-En toda exacerbación sin excepción|No todas son bacterianas.",
        "-Nunca|En algunos casos está indicado.",
        "-Solo si tiene fiebre de 40 grados|No es el criterio."),
    ]),

    adversos: s("goodman-epoc", [
      t("A", "Antimuscarínicos: boca seca, retención urinaria. Beta 2: temblor, taquicardia, hipopotasemia. Corticoide inhalado: candidiasis oral, disfonía, neumonía, hematomas. Corticoide sistémico: hiperglucemia, osteoporosis, miopatía. Azitromicina crónica: QT largo, hipoacusia, resistencia. Teofilina: margen estrecho, arritmias y convulsiones."),
      q("B", "repo-adv-1", "terapeutica", 2, "Un hombre mayor con EPOC empezó tiotropio y no puede orinar. ¿Qué pensás?", "Retención urinaria por el efecto anticolinérgico, más probable si tiene hiperplasia prostática.",
        "+Retención urinaria anticolinérgica|Más probable con hiperplasia prostática.",
        "-Una infección urinaria sin relación|Hay que pensar en el fármaco.",
        "-Un efecto beta 2|El tiotropio es antimuscarínico.",
        "-Deshidratación|No es lo más probable."),
    ]),

    "comp-agudas": s("gold-epoc harrison-epoc", [
      t("A", "Exacerbaciones (virales, bacterianas, contaminación, mala adherencia), insuficiencia respiratoria con acidosis hipercápnica, neumonía, neumotórax, embolia pulmonar (más frecuente en las exacerbaciones), arritmias, descompensación cardíaca. Cada exacerbación grave acelera la pérdida de función y aumenta la mortalidad."),
      q("B", "repo-ca-1", "terapeutica", 2, "Exacerbación de EPOC con pH 7,28 y PaCO2 alta pese al tratamiento. ¿Qué indicás?", "Ventilación no invasiva: reduce la intubación y la mortalidad en la acidosis respiratoria hipercápnica.",
        "+Ventilación no invasiva|Reduce intubación y mortalidad.",
        "-Más oxígeno hasta saturar 100%|Puede empeorar la hipercapnia.",
        "-Sedación profunda|Deprime la respiración.",
        "-Alta a domicilio|Es una falla respiratoria."),
    ]),

    "comp-cronicas": s("harrison-epoc", [
      t("A", "Hipertensión pulmonar y cor pulmonale, insuficiencia respiratoria crónica, policitemia, pérdida de peso y de masa muscular, osteoporosis (también por corticoides), ansiedad y depresión, cáncer de pulmón, enfermedad cardiovascular, apneas del sueño asociadas."),
      q("A", "repo-cc-1", "integracion", 1, "¿Qué cáncer es más frecuente en los pacientes con EPOC?", "El cáncer de pulmón, por el tabaco y la inflamación crónica.",
        "+El cáncer de pulmón|Comparte el tabaco como factor.",
        "-El cáncer de piel exclusivamente|No es el más asociado.",
        "-El cáncer de tiroides|No es el más asociado.",
        "-Ninguno|Hay una asociación conocida."),
    ]),

    pronostico: s("gold-epoc", [
      t("A", "Depende del grado de obstrucción, la disnea, las exacerbaciones (sobre todo las internaciones), la capacidad de ejercicio, el índice de masa corporal bajo, la hipoxemia y las comorbilidades. Índices como el BODE combinan varios de estos. Dejar de fumar frena la pérdida acelerada del VEF1."),
      q("A", "repo-pro-1", "terapeutica", 1, "¿Qué medida frena la pérdida acelerada de función pulmonar en la EPOC?", "Dejar de fumar, en cualquier etapa de la enfermedad.",
        "+Dejar de fumar|Frena la pérdida acelerada del VEF1 en cualquier etapa.",
        "-Usar salbutamol a demanda|No modifica la caída del VEF1.",
        "-Tomar mucolíticos|No frena la pérdida de función.",
        "-Tomar vitaminas|No tiene ese efecto."),
    ]),

    prevencion: s("msal-epoc gold-epoc", [
      t("A", "Prevención primaria: evitar el inicio del tabaquismo, ambientes libres de humo, cocinas con ventilación o combustibles limpios, protección laboral. Prevención de exacerbaciones: vacunas, broncodilatadores de acción prolongada, rehabilitación, técnica inhalatoria, plan de acción y consulta temprana. Detección: espirometría en fumadores con síntomas."),
      q("A", "repo-pre-1", "integracion", 1, "¿Qué vacunas reducen las exacerbaciones y complicaciones en la EPOC?", "La antigripal anual y la antineumocócica, además de otras según el calendario vigente.",
        "+La antigripal y la antineumocócica|Reducen exacerbaciones y neumonías.",
        "-La vacuna contra la fiebre amarilla en todos|No es la indicación.",
        "-Ninguna vacuna sirve|Las vacunas tienen beneficio.",
        "-Solo la BCG|No es la indicación en la EPOC."),
    ]),

    seguimiento: s("gold-epoc", [
      t("A", "Controles periódicos de síntomas, exacerbaciones, técnica inhalatoria, adherencia y tabaquismo; espirometría periódica; saturación y gasometría según la gravedad; reevaluación después de cada exacerbación; ajuste escalonado del tratamiento; búsqueda de comorbilidades; planificación anticipada de cuidados en la enfermedad avanzada."),
      q("B", "repo-seg-1", "terapeutica", 2, "Un paciente sigue con disnea pese a doble broncodilatación. ¿Qué revisás primero?", "La técnica inhalatoria y la adherencia, y luego otras causas de disnea como anemia, cardiopatía o desacondicionamiento.",
        "+Técnica, adherencia y otras causas de disnea|Antes de agregar fármacos.",
        "-Agregar corticoides orales permanentes|Tienen mucha toxicidad.",
        "-Duplicar todo sin revisar|Hay que revisar primero.",
        "-Suspender los broncodilatadores|Empeora la disnea."),
    ]),

    comunitaria: s("msal-epoc gold-epoc", [
      t("A", "El control del tabaco (impuestos, ambientes libres de humo, prohibición de publicidad, servicios de cesación) es la intervención poblacional de mayor impacto. La espirometría accesible en el primer nivel mejora el diagnóstico. Cocinas mejoradas y ventilación reducen la exposición a biomasa. La EPOC genera alto costo por internaciones."),
      q("A", "repo-com-1", "integracion", 1, "¿Qué política pública reduce más la carga de EPOC?", "El control del tabaco: impuestos, ambientes libres de humo y acceso a tratamiento de cesación.",
        "+El control del tabaco|Es la de mayor impacto.",
        "-Más guardias sin prevención|No reduce la incidencia.",
        "-Antibióticos para toda la población|No tiene sentido.",
        "-Prohibir el ejercicio|No tiene relación."),
    ]),

    integracion: s("gold-epoc harrison-epoc", [
      tab("A", "EPOC en otras áreas", "Área|Qué hay que saber", [
        "Cardiología|Comparte el tabaco; los betabloqueantes cardioselectivos se pueden usar",
        "Oncología|Rastreo de cáncer de pulmón en fumadores de alto riesgo",
        "Infectología|Vacunas; neumonía y exacerbaciones bacterianas",
        "Salud mental|Ansiedad y depresión frecuentes",
        "Endocrinología|Corticoides y osteoporosis, hiperglucemia",
        "Cuidados paliativos|Disnea refractaria en la enfermedad avanzada",
      ]),
      q("B", "repo-int-1", "integracion", 2, "Un paciente con EPOC tuvo un infarto. ¿Puede recibir betabloqueante?", "Sí: los betabloqueantes cardioselectivos se usan en la EPOC cuando están indicados y tienen beneficio cardiovascular.",
        "+Sí, cardioselectivos|Tienen beneficio cardiovascular.",
        "-No, nunca|Los cardioselectivos se pueden usar.",
        "-Solo propranolol|Es no selectivo.",
        "-Solo si deja los inhaladores|No es necesario."),
    ]),

    casos: s("gold-epoc harrison-epoc", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Héctor, 62 años, fumador de 40 paquetes por año, disnea al subir una escalera y tos matinal. ¿Qué hacés?", "Espirometría con broncodilatador para confirmar la obstrucción persistente, consejo y tratamiento para dejar de fumar, broncodilatador de acción prolongada, vacunas, rehabilitación y técnica inhalatoria."),
      trib("B", "Caso 2 (ficticio). Graciela, 70 años, EPOC, más disnea y esputo verde desde hace tres días, saturación baja. ¿Qué hacés?", "Exacerbación: broncodilatadores de acción corta, corticoide oral en curso corto, antibiótico por la purulencia, oxígeno controlado con meta moderada, gasometría y radiografía para descartar neumonía."),
      trib("C", "Caso 3 (ficticio). Ramón, 68 años, exacerbación con somnolencia, pH 7,27 y PaCO2 alta. ¿Qué hacés?", "Acidosis respiratoria hipercápnica: ventilación no invasiva, oxígeno controlado sin buscar saturación máxima, broncodilatadores, corticoide y antibiótico; evaluar intubación si no mejora."),
    ]),

    preguntas: s("guyton-epoc robbins-epoc", [
      trib("B", "¿Por qué el paciente con EPOC respira con los labios fruncidos?", "Porque aumenta la presión dentro de la vía aérea en la espiración y retrasa su colapso, lo que reduce el atrapamiento aéreo."),
      trib("B", "¿Por qué la EPOC produce policitemia?", "Porque la hipoxemia crónica estimula la producción renal de eritropoyetina."),
      trib("C", "¿Por qué el oxígeno en exceso sube la PaCO2?", "Porque libera la vasoconstricción hipóxica y empeora la relación ventilación perfusión, y por el efecto Haldane."),
      trib("C", "¿Por qué la espiración es la fase problemática en la EPOC?", "Porque al perder la tracción elástica, la vía aérea pequeña se cierra cuando aumenta la presión alrededor en la espiración."),
    ]),

    bibliografia: s("gold-epoc bts-epoc gina-epoc msal-epoc harrison-epoc robbins-epoc guyton-epoc goodman-epoc", [
      t("A", "El manejo sigue la estrategia global GOLD, la guía de oxígeno de emergencia, la guía nacional de tratamiento de la adicción al tabaco y los tratados de medicina interna, patología, fisiología y farmacología. Los esquemas y las metas se cotejan con la edición vigente."),
    ]),
  },
};
