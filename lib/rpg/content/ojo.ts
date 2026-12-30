import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de ojo rojo: conjuntivitis, queratitis, uveítis, glaucoma agudo, quemaduras y traumatismos. Dosis en "verificar".
 */

export const FARMACOS_OJO: Record<string, Farmaco> = {
  "antibioticos-oculares": {
    id: "antibioticos-oculares",
    nombre: "Antibióticos tópicos oculares (colirios y ungüentos)",
    grupo: "Antibióticos de aplicación ocular",
    diana: "Bacterias de la superficie del ojo: pared, ribosomas o ADN girasa según el antibiótico.",
    mecanismo: "Según el grupo, inhiben la síntesis de proteínas bacterianas (aminoglucósidos, macrólidos), la ADN girasa (quinolonas) o la pared. Aplicados sobre el ojo alcanzan concentraciones altas en la conjuntiva y la córnea con poca absorción general.",
    efectos: "Acortan la conjuntivitis bacteriana y, con quinolonas en dosis frecuentes, tratan la úlcera de córnea bacteriana.",
    indicaciones: "Conjuntivitis bacteriana, úlcera de córnea bacteriana (en especial en usuarios de lentes de contacto, con cobertura de Pseudomonas), profilaxis tras lesiones de la superficie, profilaxis neonatal.",
    contraindicaciones: "Alergia al antibiótico; no reemplazan el tratamiento sistémico en la conjuntivitis gonocócica ni por clamidia.",
    adversos: "Ardor, alergia local, visión borrosa transitoria con ungüentos, toxicidad del epitelio con el uso prolongado.",
    interacciones: "Dejar unos minutos entre distintos colirios para que no se laven entre sí.",
    eleccion: "Se eligen por su acción local con pocos efectos generales; en la córnea se usan quinolonas por su espectro y penetración.",
    fuentes: ["goodman-ojo", "aao-ojo"],
    verificar: ["Antibiótico, frecuencia y duración según la guía vigente."],
  },
  "hipotensores-oculares": {
    id: "hipotensores-oculares",
    nombre: "Hipotensores oculares (timolol, acetazolamida, pilocarpina, análogos de prostaglandinas)",
    grupo: "Fármacos para el glaucoma",
    diana: "Cuerpo ciliar (producción de humor acuoso) y vías de drenaje del ojo.",
    mecanismo: "El timolol bloquea receptores beta del cuerpo ciliar y la acetazolamida inhibe la anhidrasa carbónica: ambos reducen la producción de humor acuoso. La pilocarpina contrae la pupila y abre el ángulo de drenaje. Los análogos de prostaglandinas aumentan el drenaje por la vía uveoescleral.",
    efectos: "Bajan la presión intraocular y protegen el nervio óptico en el glaucoma agudo y crónico.",
    indicaciones: "Glaucoma agudo de ángulo cerrado como tratamiento inicial hasta el láser, glaucoma crónico de ángulo abierto, hipertensión ocular.",
    contraindicaciones: "Timolol: asma, bradicardia y bloqueo cardíaco. Acetazolamida: alergia a sulfas, insuficiencia renal grave, hipopotasemia. Pilocarpina: uveítis.",
    adversos: "Timolol: broncoespasmo y bradicardia por absorción general. Acetazolamida: parestesias, hipopotasemia, acidosis. Prostaglandinas: oscurecimiento del iris y crecimiento de pestañas.",
    interacciones: "El timolol suma efecto con betabloqueantes orales; la acetazolamida con diuréticos aumenta la hipopotasemia.",
    eleccion: "Se eligen porque bajan rápido la presión del ojo y evitan la pérdida de visión mientras se hace el tratamiento definitivo.",
    fuentes: ["goodman-ojo", "kanski-ojo"],
    verificar: ["Dosis y combinación según la guía vigente."],
  },
};

