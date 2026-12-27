import type { ExpedienteManual } from "../types";
import { BILIAR_2 } from "./biliar-2";
import { BILIAR_ORAL } from "./biliar-oral";
import { cad, corr, perla, q, s, t, tab } from "./kit";

/*
 * Expediente de litiasis biliar y sus complicaciones (colecistitis, coledocolitiasis, colangitis y pancreatitis
 * biliar). Criterios de Tokio y Atlanta, tiempos quirúrgicos, esquemas y dosis en "verificar".
 */
export const BILIAR_EXPEDIENTE: ExpedienteManual = {
  id: "biliar",
  campaign: "biliar",
  resumen:
    "Los cálculos de la vesícula son muy frecuentes y casi siempre silenciosos. Cuando obstruyen dan cólico biliar; si la obstrucción persiste, colecistitis; si migran al colédoco, ictericia, colangitis o pancreatitis. La ecografía es el estudio inicial, y la colecistectomía, el tratamiento de la litiasis sintomática.",
  relacionados: ["abdomen", "hepatitis", "sepsis", "cirrosis", "consumo-alcohol"],
  oral: BILIAR_ORAL,
  secciones: {
    definicion: s("michans sabiston", [
      t("A", "La litiasis biliar (colelitiasis) es la presencia de cálculos en la vesícula. Sus formas clínicas son: litiasis asintomática; cólico biliar (dolor por obstrucción transitoria del cístico); colecistitis aguda (inflamación de la vesícula por obstrucción persistente); coledocolitiasis (cálculos en el colédoco); colangitis aguda (infección de la vía biliar obstruida); y pancreatitis aguda biliar (por obstrucción de la ampolla)."),
      t("B", "El «cólico» biliar no es cólico: el dolor es constante, no ondulante, porque la vesícula se distiende contra un cístico obstruido. Dura menos de unas 6 horas; si persiste más, con fiebre, hay que pensar en colecistitis.", "Un nombre engañoso"),
      q("A", "bil-def-1", "conocimiento", 1, "¿Qué diferencia el cólico biliar de la colecistitis aguda?", "El cólico es una obstrucción transitoria, con dolor que cede en horas y sin inflamación; la colecistitis es una obstrucción persistente con inflamación, dolor prolongado, fiebre y signo de Murphy.",
        "+En el cólico la obstrucción es transitoria; en la colecistitis persiste y hay inflamación|La duración y la fiebre los separan.",
        "-Son lo mismo con distinto nombre|Tienen distinto mecanismo y tratamiento.",
        "-La colecistitis no tiene dolor|Tiene dolor prolongado.",
        "-El cólico siempre da ictericia|La ictericia sugiere coledocolitiasis."),
    ]),

    clasificacion: s("robbins-abd sabiston", [
      tab("A", "Tipos de cálculos", "Tipo|Composición|Asociaciones", [
        "De colesterol|Colesterol (los más frecuentes en Occidente)|Mujeres, obesidad, embarazo, estrógenos, descenso rápido de peso",
        "Pigmentarios negros|Bilirrubinato de calcio|Hemólisis crónica, cirrosis",
        "Pigmentarios marrones|Bilirrubinato y ácidos grasos, formados en la vía biliar|Infección y estasis biliar",
      ]),
      q("B", "bil-cla-1", "integracion", 2, "Una adolescente con esferocitosis hereditaria tiene cálculos en la vesícula. ¿De qué tipo son probablemente?", "Pigmentarios negros: la hemólisis crónica aumenta la bilirrubina no conjugada que precipita como bilirrubinato de calcio.",
        "+Pigmentarios negros por hemólisis|La bilirrubina en exceso precipita.",
        "-De colesterol por obesidad|No es la asociación de la hemólisis.",
        "-Marrones por infección|Se forman en la vía biliar con infección.",
        "-De oxalato de calcio|Son cálculos renales."),
    ]),

    epidemiologia: s("sabiston harrison", [
      t("A", "La litiasis biliar es muy frecuente en adultos, más en mujeres y con la edad, y es especialmente prevalente en la población de América Latina con ascendencia indígena. La mayoría es asintomática y nunca dará síntomas; una pequeña proporción por año desarrolla síntomas o complicaciones. La colecistectomía es una de las cirugías abdominales más realizadas."),
      q("A", "bil-epi-1", "conocimiento", 1, "¿Cómo es la evolución natural de la mayoría de los cálculos vesiculares?", "La mayoría permanece asintomática; solo una pequeña proporción por año da síntomas o complicaciones.",
        "+La mayoría queda asintomática toda la vida|Por eso no se operan de rutina.",
        "-Todos terminan en colecistitis|Solo una minoría se complica.",
        "-Se disuelven solos siempre|No es la regla.",
        "-Todos producen cáncer|El cáncer de vesícula es raro."),
    ], ["Prevalencia regional y tasa anual de síntomas según los datos vigentes."]),

    etiologia: s("robbins-abd guyton-abd", [
      t("A", "Los cálculos de colesterol se forman cuando se suman tres factores: bilis sobresaturada de colesterol (más colesterol o menos sales biliares y fosfolípidos), nucleación acelerada (cristales que se agregan sobre moco) e hipomotilidad vesicular (estasis). Los pigmentarios se forman por exceso de bilirrubina no conjugada (hemólisis) o por infección de la vía biliar."),
      q("B", "bil-eti-1", "fisiopatologia", 2, "¿Por qué el descenso rápido de peso favorece los cálculos?", "Porque se moviliza colesterol que se excreta en la bilis (sobresaturación) y la vesícula se contrae menos por la menor ingesta (estasis).",
        "+Por sobresaturación de colesterol y estasis vesicular|Por eso se previene en la cirugía bariátrica.",
        "-Porque baja el colesterol de la bilis|Es al revés: aumenta.",
        "-Porque aumenta la hemólisis|No es el mecanismo.",
        "-No los favorece|Es un factor de riesgo conocido."),
    ]),

    factores: s("sabiston robbins-abd", [
      t("A", "Sexo femenino, edad, embarazos, estrógenos y anticonceptivos, obesidad, descenso rápido de peso y cirugía bariátrica, ayuno prolongado y nutrición parenteral, diabetes, ascendencia indígena latinoamericana, hemólisis crónica, cirrosis, resección del íleon o enfermedad de Crohn ileal (se pierden sales biliares), fármacos como la ceftriaxona y los fibratos."),
      q("B", "bil-fac-1", "fisiopatologia", 2, "¿Por qué la resección del íleon terminal favorece los cálculos de colesterol?", "Porque en el íleon terminal se reabsorben las sales biliares: sin él disminuye el pool de sales y el colesterol queda sin solubilizar.",
        "+Porque se pierden sales biliares y el colesterol no se solubiliza|Se interrumpe la circulación enterohepática.",
        "-Porque aumenta la absorción de grasas|La absorción de grasas disminuye.",
        "-Porque produce hemólisis|No la produce.",
        "-No tiene relación|Es un factor de riesgo conocido."),
    ]),

    anatomia: s("latarjet-abd sabiston", [
      t("A", "La vesícula tiene fondo, cuerpo, infundíbulo (bolsa de Hartmann) y cuello, que sigue en el conducto cístico. El cístico se une al conducto hepático común para formar el colédoco, que desemboca con el conducto pancreático (Wirsung) en la ampolla de Vater, controlada por el esfínter de Oddi. El triángulo hepatocístico (de Calot), entre el cístico, el hepático común y el borde del hígado, contiene la arteria cística: identificarlo bien evita lesionar la vía biliar."),
      corr("B", "Ampolla de Vater", "Desembocadura común del colédoco y del Wirsung", "Cálculo enclavado en la ampolla", "Obstruye a la vez la bilis (ictericia) y el jugo pancreático (pancreatitis biliar)"),
      perla("B", "El dolor biliar puede irradiarse a la escápula derecha: la irritación del diafragma se refiere por el nervio frénico (C3–C5) al hombro."),
      q("B", "bil-ana-1", "integracion", 2, "¿Por qué un cálculo puede causar a la vez ictericia y pancreatitis?", "Porque el colédoco y el conducto pancreático desembocan juntos en la ampolla de Vater: un cálculo allí obstruye ambos.",
        "+Porque el colédoco y el Wirsung comparten la ampolla de Vater|Un cálculo enclavado obstruye los dos.",
        "-Porque el páncreas fabrica bilis|No la fabrica.",
        "-Porque la vesícula drena en el páncreas|Drena por el cístico al colédoco.",
        "-Es una coincidencia|Hay una relación anatómica."),
    ]),

    histologia: s("robbins-abd", [
      t("A", "La vesícula tiene un epitelio cilíndrico simple que absorbe agua y electrolitos y concentra la bilis, una lámina propia, una capa muscular y una serosa; no tiene muscular de la mucosa ni submucosa. En la colecistitis crónica la mucosa se invagina entre las fibras musculares formando senos de Rokitansky-Aschoff."),
      q("C", "bil-his-1", "fisiopatologia", 3, "¿Qué función del epitelio vesicular favorece la formación de cálculos?", "Concentra la bilis absorbiendo agua: aumenta la concentración de colesterol y favorece su precipitación si la bilis está sobresaturada.",
        "+La concentración de la bilis por absorción de agua|Aumenta la concentración de solutos.",
        "-La secreción de ácido clorhídrico|No la realiza.",
        "-La producción de insulina|No la realiza.",
        "-La absorción de hierro|No la realiza."),
    ]),

    fisiologia: s("guyton-abd", [
      t("A", "El hígado secreta bilis en forma continua; entre comidas se almacena y concentra en la vesícula. Al llegar grasas al duodeno se libera colecistocinina, que contrae la vesícula y relaja el esfínter de Oddi. Las sales biliares emulsionan las grasas, se reabsorben en el íleon terminal y vuelven al hígado (circulación enterohepática)."),
      q("A", "bil-fis-1", "fisiopatologia", 1, "¿Por qué el dolor biliar aparece después de una comida grasa?", "Porque las grasas liberan colecistocinina, que contrae la vesícula contra un cístico obstruido por un cálculo.",
        "+Porque la colecistocinina contrae la vesícula contra un cístico obstruido|La comida grasa es el estímulo más potente.",
        "-Porque la grasa irrita la mucosa del estómago|No explica el dolor biliar.",
        "-Porque la grasa disuelve los cálculos|No los disuelve.",
        "-Porque baja la colecistocinina|La aumenta."),
    ]),

    bioquimica: s("guyton-abd robbins-abd", [
      t("A", "El colesterol es insoluble en agua: en la bilis se mantiene disuelto en micelas con sales biliares y en vesículas con fosfolípidos (lecitina). Si el colesterol supera la capacidad de solubilización, la bilis se sobresatura y precipitan cristales de monohidrato de colesterol. La bilirrubina conjugada es soluble; la no conjugada, en exceso, precipita con calcio."),
      q("B", "bil-bio-1", "fisiopatologia", 2, "¿Qué mantiene el colesterol disuelto en la bilis?", "Las sales biliares y los fosfolípidos, que lo incorporan en micelas y vesículas.",
        "+Las sales biliares y los fosfolípidos|Forman micelas y vesículas.",
        "-La bilirrubina conjugada|No solubiliza el colesterol.",
        "-El ácido clorhídrico|No interviene.",
        "-La amilasa|Es una enzima pancreática."),
    ]),

    "fp-molecular": s("robbins-abd", [
      cad("A", "De la bilis al cálculo de colesterol", "Sobresaturación|Más colesterol o menos sales y fosfolípidos|Estrógenos, obesidad, descenso de peso, pérdida de sales.", "Nucleación|Cristales de colesterol se agregan|Sobre moco y proteínas de la vesícula.", "Estasis|La vesícula se vacía mal|Embarazo, ayuno, nutrición parenteral.", "Crecimiento|Barro biliar y luego cálculos|Pueden quedarse silenciosos o migrar."),
      t("B", "Los estrógenos aumentan la secreción de colesterol en la bilis, y la progesterona relaja la vesícula: por eso el embarazo suma sobresaturación y estasis.", "Hormonas"),
      q("B", "bil-fpm-1", "fisiopatologia", 2, "¿Por qué el embarazo favorece los cálculos?", "Los estrógenos aumentan el colesterol en la bilis y la progesterona reduce la contracción vesicular: sobresaturación más estasis.",
        "+Por más colesterol en la bilis y una vesícula que se vacía menos|Estrógenos y progesterona.",
        "-Porque el feto produce bilis|El feto no aporta bilis a la madre.",
        "-Porque aumentan las sales biliares|No es el mecanismo.",
        "-No los favorece|Es un factor de riesgo conocido."),
    ]),

    "fp-sistemica": s("sabiston guyton-abd", [
      cad("A", "Dónde se trabe el cálculo decide el cuadro", "Cístico transitorio|Cólico biliar|Dolor que cede al desobstruirse.", "Cístico persistente|Colecistitis aguda|Distensión, isquemia de la pared, inflamación química e infección secundaria.", "Colédoco|Coledocolitiasis con colestasis|Ictericia, coluria, acolia y prurito.", "Colédoco con infección|Colangitis aguda|Bacterias en bilis a presión pasan a la sangre: sepsis.", "Ampolla de Vater|Pancreatitis biliar|Reflujo y aumento de presión en el Wirsung, activación de enzimas dentro del páncreas."),
      t("B", "En la pancreatitis la tripsina se activa dentro de la célula acinar y activa al resto de las enzimas: el páncreas se autodigiere. La inflamación local puede volverse sistémica, con fuga capilar, hipovolemia y falla de órganos.", "Pancreatitis"),
      q("B", "bil-fps-1", "fisiopatologia", 2, "¿Por qué la colangitis puede llevar rápido a la sepsis?", "Porque la bilis infectada está a presión en una vía obstruida y las bacterias pasan a la sangre a través de los sinusoides hepáticos.",
        "+Porque la bilis infectada a presión pasa bacterias a la sangre|Por eso el drenaje es urgente.",
        "-Porque la vesícula se perfora siempre|No es el mecanismo de la colangitis.",
        "-Porque el páncreas libera bacterias|Las bacterias vienen de la bilis infectada.",
        "-No lleva a sepsis|Es una causa frecuente de sepsis."),
      q("C", "bil-fps-2", "fisiopatologia", 3, "¿Por qué la pancreatitis grave produce hipovolemia?", "Porque la inflamación sistémica genera fuga capilar y secuestro de líquido en el retroperitoneo y el intestino, además de vómitos y menor ingesta.",
        "+Por fuga capilar y secuestro de líquido, más vómitos|Por eso la hidratación es central.",
        "-Por hemorragia digestiva siempre|No es lo habitual.",
        "-Por poliuria|No es el mecanismo.",
        "-No produce hipovolemia|Es una característica de las graves."),
    ]),

    "anatomia-patologica": s("robbins-abd", [
      t("A", "Colecistitis aguda: vesícula distendida, pared edematosa e inflamada, que puede evolucionar a gangrena, empiema y perforación. Colecistitis crónica: pared engrosada y fibrosa, senos de Rokitansky-Aschoff. La vesícula en porcelana (pared calcificada) y los cálculos grandes se asocian a cáncer de vesícula. En la pancreatitis: edema intersticial o necrosis del parénquima y de la grasa peripancreática (necrosis grasa con saponificación del calcio)."),
      q("B", "bil-ap-1", "fisiopatologia", 2, "¿Por qué puede bajar el calcio en la pancreatitis grave?", "Porque la necrosis grasa libera ácidos grasos que se unen al calcio (saponificación), y el calcio precipita en el tejido necrótico.",
        "+Por saponificación del calcio en la necrosis grasa|Es un marcador de gravedad.",
        "-Porque el páncreas fabrica calcio|No lo fabrica.",
        "-Porque aumenta la parathormona|No es la causa.",
        "-Por la ecografía|No tiene relación."),
    ]),

    manifestaciones: s("argente-abd sabiston", [
      tab("A", "Cómo se presenta cada cuadro", "Cuadro|Clínica", [
        "Cólico biliar|Dolor en epigastrio o hipocondrio derecho, constante, tras comidas, de menos de unas 6 horas, con náuseas",
        "Colecistitis aguda|Dolor que persiste, fiebre, signo de Murphy, leucocitosis",
        "Coledocolitiasis|Dolor biliar con ictericia, coluria, acolia",
        "Colangitis|Fiebre, ictericia y dolor (tríada de Charcot); con hipotensión y confusión, péntada de Reynolds",
        "Pancreatitis biliar|Dolor epigástrico intenso en cinturón, que irradia a la espalda, vómitos",
      ]),
      q("A", "bil-man-1", "clinica", 1, "Fiebre con escalofríos, ictericia y dolor en el hipocondrio derecho. ¿Qué tríada es y qué sugiere?", "Es la tríada de Charcot: sugiere colangitis aguda.",
        "+Tríada de Charcot: colangitis aguda|Es una urgencia que necesita drenaje biliar.",
        "-Tríada de Beck: taponamiento|Es hipotensión, ingurgitación yugular y ruidos apagados.",
        "-Tríada de Whipple: hipoglucemia|No tiene relación.",
        "-Tríada de Virchow: trombosis|No tiene relación."),
    ]),

    semiologia: s("argente-abd", [
      t("A", "Signo de Murphy: al palpar el hipocondrio derecho bajo el reborde costal, el paciente corta la inspiración por dolor, porque la vesícula inflamada baja y choca con la mano. Ictericia de piel y escleras, coluria y acolia en la obstrucción. Vesícula palpable, indolora, en un paciente con ictericia (signo de Courvoisier-Terrier): sugiere obstrucción tumoral baja, no litiásica. En la pancreatitis grave, equimosis periumbilical (Cullen) o en los flancos (Grey Turner)."),
      q("B", "bil-sem-1", "diferencial", 2, "Un hombre de 68 años tiene ictericia indolora, pérdida de peso y una vesícula palpable no dolorosa. ¿Qué sospechás?", "Signo de Courvoisier-Terrier: obstrucción tumoral de la vía biliar distal (como un cáncer de cabeza de páncreas), no litiásica.",
        "+Obstrucción tumoral distal, como cáncer de cabeza de páncreas|La vesícula se distiende porque no está fibrosada.",
        "-Colecistitis aguda litiásica|Sería dolorosa y con fiebre.",
        "-Cólico biliar simple|No da ictericia indolora ni pérdida de peso.",
        "-Hepatitis A|No da vesícula palpable."),
      q("A", "bil-sem-2", "clinica", 1, "¿Qué es el signo de Murphy?", "La interrupción de la inspiración por dolor al palpar el hipocondrio derecho: sugiere colecistitis aguda.",
        "+Corte de la inspiración por dolor al palpar el hipocondrio derecho|Sugiere colecistitis aguda.",
        "-Dolor en la fosa ilíaca derecha al descomprimir|Es el signo de Blumberg.",
        "-Equimosis periumbilical|Es el signo de Cullen.",
        "-Vesícula palpable indolora|Es el signo de Courvoisier-Terrier."),
    ]),

    diagnostico: s("rpg-tokio sabiston", [
      cad("A", "Enfoque del dolor biliar", "Sospecha|Dolor en el hipocondrio derecho o epigastrio|Tras comidas, con o sin fiebre e ictericia.", "Laboratorio|Hemograma, hepatograma, bilirrubina, lipasa|Separa cólico, colecistitis, obstrucción y pancreatitis.", "Ecografía|Estudio inicial|Cálculos, pared, líquido, Murphy ecográfico, colédoco dilatado.", "Completar|Colangiorresonancia o ecoendoscopía si se sospecha coledocolitiasis|La CPRE se reserva para tratar.", "Gravedad|Criterios de Tokio o de Atlanta|Deciden la urgencia del tratamiento."),
      q("A", "bil-dx-1", "diagnostico", 1, "¿Cuál es el estudio inicial ante la sospecha de litiasis o colecistitis?", "La ecografía abdominal: es accesible, no irradia y es muy sensible para los cálculos vesiculares.",
        "+Ecografía abdominal|Muy sensible para cálculos vesiculares.",
        "-Tomografía con contraste de entrada|Es menos sensible para los cálculos.",
        "-CPRE diagnóstica|Es invasiva; se reserva para tratar.",
        "-Radiografía simple de abdomen|La mayoría de los cálculos no son radiopacos."),
    ]),

    criterios: s("rpg-tokio rpg-atlanta", [
      tab("A", "Criterios diagnósticos", "Cuadro|Criterios", [
        "Colecistitis aguda (Tokio)|Signos locales (Murphy, dolor o masa en el hipocondrio derecho) + signos sistémicos (fiebre, leucocitosis, PCR) + imagen compatible",
        "Colangitis aguda (Tokio)|Inflamación sistémica + colestasis (ictericia, hepatograma alterado) + imagen (dilatación de la vía biliar o su causa)",
        "Pancreatitis aguda (Atlanta)|Dos de tres: dolor típico, lipasa o amilasa al triple del límite o más, imagen compatible",
      ]),
      t("B", "La gravedad de la pancreatitis según Atlanta: leve (sin falla de órganos ni complicaciones), moderadamente grave (falla transitoria, de menos de 48 horas, o complicaciones locales) y grave (falla de órganos persistente, de más de 48 horas). Tokio gradúa la colecistitis y la colangitis en leve, moderada y grave según la disfunción de órganos.", "Gravedad"),
      q("B", "bil-cri-1", "diagnostico", 2, "Dolor epigástrico típico y lipasa al cuádruple del límite normal. ¿Hace falta una tomografía para diagnosticar pancreatitis?", "No: con dos de los tres criterios de Atlanta (dolor típico y lipasa al triple o más) el diagnóstico está hecho.",
        "+No, con dolor típico y lipasa alta ya cumple dos criterios|La tomografía se reserva para dudas o complicaciones.",
        "-Sí, siempre en las primeras horas|No cambia el manejo inicial.",
        "-Sí, porque la lipasa no sirve|La lipasa es un criterio.",
        "-Sí, una CPRE para confirmar|La CPRE no es diagnóstica."),
      q("B", "bil-cri-2", "diagnostico", 2, "¿Qué define una pancreatitis grave según Atlanta?", "La falla de órganos que persiste más de 48 horas.",
        "+Falla de órganos persistente por más de 48 horas|Es lo que define la grave.",
        "-Una lipasa muy alta|La lipasa no gradúa la gravedad.",
        "-El dolor muy intenso|No define la gravedad.",
        "-La presencia de cálculos|No define la gravedad."),
    ], ["Criterios de Tokio y de Atlanta, y sus grados de gravedad, en la edición vigente."]),

    laboratorio: s("sabiston harrison", [
      t("A", "Cólico biliar: laboratorio normal. Colecistitis: leucocitosis y PCR alta; bilirrubina y enzimas levemente alteradas. Coledocolitiasis: patrón colestásico (bilirrubina directa, fosfatasa alcalina y GGT altas); al inicio puede haber un pico transitorio de transaminasas. Colangitis: lo anterior con leucocitosis, y hemocultivos. Pancreatitis: lipasa (más específica) o amilasa al triple o más; su valor no indica gravedad; se miden urea, hematocrito, calcio, glucemia, gases y lactato para estratificar."),
      q("B", "bil-lab-1", "diagnostico", 2, "Un paciente con dolor biliar tiene bilirrubina directa, fosfatasa alcalina y GGT altas. ¿Qué sugiere?", "Un patrón colestásico: obstrucción de la vía biliar, como una coledocolitiasis.",
        "+Colestasis por obstrucción de la vía biliar|Sugiere coledocolitiasis.",
        "-Hemólisis|Daría bilirrubina indirecta.",
        "-Hepatitis aguda viral pura|Predominarían las transaminasas muy altas.",
        "-Normalidad|Son valores alterados."),
    ]),

    imagenes: s("sabiston rpg-tokio", [
      t("A", "Ecografía: cálculos con sombra acústica posterior que se movilizan, engrosamiento de la pared, líquido perivesicular, Murphy ecográfico; dilatación del colédoco. Colangiorresonancia y ecoendoscopía: muestran cálculos en el colédoco sin invadir. CPRE: es terapéutica (extrae cálculos, drena). Tomografía: en la pancreatitis no se pide de entrada salvo duda diagnóstica; se reserva para buscar necrosis y complicaciones si la evolución no es buena, después de los primeros días."),
      q("C", "bil-img-1", "diagnostico", 3, "¿Por qué no se pide una tomografía en las primeras horas de una pancreatitis con diagnóstico claro?", "Porque la necrosis tarda días en definirse y la tomografía temprana no cambia el tratamiento inicial; se reserva para dudas o mala evolución.",
        "+Porque la necrosis tarda en definirse y no cambia el manejo inicial|Se pide si hay dudas o mala evolución.",
        "-Porque el páncreas no se ve en la tomografía|Se ve bien.",
        "-Porque el contraste cura la pancreatitis|No la cura.",
        "-Porque hay que hacer primero una CPRE a todos|La CPRE tiene indicaciones precisas."),
    ]),

    diferenciales: s("argente-abd harrison", [
      tab("A", "Diferenciales del dolor en el hipocondrio derecho o epigastrio", "Diagnóstico|Pista", [
        "Úlcera péptica|Dolor que se relaciona con el ayuno, antiinflamatorios, Helicobacter",
        "Infarto de cara inferior|Factores de riesgo, electrocardiograma y troponina",
        "Hepatitis aguda|Transaminasas muy altas, sin cálculos que expliquen",
        "Pielonefritis o cólico renal derecho|Puño percusión, disuria, sedimento urinario",
        "Neumonía basal derecha|Fiebre, tos, crepitantes basales",
        "Apendicitis retrocecal o en embarazada|Dolor que migra, localización atípica",
      ]),
      perla("B", "Ante un «dolor de vesícula» en epigastrio de una persona mayor o diabética, el electrocardiograma es obligatorio: el infarto inferior puede doler ahí."),
      q("B", "bil-dif-1", "diferencial", 2, "Un hombre diabético de 62 años con dolor epigástrico y náuseas, ecografía con cálculos y laboratorio normal. ¿Qué no te podés olvidar?", "El electrocardiograma y la troponina: el infarto inferior puede simular dolor biliar, y los cálculos pueden ser un hallazgo.",
        "+El electrocardiograma y la troponina|El infarto inferior puede doler en el epigastrio.",
        "-Nada: los cálculos explican todo|Pueden ser un hallazgo incidental.",
        "-Una endoscopía de entrada sin evaluar el corazón|Primero se descarta lo grave.",
        "-Un urocultivo|No es lo prioritario."),
    ]),

    ...BILIAR_2,
  },
};
