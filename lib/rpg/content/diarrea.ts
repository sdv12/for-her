import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de diarrea aguda en pediatría y síndrome urémico hemolítico. Volúmenes de rehidratación, dosis de
 * zinc y criterios de antibiótico en "verificar".
 */

export const FARMACOS_DIARREA: Record<string, Farmaco> = {
  "sales-rehidratacion": {
    id: "sales-rehidratacion",
    nombre: "Sales de rehidratación oral de baja osmolaridad",
    grupo: "Soluciones de rehidratación",
    diana: "Cotransportador de sodio y glucosa (SGLT1) del enterocito.",
    mecanismo: "El intestino absorbe sodio junto con glucosa a través del SGLT1, que sigue funcionando en la mayoría de las diarreas infecciosas; el agua sigue al sodio. Por eso una solución con proporción justa de glucosa y sodio rehidrata aunque continúe la diarrea.",
    efectos: "Corrige y previene la deshidratación por vía oral. La fórmula de baja osmolaridad reduce el volumen de las deposiciones, los vómitos y la necesidad de hidratación endovenosa frente a la fórmula antigua.",
    indicaciones: "Prevención de la deshidratación en la diarrea (después de cada deposición) y tratamiento de la deshidratación leve a moderada, en pequeños volúmenes frecuentes, incluso con vómitos.",
    contraindicaciones: "Deshidratación grave o shock (hidratación endovenosa), íleo, alteración de la conciencia con riesgo de aspiración, imposibilidad de beber; en esos casos se usa la vía endovenosa o la sonda nasogástrica según el caso.",
    adversos: "Vómitos si se da rápido o en grandes volúmenes. Riesgo de alteraciones del sodio si se prepara mal (concentrada o diluida de más).",
    interacciones: "No se reemplaza por bebidas deportivas, gaseosas ni jugos, que tienen mucha glucosa y poco sodio y pueden empeorar la diarrea por efecto osmótico.",
    eleccion: "Se elige porque es eficaz, barata y segura, y evita la vía endovenosa en la mayoría de los niños.",
    fuentes: ["oms-diarrea", "sap-diarrea", "guyton-dia"],
    verificar: ["Composición vigente y volúmenes por peso según la recomendación vigente."],
  },
  zinc: {
    id: "zinc",
    nombre: "Zinc",
    grupo: "Micronutrientes",
    diana: "Epitelio intestinal y respuesta inmune.",
    mecanismo: "Participa en la reparación del epitelio intestinal, en el transporte de agua y electrolitos y en la inmunidad; en la diarrea se pierde y su déficit prolonga el cuadro.",
    efectos: "Reduce la duración y la gravedad del episodio de diarrea y la frecuencia de episodios en los meses siguientes, sobre todo en niños con riesgo de déficit.",
    indicaciones: "Diarrea aguda en niños, junto con la rehidratación, según la recomendación de la OMS y la epidemiología local de déficit.",
    contraindicaciones: "Hipersensibilidad. No reemplaza la rehidratación.",
    adversos: "Náuseas y vómitos, sobre todo si se da en ayunas.",
    interacciones: "Reduce la absorción de algunos antibióticos (tetraciclinas, quinolonas) y del hierro si se dan juntos.",
    eleccion: "Se elige como complemento barato de la rehidratación que acorta el episodio.",
    fuentes: ["oms-diarrea", "sap-diarrea"],
    verificar: ["Dosis y duración por edad, e indicación en la Argentina según la recomendación vigente."],
  },
};