export const OJO_ORAL: PreguntaOral[] = [
  oral("rojo-or-alarma", 1, "semiologia", "¿Qué signos de alarma busca en un ojo rojo?",
    "Busco disminución de la agudeza visual, dolor intenso, fotofobia marcada, pupila anormal o fija, opacidad o úlcera de la córnea, enrojecimiento alrededor de la córnea (inyección ciliar), presión ocular alta, antecedente de traumatismo o de químicos, y uso de lentes de contacto. Cualquiera de ellos sugiere una causa grave y obliga a derivar al oftalmólogo con urgencia. La conjuntivitis no baja la visión ni da dolor intenso.",
    "rojo-or-glaucoma",
    "Disminución de la agudeza visual|agudeza visual|¿Qué signo de alarma es el más importante?|La disminución de la agudeza visual.",
    "Dolor intenso y fotofobia|fotofobia|¿Qué síntomas preocupan?|El dolor intenso y la fotofobia marcada.",
    "Pupila anormal o córnea opaca|pupila anormal|¿Qué ves en el examen que preocupa?|La pupila anormal o fija y la córnea opaca.",
    "Lentes de contacto o químicos|lentes de contacto|¿Qué antecedentes preguntás?|Traumatismos, químicos y uso de lentes de contacto."),
  oral("rojo-or-glaucoma", 2, "comp-agudas", "¿Cómo reconoce y maneja un glaucoma agudo de ángulo cerrado?",
    "Se presenta con dolor ocular intenso, visión borrosa con halos alrededor de las luces, ojo rojo, córnea opaca y pupila en midriasis media fija, a veces con cefalea, náuseas y vómitos que se confunden con un cuadro digestivo. El ojo está duro a la palpación por la presión alta. Es una urgencia: inicio fármacos para bajar la presión, como acetazolamida y colirios hipotensores, y derivo para la iridotomía con láser, que es el tratamiento definitivo.",
    null,
    "Dolor intenso con halos|halos|¿Cómo se presenta?|Con dolor intenso, visión borrosa y halos alrededor de las luces.",
    "Pupila en midriasis media fija|midriasis media fija|¿Cómo está la pupila?|Está en midriasis media fija y no reacciona.",
    "Náuseas y vómitos que confunden|vomitos|¿Con qué se confunde?|Con un cuadro digestivo por las náuseas y los vómitos.",
    "Iridotomía con láser|iridotomia|¿Cuál es el tratamiento definitivo?|La iridotomía periférica con láser."),
  oral("rojo-or-conjuntivitis", 1, "diferenciales", "¿Cómo diferencia los tipos de conjuntivitis?",
    "La viral, la más frecuente, da ojo rojo con secreción acuosa, sensación de arenilla, a menudo bilateral sucesiva, con ganglio preauricular y antecedente de resfrío o contacto; es muy contagiosa. La bacteriana da secreción purulenta que pega los párpados. La alérgica da picazón intensa, lagrimeo y edema, bilateral, con antecedentes de alergia. En ninguna de ellas se pierde la visión. Una secreción purulenta abundante en un recién nacido o un adulto sexualmente activo sugiere gonococo.",
    null,
    "Viral: acuosa y contagiosa|acuosa;contagiosa|¿Cómo es la viral?|Con secreción acuosa, ganglio preauricular y muy contagiosa.",
    "Bacteriana: purulenta|purulenta|¿Cómo es la bacteriana?|Con secreción purulenta que pega los párpados.",
    "Alérgica: picazón|picazon|¿Qué domina en la alérgica?|Domina la picazón intensa con lagrimeo.",
    "Gonococo si es purulenta abundante|gonococo|¿Qué sospechás si la secreción es purulenta abundante?|Gonococo, en recién nacidos o adultos sexualmente activos."),
  oral("rojo-or-quimica", 2, "tto-no-farmacologico", "¿Qué hace ante una quemadura química del ojo?",
    "Es la emergencia oftalmológica más urgente. Lavo el ojo de inmediato con abundante agua o solución fisiológica durante al menos 15 a 30 minutos, antes de cualquier evaluación, separando los párpados y con anestesia tópica si hace falta. Retiro partículas de los fondos de saco. Los álcalis, como la cal y la lavandina concentrada, penetran más y son más graves que los ácidos. Controlo el pH de la lágrima hasta que sea neutro y derivo con urgencia al oftalmólogo.",
    null,
    "Lavar de inmediato y abundante|lavo el ojo de inmediato|¿Qué hacés primero?|Lavo el ojo de inmediato con abundante agua.",
    "Al menos 15 a 30 minutos|15 a 30 minutos|¿Durante cuánto tiempo?|Lavo durante al menos 15 a 30 minutos.",
    "Los álcalis son más graves|alcalis|¿Qué químicos son más graves?|Los álcalis, como la cal, porque penetran más.",
    "Controlar el pH|ph|¿Hasta cuándo lavás?|Hasta que el pH de la lágrima sea neutro."),
  oral("rojo-or-lentes", 2, "etiologia", "¿Por qué un usuario de lentes de contacto con ojo rojo doloroso es una urgencia?",
    "Porque tiene alto riesgo de una queratitis infecciosa, una úlcera de la córnea, sobre todo por Pseudomonas y por Acanthamoeba si usó agua de canilla o se bañó con las lentes. Se presenta con dolor, fotofobia, visión borrosa y una mancha blanca en la córnea que tiñe con fluoresceína. Indico suspender las lentes, no ocluir el ojo y derivar en el día para cultivo y antibióticos tópicos intensivos. Puede perforar la córnea y dejar cicatriz.",
    null,
    "Riesgo de queratitis infecciosa|queratitis infecciosa|¿Qué riesgo tiene?|Alto riesgo de queratitis infecciosa o úlcera de córnea.",
    "Pseudomonas y Acanthamoeba|pseudomonas;acanthamoeba|¿Qué gérmenes son típicos?|Pseudomonas y Acanthamoeba si hubo contacto con agua.",
    "Mancha blanca que tiñe con fluoresceína|fluoresceina|¿Qué ves en la córnea?|Una mancha blanca que tiñe con fluoresceína.",
    "Suspender lentes y derivar en el día|suspender las lentes|¿Qué indicás?|Suspender las lentes, no ocluir y derivar en el día."),
  oral("rojo-or-uveitis", 3, "integracion", "¿Qué es la uveítis anterior y con qué enfermedades se asocia?",
    "Es la inflamación del iris y el cuerpo ciliar. Da dolor, fotofobia, visión borrosa, enrojecimiento alrededor de la córnea y pupila pequeña e irregular, con células en la cámara anterior que se ven con la lámpara de hendidura. Se asocia a espondiloartritis con HLA-B27, enfermedad inflamatoria intestinal, sarcoidosis, artritis idiopática juvenil, infecciones como herpes, sífilis y toxoplasmosis. Se trata con corticoides tópicos y midriáticos indicados por el oftalmólogo.",
    null,
    "Inflamación del iris y cuerpo ciliar|iris y el cuerpo ciliar|¿Qué es la uveítis anterior?|La inflamación del iris y el cuerpo ciliar.",
    "Pupila pequeña e irregular|pupila pequena|¿Cómo está la pupila?|La pupila está pequeña e irregular.",
    "HLA-B27 y espondiloartritis|hla-b27|¿Con qué enfermedades se asocia?|Con espondiloartritis HLA-B27 y enfermedad inflamatoria intestinal.",
    "Corticoides y midriáticos|midriaticos|¿Cómo se trata?|Con corticoides tópicos y midriáticos indicados por el oftalmólogo."),
];

