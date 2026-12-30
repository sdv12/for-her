import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de quemaduras. Fórmulas de reposición, metas de diuresis y criterios de derivación en "verificar".
 */

export const FARMACOS_QUEMADURAS: Record<string, Farmaco> = {
  "sulfadiazina-plata": {
    id: "sulfadiazina-plata",
    nombre: "Sulfadiazina de plata (y otros antimicrobianos tópicos para quemaduras)",
    grupo: "Antimicrobianos tópicos; sulfonamidas con plata",
    diana: "Membrana y pared de bacterias y hongos de la superficie de la quemadura.",
    mecanismo: "Libera iones de plata que dañan la membrana y la pared de los microorganismos y se unen a su ADN, con una acción amplia sobre bacterias grampositivas, gramnegativas como Pseudomonas, y hongos. Se aplica en capa sobre la quemadura y reduce la colonización de la escara.",
    efectos: "Disminuye la colonización y la infección de las quemaduras profundas mientras se planifica la curación o el injerto.",
    indicaciones: "Quemaduras de espesor parcial profundo y total con riesgo de infección, según el protocolo del centro; en quemaduras superficiales se prefieren apósitos que favorezcan la epitelización.",
    contraindicaciones: "Alergia a las sulfas, embarazo a término, recién nacidos en los primeros meses y prematuros por el riesgo de kernicterus, déficit de glucosa-6-fosfato deshidrogenasa.",
    adversos: "Leucopenia transitoria, ardor, alergia, coloración de la piel, retraso de la epitelización en quemaduras superficiales.",
    interacciones: "Inactiva los desbridantes enzimáticos aplicados al mismo tiempo.",
    eleccion: "Se elige por su amplio espectro y su larga experiencia en quemaduras profundas, aunque muchos centros prefieren hoy apósitos con plata.",
    fuentes: ["abls-qmd", "schwartz-qmd"],
    verificar: ["Uso, frecuencia y alternativas según el protocolo vigente del centro de quemados."],
  },
};