export const DIARREA_ORAL: PreguntaOral[] = [
  oral("dia-or-desh", 1, "semiologia", "¿Cómo evalúa la deshidratación en un niño con diarrea?",
    "Miro el estado general, si está irritable o letárgico; los ojos hundidos; si bebe con avidez o no puede beber; y el pliegue cutáneo, si se deshace lento o muy lento. También el relleno capilar, la mucosa oral, las lágrimas, la diuresis y el peso. Con eso clasifico, según la OMS, en sin deshidratación, con algún grado de deshidratación o con deshidratación grave.",
    "dia-or-planes",
    "Estado general y ojos hundidos|estado general;irritable;letargic;ojos hundidos|¿Qué mirás primero?|El estado general y los ojos hundidos.",
    "Sed y pliegue cutáneo|sed;bebe;pliegue|¿Qué otros signos?|Si bebe con avidez o no puede beber, y el pliegue cutáneo.",
    "Clasificar en tres grupos|sin deshidratacion;algun grado;grave|¿Cómo clasificás?|Sin deshidratación, con algún grado o con deshidratación grave."),
  oral("dia-or-planes", 2, "tto-no-farmacologico", "¿Cuáles son los planes de tratamiento de la diarrea según la deshidratación?",
    "Sin deshidratación, el plan A: en casa, más líquidos y sales de rehidratación oral después de cada deposición, seguir alimentando y pautas de alarma. Con algún grado de deshidratación, el plan B: rehidratación oral supervisada con sales en pequeños volúmenes frecuentes durante unas horas, y reevaluar. Con deshidratación grave, el plan C: hidratación endovenosa rápida con solución cristaloide, o por sonda nasogástrica si no hay acceso, y reevaluar.",
    "dia-or-sro",
    "Plan A en casa|plan a;en casa|¿Qué hacés si no está deshidratado?|Plan A: líquidos y sales en casa, seguir alimentando.",
    "Plan B: rehidratación oral supervisada|plan b;supervisad|¿Y con algún grado de deshidratación?|Plan B: sales de rehidratación oral supervisadas por unas horas.",
    "Plan C: endovenosa rápida|plan c;endovenosa|¿Y si está grave?|Plan C: hidratación endovenosa rápida."),
  oral("dia-or-sro", 2, "mecanismos", "¿Por qué funcionan las sales de rehidratación oral si el niño sigue con diarrea?",
    "Porque el intestino absorbe sodio acoplado a glucosa por el cotransportador SGLT1, que sigue funcionando en la mayoría de las diarreas infecciosas aunque las toxinas aumenten la secreción. El agua sigue al sodio. La proporción de glucosa y sodio de las sales de baja osmolaridad maximiza esa absorción sin agregar carga osmótica, a diferencia de las gaseosas o los jugos.",
    null,
    "Cotransporte de sodio y glucosa|sglt1;cotransport;sodio y glucosa|¿Qué mecanismo usa?|El cotransporte de sodio y glucosa por el SGLT1.",
    "Sigue funcionando en la diarrea|sigue funcionando;conserva|¿Por qué funciona si hay diarrea?|Porque el SGLT1 sigue funcionando en la mayoría de las diarreas.",
    "Baja osmolaridad y no gaseosas ni jugos|baja osmolaridad;gaseosa;jugo|¿Por qué no sirven las gaseosas?|Tienen mucha glucosa y poco sodio: empeoran por efecto osmótico."),
  oral("dia-or-suh", 3, "comp-agudas", "¿Qué es el síndrome urémico hemolítico y cómo se relaciona con la diarrea?",
    "Es una microangiopatía trombótica que se caracteriza por anemia hemolítica con esquistocitos, plaquetopenia y lesión renal aguda. En los niños la forma típica sigue a una diarrea, a menudo con sangre, por Escherichia coli productora de toxina Shiga, que daña el endotelio de los capilares renales. La Argentina tiene una de las incidencias más altas del mundo. No se dan antibióticos ni antidiarreicos, y el tratamiento es de sostén, con diálisis si hace falta.",
    null,
    "Anemia hemolítica, plaquetopenia y lesión renal|anemia hemolitica;plaquetopenia;lesion renal|¿Qué tríada lo define?|Anemia hemolítica microangiopática, plaquetopenia y lesión renal aguda.",
    "Escherichia coli productora de toxina Shiga|toxina shiga;escherichia coli|¿Qué la causa en los niños?|Escherichia coli productora de toxina Shiga, tras una diarrea.",
    "Sin antibióticos ni antidiarreicos; sostén|antibiotico;antidiarreico;sosten;dialisis|¿Cómo se trata?|Sostén, con diálisis si hace falta; sin antibióticos ni antidiarreicos."),
  oral("dia-or-atb", 2, "tto-farmacologico", "¿Cuándo indica antibióticos en la diarrea aguda de un niño?",
    "En la mayoría no, porque es viral o autolimitada. Los considero en la disentería con sospecha de Shigella, en el cólera, en lactantes pequeños o inmunosuprimidos con diarrea invasiva o bacteriemia, y en infecciones parasitarias específicas como la giardiasis. Si se sospecha Escherichia coli productora de toxina Shiga los evito, porque pueden aumentar el riesgo de síndrome urémico hemolítico.",
    null,
    "En la mayoría no|la mayoria no;viral;autolimitada|¿Se usan habitualmente?|No: la mayoría son virales o autolimitadas.",
    "Disentería por Shigella o cólera|shigella;colera;disenteria|¿Cuándo sí?|En la disentería por Shigella y en el cólera, y en grupos de riesgo.",
    "Evitarlos si se sospecha toxina Shiga|toxina shiga;sindrome uremico|¿Cuándo los evitás?|Si se sospecha Escherichia coli productora de toxina Shiga."),
  oral("dia-or-fp", 2, "fp-molecular", "Explique los mecanismos de la diarrea.",
    "Hay diarrea secretora, en la que una toxina como la del cólera activa la adenilato ciclasa, sube el AMP cíclico y abre canales de cloro, y el agua sale a la luz; es acuosa y abundante. Diarrea osmótica, por solutos no absorbidos, como la lactosa cuando se dañan las vellosidades en la diarrea por rotavirus. E invasiva o inflamatoria, por gérmenes como Shigella que invaden la mucosa y dan disentería con sangre, moco y fiebre.",
    null,
    "Secretora por toxinas y AMP cíclico|secretora;amp ciclico;toxina|¿Cómo es la secretora?|Una toxina sube el AMP cíclico y abre canales de cloro.",
    "Osmótica por solutos no absorbidos|osmotica;lactosa|¿Y la osmótica?|Por solutos no absorbidos, como la lactosa con vellosidades dañadas.",
    "Invasiva con sangre|invasiva;inflamatoria;sangre|¿Y la invasiva?|Gérmenes que invaden la mucosa y dan sangre, moco y fiebre."),
  oral("dia-or-alarma", 1, "seguimiento", "¿Qué pautas de alarma le da a la familia de un niño con diarrea tratado en casa?",
    "Que vuelva si el niño no puede beber o vomita todo, si está muy decaído o somnoliento, si no orina o tiene los ojos hundidos, si aparece sangre en la materia fecal, si tiene fiebre alta o si la diarrea es muy abundante. Y en los días siguientes, si está pálido o orina poco, por el riesgo de síndrome urémico hemolítico.",
    null,
    "No puede beber o vomita todo|no puede beber;vomita|¿Qué signo de alarma sobre la ingesta?|Si no puede beber o vomita todo.",
    "Decaimiento o poca orina|decaido;somnolient;no orina|¿Qué signos de deshidratación?|Decaimiento, somnolencia o falta de orina.",
    "Sangre en la materia fecal o palidez|sangre;palid|¿Qué otras señales?|Sangre en la materia fecal o palidez y poca orina por el riesgo de síndrome urémico hemolítico."),
  oral("dia-or-prev", 1, "prevencion", "¿Cómo se previene la diarrea en los niños?",
    "Con agua segura y lavado de manos, saneamiento, lactancia materna exclusiva en los primeros meses, manipulación segura de alimentos con cocción completa de la carne picada, y la vacuna contra el rotavirus del Calendario Nacional. Para el síndrome urémico hemolítico, además, carne bien cocida, lácteos pasteurizados, lavar las verduras y evitar la contaminación cruzada en la cocina.",
    null,
    "Agua segura y lavado de manos|agua segura;lavado de manos|¿Qué medida básica?|Agua segura y lavado de manos, que cortan la transmisión.",
    "Lactancia y vacuna contra el rotavirus|lactancia;rotavirus|¿Qué más protege?|La lactancia materna y la vacuna contra el rotavirus.",
    "Carne bien cocida para el síndrome urémico hemolítico|carne;cocid|¿Y para el síndrome urémico hemolítico?|Carne bien cocida, lácteos pasteurizados y evitar la contaminación cruzada."),
];