export const OJO_EXPEDIENTE: ExpedienteManual = {
  id: "ojo-rojo",
  campaign: "ojo-rojo",
  resumen:
    "El ojo rojo es un motivo de consulta muy frecuente. La mayoría son conjuntivitis (viral, bacteriana o alérgica) o hemorragias subconjuntivales, benignas y sin pérdida de visión. Los signos de alarma son la baja de visión, el dolor intenso, la fotofobia, la pupila anormal, la córnea opaca, la inyección ciliar, los traumatismos o químicos y el uso de lentes de contacto: sugieren queratitis, uveítis, glaucoma agudo o lesiones graves que requieren oftalmología urgente. La quemadura química se lava de inmediato y abundante.",
  relacionados: ["its", "exantemas", "artritis", "quemaduras", "traumatismo-craneo"],
  oral: OJO_ORAL,
  secciones: {
    definicion: s("aao-ojo kanski-ojo", [
      t("A", "El ojo rojo es el enrojecimiento de la superficie ocular por dilatación de los vasos de la conjuntiva o de la región alrededor de la córnea, o por sangre debajo de la conjuntiva. Es un signo, no un diagnóstico: puede corresponder desde una conjuntivitis banal hasta enfermedades que amenazan la visión."),
      q("A", "rojo-def-1", "conocimiento", 1, "¿Qué diferencia una inyección conjuntival de una ciliar?", "La conjuntival predomina en la periferia y fondos de saco; la ciliar rodea la córnea y sugiere una causa más grave.",
        "+La ciliar rodea la córnea y sugiere gravedad|La conjuntival predomina en la periferia.",
        "-Son iguales siempre|Tienen distinto significado.",
        "-La conjuntival es siempre grave|Suele ser benigna.",
        "-La ciliar es siempre alérgica|Suele indicar algo más grave."),
    ]),

    clasificacion: s("kanski-ojo", [
      tab("A", "Causas de ojo rojo", "Grupo|Ejemplos|Visión", [
        "Benignas|Conjuntivitis, hemorragia subconjuntival, blefaritis|Conservada",
        "Córnea|Queratitis, úlcera, cuerpo extraño, abrasión|Puede bajar",
        "Inflamación interna|Uveítis anterior|Baja",
        "Presión|Glaucoma agudo de ángulo cerrado|Baja mucho",
        "Trauma|Químicos, contuso, penetrante|Variable",
      ]),
      q("B", "rojo-cla-1", "clinica", 2, "¿Qué causa de ojo rojo es benigna y no requiere tratamiento?", "La hemorragia subconjuntival espontánea sin dolor ni baja de visión.",
        "+La hemorragia subconjuntival sin dolor|Se reabsorbe sola en semanas.",
        "-El glaucoma agudo de ángulo cerrado|Es una urgencia.",
        "-La úlcera de córnea|Es una urgencia.",
        "-La quemadura química|Es una urgencia."),
    ]),

    epidemiologia: s("aao-ojo", [
      t("A", "La conjuntivitis es la causa más frecuente de ojo rojo y la viral es la más común en adultos; en niños, la bacteriana es más frecuente. La conjuntivitis alérgica es estacional y frecuente en personas con rinitis o asma. Las queratitis aumentan con el uso de lentes de contacto. El glaucoma agudo es más frecuente en mujeres mayores, hipermétropes y de ascendencia asiática."),
      q("A", "rojo-epi-1", "integracion", 1, "¿Cuál es la causa más frecuente de ojo rojo?", "La conjuntivitis, sobre todo la viral en adultos.",
        "+La conjuntivitis, sobre todo viral|Es la causa más común.",
        "-El glaucoma agudo|Es mucho menos frecuente.",
        "-La uveítis|Es menos frecuente.",
        "-El tumor ocular|Es una causa rara de ojo rojo."),
    ]),

    etiologia: s("kanski-ojo mandell-ojo", [
      t("A", "Infecciosas: adenovirus, herpes simple y zóster, bacterias (estafilococo, estreptococo, Haemophilus, neumococo, gonococo, clamidia), Pseudomonas en usuarios de lentes, Acanthamoeba. Alérgicas. Tóxicas y químicas. Traumáticas. Inflamatorias: uveítis, escleritis asociada a enfermedades reumáticas. Mecánicas: glaucoma agudo por cierre del ángulo."),
      q("B", "rojo-eti-1", "diferencial", 2, "¿Qué virus da una úlcera de córnea con forma de rama de árbol?", "El virus del herpes simple, que produce una úlcera dendrítica.",
        "+El herpes simple, con úlcera dendrítica|Se ve con fluoresceína.",
        "-El rotavirus|No afecta la córnea así.",
        "-El virus de la hepatitis A|No afecta la córnea así.",
        "-El virus de la gripe|No da esa lesión típica."),
    ]),

    factores: s("aao-ojo", [
      t("A", "Lentes de contacto (sobre todo dormir con ellas o mojarlas con agua de canilla), traumatismos, trabajo con químicos o herramientas sin protección, contacto con personas con conjuntivitis, alergias, ojo seco, hipermetropía y edad en el glaucoma agudo, fármacos que dilatan la pupila (anticolinérgicos, simpaticomiméticos), inmunosupresión, enfermedades reumáticas."),
      perla("B", "Nunca dilates la pupila ni uses anticolinérgicos sin pensar en el glaucoma de ángulo estrecho: pueden desencadenar un cierre agudo."),
      q("B", "rojo-fac-1", "terapeutica", 2, "¿Qué fármacos pueden desencadenar un glaucoma agudo en ojos predispuestos?", "Los que dilatan la pupila, como los anticolinérgicos y los simpaticomiméticos.",
        "+Los que dilatan la pupila|Como anticolinérgicos y simpaticomiméticos.",
        "-El paracetamol|No dilata la pupila.",
        "-La vitamina C|No dilata la pupila.",
        "-Las sales de rehidratación|No dilatan la pupila."),
    ]),

    anatomia: s("latarjet-ojo", [
      t("A", "La conjuntiva cubre la esclera y la cara interna de los párpados. La córnea es transparente, sin vasos y muy inervada, por eso duele mucho cuando se lesiona. El iris y el cuerpo ciliar forman la úvea anterior. El humor acuoso se produce en el cuerpo ciliar y drena por el ángulo entre el iris y la córnea; si el ángulo se cierra, la presión sube."),
      corr("B", "Ángulo iridocorneal", "Vía de drenaje del humor acuoso", "Cierre por el iris en ojos con ángulo estrecho", "Presión alta, dolor, córnea opaca y baja de visión"),
      q("B", "rojo-ana-1", "fisiopatologia", 2, "¿Por qué las lesiones de la córnea duelen tanto?", "Porque la córnea tiene una inervación sensitiva muy densa.",
        "+Por su inervación sensitiva muy densa|Es uno de los tejidos más inervados.",
        "-Porque tiene muchos vasos|No tiene vasos.",
        "-Porque es un músculo|No es un músculo.",
        "-No duelen|Las lesiones corneales duelen mucho."),
    ]),

    histologia: s("kanski-ojo", [
      t("A", "La córnea tiene un epitelio que se regenera rápido, un estroma de colágeno ordenado que la hace transparente y un endotelio que bombea agua. Las lesiones que llegan al estroma dejan cicatriz y opacidad. La conjuntiva tiene células caliciformes que producen moco. En la conjuntivitis viral aparecen folículos; en la alérgica, papilas."),
      q("B", "rojo-his-1", "fisiopatologia", 2, "¿Por qué una úlcera que llega al estroma corneal puede dejar baja de visión?", "Porque deja una cicatriz opaca que interrumpe la transparencia de la córnea.",
        "+Porque deja una cicatriz opaca|Interrumpe la transparencia.",
        "-Porque el estroma no existe|El estroma es la capa principal.",
        "-Porque la córnea se regenera siempre sin marcas|El estroma deja cicatriz.",
        "-No deja baja de visión|Puede dejarla."),
    ]),

    fisiologia: s("guyton-ojo", [
      t("A", "La película lagrimal protege y nutre la córnea. El humor acuoso mantiene la presión intraocular y nutre las estructuras sin vasos. La pupila se contrae por el parasimpático y se dilata por el simpático. La acomodación y la visión dependen de la transparencia de los medios. El parpadeo y la lágrima eliminan partículas."),
      q("B", "rojo-fis-1", "fisiopatologia", 2, "¿Qué sistema contrae la pupila?", "El parasimpático, a través del músculo esfínter del iris.",
        "+El parasimpático|A través del esfínter del iris.",
        "-El simpático|Dilata la pupila.",
        "-El sistema endocrino|No es el mecanismo directo.",
        "-Ninguno|La contracción tiene control nervioso."),
    ]),

    bioquimica: s("goodman-ojo", [
      t("A", "La anhidrasa carbónica del cuerpo ciliar participa en la producción del humor acuoso; su inhibición la reduce. Los álcalis saponifican las membranas celulares y penetran rápido en el ojo; los ácidos precipitan proteínas y forman una barrera que limita la penetración. La fluoresceína se fija en las zonas sin epitelio y brilla con luz azul."),
      q("C", "rojo-bio-1", "fisiopatologia", 3, "¿Por qué los álcalis dañan más el ojo que los ácidos?", "Porque saponifican las membranas y penetran profundamente, mientras que los ácidos precipitan proteínas y limitan su avance.",
        "+Porque saponifican membranas y penetran más|Los ácidos forman una barrera.",
        "-Porque los ácidos penetran más|Los ácidos limitan su avance.",
        "-Son iguales|Los álcalis son más graves.",
        "-Porque los álcalis son fríos|No es el mecanismo."),
    ]),

    "fp-molecular": s("mandell-ojo", [
      cad("A", "Queratitis bacteriana", "Lesión del epitelio|Microtrauma por la lente|Puerta de entrada.", "Adherencia|Pseudomonas se adhiere a la córnea|Infección.", "Enzimas|Proteasas destruyen el estroma|Úlcera.", "Inflamación|Infiltrado de neutrófilos|Opacidad.", "Complicaciones|Perforación o cicatriz|Pérdida de visión."),
      q("C", "rojo-fpm-1", "fisiopatologia", 3, "¿Por qué la queratitis por Pseudomonas progresa tan rápido?", "Porque produce proteasas que destruyen el estroma corneal en horas.",
        "+Porque sus proteasas destruyen el estroma|Avanza en horas.",
        "-Porque es un virus|Es una bacteria.",
        "-No progresa rápido|Puede progresar muy rápido.",
        "-Porque baja la presión|No es el mecanismo."),
    ]),

    "fp-sistemica": s("kanski-ojo harrison-ojo", [
      cad("A", "Glaucoma agudo", "Predisposición|Ángulo estrecho, hipermetropía|Ojo pequeño.", "Desencadenante|Midriasis por oscuridad o fármacos|El iris cierra el ángulo.", "Presión|El acuoso no drena|Sube mucho.", "Córnea|Edema y opacidad|Halos y visión borrosa.", "Nervio óptico|Isquemia|Pérdida de visión permanente."),
      q("B", "rojo-fps-1", "clinica", 2, "¿Por qué el glaucoma agudo puede causar vómitos?", "Por un reflejo vagal desencadenado por la presión ocular muy alta.",
        "+Por un reflejo vagal por la presión alta|Puede confundirse con un cuadro digestivo.",
        "-Por una infección intestinal|No es la causa.",
        "-Por alergia al colirio|No es la causa.",
        "-No causa vómitos|Puede causarlos."),
    ]),

    "anatomia-patologica": s("kanski-ojo", [
      t("A", "Conjuntivitis: hiperemia, folículos o papilas, secreción. Úlcera corneal: pérdida de epitelio y estroma con infiltrado. Uveítis: células y proteínas en la cámara anterior, precipitados en el endotelio, sinequias entre el iris y el cristalino. Hipopion: pus en la cámara anterior. Hifema: sangre en la cámara anterior tras un traumatismo."),
      q("B", "rojo-ap-1", "clinica", 2, "¿Qué es un hipopion?", "Un nivel de pus en la cámara anterior, que indica una infección o inflamación grave.",
        "+Un nivel de pus en la cámara anterior|Indica infección o inflamación grave.",
        "-Una conjuntivitis leve|Es mucho más grave.",
        "-Un orzuelo|Es otra lesión del párpado.",
        "-Sangre en la conjuntiva|Eso es una hemorragia subconjuntival."),
    ]),

    manifestaciones: s("aao-ojo", [
      t("A", "Conjuntivitis: enrojecimiento difuso, secreción, sensación de arenilla, sin baja de visión ni dolor intenso. Queratitis: dolor, fotofobia, lagrimeo, visión borrosa, sensación de cuerpo extraño. Uveítis: dolor sordo, fotofobia, pupila pequeña. Glaucoma agudo: dolor intenso, halos, vómitos, pupila media fija. Hemorragia subconjuntival: mancha roja sin dolor."),
      q("A", "rojo-man-1", "clinica", 1, "¿La conjuntivitis baja la agudeza visual?", "No: la visión se mantiene; si baja, hay que pensar en otra causa más grave.",
        "+No, la visión se mantiene|Si baja, pensar en algo más grave.",
        "-Sí, siempre mucho|No es lo característico.",
        "-Sí, produce ceguera habitual|La visión se conserva.",
        "-Solo en los adultos|No baja la visión en ninguna edad."),
    ]),

    semiologia: s("aao-ojo kanski-ojo", [
      t("A", "Medir la agudeza visual de cada ojo es el primer paso. Evaluar el patrón del enrojecimiento, la secreción, la córnea con luz y con fluoresceína, la pupila (tamaño, forma y reactividad), la cámara anterior, la presión estimada al tacto, los párpados (eversión para cuerpos extraños), el ganglio preauricular y la motilidad ocular."),
      q("A", "rojo-sem-1", "clinica", 1, "¿Qué es lo primero que medís en un ojo rojo?", "La agudeza visual de cada ojo por separado.",
        "+La agudeza visual de cada ojo|Es el signo vital del ojo.",
        "-La presión arterial|No es lo primero en el ojo.",
        "-La temperatura|No es lo primero en el ojo.",
        "-El peso|No tiene relación."),
    ]),

    diagnostico: s("aao-ojo", [
      cad("A", "Ante un ojo rojo", "Visión|Agudeza visual|Si baja, derivar.", "Dolor y fotofobia|Intensidad|Sugieren córnea, úvea o presión.", "Córnea|Fluoresceína|Úlcera o cuerpo extraño.", "Pupila|Tamaño y reactividad|Uveítis o glaucoma.", "Antecedentes|Lentes, trauma, químicos|Urgencia."),
      q("B", "rojo-dx-1", "diagnostico", 2, "¿Para qué sirve la fluoresceína?", "Para teñir las zonas de la córnea sin epitelio, como úlceras y abrasiones, que brillan con luz azul.",
        "+Para teñir defectos del epitelio corneal|Brillan con luz azul.",
        "-Para dilatar la pupila|No dilata la pupila.",
        "-Para bajar la presión|No baja la presión.",
        "-Para tratar la infección|No es un antibiótico."),
    ]),

    criterios: s("aao-ojo", [
      t("A", "Criterios de derivación urgente al oftalmólogo: baja de la agudeza visual, dolor intenso, fotofobia marcada, opacidad o úlcera corneal, pupila anormal, inyección ciliar, presión alta, traumatismo penetrante o químico, usuario de lentes con dolor, recién nacido con secreción, herpes zóster con lesiones en la punta de la nariz, falta de mejoría con tratamiento."),
      q("B", "rojo-cri-1", "clinica", 2, "¿Qué signo en un herpes zóster facial sugiere compromiso del ojo?", "Las lesiones en la punta de la nariz, el signo de Hutchinson.",
        "+Las lesiones en la punta de la nariz|Es el signo de Hutchinson.",
        "-Las lesiones en el mentón|No es el signo típico.",
        "-La ausencia de lesiones|No orienta al compromiso ocular.",
        "-Las lesiones en la espalda|No tienen relación."),
    ]),

    laboratorio: s("mandell-ojo", [
      t("A", "La mayoría de las conjuntivitis no necesita estudios. Se toman cultivos ante secreción purulenta abundante, conjuntivitis neonatal, úlcera corneal o falta de respuesta. Pruebas para clamidia y gonococo en conjuntivitis del recién nacido o en adultos con riesgo. Estudios reumatológicos e infecciosos en la uveítis recurrente."),
      q("B", "rojo-lab-1", "diagnostico", 2, "¿Cuándo se toma un cultivo en una conjuntivitis?", "Si es purulenta abundante, neonatal, con úlcera corneal o no responde al tratamiento.",
        "+Si es purulenta abundante, neonatal o no responde|O con úlcera corneal.",
        "-Siempre, en todas|La mayoría no lo necesita.",
        "-Nunca|A veces es necesario.",
        "-Solo si es alérgica|No es el criterio."),
    ]),

    imagenes: s("kanski-ojo", [
      t("A", "La lámpara de hendidura permite ver la córnea, la cámara anterior y el cristalino en detalle. La tonometría mide la presión. La gonioscopía evalúa el ángulo. La tomografía de órbita se pide ante sospecha de cuerpo extraño intraocular metálico o fractura de órbita; la resonancia está contraindicada si hay metal."),
      q("B", "rojo-img-1", "diagnostico", 2, "¿Por qué no se hace resonancia ante sospecha de cuerpo extraño metálico en el ojo?", "Porque el campo magnético puede mover el metal y dañar el ojo; se usa tomografía.",
        "+El imán puede mover el metal|Se usa tomografía.",
        "-Porque la resonancia es lenta|No es el motivo principal.",
        "-Porque no se ve nada|No es el motivo.",
        "-Sí se hace siempre|Está contraindicada."),
    ]),

    diferenciales: s("kanski-ojo", [
      t("A", "Conjuntivitis viral, bacteriana o alérgica; hemorragia subconjuntival; blefaritis; ojo seco; epiescleritis (benigna) y escleritis (dolorosa, asociada a enfermedades reumáticas); queratitis; uveítis; glaucoma agudo; celulitis orbitaria con fiebre, dolor al mover el ojo y proptosis; traumatismos."),
      q("B", "rojo-dif-1", "diferencial", 2, "Un niño con fiebre, párpado hinchado, dolor al mover el ojo y ojo saltón. ¿Qué pensás?", "Una celulitis orbitaria, que es una urgencia.",
        "+Una celulitis orbitaria urgente|Requiere antibióticos endovenosos e imágenes.",
        "-Una conjuntivitis alérgica|No explica la fiebre ni la proptosis.",
        "-Un orzuelo simple|No explica el cuadro.",
        "-Una miopía|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("aao-ojo", [
      t("A", "Conjuntivitis viral: compresas frías, lágrimas artificiales, lavado de manos, no compartir toallas, evitar la escuela o el trabajo mientras haya secreción. Alérgica: evitar el alérgeno, compresas frías. Química: lavado inmediato abundante. Cuerpo extraño superficial: retiro con anestesia tópica. No ocluir el ojo de un usuario de lentes con úlcera. Protección ocular en el trabajo."),
      q("A", "rojo-tnf-1", "integracion", 1, "¿Qué medida evita el contagio de la conjuntivitis viral?", "El lavado de manos y no compartir toallas ni objetos de uso personal.",
        "+Lavado de manos y no compartir toallas|Es muy contagiosa.",
        "-Usar antibióticos en todos|No evita el contagio viral.",
        "-Frotarse los ojos|Aumenta el contagio.",
        "-Nada|Hay medidas eficaces."),
    ]),

    "tto-farmacologico": s("aao-ojo goodman-ojo", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Conjuntivitis viral|Sostén|No antibióticos de rutina",
        "Conjuntivitis bacteriana|Antibiótico tópico|Acorta el cuadro",
        "Conjuntivitis gonocócica o por clamidia|Antibiótico sistémico|Tratar a la pareja",
        "Alérgica|Antihistamínicos y estabilizadores tópicos|Sin corticoides sin control",
        "Úlcera corneal|Quinolona tópica intensiva|Derivación urgente",
        "Glaucoma agudo|Acetazolamida y colirios hipotensores|Luego láser",
      ]),
      far("A", "antibioticos-oculares"),
      far("A", "hipotensores-oculares"),
      far("B", "aciclovir"),
      q("A", "rojo-tf-1", "terapeutica", 1, "¿La conjuntivitis viral necesita antibióticos?", "No: es autolimitada y se trata con medidas de sostén.",
        "+No, se trata con sostén|Es autolimitada.",
        "-Sí, siempre|No sirven para los virus.",
        "-Sí, por vía endovenosa|No corresponde.",
        "-Sí, con corticoides en todos|No es lo indicado."),
      q("B", "rojo-tf-2", "terapeutica", 2, "¿Por qué no se indican corticoides tópicos sin evaluación oftalmológica?", "Porque empeoran la queratitis por herpes y las infecciones, y pueden producir glaucoma y cataratas.",
        "+Empeoran el herpes y pueden dar glaucoma|Y cataratas con el uso prolongado.",
        "-Porque son demasiado caros|No es el motivo.",
        "-Porque no hacen nada|Tienen efectos importantes.",
        "-Se pueden usar libremente|Tienen riesgos."),
      q("C", "rojo-tf-3", "terapeutica", 3, "¿Qué antibiótico tópico se prefiere en la úlcera corneal de un usuario de lentes?", "Una quinolona en dosis frecuentes, con cobertura de Pseudomonas.",
        "+Una quinolona en dosis frecuentes|Cubre Pseudomonas.",
        "-Un corticoide solo|Empeora la infección.",
        "-Un antihistamínico|No trata la infección.",
        "-Ninguno|Requiere antibiótico."),
    ], ["Fármacos y frecuencias según la guía vigente."]),

    mecanismos: s("goodman-ojo", [
      t("A", "Antibióticos tópicos: inhiben pared, ribosomas o ADN girasa bacterianos. Aciclovir: inhibe la ADN polimerasa del herpes. Timolol: reduce la producción de acuoso. Acetazolamida: inhibe la anhidrasa carbónica. Pilocarpina: miosis que abre el ángulo. Antihistamínicos tópicos: bloquean el receptor H1. Ciclopléjicos: relajan el cuerpo ciliar y alivian el dolor en la uveítis."),
      q("B", "rojo-mec-1", "terapeutica", 2, "¿Por qué el timolol en colirio puede dar broncoespasmo?", "Porque se absorbe por la mucosa nasal y bloquea receptores beta de los bronquios.",
        "+Se absorbe y bloquea receptores beta bronquiales|Cuidado en asmáticos.",
        "-Porque es un antibiótico|Es un betabloqueante.",
        "-No puede darlo|Puede darlo por absorción.",
        "-Porque estimula los bronquios|Bloquea los receptores beta."),
    ]),

    indicaciones: s("aao-ojo", [
      t("A", "Antibiótico tópico: conjuntivitis bacteriana, úlcera corneal. Antibiótico sistémico: gonococo, clamidia, celulitis orbitaria. Antivirales: queratitis herpética y zóster oftálmico. Hipotensores: glaucoma agudo. Derivación urgente: signos de alarma. Profilaxis neonatal de la conjuntivitis en el recién nacido."),
      q("A", "rojo-ind-1", "terapeutica", 1, "¿Qué tratamiento necesita un herpes zóster oftálmico?", "Antivirales orales temprano y evaluación oftalmológica.",
        "+Antivirales orales y evaluación oftalmológica|Lo antes posible.",
        "-Solo lágrimas artificiales|No trata la infección viral.",
        "-Corticoides solos|Pueden empeorar la infección.",
        "-Nada|Requiere tratamiento."),
    ]),

    adversos: s("goodman-ojo", [
      t("A", "Corticoides tópicos: glaucoma, cataratas, agravamiento de infecciones. Anestésicos tópicos: retrasan la curación y dañan la córnea con uso repetido; nunca se indican para casa. Timolol: broncoespasmo y bradicardia. Acetazolamida: parestesias, hipopotasemia. Antibióticos tópicos: alergia y toxicidad epitelial."),
      q("B", "rojo-adv-1", "terapeutica", 2, "¿Por qué no se dan colirios anestésicos para usar en casa?", "Porque su uso repetido retrasa la curación y puede dañar gravemente la córnea.",
        "+Retrasan la curación y dañan la córnea|Solo se usan para examinar.",
        "-Porque son caros|No es el motivo.",
        "-Porque curan demasiado rápido|Retrasan la curación.",
        "-Se pueden dar libremente|Tienen riesgos graves."),
    ]),

    "comp-agudas": s("kanski-ojo", [
      t("A", "Perforación corneal, endoftalmitis, pérdida de visión por glaucoma agudo, celulitis orbitaria con trombosis del seno cavernoso, quemaduras químicas con isquemia del limbo, hifema con aumento de la presión, ojo abierto por traumatismo penetrante."),
      q("C", "rojo-ca-1", "clinica", 3, "¿Qué hacés ante un traumatismo penetrante del ojo?", "Protejo el ojo con un escudo rígido sin presionar, no retiro el objeto, indico ayuno y derivo con urgencia.",
        "+Escudo sin presión, no retirar el objeto y derivar|Indico ayuno para la cirugía.",
        "-Presiono fuerte el ojo|Puede expulsar el contenido.",
        "-Retiro el objeto en la guardia|Puede empeorar la lesión.",
        "-Lavo con fuerza|Puede empeorar la lesión."),
    ]),

    "comp-cronicas": s("kanski-ojo", [
      t("A", "Cicatrices corneales con baja de visión, glaucoma secundario, cataratas por uveítis o corticoides, sinequias, ojo seco crónico, simbléfaron tras quemaduras químicas, queratitis herpética recurrente, ambliopía en niños si la opacidad no se trata a tiempo."),
      q("B", "rojo-cc-1", "integracion", 2, "¿Qué complicación crónica puede dejar una uveítis recurrente?", "Cataratas y glaucoma secundario, por la inflamación y los corticoides.",
        "+Cataratas y glaucoma secundario|Por la inflamación y los corticoides.",
        "-Una miopía siempre|No es lo característico.",
        "-Ninguna|Puede dejar complicaciones.",
        "-Una gripe|No tiene relación."),
    ]),

    pronostico: s("aao-ojo", [
      t("A", "La conjuntivitis se resuelve en días o semanas sin secuelas. La hemorragia subconjuntival se reabsorbe. Las queratitis tratadas a tiempo curan, pero pueden dejar cicatriz. El glaucoma agudo tratado en horas conserva la visión; el retraso lleva a la pérdida permanente. La quemadura química grave tiene mal pronóstico sin lavado inmediato."),
      q("A", "rojo-pro-1", "clinica", 1, "¿Qué define el pronóstico de una quemadura química del ojo?", "La rapidez y la abundancia del lavado inicial, y el tipo de químico.",
        "+La rapidez del lavado y el tipo de químico|Los álcalis son peores.",
        "-El color de los ojos|No define el pronóstico.",
        "-La edad solamente|No es lo principal.",
        "-Nada|El lavado temprano cambia el pronóstico."),
    ]),

    prevencion: s("aao-ojo sap-ojo", [
      t("A", "Higiene de manos, uso correcto de las lentes de contacto (no dormir con ellas, no mojarlas con agua de canilla, recambio), protección ocular en el trabajo y el deporte, almacenamiento seguro de químicos, profilaxis neonatal y control de las infecciones maternas, vacuna contra el herpes zóster en adultos mayores según el calendario."),
      q("A", "rojo-pre-1", "integracion", 1, "¿Qué consejo le das a un usuario de lentes de contacto?", "No dormir con ellas, no mojarlas con agua de canilla y respetar el recambio.",
        "+No dormir con ellas ni mojarlas con agua de canilla|Y respetar el recambio.",
        "-Dormir con ellas siempre|Aumenta el riesgo de infección.",
        "-Lavarlas con saliva|Aumenta el riesgo de infección.",
        "-Usarlas meses sin cambiar|Aumenta el riesgo."),
    ]),

    seguimiento: s("aao-ojo", [
      t("A", "Control en días si la conjuntivitis no mejora o aparecen signos de alarma. Seguimiento oftalmológico estrecho de las queratitis y uveítis. Control de la presión y del nervio óptico tras un glaucoma agudo, y láser preventivo en el otro ojo. Evaluación de la agudeza visual en los niños tras una lesión corneal."),
      q("B", "rojo-seg-1", "terapeutica", 2, "¿Por qué se trata también el otro ojo después de un glaucoma agudo?", "Porque suele tener el ángulo estrecho y alto riesgo de cierre; se hace iridotomía preventiva.",
        "+Porque tiene alto riesgo de cierre|Se hace iridotomía preventiva.",
        "-Por simetría estética|No es el motivo.",
        "-No se trata|Se recomienda tratarlo.",
        "-Porque contagia|No es contagioso."),
    ]),

    comunitaria: s("sap-ojo", [
      t("A", "Las conjuntivitis virales generan brotes en escuelas y lugares de trabajo. La conjuntivitis neonatal por gonococo y clamidia se previene con control prenatal y profilaxis. Las quemaduras químicas domésticas por productos de limpieza y cal son frecuentes en niños. El acceso oportuno al oftalmólogo previene la ceguera evitable."),
      q("A", "rojo-com-1", "integracion", 1, "¿Cómo se previene la conjuntivitis neonatal por gonococo?", "Con control prenatal de las infecciones y profilaxis ocular en el recién nacido.",
        "+Control prenatal y profilaxis ocular neonatal|Son medidas eficaces.",
        "-Con gotas de leche materna|No es una profilaxis eficaz.",
        "-No se puede prevenir|Es prevenible.",
        "-Con anteojos de sol|No previenen la infección."),
    ]),

    integracion: s("harrison-ojo mandell-ojo", [
      tab("A", "Ojo rojo en otras áreas", "Área|Qué hay que saber", [
        "Reumatología|Uveítis en espondiloartritis; escleritis",
        "Infectología|Gonococo, clamidia, herpes, sífilis",
        "Pediatría|Conjuntivitis neonatal; celulitis orbitaria",
        "Neurología|Pupila y presión ocular",
        "Toxicología|Químicos domésticos",
      ]),
      q("B", "rojo-int-1", "integracion", 2, "¿Qué enfermedad reumática se asocia a uveítis anterior aguda recurrente?", "La espondilitis anquilosante y otras espondiloartritis con HLA-B27.",
        "+Las espondiloartritis con HLA-B27|Como la espondilitis anquilosante.",
        "-La gota|No es lo característico.",
        "-La artrosis|No es lo característico.",
        "-La fibromialgia|No es lo característico."),
    ]),

    casos: s("aao-ojo kanski-ojo", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Ana, 30 años, ojo rojo con secreción acuosa, arenilla y resfrío, visión normal. ¿Qué hacés?", "Pienso en conjuntivitis viral, indico compresas frías, lágrimas artificiales, lavado de manos, sin antibióticos, y le explico los signos de alarma."),
      trib("B", "Caso 2 (ficticio). Graciela, 66 años, dolor ocular intenso, halos, vómitos, pupila media fija y ojo duro. ¿Qué hacés?", "Sospecho glaucoma agudo: inicio acetazolamida y colirios hipotensores y derivo con urgencia al oftalmólogo para la iridotomía."),
      trib("C", "Caso 3 (ficticio). Matías, 25 años, usa lentes, tiene dolor, fotofobia y una mancha blanca en la córnea. ¿Qué hacés?", "Sospecho queratitis infecciosa: suspendo las lentes, no ocluyo y derivo en el día para cultivo y quinolona tópica intensiva."),
    ]),

    preguntas: s("goodman-ojo guyton-ojo", [
      trib("B", "¿Por qué no se dilata la pupila de rutina en una guardia sin evaluar el ángulo?", "Porque puede desencadenar un glaucoma agudo en ojos con ángulo estrecho."),
      trib("B", "¿Por qué la hemorragia subconjuntival no se trata?", "Porque es sangre debajo de la conjuntiva que se reabsorbe sola sin dañar la visión."),
      trib("C", "¿Por qué la pupila es pequeña en la uveítis?", "Porque la inflamación irrita el esfínter del iris y lo contrae."),
      trib("C", "¿Por qué el ojo duele al mover la mirada en la celulitis orbitaria?", "Porque la infección afecta los tejidos y músculos de la órbita."),
    ]),

    bibliografia: s("aao-ojo kanski-ojo sap-ojo goodman-ojo latarjet-ojo guyton-ojo harrison-ojo mandell-ojo", [
      t("A", "El contenido sigue las guías de la Academia Americana de Oftalmología, los tratados de oftalmología clínica, pediatría, farmacología, anatomía, fisiología, medicina interna e infectología. Las dosis se cotejan con la edición vigente."),
    ]),
  },
};