export const QUEMADURAS_ORAL: PreguntaOral[] = [
  oral("rqmd-or-inicial", 1, "tto-no-farmacologico", "¿Cómo es la atención inicial de una persona quemada?",
    "Primero detengo el proceso: alejo de la fuente, apago las llamas y retiro la ropa y los anillos. Enfrío la quemadura con agua corriente templada durante unos 20 minutos, sin hielo, evitando la hipotermia. Después hago la evaluación primaria del trauma: vía aérea con atención a la inhalación de humo, respiración, circulación con accesos venosos, estado neurológico y exposición. Calculo la superficie quemada y la profundidad, cubro con apósitos limpios y doy analgesia.",
    "rqmd-or-superficie",
    "Detener el proceso|detengo el proceso|¿Qué hacés primero?|Detengo el proceso: alejo de la fuente y retiro la ropa.",
    "Agua templada 20 minutos sin hielo|sin hielo|¿Cómo enfriás?|Con agua corriente templada unos 20 minutos, sin hielo.",
    "Evaluación primaria del trauma|evaluacion primaria|¿Qué evaluación hacés después?|La evaluación primaria, empezando por la vía aérea.",
    "Superficie y profundidad|superficie quemada|¿Qué calculás?|La superficie quemada y la profundidad."),
  oral("rqmd-or-superficie", 2, "criterios", "¿Cómo calcula la superficie corporal quemada?",
    "En adultos uso la regla de los nueves: cabeza 9 por ciento, cada miembro superior 9, cada miembro inferior 18, el tronco anterior 18, el posterior 18 y el periné 1. En niños la cabeza es proporcionalmente mayor, por lo que uso la tabla de Lund y Browder. Para quemaduras pequeñas o irregulares uso la palma de la mano del paciente, que equivale a cerca del uno por ciento. Solo cuento las quemaduras de segundo y tercer grado, no las superficiales.",
    null,
    "Regla de los nueves|regla de los nueves|¿Qué regla usás en adultos?|Uso la regla de los nueves en adultos.",
    "Lund y Browder en niños|lund y browder|¿Qué usás en niños?|La tabla de Lund y Browder, porque la cabeza es mayor.",
    "La palma equivale al uno por ciento|palma de la mano|¿Cómo medís quemaduras pequeñas?|Con la palma del paciente, que equivale al uno por ciento.",
    "No contar las superficiales|no las superficiales|¿Qué quemaduras no contás?|Las superficiales de primer grado."),
  oral("rqmd-or-liquidos", 2, "tto-farmacologico", "¿Cómo repone líquidos en un gran quemado?",
    "En quemaduras extensas, por encima del umbral que fija la guía, indico cristaloides balanceados por dos accesos venosos. Calculo el volumen inicial con una fórmula como la de Parkland, que se basa en el peso y el porcentaje quemado, y doy la mitad en las primeras ocho horas desde la quemadura. Pero lo que guía la reposición es la diuresis horaria con sonda vesical, ajustando el ritmo para no quedarme corto ni sobrecargar. El exceso de líquidos produce edema y síndrome compartimental.",
    null,
    "Cristaloides balanceados|cristaloides|¿Qué líquido usás?|Cristaloides balanceados por dos accesos venosos.",
    "Fórmula de Parkland|parkland|¿Cómo calculás el volumen inicial?|Con una fórmula como la de Parkland, según peso y superficie.",
    "Mitad en las primeras ocho horas|primeras ocho horas|¿Cómo distribuís el volumen?|La mitad en las primeras ocho horas desde la quemadura.",
    "La diuresis guía la reposición|diuresis horaria|¿Qué guía el ajuste?|La diuresis horaria medida con sonda vesical."),
  oral("rqmd-or-inhalacion", 3, "comp-agudas", "¿Cuándo sospecha una lesión por inhalación y qué hace?",
    "La sospecho si hubo un incendio en un lugar cerrado, quemaduras en la cara, pelos de la nariz o cejas chamuscados, hollín en la boca o el esputo, ronquera, estridor o dificultad respiratoria. El edema de la vía aérea puede progresar en horas, por eso intubo temprano si hay signos de compromiso. Doy oxígeno al cien por ciento por la posible intoxicación con monóxido de carbono, que la saturación del oxímetro no detecta, y pienso en el cianuro.",
    null,
    "Incendio en lugar cerrado|lugar cerrado|¿Qué antecedente la sugiere?|Un incendio ocurrido en un lugar cerrado.",
    "Hollín y ronquera|hollin;ronquera|¿Qué signos buscás?|Hollín en la boca, ronquera, estridor y pelos chamuscados.",
    "Intubación temprana|intubo temprano|¿Por qué intubás temprano?|Porque el edema de la vía aérea progresa en horas.",
    "Oxígeno por monóxido de carbono|monoxido de carbono|¿Por qué das oxígeno al cien por ciento?|Por el monóxido de carbono, que el oxímetro no detecta."),
  oral("rqmd-or-profundidad", 1, "clasificacion", "¿Cómo clasifica la profundidad de una quemadura?",
    "La superficial o de primer grado afecta solo la epidermis: está roja, duele y no tiene ampollas, como la quemadura solar. La de espesor parcial superficial tiene ampollas, es rosada, húmeda, muy dolorosa y blanquea a la presión; cura en dos a tres semanas. La de espesor parcial profundo es más pálida, menos dolorosa y cura lento o necesita injerto. La de espesor total es blanca, marrón o negra, acartonada, indolora por destrucción de los nervios, y necesita cirugía.",
    null,
    "Superficial: roja sin ampollas|no tiene ampollas|¿Cómo es la superficial?|Roja, dolorosa y sin ampollas, como la quemadura solar.",
    "Parcial superficial con ampollas|ampollas|¿Cómo es la de espesor parcial superficial?|Con ampollas, rosada, húmeda y muy dolorosa.",
    "Parcial profunda más pálida|palida|¿Cómo es la parcial profunda?|Más pálida, menos dolorosa y cura lento.",
    "Espesor total indolora|indolora|¿Por qué la de espesor total no duele?|Porque destruye las terminaciones nerviosas."),
  oral("rqmd-or-derivacion", 2, "indicaciones", "¿Qué pacientes quemados deriva a un centro especializado?",
    "Derivo a quienes tienen quemaduras extensas por encima del porcentaje que fija la guía, quemaduras de espesor total, quemaduras en zonas especiales como la cara, las manos, los pies, los genitales, el periné y las articulaciones mayores, quemaduras eléctricas o químicas, lesión por inhalación, quemaduras circunferenciales, pacientes con comorbilidades o traumatismos asociados, y niños en hospitales sin capacidad pediátrica. Siempre considero el maltrato en niños y adultos mayores.",
    null,
    "Quemaduras extensas o de espesor total|espesor total|¿Qué extensión o profundidad derivás?|Las extensas y las de espesor total.",
    "Cara, manos, pies y genitales|cara, las manos|¿Qué zonas especiales derivás?|La cara, las manos, los pies, los genitales y el periné.",
    "Eléctricas, químicas e inhalación|electricas|¿Qué mecanismos derivás?|Las eléctricas, las químicas y la lesión por inhalación.",
    "Considerar el maltrato|maltrato|¿Qué considerás siempre en niños?|El maltrato en niños y adultos mayores."),
];