export const DIARREA_EXPEDIENTE: ExpedienteManual = {
  id: "diarrea",
  campaign: "diarrea",
  resumen:
    "La diarrea aguda infantil es casi siempre infecciosa y autolimitada: el riesgo es la deshidratación, que se evalúa con signos simples y se trata con sales de rehidratación oral. En la Argentina, la diarrea con sangre obliga a pensar en el síndrome urémico hemolítico.",
  relacionados: ["ira", "lesion-renal-aguda", "sepsis", "anemia"],
  oral: DIARREA_ORAL,
  secciones: {
    definicion: s("oms-diarrea sap-diarrea", [
      t("A", "La diarrea es la emisión de tres o más deposiciones blandas o líquidas en 24 horas, o un aumento claro respecto del hábito del niño. Es aguda si dura menos de 14 días, persistente si dura 14 días o más, y se llama disentería cuando hay sangre visible. Las deposiciones frecuentes y pastosas del lactante amamantado no son diarrea."),
      q("A", "dia-def-1", "conocimiento", 1, "¿Qué es la disentería?", "La diarrea con sangre visible en la materia fecal, que indica invasión de la mucosa.",
        "+Diarrea con sangre visible|Indica un mecanismo invasivo.",
        "-Diarrea de más de 14 días|Es diarrea persistente.",
        "-Vómitos sin diarrea|No es diarrea.",
        "-Deposiciones pastosas del lactante amamantado|Son normales."),
    ]),

    clasificacion: s("oms-diarrea sap-diarrea", [
      tab("A", "Clasificación clínica", "Tipo|Rasgo|Implicancia", [
        "Acuosa aguda|Líquida, sin sangre|Riesgo principal: deshidratación",
        "Disentería|Con sangre|Pensar en Shigella y Escherichia coli productora de toxina Shiga",
        "Persistente|14 días o más|Riesgo de desnutrición; buscar causas",
      ]),
      q("B", "dia-cla-1", "conocimiento", 2, "¿Por qué se separa la diarrea acuosa de la disentería?", "Porque cambian el riesgo y la conducta: en la acuosa lo central es la rehidratación; en la disentería se evalúan antibiótico y el riesgo de síndrome urémico hemolítico.",
        "+Porque cambian el riesgo y la conducta|La disentería tiene otros riesgos.",
        "-Solo por razones estadísticas|Cambia la conducta.",
        "-Porque la acuosa es siempre bacteriana|Suele ser viral.",
        "-No se separan|Se separan por su implicancia."),
    ]),

    epidemiologia: s("oms-diarrea msal-suh", [
      t("A", "La diarrea es una de las principales causas de enfermedad y muerte en menores de 5 años en el mundo, sobre todo donde falta agua segura y saneamiento. La mayoría de las muertes se deben a la deshidratación y son evitables con rehidratación oral. La Argentina tiene una de las incidencias más altas del mundo de síndrome urémico hemolítico, principal causa de lesión renal aguda en niños pequeños."),
      q("A", "dia-epi-1", "conocimiento", 1, "¿Cuál es la principal causa de muerte por diarrea en los niños?", "La deshidratación, que es evitable con rehidratación oral oportuna.",
        "+La deshidratación|Es evitable con rehidratación oral.",
        "-La perforación intestinal|Es una complicación rara.",
        "-La apendicitis|No es la causa principal.",
        "-La alergia a la leche|No es la causa principal."),
    ]),

    etiologia: s("mandell-dia nelson", [
      t("A", "Virus: rotavirus (el más grave en lactantes, menos frecuente con la vacuna), norovirus, adenovirus entéricos. Bacterias: Escherichia coli de distintos tipos (enterotoxigénica, productora de toxina Shiga), Shigella, Salmonella, Campylobacter, Vibrio cholerae. Parásitos: Giardia, Cryptosporidium, Entamoeba histolytica."),
      q("B", "dia-eti-1", "integracion", 2, "Niño de 2 años con diarrea con sangre, tras comer hamburguesa poco cocida. ¿Qué germen temés?", "Escherichia coli productora de toxina Shiga, que puede causar síndrome urémico hemolítico.",
        "+Escherichia coli productora de toxina Shiga|Riesgo de síndrome urémico hemolítico.",
        "-Rotavirus|No suele dar sangre.",
        "-Norovirus|No suele dar sangre.",
        "-Giardia|No suele dar sangre."),
    ]),

    factores: s("oms-diarrea sap-diarrea", [
      t("A", "Falta de agua segura y de saneamiento, falta de lavado de manos, ausencia de lactancia materna, desnutrición, inmunodeficiencia, guarderías, alimentos mal cocidos o contaminados, falta de vacunación contra el rotavirus. Para el síndrome urémico hemolítico: carne picada mal cocida, lácteos sin pasteurizar, verduras mal lavadas, contacto con animales y agua contaminada."),
      q("A", "dia-fac-1", "integracion", 1, "¿Qué medida reduce la diarrea en los primeros meses de vida?", "La lactancia materna exclusiva, junto con agua segura y lavado de manos.",
        "+La lactancia materna exclusiva|Protege y evita la contaminación de mamaderas.",
        "-Dar jugos desde el primer mes|No protege.",
        "-Diluir la leche con agua no segura|Aumenta el riesgo.",
        "-Evitar las vacunas|Aumenta el riesgo."),
    ]),

    anatomia: s("nelson guyton-dia", [
      t("A", "El intestino delgado, con vellosidades que multiplican la superficie, absorbe la mayor parte del agua y los nutrientes; el colon absorbe agua restante. Los gérmenes que afectan el delgado dan diarrea acuosa abundante; los que afectan el colon dan deposiciones pequeñas, frecuentes, con sangre, moco, cólicos y pujos."),
      corr("B", "Vellosidad del intestino delgado", "Absorbe nutrientes y tiene lactasa en el borde en cepillo", "Atrofiada por el rotavirus", "Diarrea osmótica por lactosa no absorbida, que puede prolongar el cuadro"),
      q("B", "dia-ana-1", "clinica", 2, "Deposiciones pequeñas y frecuentes con moco, sangre y pujos. ¿Qué segmento está afectado?", "El colon: la inflamación del colon da deposiciones pequeñas con sangre, moco y pujos.",
        "+El colon|Es el patrón disentérico.",
        "-El estómago|No da ese patrón.",
        "-El esófago|No da diarrea.",
        "-El delgado proximal|Da diarrea acuosa abundante."),
    ]),

    histologia: s("robbins-dia", [
      t("A", "El epitelio del intestino delgado tiene enterocitos que absorben en la punta de las vellosidades y células de las criptas que secretan. El rotavirus daña los enterocitos de las puntas (menos absorción) y quedan las criptas (más secreción). Shigella invade el epitelio del colon y produce úlceras e inflamación."),
      q("B", "dia-his-1", "fisiopatologia", 2, "¿Por qué el rotavirus produce diarrea?", "Daña los enterocitos absortivos de las vellosidades: disminuye la absorción y la lactasa, y predominan las criptas secretoras.",
        "+Porque daña los enterocitos absortivos de las vellosidades|Menos absorción y menos lactasa.",
        "-Porque invade el colon y produce úlceras|Es más propio de Shigella.",
        "-Porque produce toxina del cólera|No es el mecanismo.",
        "-Porque obstruye el intestino|No es el mecanismo."),
    ]),

    fisiologia: s("guyton-dia", [
      t("A", "El niño pequeño tiene más agua corporal por kilo, mayor recambio diario de agua, mayor superficie corporal relativa y un riñón que concentra menos: por eso se deshidrata más rápido que el adulto. El intestino absorbe sodio acoplado a glucosa (SGLT1), mecanismo que se conserva en la diarrea y es la base de la rehidratación oral."),
      q("A", "dia-fis-1", "fisiopatologia", 1, "¿Por qué los lactantes se deshidratan más rápido que los adultos?", "Tienen más agua corporal por kilo, mayor recambio diario de agua y un riñón que concentra menos.",
        "+Por mayor agua corporal y recambio, y riñón que concentra menos|Pierden proporcionalmente más.",
        "-Porque toman menos agua por naturaleza|No es la explicación principal.",
        "-Porque no tienen intestino grueso|Tienen intestino grueso como el adulto.",
        "-No se deshidratan más rápido|Sí se deshidratan más rápido."),
    ]),

    bioquimica: s("guyton-dia", [
      t("A", "En la deshidratación se pierden agua, sodio, potasio y bicarbonato. La pérdida de bicarbonato por las heces y la hipoperfusión producen acidosis metabólica con anión gap normal (por la diarrea) o aumentado (por lactato). La hipopotasemia es frecuente. Según el sodio, la deshidratación es isonatrémica (la más frecuente), hiponatrémica o hipernatrémica; esta última no debe corregirse rápido."),
      q("C", "dia-bio-1", "terapeutica", 3, "¿Por qué la deshidratación hipernatrémica se corrige lentamente?", "Porque las neuronas se adaptaron generando osmoles; si el sodio baja rápido, el agua entra a las células y produce edema cerebral y convulsiones.",
        "+Porque una corrección rápida produce edema cerebral|Las neuronas se adaptaron a la hiperosmolaridad.",
        "-Porque el sodio alto no es peligroso|La hipernatremia es peligrosa.",
        "-Porque el riñón no funciona nunca|No es el motivo.",
        "-Da igual la velocidad|Corregir rápido es peligroso."),
    ]),

    "fp-molecular": s("guyton-dia mandell-dia", [
      cad("A", "Diarrea secretora por toxina", "Toxina|La toxina del cólera o la termolábil de Escherichia coli se une al enterocito|Sin destruirlo.", "Señal|Activa la adenilato ciclasa|Sube el AMP cíclico.", "Canal|Se abre el canal de cloro (CFTR)|Sale cloro a la luz y lo siguen sodio y agua.", "Resultado|Diarrea acuosa abundante|La mucosa queda intacta.", "Clave|El SGLT1 sigue funcionando|Por eso la rehidratación oral funciona."),
      t("B", "La toxina Shiga, en cambio, entra a las células endoteliales, inhibe la síntesis de proteínas y las daña: en el riñón produce microtrombosis y lesión renal (síndrome urémico hemolítico).", "Toxina Shiga"),
    ]),

    "fp-sistemica": s("guyton-dia", [
      cad("A", "De la diarrea al shock", "Causa|Pérdida de agua y sales por las heces|Más los vómitos.", "Mecanismo|Cae el volumen extracelular|Primero el intersticio, después el plasma.", "Alteración|Hipovolemia y menor perfusión|Taquicardia, relleno lento.", "Manifestación|Ojos hundidos, sed, pliegue, oliguria|Después letargo.", "Complicación|Shock hipovolémico, acidosis, lesión renal|Con riesgo de muerte."),
      q("B", "dia-fps-1", "fisiopatologia", 2, "¿Por qué el niño deshidratado tiene acidosis metabólica?", "Pierde bicarbonato por las heces y, con la hipoperfusión, produce lactato.",
        "+Por pérdida de bicarbonato en las heces y lactato por hipoperfusión|Es una acidosis mixta.",
        "-Porque hiperventila|La hiperventilación es la compensación.",
        "-Porque toma mucha leche|No es la causa.",
        "-No tiene acidosis|Es frecuente."),
    ]),

    "anatomia-patologica": s("robbins-dia sap-suh", [
      t("A", "Rotavirus: acortamiento de las vellosidades del delgado. Shigella: colitis con úlceras y seudomembranas. En el síndrome urémico hemolítico: microangiopatía trombótica con trombos de plaquetas y fibrina en los capilares glomerulares y arteriolas, necrosis cortical en los graves."),
      q("C", "dia-ap-1", "fisiopatologia", 3, "¿Qué lesión renal produce el síndrome urémico hemolítico?", "Microangiopatía trombótica: trombos de plaquetas y fibrina en los capilares glomerulares por daño endotelial de la toxina Shiga.",
        "+Microangiopatía trombótica glomerular|Daño endotelial con microtrombos.",
        "-Glomerulonefritis posestreptocócica|Es otra enfermedad.",
        "-Litiasis renal|No es la lesión.",
        "-Quistes renales|No es la lesión."),
    ]),

    manifestaciones: s("sap-diarrea nelson", [
      t("A", "Diarrea acuosa, vómitos (frecuentes en la viral), fiebre, dolor abdominal tipo cólico. Disentería: sangre, moco, fiebre, pujos. Signos de deshidratación: sed, irritabilidad o letargo, ojos hundidos, mucosa seca, falta de lágrimas, oliguria, pliegue que se deshace lento, relleno capilar lento. Síndrome urémico hemolítico: días después de la diarrea, palidez, decaimiento, oliguria, edemas, petequias."),
      q("A", "dia-man-1", "clinica", 1, "Un niño se recuperó de una diarrea con sangre y a los cinco días está pálido, decaído y orina poco. ¿Qué sospechás?", "Síndrome urémico hemolítico: aparece días después de la diarrea con anemia, plaquetopenia y lesión renal.",
        "+Síndrome urémico hemolítico|Aparece días después de la diarrea.",
        "-Deshidratación leve que mejora sola|La palidez y la oliguria no lo explican.",
        "-Anemia ferropénica|No explica la oliguria aguda.",
        "-Resfrío común|No explica el cuadro."),
    ]),

    semiologia: s("oms-diarrea", [
      tab("A", "Evaluación de la deshidratación (OMS)", "Signo|Sin deshidratación|Algún grado|Grave", [
        "Estado general|Alerta|Irritable, inquieto|Letárgico o inconsciente",
        "Ojos|Normales|Hundidos|Hundidos",
        "Sed|Bebe normal|Bebe con avidez|Bebe poco o no puede",
        "Pliegue cutáneo|Se deshace rápido|Se deshace lento|Se deshace muy lento",
      ], "Dos o más signos de una columna clasifican en ese grupo."),
      q("A", "dia-sem-1", "clinica", 1, "Niño irritable, con ojos hundidos, que bebe con avidez y pliegue que se deshace lento. ¿Cómo lo clasificás?", "Con algún grado de deshidratación: corresponde el plan B, rehidratación oral supervisada.",
        "+Algún grado de deshidratación, plan B|Dos o más signos de esa columna.",
        "-Sin deshidratación, plan A|Tiene signos de deshidratación.",
        "-Deshidratación grave, plan C|No está letárgico ni deja de beber.",
        "-No hace falta clasificarlo|La clasificación define el plan."),
    ]),

    diagnostico: s("sap-diarrea oms-diarrea", [
      cad("A", "Enfoque", "Evaluar|Deshidratación con signos simples|Define el plan A, B o C.", "Caracterizar|Acuosa, disentería o persistente|Cambia la conducta.", "Buscar riesgos|Edad, desnutrición, inmunodeficiencia|Bajan el umbral de internación.", "Estudios|La mayoría no los necesita|Coprocultivo en disentería, brotes o casos graves.", "Vigilar|Síndrome urémico hemolítico en la diarrea con sangre|Hemograma, plaquetas y función renal si hay sospecha."),
      q("A", "dia-dx-1", "diagnostico", 1, "¿Hace falta coprocultivo en una diarrea acuosa leve de un niño sano?", "No: la mayoría es viral y autolimitada; se pide en la disentería, los brotes o los casos graves.",
        "+No, salvo disentería, brotes o casos graves|El resultado no cambia la conducta en la leve.",
        "-Sí, siempre|No cambia la conducta en la leve.",
        "-Sí, y esperar el resultado para hidratar|Nunca se demora la hidratación.",
        "-Sí, una colonoscopía|Es innecesaria."),
    ]),

    criterios: s("sap-suh oms-diarrea", [
      t("A", "Criterios de internación: deshidratación grave o shock, falla de la rehidratación oral (vómitos incoercibles, rechazo), alteración de la conciencia, lactantes muy pequeños, desnutrición, sospecha de síndrome urémico hemolítico o de abdomen quirúrgico, imposibilidad de cuidado en el hogar. El síndrome urémico hemolítico se define por la tríada de anemia hemolítica microangiopática, plaquetopenia y lesión renal aguda."),
      q("B", "dia-cri-1", "diagnostico", 2, "¿Qué tríada define el síndrome urémico hemolítico?", "Anemia hemolítica microangiopática, plaquetopenia y lesión renal aguda.",
        "+Anemia hemolítica microangiopática, plaquetopenia y lesión renal aguda|Es la tríada.",
        "-Fiebre, diarrea y vómitos|Son síntomas de gastroenteritis.",
        "-Hipertensión, proteinuria y edema|Es más propio de otras nefropatías.",
        "-Ictericia, coluria y acolia|Es colestasis."),
    ]),

    laboratorio: s("sap-diarrea sap-suh", [
      t("A", "En la diarrea leve no se piden. En la deshidratación grave: ionograma, gases, glucemia, urea y creatinina. En la disentería: coprocultivo y búsqueda de toxina Shiga. Ante sospecha de síndrome urémico hemolítico: hemograma con frotis (esquistocitos), plaquetas, LDH, urea, creatinina, ionograma, orina."),
      q("B", "dia-lab-1", "diagnostico", 2, "Niño con diarrea con sangre. ¿Qué estudios pedís en los días siguientes si aparece palidez?", "Hemograma con frotis, plaquetas, LDH, urea, creatinina e ionograma, para buscar síndrome urémico hemolítico.",
        "+Hemograma con frotis, plaquetas, LDH y función renal|Buscan síndrome urémico hemolítico.",
        "-Solo una radiografía de tórax|No responde la pregunta.",
        "-Ningún estudio|La palidez obliga a estudiar.",
        "-Una ecografía de cadera|No tiene relación."),
    ]),

    imagenes: s("nelson", [
      t("A", "En general no se necesitan. La ecografía abdominal se pide si se sospecha invaginación intestinal (lactante con dolor cólico, vómitos y deposiciones con sangre «en jalea de grosella»), apendicitis u otra causa quirúrgica, o en el síndrome urémico hemolítico para evaluar los riñones."),
      q("B", "dia-img-1", "diferencial", 2, "Lactante de 9 meses con llanto intermitente, vómitos y deposición con sangre y moco «en jalea de grosella». ¿Qué pensás y qué pedís?", "Invaginación intestinal: ecografía abdominal urgente, que muestra la imagen en diana.",
        "+Invaginación intestinal, ecografía urgente|Es una urgencia quirúrgica o de reducción.",
        "-Gastroenteritis viral, plan A|No explica el cuadro intermitente con sangre.",
        "-Cólico del lactante|No da sangre.",
        "-Alergia a la leche sin estudios|No se descarta lo urgente."),
    ]),

    diferenciales: s("nelson sap-diarrea", [
      t("A", "Invaginación intestinal, apendicitis (puede dar diarrea), infección urinaria y otras infecciones sistémicas (otitis, neumonía, sepsis) que dan diarrea y vómitos, alergia a la proteína de la leche de vaca, intolerancia a la lactosa, enfermedad celíaca en la diarrea persistente, intoxicaciones, uso de antibióticos (Clostridioides difficile)."),
      q("B", "dia-dif-1", "diferencial", 2, "Lactante de 2 meses con fiebre, vómitos y diarrea leve, muy decaído. ¿Qué no te podés olvidar?", "De descartar una infección bacteriana grave (infección urinaria, sepsis, meningitis): en los lactantes pequeños la diarrea puede ser parte de un cuadro sistémico.",
        "+Descartar infección bacteriana grave|La diarrea puede ser parte de un cuadro sistémico.",
        "-Que es solo una gastroenteritis|El decaimiento obliga a buscar más.",
        "-Que es dentición|No explica la fiebre ni el decaimiento.",
        "-Que es un cólico|No explica la fiebre."),
    ]),

    "tto-no-farmacologico": s("oms-diarrea sap-diarrea", [
      tab("A", "Planes de tratamiento (OMS)", "Plan|Para quién|Qué se hace", [
        "A|Sin deshidratación|En casa: más líquidos, sales después de cada deposición, seguir alimentando, pautas de alarma",
        "B|Algún grado de deshidratación|Sales de rehidratación oral supervisadas por unas horas, en volúmenes pequeños y frecuentes; reevaluar",
        "C|Deshidratación grave|Hidratación endovenosa rápida con cristaloides (o sonda nasogástrica si no hay acceso); reevaluar",
      ]),
      t("B", "Seguir alimentando: la lactancia no se suspende y la alimentación habitual se mantiene o se retoma apenas se rehidrata, porque el ayuno empeora la nutrición y no acorta la diarrea. Se evitan los jugos y las gaseosas.", "Alimentación"),
      q("A", "dia-tnf-1", "terapeutica", 1, "¿Se suspende la lactancia materna en un lactante con diarrea?", "No: se continúa, porque nutre, aporta defensas y no empeora la diarrea.",
        "+No, se continúa|Nutre y aporta defensas.",
        "-Sí, hasta que termine la diarrea|Empeora la nutrición.",
        "-Sí, y se reemplaza por agua|El agua sola no rehidrata bien.",
        "-Sí, y se reemplaza por gaseosas|Empeoran la diarrea."),
      q("B", "dia-tnf-2", "terapeutica", 2, "Un niño con algún grado de deshidratación vomita al tomar las sales. ¿Qué hacés?", "Sigo con la vía oral en volúmenes pequeños y frecuentes (con cucharita o jeringa), porque la mayoría tolera; si los vómitos impiden rehidratar, uso sonda nasogástrica o vía endovenosa.",
        "+Volúmenes pequeños y frecuentes; si falla, sonda o vía endovenosa|La mayoría tolera de a poco.",
        "-Suspendo toda la hidratación|Empeora la deshidratación.",
        "-Le doy una gaseosa|Empeora la diarrea.",
        "-Le doy loperamida|Está contraindicada en niños."),
    ], ["Volúmenes por peso y velocidades de cada plan según la recomendación vigente."]),

    "tto-farmacologico": s("oms-diarrea sap-diarrea", [
      t("A", "Sales de rehidratación oral de baja osmolaridad y zinc según la recomendación. No se usan antidiarreicos (loperamida) en niños pequeños por riesgo de íleo y depresión del sistema nervioso, ni antieméticos de rutina (el ondansetrón puede usarse en casos seleccionados para permitir la rehidratación oral). Los antibióticos no se indican en la mayoría: se reservan para la disentería con sospecha de Shigella, el cólera, la giardiasis y los grupos de riesgo, y se evitan si se sospecha Escherichia coli productora de toxina Shiga."),
      far("A", "sales-rehidratacion"),
      far("B", "zinc"),
      q("A", "dia-tf-1", "terapeutica", 1, "¿Por qué no se usa loperamida en un niño pequeño con diarrea?", "Por riesgo de íleo, depresión del sistema nervioso y de retener gérmenes invasivos; no trata la deshidratación.",
        "+Por riesgo de íleo y depresión del sistema nervioso|No trata la deshidratación.",
        "-Porque es demasiado cara|No es el motivo.",
        "-Porque cura demasiado rápido|No acorta la diarrea en forma útil.",
        "-Sí se usa de rutina|Está contraindicada en niños pequeños."),
      q("B", "dia-tf-2", "terapeutica", 2, "Niño de 3 años con diarrea con sangre por probable Escherichia coli productora de toxina Shiga. ¿Le das antibióticos?", "No: pueden aumentar la liberación de toxina y el riesgo de síndrome urémico hemolítico; se hidrata y se vigila.",
        "+No, por riesgo de síndrome urémico hemolítico|Se hidrata y se vigila.",
        "-Sí, siempre ciprofloxacina|Puede aumentar el riesgo.",
        "-Sí, junto con loperamida|Ambos están contraindicados.",
        "-Sí, por vía endovenosa a todos|No está indicado."),
    ], ["Indicaciones de antibióticos, ondansetrón y zinc según la recomendación vigente."]),

    mecanismos: s("guyton-dia goodman-cirrosis", [
      t("A", "Las sales aprovechan el cotransporte sodio-glucosa (SGLT1). El zinc ayuda a reparar el epitelio y a la inmunidad. La loperamida es un opioide que reduce la motilidad: en la diarrea invasiva retiene los gérmenes y en el niño puede producir íleo. El ondansetrón bloquea receptores 5-HT3 y reduce los vómitos."),
      q("B", "dia-mec-1", "fisiopatologia", 2, "¿Por qué las bebidas deportivas o gaseosas no sirven para rehidratar a un niño con diarrea?", "Porque tienen mucha glucosa y poco sodio: no aprovechan bien el cotransporte y su alta osmolaridad atrae agua a la luz intestinal.",
        "+Porque tienen mucha glucosa y poco sodio, y alta osmolaridad|Empeoran la diarrea por efecto osmótico.",
        "-Porque tienen demasiado sodio|Tienen poco sodio.",
        "-Porque son frías|No es el motivo.",
        "-Sí sirven igual|No reemplazan a las sales."),
    ]),

    indicaciones: s("oms-diarrea sap-diarrea", [
      t("A", "Sales: toda diarrea (prevenir y tratar deshidratación leve a moderada). Hidratación endovenosa: deshidratación grave, shock, falla de la vía oral, alteración de la conciencia, íleo. Zinc: según la recomendación de la OMS. Antibióticos: disentería por Shigella, cólera, giardiasis sintomática, lactantes pequeños o inmunosuprimidos con diarrea invasiva."),
      q("B", "dia-ind-1", "terapeutica", 2, "¿Cuándo usás hidratación endovenosa en un niño con diarrea?", "En la deshidratación grave o el shock, cuando falla la vía oral, con alteración de la conciencia o íleo.",
        "+En deshidratación grave, shock o falla de la vía oral|Es el plan C.",
        "-En toda diarrea|La mayoría se rehidrata por boca.",
        "-Cuando el niño tiene sed|La sed indica que puede beber.",
        "-Nunca|Es necesaria en los graves."),
    ]),

    adversos: s("oms-diarrea", [
      t("A", "Sales mal preparadas: alteraciones del sodio. Hidratación endovenosa rápida o con soluciones inadecuadas: hiponatremia, sobrecarga. Zinc: vómitos. Antibióticos: resistencia, diarrea por Clostridioides difficile y, en la infección por Escherichia coli productora de toxina Shiga, más riesgo de síndrome urémico hemolítico. Loperamida en niños: íleo, depresión del sistema nervioso."),
      q("B", "dia-adv-1", "terapeutica", 2, "¿Qué riesgo tiene preparar las sales de rehidratación con menos agua de la indicada?", "La solución queda concentrada y puede producir hipernatremia.",
        "+Hipernatremia por solución concentrada|Se prepara exactamente como se indica.",
        "-Hipoglucemia|No es el riesgo principal.",
        "-Ninguno|Es peligroso.",
        "-Hipotiroidismo|No tiene relación."),
    ]),

    "comp-agudas": s("sap-suh oms-diarrea", [
      t("A", "Deshidratación grave y shock hipovolémico, alteraciones del sodio y del potasio, acidosis metabólica, lesión renal aguda prerrenal, convulsiones (por hipo o hipernatremia), síndrome urémico hemolítico, bacteriemia (Salmonella en lactantes), invaginación. El síndrome urémico hemolítico puede requerir diálisis y afectar el sistema nervioso."),
      q("C", "dia-ca-1", "integracion", 3, "Niño con síndrome urémico hemolítico, anúrico, con potasio de 7 y sobrecarga de volumen. ¿Qué necesita?", "Diálisis: la anuria con hiperpotasemia y sobrecarga que no responden son indicaciones de terapia de reemplazo renal.",
        "+Diálisis|Anuria con hiperpotasemia y sobrecarga.",
        "-Más sales de rehidratación oral|Empeoraría la sobrecarga.",
        "-Antibióticos|No tratan el síndrome.",
        "-Alta con control en una semana|Es una urgencia."),
    ]),

    "comp-cronicas": s("sap-suh nelson", [
      t("A", "Diarrea persistente con desnutrición, intolerancia transitoria a la lactosa, retraso del crecimiento por episodios repetidos. Después de un síndrome urémico hemolítico: proteinuria, hipertensión y enfermedad renal crónica en una proporción de los niños, por lo que se siguen durante años."),
      q("B", "dia-cc-1", "integracion", 2, "¿Por qué se controla durante años a un niño que tuvo síndrome urémico hemolítico?", "Porque puede quedar con proteinuria, hipertensión o enfermedad renal crónica, aunque se haya recuperado.",
        "+Por riesgo de proteinuria, hipertensión y enfermedad renal crónica|Las secuelas pueden aparecer tarde.",
        "-Porque contagia a otros por años|No es el motivo.",
        "-Porque siempre recurre la diarrea|No es el motivo.",
        "-No hace falta controlarlo|Necesita seguimiento."),
    ]),

    pronostico: s("oms-diarrea sap-suh", [
      t("A", "La diarrea aguda tratada con rehidratación tiene excelente pronóstico. La mortalidad se concentra en la deshidratación grave no tratada, los desnutridos y los lugares sin acceso a atención. El síndrome urémico hemolítico tiene mortalidad baja con buen sostén, pero puede dejar secuelas renales."),
      q("A", "dia-pro-1", "conocimiento", 1, "¿Qué intervención cambió más el pronóstico de la diarrea infantil en el mundo?", "La rehidratación oral con sales, junto con agua segura y saneamiento.",
        "+La rehidratación oral|Redujo mucho la mortalidad.",
        "-Los antibióticos de rutina|No están indicados en la mayoría.",
        "-Los antidiarreicos|Están contraindicados en niños pequeños.",
        "-El ayuno prolongado|Empeora la nutrición."),
    ]),

    prevencion: s("msal-rotavirus msal-suh oms-diarrea", [
      t("A", "Agua segura, saneamiento y lavado de manos; lactancia materna; manipulación segura de alimentos; vacuna contra el rotavirus del Calendario Nacional. Para el síndrome urémico hemolítico: cocinar bien la carne (en especial la picada) hasta que no quede rosada, consumir lácteos pasteurizados, lavar frutas y verduras, evitar la contaminación cruzada en la cocina y lavarse las manos después de tocar animales."),
      q("A", "dia-pre-1", "integracion", 1, "¿Qué medida previene el síndrome urémico hemolítico?", "Cocinar bien la carne picada hasta que no quede rosada, además de lácteos pasteurizados y evitar la contaminación cruzada.",
        "+Cocinar bien la carne picada|Elimina Escherichia coli productora de toxina Shiga.",
        "-Comer la carne jugosa|Aumenta el riesgo.",
        "-Tomar leche sin pasteurizar|Aumenta el riesgo.",
        "-Evitar la vacuna contra el rotavirus|No tiene relación y protege de otra diarrea."),
    ], ["Esquema vigente de la vacuna contra el rotavirus del Calendario Nacional."]),

    seguimiento: s("sap-diarrea sap-suh", [
      t("A", "Control según el plan: los del plan B y C se reevalúan antes del alta. Pautas de alarma a la familia: no puede beber o vomita todo, decaimiento, no orina, sangre en las heces, fiebre alta. Tras una diarrea con sangre, vigilar palidez, decaimiento y menos orina en los días siguientes."),
      q("A", "dia-seg-1", "clinica", 1, "¿Cuál de estos signos obliga a volver de inmediato?", "Que el niño no pueda beber o vomite todo, o esté muy decaído.",
        "+No puede beber o vomita todo|Indica riesgo de deshidratación grave.",
        "-Una deposición blanda más|Es esperable.",
        "-Tiene hambre|Es una buena señal.",
        "-Juega normalmente|Es una buena señal."),
    ]),

    comunitaria: s("msal-suh oms-diarrea", [
      t("A", "La diarrea es una enfermedad de la pobreza: agua segura, cloacas y saneamiento son las intervenciones con más impacto. La rehidratación oral se puede enseñar y hacer en el hogar. En la Argentina el síndrome urémico hemolítico es de notificación obligatoria y las campañas sobre la cocción de la carne y la higiene de los alimentos son parte de la prevención."),
      q("A", "dia-com-1", "integracion", 1, "¿Qué intervención comunitaria tiene más impacto en la diarrea infantil?", "El acceso a agua segura y saneamiento, junto con el lavado de manos.",
        "+Agua segura, saneamiento y lavado de manos|Atacan la transmisión.",
        "-Antibióticos para todos los niños|No previenen y generan resistencia.",
        "-Antidiarreicos de venta libre|Están contraindicados en niños pequeños.",
        "-Prohibir la lactancia|La lactancia protege."),
    ]),

    integracion: s("nelson sap-suh", [
      tab("A", "Diarrea en otras áreas", "Área|Qué hay que saber", [
        "Nefrología|Síndrome urémico hemolítico: principal causa de lesión renal aguda en niños pequeños en la Argentina",
        "Hematología|Anemia hemolítica microangiopática con esquistocitos y plaquetopenia",
        "Nutrición|Diarrea y desnutrición se potencian; seguir alimentando",
        "Infectología|Salmonella con bacteriemia en lactantes; Clostridioides difficile tras antibióticos",
        "Salud pública|Agua, saneamiento y notificación del síndrome urémico hemolítico",
        "Cirugía|Invaginación y apendicitis como diferenciales",
      ]),
      q("B", "dia-int-1", "integracion", 2, "¿Qué relación hay entre la diarrea y la desnutrición?", "Se potencian: la diarrea reduce la absorción y la ingesta, y la desnutrición hace los episodios más graves y prolongados.",
        "+Se potencian mutuamente|Por eso se sigue alimentando.",
        "-No tienen relación|Están muy relacionadas.",
        "-La desnutrición protege de la diarrea|Es al revés.",
        "-La diarrea mejora la nutrición|Es al revés."),
    ]),

    casos: s("oms-diarrea sap-suh", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Tiziano, 14 meses, diarrea acuosa y vómitos de un día, alerta, bebe normal, ojos normales y pliegue que se deshace rápido. ¿Qué hacés?", "Sin deshidratación: plan A. Sales de rehidratación oral después de cada deposición, seguir con la alimentación y la lactancia, evitar jugos y gaseosas, pautas de alarma y control si empeora."),
      trib("B", "Caso 2 (ficticio). Luz, 10 meses, irritable, ojos hundidos, bebe con avidez, pliegue lento. ¿Qué hacés?", "Algún grado de deshidratación: plan B. Sales de rehidratación oral supervisadas en volúmenes pequeños y frecuentes durante unas horas, reevaluación y, al rehidratarse, plan A con pautas de alarma."),
      trib("C", "Caso 3 (ficticio). Benjamín, 3 años, diarrea con sangre hace 6 días; ahora está pálido, con petequias y casi no orina. ¿Qué pensás y qué hacés?", "Síndrome urémico hemolítico. Internación en un centro con nefrología pediátrica, hemograma con frotis, plaquetas, LDH, función renal e ionograma. Sostén: manejo cuidadoso de líquidos, control de la presión y los electrolitos, transfusión si hace falta y diálisis según criterios. Sin antibióticos ni antidiarreicos. Notificación obligatoria."),
    ]),

    preguntas: s("guyton-dia oms-diarrea", [
      trib("B", "¿Por qué las sales de rehidratación oral funcionan si sigue la diarrea?", "Porque el cotransporte de sodio y glucosa del enterocito se conserva en la mayoría de las diarreas: el agua sigue al sodio absorbido, aunque la secreción continúe."),
      trib("B", "¿Por qué se sigue alimentando al niño con diarrea?", "Porque el ayuno empeora la nutrición sin acortar la diarrea; la alimentación ayuda a reparar el epitelio. La lactancia nunca se suspende."),
      trib("C", "¿Por qué no se dan antibióticos en la diarrea por Escherichia coli productora de toxina Shiga?", "Porque pueden aumentar la liberación de toxina y el riesgo de síndrome urémico hemolítico, sin acortar el cuadro."),
      trib("C", "¿Por qué el síndrome urémico hemolítico aparece días después de la diarrea?", "Porque la toxina Shiga pasa a la sangre y daña el endotelio de los capilares renales: la microangiopatía con trombos se instala en los días siguientes."),
    ]),

    bibliografia: s("sap-diarrea oms-diarrea sap-suh msal-suh nelson guyton-dia robbins-dia mandell-dia msal-rotavirus", [
      t("A", "El manejo sigue los consensos de la Sociedad Argentina de Pediatría y el manual de la OMS; el síndrome urémico hemolítico, el consenso pediátrico y la vigilancia del Ministerio de Salud. Los volúmenes y dosis se cotejan con la edición vigente."),
    ]),
  },
};