export const QUEMADURAS_EXPEDIENTE: ExpedienteManual = {
  id: "quemaduras",
  campaign: "quemaduras",
  resumen:
    "Las quemaduras son lesiones por calor, electricidad, químicos o radiación. La atención inicial es detener el proceso, enfriar con agua templada sin hielo y hacer la evaluación primaria del trauma, con especial atención a la inhalación de humo y el monóxido de carbono. Se calcula la superficie con la regla de los nueves (Lund y Browder en niños) y la profundidad. Las quemaduras extensas requieren cristaloides guiados por la diuresis. Se derivan las quemaduras extensas, profundas, en zonas especiales, eléctricas, químicas o con inhalación.",
  relacionados: ["trauma", "fracturas", "sepsis", "ojo-rojo", "lesion-renal-aguda"],
  oral: QUEMADURAS_ORAL,
  secciones: {
    definicion: s("abls-qmd schwartz-qmd", [
      t("A", "La quemadura es una lesión de la piel y los tejidos producida por calor (llama, líquidos calientes, superficies), electricidad, químicos, frío o radiación. Su gravedad depende de la superficie, la profundidad, la localización, el mecanismo, la edad y las comorbilidades. Las quemaduras extensas producen una respuesta inflamatoria sistémica que afecta todo el organismo."),
      q("A", "rqmd-def-1", "conocimiento", 1, "¿De qué depende la gravedad de una quemadura?", "De la superficie, la profundidad, la localización, el mecanismo, la edad y las comorbilidades.",
        "+De la superficie, la profundidad y la localización|Además del mecanismo y la edad.",
        "-Solo del color de la piel|No define la gravedad.",
        "-Solo del dolor que siente|El dolor no define la gravedad.",
        "-Del día de la semana|No tiene relación con la gravedad."),
    ]),

    clasificacion: s("abls-qmd", [
      tab("A", "Profundidad", "Tipo|Aspecto|Dolor|Curación", [
        "Superficial|Roja, sin ampollas|Sí|Días, sin cicatriz",
        "Espesor parcial superficial|Ampollas, rosada, húmeda|Mucho|Dos a tres semanas",
        "Espesor parcial profundo|Pálida, menos húmeda|Menos|Lenta, a veces injerto",
        "Espesor total|Blanca o negra, acartonada|No|Requiere cirugía",
      ]),
      q("B", "rqmd-cla-1", "clinica", 2, "¿Qué quemadura es indolora y acartonada?", "La de espesor total, porque destruye las terminaciones nerviosas.",
        "+La de espesor total|Destruye las terminaciones nerviosas.",
        "-La superficial|Es muy dolorosa.",
        "-La de espesor parcial superficial|Es muy dolorosa.",
        "-La quemadura solar leve|Es dolorosa y superficial."),
    ]),

    epidemiologia: s("oms-qmd", [
      t("A", "Las quemaduras son una causa importante de lesiones y muertes, sobre todo en niños pequeños y en países de ingresos bajos y medios. En niños predominan las escaldaduras con líquidos calientes en el hogar; en adultos, las llamas, la electricidad y los accidentes laborales. Muchas son prevenibles."),
      q("A", "rqmd-epi-1", "integracion", 1, "¿Cuál es el mecanismo de quemadura más frecuente en niños pequeños?", "La escaldadura con líquidos calientes en el hogar.",
        "+La escaldadura con líquidos calientes|Sobre todo en la cocina.",
        "-La quemadura eléctrica de alta tensión|Es menos frecuente en niños.",
        "-La quemadura por radiación|Es poco frecuente.",
        "-La quemadura por frío|Es poco frecuente."),
    ]),

    etiologia: s("schwartz-qmd", [
      t("A", "Térmicas: llama, escaldadura, contacto. Eléctricas: la corriente atraviesa el cuerpo y daña los tejidos profundos, con lesiones de entrada y salida pequeñas que subestiman el daño. Químicas: ácidos y álcalis, que siguen actuando hasta que se lavan. Por radiación: solar o terapéutica. Por fricción. Por frío: congelamiento."),
      q("B", "rqmd-eti-1", "fisiopatologia", 2, "¿Por qué la quemadura eléctrica puede ser más grave de lo que parece?", "Porque la corriente daña músculos, nervios y vasos en profundidad, con lesiones de piel pequeñas.",
        "+Daña tejidos profundos con lesiones de piel pequeñas|Además puede dar arritmias.",
        "-Porque siempre es superficial|Puede ser muy profunda.",
        "-Porque no produce arritmias|Puede producirlas.",
        "-No es más grave|Suele subestimarse."),
    ]),

    factores: s("oms-qmd", [
      t("A", "Niños pequeños sin supervisión en la cocina, adultos mayores, personas con epilepsia, consumo de alcohol, tabaquismo en la cama, viviendas precarias con braseros y garrafas, instalaciones eléctricas deficientes, trabajos con químicos o electricidad sin protección, violencia y maltrato."),
      perla("B", "Escaldaduras con bordes netos, en guante o calcetín, o en glúteos y periné de un niño sugieren inmersión intencional: pensá en maltrato."),
      q("B", "rqmd-fac-1", "diferencial", 2, "¿Qué patrón de quemadura en un niño sugiere maltrato?", "Una escaldadura en guante o calcetín con bordes netos, o en glúteos y periné.",
        "+Escaldadura en guante o calcetín con bordes netos|Sugiere inmersión intencional.",
        "-Una quemadura irregular por salpicadura|Es más típica del accidente.",
        "-Una quemadura solar en los hombros|No sugiere maltrato.",
        "-Ninguno|Hay patrones sugestivos."),
    ]),

    anatomia: s("schwartz-qmd", [
      t("A", "La piel tiene epidermis, dermis (con folículos, glándulas, vasos y nervios) e hipodermis. La regeneración depende de las células de los folículos y glándulas de la dermis: si la quemadura las destruye, no hay epitelización espontánea. Las zonas especiales (cara, manos, pies, genitales, articulaciones) tienen mayor riesgo funcional y estético."),
      corr("B", "Dermis profunda", "Folículos y glándulas con células de regeneración", "Destruida en la quemadura de espesor total", "No epiteliza sola: requiere injerto"),
      q("B", "rqmd-ana-1", "fisiopatologia", 2, "¿Por qué una quemadura de espesor total no cura sola?", "Porque destruye los folículos y glándulas de la dermis que aportan las células para regenerar la piel.",
        "+Destruye las células de regeneración de la dermis|Requiere injerto.",
        "-Porque duele demasiado|El dolor no impide la curación.",
        "-Porque es superficial|Es una quemadura profunda.",
        "-Sí cura sola siempre|Necesita injerto para cerrar."),
    ]),

    histologia: s("schwartz-qmd", [
      t("A", "La quemadura tiene tres zonas: coagulación en el centro, con necrosis irreversible; estasis alrededor, con flujo disminuido que puede recuperarse o progresar a necrosis; e hiperemia en la periferia, que se recupera. La reposición adecuada y el enfriamiento temprano protegen la zona de estasis."),
      q("C", "rqmd-his-1", "fisiopatologia", 3, "¿Qué zona de la quemadura se puede salvar con buen tratamiento?", "La zona de estasis, que puede recuperarse o necrosarse según la perfusión.",
        "+La zona de estasis|Puede recuperarse con buena perfusión.",
        "-La zona de coagulación|Es necrosis irreversible.",
        "-Ninguna zona|La de estasis puede salvarse.",
        "-Solo la piel sana alejada|No es la zona en juego."),
    ]),

    fisiologia: s("guyton-qmd", [
      t("A", "La piel regula la temperatura, evita la pérdida de agua y es una barrera contra las infecciones. La quemadura extensa aumenta la permeabilidad capilar en todo el cuerpo y el plasma pasa al intersticio: hay hipovolemia, edema y hemoconcentración. Luego aparece un estado hipermetabólico con gran gasto de energía y proteínas."),
      q("B", "rqmd-fis-1", "fisiopatologia", 2, "¿Por qué el gran quemado entra en shock?", "Porque la permeabilidad capilar aumenta y el plasma sale al intersticio, con hipovolemia.",
        "+Por la fuga de plasma al intersticio|Produce hipovolemia.",
        "-Porque sangra mucho por la piel|No es el mecanismo principal.",
        "-Por exceso de líquidos|Es por falta de volumen.",
        "-No entra en shock|Puede entrar en shock."),
    ]),

    bioquimica: s("harrison-qmd", [
      t("A", "El monóxido de carbono se une a la hemoglobina con mucha más afinidad que el oxígeno, formando carboxihemoglobina que no transporta oxígeno; el oxímetro de pulso la lee como saturación normal. El cianuro, liberado por plásticos en combustión, bloquea la respiración celular y produce acidosis láctica. La rabdomiólisis por quemaduras eléctricas libera mioglobina que daña el riñón."),
      q("C", "rqmd-bio-1", "diagnostico", 3, "¿Por qué el oxímetro de pulso no detecta la intoxicación por monóxido de carbono?", "Porque lee la carboxihemoglobina como si fuera oxihemoglobina y muestra una saturación falsamente normal.",
        "+Confunde la carboxihemoglobina con oxihemoglobina|La saturación parece normal.",
        "-Porque el monóxido baja la saturación visible|La muestra falsamente normal.",
        "-Porque no hay hemoglobina|La hemoglobina está presente.",
        "-Sí lo detecta siempre|No lo detecta."),
    ]),

    "fp-molecular": s("schwartz-qmd", [
      cad("A", "Respuesta inflamatoria", "Lesión|Daño térmico de la piel|Liberación de mediadores.", "Mediadores|Histamina, prostaglandinas, citoquinas|Más permeabilidad.", "Fuga capilar|Plasma al intersticio|Edema e hipovolemia.", "Sistémico|Respuesta inflamatoria generalizada|Falla de órganos.", "Hipermetabolismo|Catabolismo intenso|Pérdida de masa muscular."),
      q("C", "rqmd-fpm-1", "fisiopatologia", 3, "¿Por qué aparece edema en zonas no quemadas en un gran quemado?", "Porque la respuesta inflamatoria aumenta la permeabilidad capilar en todo el cuerpo.",
        "+Por el aumento generalizado de la permeabilidad|Por la respuesta inflamatoria.",
        "-Porque el agua migra por la piel sana|No es el mecanismo.",
        "-No aparece edema|Aparece edema generalizado.",
        "-Por falta de sal|No es el mecanismo."),
    ]),

    "fp-sistemica": s("abls-qmd", [
      cad("A", "El gran quemado por órganos", "Circulación|Hipovolemia temprana|Shock.", "Riñón|Hipoperfusión y mioglobina|Lesión renal aguda.", "Pulmón|Inhalación y sobrecarga|Síndrome de dificultad respiratoria.", "Intestino|Isquemia|Úlceras y traslocación bacteriana.", "Inmunidad|Barrera perdida|Infecciones y sepsis."),
      q("B", "rqmd-fps-1", "clinica", 2, "¿Cuál es la principal causa de muerte tardía en los grandes quemados?", "La infección y la sepsis, por la pérdida de la barrera de la piel.",
        "+La infección y la sepsis|Por la pérdida de la barrera cutánea.",
        "-La migraña|No es una causa de muerte.",
        "-El dolor de muelas|No es una causa de muerte.",
        "-La miopía|No tiene relación."),
    ]),

    "anatomia-patologica": s("schwartz-qmd", [
      t("A", "La escara es el tejido necrótico de la quemadura profunda, que se coloniza y debe retirarse. Las quemaduras circunferenciales de espesor total forman un anillo rígido que comprime: en el tórax limita la respiración y en los miembros produce síndrome compartimental. La cicatrización anómala produce cicatrices hipertróficas y contracturas."),
      q("B", "rqmd-ap-1", "terapeutica", 2, "¿Qué es una escarotomía?", "Una incisión de la escara rígida de una quemadura circunferencial para liberar la compresión.",
        "+Una incisión de la escara para liberar la compresión|En quemaduras circunferenciales.",
        "-Una vacuna|Es un procedimiento quirúrgico.",
        "-Un antibiótico|Es un procedimiento quirúrgico.",
        "-Un tipo de vendaje compresivo|Es una incisión."),
    ]),

    manifestaciones: s("abls-qmd", [
      t("A", "Dolor, eritema, ampollas, piel pálida o carbonizada según la profundidad. En la inhalación: tos, hollín, ronquera, estridor, disnea. En la intoxicación por monóxido: cefalea, náuseas, confusión, coma. En la eléctrica: arritmias, lesiones de entrada y salida, mioglobinuria. En el shock: taquicardia, hipotensión, oliguria."),
      q("A", "rqmd-man-1", "clinica", 1, "¿Qué síntoma sugiere una intoxicación por monóxido de carbono en un incendio?", "La cefalea con náuseas y confusión.",
        "+La cefalea con náuseas y confusión|El oxímetro puede ser normal.",
        "-El hambre intensa|No es lo típico.",
        "-La picazón de los pies|No es lo típico.",
        "-La miopía|No tiene relación."),
    ]),

    semiologia: s("abls-qmd atls-qmd", [
      t("A", "Evaluación primaria: vía aérea (hollín, edema, ronquera), respiración (quemaduras torácicas circunferenciales), circulación (pulsos, perfusión, accesos), neurológico, exposición con prevención de la hipotermia. Secundaria: mecanismo, hora, lugar cerrado, superficie y profundidad, lesiones asociadas, antecedentes y vacuna antitetánica."),
      q("A", "rqmd-sem-1", "clinica", 1, "¿Qué dato del interrogatorio aumenta la sospecha de lesión por inhalación?", "Que el incendio haya ocurrido en un lugar cerrado.",
        "+Que el incendio haya sido en un lugar cerrado|Aumenta la inhalación de humo.",
        "-Que haya sido de día|No cambia la sospecha.",
        "-Que el paciente sea alto|No tiene relación.",
        "-Que lleve anteojos|No tiene relación."),
    ]),

    diagnostico: s("abls-qmd", [
      cad("A", "Evaluación del quemado", "Detener|Alejar de la fuente|Enfriar.", "Primaria|Vía aérea, respiración, circulación|Inhalación y monóxido.", "Extensión|Regla de los nueves o Lund y Browder|Porcentaje quemado.", "Profundidad|Aspecto, dolor, relleno|Superficial a espesor total.", "Destino|Criterios de derivación|Centro de quemados."),
      q("B", "rqmd-dx-1", "diagnostico", 2, "¿Qué estudio pedís si sospechás intoxicación por monóxido de carbono?", "La carboxihemoglobina en una gasometría.",
        "+La carboxihemoglobina en gases|El oxímetro no la detecta.",
        "-Solo el oxímetro de pulso|No detecta el monóxido.",
        "-Una ecografía abdominal|No detecta el monóxido.",
        "-Una radiografía de mano|No detecta el monóxido."),
    ]),

    criterios: s("abls-qmd", [
      t("A", "La superficie se calcula con la regla de los nueves en adultos y la tabla de Lund y Browder en niños; la palma del paciente equivale a cerca del uno por ciento. Solo se cuentan las quemaduras de espesor parcial y total. Los criterios de derivación incluyen la extensión, la profundidad, las zonas especiales, los mecanismos eléctrico y químico, la inhalación, las comorbilidades y la edad."),
      q("B", "rqmd-cri-1", "clinica", 2, "¿Qué porcentaje de superficie corporal tiene cada miembro inferior de un adulto según la regla de los nueves?", "El 18 por ciento: nueve la cara anterior y nueve la posterior.",
        "+El 18 por ciento|Nueve la cara anterior y nueve la posterior.",
        "-El 1 por ciento|Corresponde al periné.",
        "-El 50 por ciento|Es demasiado para un miembro.",
        "-El 4 por ciento|Es demasiado poco."),
    ], ["Umbrales de superficie y criterios según la guía vigente."]),

    laboratorio: s("abls-qmd", [
      t("A", "Hemograma con hematocrito (hemoconcentración), ionograma, función renal, glucemia, gases arteriales con carboxihemoglobina y lactato, CPK y mioglobina en orina en quemaduras eléctricas y por aplastamiento, albúmina, coagulación, grupo y factor. Electrocardiograma en las quemaduras eléctricas. Cultivos ante signos de infección."),
      q("B", "rqmd-lab-1", "diagnostico", 2, "¿Qué estudio hacés siempre en una quemadura eléctrica?", "Un electrocardiograma, por el riesgo de arritmias, y CPK por la rabdomiólisis.",
        "+Electrocardiograma y CPK|Por arritmias y rabdomiólisis.",
        "-Solo una radiografía de tórax|No evalúa arritmias ni músculo.",
        "-Una endoscopia|No es lo indicado.",
        "-Ninguno|Requiere estudios."),
    ]),

    imagenes: s("atls-qmd", [
      t("A", "La radiografía de tórax evalúa la inhalación y la sobrecarga, aunque al inicio puede ser normal. La broncoscopía confirma la lesión de la vía aérea. Las imágenes del trauma se piden según el mecanismo (caídas, explosiones). La ecografía ayuda a guiar la reposición y los accesos venosos."),
      q("B", "rqmd-img-1", "diagnostico", 2, "¿Qué estudio confirma una lesión por inhalación de la vía aérea?", "La broncoscopía, que muestra hollín, edema y lesión de la mucosa.",
        "+La broncoscopía|Muestra hollín, edema y lesión.",
        "-La ecografía de tiroides|No evalúa la vía aérea.",
        "-La densitometría|No evalúa la vía aérea.",
        "-El fondo de ojo|No evalúa la vía aérea."),
    ]),

    diferenciales: s("schwartz-qmd", [
      t("A", "Síndrome de Stevens-Johnson y necrólisis epidérmica tóxica (desprendimiento de la piel por fármacos), síndrome de piel escaldada estafilocócica en niños, dermatitis de contacto, celulitis, congelamiento, lesiones por maltrato, enfermedades ampollares autoinmunes."),
      q("B", "rqmd-dif-1", "diferencial", 2, "¿Qué enfermedad produce desprendimiento extenso de la piel parecido a una quemadura después de tomar un fármaco?", "La necrólisis epidérmica tóxica, que se trata en una unidad de quemados.",
        "+La necrólisis epidérmica tóxica|Se trata como un gran quemado.",
        "-La varicela|No produce ese desprendimiento.",
        "-El acné|No produce desprendimiento.",
        "-La urticaria simple|No produce desprendimiento."),
    ]),

    "tto-no-farmacologico": s("abls-qmd schwartz-qmd", [
      t("A", "Enfriar con agua templada, retirar ropa y anillos, cubrir con apósitos limpios, prevenir la hipotermia, elevar los miembros, no reventar ampollas grandes de forma rutinaria, curaciones con apósitos adecuados, escarotomía en quemaduras circunferenciales con compromiso, escisión temprana e injerto en las profundas, nutrición hipercalórica e hiperproteica temprana, rehabilitación y férulas para evitar contracturas, apoyo psicológico."),
      q("A", "rqmd-tnf-1", "terapeutica", 1, "¿Por qué no se usa hielo para enfriar una quemadura?", "Porque produce vasoconstricción, profundiza la lesión y favorece la hipotermia.",
        "+Profundiza la lesión y favorece la hipotermia|Se usa agua templada.",
        "-Porque el hielo es caro|No es el motivo.",
        "-Porque calma demasiado el dolor|No es el motivo.",
        "-Sí se usa siempre|Está contraindicado."),
    ]),

    "tto-farmacologico": s("abls-qmd", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Gran quemado|Cristaloides balanceados|Fórmula inicial y ajuste por diuresis",
        "Dolor|Opioides endovenosos, analgesia multimodal|Curaciones con analgesia",
        "Inhalación y monóxido|Oxígeno al cien por ciento|Intubación temprana si hay compromiso",
        "Quemaduras profundas|Antimicrobianos tópicos o apósitos con plata|Según el centro",
        "Tétanos|Vacuna y gammaglobulina según el esquema|Revisar antecedentes",
      ]),
      far("A", "cristaloides"),
      far("A", "sulfadiazina-plata"),
      far("B", "morfina"),
      q("A", "rqmd-tf-1", "terapeutica", 1, "¿Qué guía la reposición de líquidos en un gran quemado?", "La diuresis horaria medida con sonda vesical.",
        "+La diuresis horaria con sonda vesical|Se ajusta el ritmo según la meta.",
        "-Solo la fórmula inicial sin ajustar|Debe ajustarse.",
        "-El color de la quemadura|No guía la reposición.",
        "-La temperatura ambiente|No guía la reposición."),
      q("B", "rqmd-tf-2", "terapeutica", 2, "¿Se indican antibióticos sistémicos profilácticos en todas las quemaduras?", "No: se reservan para infecciones documentadas o sospechadas, para no seleccionar resistencias.",
        "+No, solo ante infección|Para no seleccionar resistencias.",
        "-Sí, siempre de amplio espectro|Selecciona resistencias.",
        "-Sí, por un año|No está indicado.",
        "-Sí, por vía tópica en los ojos|No es lo indicado de rutina."),
      q("C", "rqmd-tf-3", "terapeutica", 3, "¿Qué riesgo tiene la reposición excesiva de líquidos?", "Edema, síndrome compartimental abdominal y de miembros, y edema de pulmón.",
        "+Edema y síndromes compartimentales|Y edema de pulmón.",
        "-Ninguno|Tiene riesgos importantes.",
        "-Deshidratación|El riesgo es la sobrecarga.",
        "-Hipoglucemia siempre|No es el riesgo principal."),
    ], ["Fórmulas, umbrales de reposición y metas de diuresis según la guía vigente."]),

    mecanismos: s("abls-qmd guyton-qmd", [
      t("A", "Cristaloides: reponen el volumen perdido al intersticio. Oxígeno al cien por ciento: acorta la vida media de la carboxihemoglobina. Hidroxocobalamina: se une al cianuro y forma cianocobalamina que se elimina. Opioides: actúan sobre los receptores mu. Antimicrobianos tópicos: reducen la colonización de la escara."),
      q("B", "rqmd-mec-1", "terapeutica", 2, "¿Qué antídoto se usa en la intoxicación por cianuro en incendios?", "La hidroxocobalamina, que se une al cianuro.",
        "+La hidroxocobalamina|Se une al cianuro y se elimina.",
        "-La insulina|No es un antídoto del cianuro.",
        "-El paracetamol|No es un antídoto del cianuro.",
        "-La vitamina C|No es el antídoto."),
    ], ["Indicación y dosis según la guía vigente."]),

    indicaciones: s("abls-qmd", [
      t("A", "Reposición endovenosa: quemaduras extensas sobre el umbral de la guía. Intubación: compromiso de la vía aérea o inhalación con signos de progresión. Oxígeno al cien por ciento: sospecha de monóxido. Escarotomía: quemaduras circunferenciales con compromiso respiratorio o vascular. Injerto: espesor total y parcial profundo. Derivación: criterios del centro de quemados."),
      q("A", "rqmd-ind-1", "terapeutica", 1, "¿Cuándo está indicada una escarotomía?", "En quemaduras circunferenciales profundas que comprometen la respiración o la circulación de un miembro.",
        "+En circunferenciales con compromiso respiratorio o vascular|Libera la compresión.",
        "-En toda quemadura superficial|No está indicada.",
        "-Nunca|Está indicada en ese contexto.",
        "-En las ampollas pequeñas|No es lo indicado."),
    ]),

    adversos: s("abls-qmd", [
      t("A", "Exceso de líquidos: edema, síndrome compartimental, edema de pulmón. Opioides: depresión respiratoria, constipación, tolerancia. Sulfadiazina de plata: leucopenia, alergia, retraso de la epitelización. Intubación: neumonía asociada, lesión de la vía aérea. Sonda y catéteres: infecciones."),
      q("B", "rqmd-adv-1", "terapeutica", 2, "¿Qué efecto hematológico puede dar la sulfadiazina de plata?", "Una leucopenia transitoria, que suele resolverse sola.",
        "+Una leucopenia transitoria|Suele resolverse sola.",
        "-Una policitemia grave|No es lo típico.",
        "-Una trombocitosis siempre|No es lo típico.",
        "-Ninguno|Puede dar leucopenia."),
    ]),

    "comp-agudas": s("abls-qmd", [
      t("A", "Shock por hipovolemia, obstrucción de la vía aérea por edema, intoxicación por monóxido y cianuro, arritmias en las eléctricas, rabdomiólisis y lesión renal aguda, síndrome compartimental, hipotermia, infección de la quemadura y sepsis, úlceras de estrés, trombosis."),
      q("C", "rqmd-ca-1", "clinica", 3, "¿Por qué la mioglobinuria en una quemadura eléctrica requiere más líquidos?", "Porque la mioglobina daña los túbulos renales; se aumenta la diuresis para eliminarla y proteger el riñón.",
        "+Para eliminar la mioglobina y proteger el riñón|Daña los túbulos renales.",
        "-Porque la mioglobina deshidrata la piel|No es el mecanismo.",
        "-No requiere más líquidos|Sí los requiere.",
        "-Porque baja el potasio|No es el motivo principal."),
    ]),

    "comp-cronicas": s("schwartz-qmd", [
      t("A", "Cicatrices hipertróficas y queloides, contracturas que limitan el movimiento, alteraciones estéticas, prurito crónico, dolor neuropático, estrés postraumático y depresión, alteraciones del crecimiento en niños, carcinoma escamoso sobre cicatrices crónicas (úlcera de Marjolin)."),
      q("B", "rqmd-cc-1", "integracion", 2, "¿Qué es la úlcera de Marjolin?", "Un carcinoma escamoso que aparece sobre una cicatriz de quemadura crónica.",
        "+Un carcinoma escamoso sobre cicatriz crónica|Aparece años después.",
        "-Una quemadura nueva|Es un cáncer sobre cicatriz.",
        "-Una infección viral|Es un cáncer sobre cicatriz.",
        "-Una alergia|Es un carcinoma escamoso."),
    ]),

    pronostico: s("abls-qmd", [
      t("A", "La mortalidad aumenta con la superficie quemada, la edad avanzada y la lesión por inhalación. Las quemaduras superficiales curan sin secuelas; las profundas dejan cicatrices. Los centros especializados con escisión temprana, nutrición y control de infecciones mejoraron mucho la supervivencia."),
      q("A", "rqmd-pro-1", "clinica", 1, "¿Qué tres factores aumentan más la mortalidad de un quemado?", "La superficie quemada, la edad avanzada y la lesión por inhalación.",
        "+Superficie, edad avanzada e inhalación|Son los factores principales.",
        "-El color de pelo|No influye en la mortalidad.",
        "-La estatura|No influye en la mortalidad.",
        "-El signo del zodíaco|No tiene ninguna relación."),
    ]),

    prevencion: s("oms-qmd sap-qmd", [
      t("A", "Supervisar a los niños en la cocina, mantener mangos de ollas hacia adentro, regular la temperatura del agua caliente, alejar líquidos calientes y planchas del alcance de los niños, detectores de humo, instalaciones de gas y electricidad seguras, no fumar en la cama, almacenamiento seguro de químicos, uso de protección en el trabajo, prevención del maltrato."),
      q("A", "rqmd-pre-1", "integracion", 1, "¿Qué medida previene las escaldaduras en niños pequeños?", "Supervisarlos en la cocina y girar los mangos de las ollas hacia adentro.",
        "+Supervisión en la cocina y mangos hacia adentro|Previene escaldaduras.",
        "-Dejarlos solos en la cocina|Aumenta el riesgo.",
        "-Calentar más el agua|Aumenta el riesgo.",
        "-Nada|Hay medidas eficaces."),
    ]),

    seguimiento: s("schwartz-qmd", [
      t("A", "Curaciones y control de la epitelización, prevención y tratamiento de cicatrices con presoterapia y siliconas, fisioterapia y terapia ocupacional, cirugías reconstructivas, control del prurito y del dolor, apoyo psicológico, reinserción escolar y laboral, seguimiento del crecimiento en niños."),
      q("B", "rqmd-seg-1", "terapeutica", 2, "¿Qué medida reduce las cicatrices hipertróficas después de una quemadura?", "La presoterapia con prendas compresivas y las láminas de silicona.",
        "+Presoterapia y siliconas|Reducen las cicatrices hipertróficas.",
        "-Exponer la cicatriz al sol|Empeora la cicatriz.",
        "-No hacer nada siempre|Hay medidas eficaces.",
        "-Rascar la cicatriz|Empeora la cicatriz."),
    ]),

    comunitaria: s("oms-qmd", [
      t("A", "Las quemaduras se concentran en hogares con condiciones precarias: braseros, garrafas, velas, cables expuestos. Las campañas de prevención en invierno y en las fiestas (pirotecnia) reducen los casos. El acceso a centros de quemados y la rehabilitación son desiguales. La primera ayuda correcta (agua templada) cambia el pronóstico."),
      q("A", "rqmd-com-1", "integracion", 1, "¿Qué fuente de quemaduras aumenta en las fiestas de fin de año?", "La pirotecnia, que produce quemaduras de manos, cara y ojos.",
        "+La pirotecnia|Produce quemaduras de manos, cara y ojos.",
        "-La lluvia|No produce quemaduras.",
        "-El frío|No es la causa típica en las fiestas.",
        "-La música|No produce quemaduras."),
    ]),

    integracion: s("abls-qmd harrison-qmd", [
      tab("A", "Quemaduras en otras áreas", "Área|Qué hay que saber", [
        "Trauma|Evaluación primaria y lesiones asociadas",
        "Toxicología|Monóxido y cianuro",
        "Nefrología|Mioglobinuria y lesión renal",
        "Infectología|Infección de la quemadura y sepsis",
        "Pediatría|Lund y Browder, maltrato",
      ]),
      q("B", "rqmd-int-1", "integracion", 2, "¿Qué tratamiento recibe una intoxicación grave por monóxido de carbono además del oxígeno al cien por ciento?", "En casos seleccionados, oxígeno hiperbárico, según la guía y la disponibilidad.",
        "+Oxígeno hiperbárico en casos seleccionados|Según la guía y la disponibilidad.",
        "-Antibióticos|No tratan el monóxido.",
        "-Insulina|No trata el monóxido.",
        "-Nada más|Puede requerir hiperbárico."),
    ], ["Indicaciones de oxígeno hiperbárico según la guía vigente."]),

    casos: s("abls-qmd sap-qmd", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Joaquín, 2 años, se volcó una taza de té caliente en el pecho. ¿Qué hacés?", "Enfrío con agua templada, retiro la ropa, calculo la superficie con Lund y Browder, evalúo la profundidad, doy analgesia, cubro con apósito limpio, evalúo maltrato y derivo si cumple criterios."),
      trib("B", "Caso 2 (ficticio). Roberto, 50 años, rescatado de un incendio en su casa, con hollín en la boca y ronquera. ¿Qué hacés?", "Oxígeno al cien por ciento, evaluación de la vía aérea con intubación temprana si progresa, carboxihemoglobina y lactato, pienso en cianuro, reposición según la superficie y derivo a un centro de quemados."),
      trib("C", "Caso 3 (ficticio). Darío, 35 años, electricista, quemadura eléctrica con lesiones pequeñas en mano y pie. ¿Qué hacés?", "Electrocardiograma y monitoreo, CPK y orina para mioglobina, reposición generosa si hay mioglobinuria, vigilancia del síndrome compartimental y derivación, porque el daño profundo suele ser mayor que el visible."),
    ]),

    preguntas: s("guyton-qmd schwartz-qmd", [
      trib("B", "¿Por qué la quemadura superficial no se cuenta en la superficie para la reposición?", "Porque no produce la fuga capilar significativa que lleva a la hipovolemia."),
      trib("B", "¿Por qué el gran quemado necesita mucha nutrición?", "Por el estado hipermetabólico con gran gasto de energía y proteínas."),
      trib("C", "¿Por qué se intuba temprano en la inhalación?", "Porque el edema puede cerrar la vía aérea en horas y luego intubar es muy difícil."),
      trib("C", "¿Por qué la escaldadura con bordes netos sugiere maltrato?", "Porque indica inmersión forzada sin salpicaduras."),
    ]),

    bibliografia: s("abls-qmd atls-qmd sap-qmd oms-qmd schwartz-qmd guyton-qmd harrison-qmd", [
      t("A", "El contenido sigue el curso de soporte vital avanzado en quemados, el curso de soporte vital avanzado en trauma, las recomendaciones de la Sociedad Argentina de Pediatría y de la OMS, y los tratados de cirugía, fisiología y medicina interna. Las fórmulas y metas se cotejan con la edición vigente."),
    ]),
  },
};
