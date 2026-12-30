import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de hipotiroidismo e hipertiroidismo. Dosis, valores de referencia y metas en el embarazo en "verificar".
 */

export const FARMACOS_TIROIDES: Record<string, Farmaco> = {
  levotiroxina: {
    id: "levotiroxina",
    nombre: "Levotiroxina",
    grupo: "Hormonas tiroideas sintéticas",
    diana: "Receptores nucleares de hormona tiroidea en casi todos los tejidos.",
    mecanismo: "Es T4 sintética. En los tejidos se convierte en T3 por las desyodasas; la T3 se une a receptores nucleares y regula genes del metabolismo energético, la termogénesis, el crecimiento y el desarrollo del sistema nervioso. Su vida media larga permite una toma diaria y niveles estables.",
    efectos: "Normaliza la TSH y corrige los síntomas del hipotiroidismo; en el recién nacido evita el daño del desarrollo neurológico.",
    indicaciones: "Hipotiroidismo primario y central, hipotiroidismo congénito detectado en la pesquisa neonatal, hipotiroidismo en el embarazo, después de la tiroidectomía, algunos casos de hipotiroidismo subclínico según la guía.",
    contraindicaciones: "Tirotoxicosis no tratada, insuficiencia suprarrenal no corregida (puede desencadenar una crisis), infarto agudo reciente con precaución.",
    adversos: "Con dosis excesivas, síntomas de hipertiroidismo: palpitaciones, fibrilación auricular, temblor, pérdida de peso, osteoporosis. En adultos mayores o con cardiopatía, angina si se empieza con dosis altas.",
    interacciones: "El calcio, el hierro, los antiácidos, los inhibidores de la bomba de protones y la soja reducen su absorción; los inductores enzimáticos aumentan las necesidades; potencia a la warfarina.",
    eleccion: "Se elige porque reemplaza la hormona de forma estable, barata y con una toma diaria en ayunas; se ajusta según la TSH.",
    fuentes: ["goodman-tir", "ata-tir"],
    verificar: ["Dosis por peso, ajuste por edad y metas en el embarazo según la guía vigente."],
  },
  antitiroideos: {
    id: "antitiroideos",
    nombre: "Antitiroideos (metimazol, propiltiouracilo)",
    grupo: "Tionamidas",
    diana: "Peroxidasa tiroidea, enzima clave de la síntesis hormonal.",
    mecanismo: "Inhiben la peroxidasa tiroidea, la enzima que oxida el yodo, lo incorpora a la tiroglobulina y une las yodotirosinas. Así frenan la síntesis de hormonas nuevas. El propiltiouracilo además bloquea la conversión periférica de T4 a T3. No actúan sobre la hormona ya almacenada, por eso el efecto tarda semanas.",
    efectos: "Reducen la producción de hormona tiroidea y controlan el hipertiroidismo; en la enfermedad de Graves pueden lograr la remisión después de un tratamiento prolongado.",
    indicaciones: "Enfermedad de Graves, preparación para la cirugía o el yodo radiactivo, bocio multinodular tóxico y adenoma tóxico como puente, hipertiroidismo en el embarazo (propiltiouracilo en el primer trimestre y metimazol después, según la guía).",
    contraindicaciones: "Antecedente de agranulocitosis o hepatitis por antitiroideos; metimazol en el primer trimestre del embarazo por riesgo de malformaciones.",
    adversos: "Rash y prurito, artralgias; agranulocitosis rara pero grave, que se manifiesta con fiebre y dolor de garganta; hepatotoxicidad, más grave con propiltiouracilo; vasculitis rara.",
    interacciones: "Pueden cambiar las necesidades de warfarina y de digoxina a medida que se normaliza la función tiroidea.",
    eleccion: "Se elige el metimazol por su toma diaria y menor toxicidad hepática; el propiltiouracilo se reserva para el primer trimestre del embarazo y la tormenta tiroidea.",
    fuentes: ["goodman-tir", "ata-tir"],
    verificar: ["Dosis, duración y elección en el embarazo según la guía vigente."],
  },
};

export const TIROIDES_ORAL: PreguntaOral[] = [
  oral("rtir-or-eje", 1, "fisiologia", "¿Cómo se regula el eje hipotálamo-hipófiso-tiroideo?",
    "El hipotálamo libera TRH, que estimula a la hipófisis a liberar TSH. La TSH estimula la tiroides a producir T4, y en menor medida T3. La T4 se convierte en T3, la forma activa, en los tejidos. Las hormonas tiroideas frenan la TRH y la TSH por retroalimentación negativa. Por eso la TSH es el mejor estudio inicial: sube en el hipotiroidismo primario y baja en el hipertiroidismo primario.",
    "rtir-or-hipo",
    "TRH, TSH y T4|trh;tsh|¿Cuál es la secuencia hormonal?|El hipotálamo libera TRH, la hipófisis TSH y la tiroides T4.",
    "T3 es la forma activa|t3, la forma activa|¿Cuál es la hormona activa?|La T3, que se forma desde la T4 en los tejidos.",
    "Retroalimentación negativa|retroalimentacion negativa|¿Cómo se regula?|Por retroalimentación negativa sobre la TRH y la TSH.",
    "La TSH es el mejor estudio inicial|mejor estudio inicial|¿Qué estudio pedís primero?|La TSH, porque sube o baja de forma muy sensible."),
  oral("rtir-or-hipo", 1, "manifestaciones", "¿Cómo se presenta el hipotiroidismo y cuál es su causa principal?",
    "Da cansancio, intolerancia al frío, aumento de peso leve, constipación, piel seca, caída del pelo, voz ronca, bradicardia, alteraciones menstruales, depresión y enlentecimiento cognitivo. Puede haber reflejos con relajación lenta y edema sin fóvea. En las zonas con yodo suficiente la causa principal es la tiroiditis de Hashimoto, autoinmune, con anticuerpos antiperoxidasa. Se diagnostica con TSH alta y T4 libre baja.",
    null,
    "Cansancio, frío y constipación|intolerancia al frio;constipacion|¿Qué síntomas da?|Cansancio, intolerancia al frío, constipación y piel seca.",
    "Tiroiditis de Hashimoto|hashimoto|¿Cuál es la causa principal?|La tiroiditis de Hashimoto, autoinmune.",
    "Anticuerpos antiperoxidasa|antiperoxidasa|¿Qué anticuerpos se ven?|Anticuerpos antiperoxidasa, típicos de Hashimoto.",
    "TSH alta y T4 libre baja|tsh alta;t4 libre baja|¿Cómo se diagnostica?|Con TSH alta y T4 libre baja en el laboratorio."),
  oral("rtir-or-graves", 2, "fp-molecular", "¿Qué es la enfermedad de Graves y cómo se reconoce?",
    "Es la causa más frecuente de hipertiroidismo. Es autoinmune: anticuerpos que estimulan el receptor de TSH hacen que la tiroides crezca y produzca hormona sin control. Da bocio difuso, síntomas de hipertiroidismo y signos propios: oftalmopatía con exoftalmos y, raramente, mixedema pretibial. Se diagnostica con TSH baja, T4 o T3 libre altas y anticuerpos contra el receptor de TSH, o captación difusa aumentada.",
    null,
    "Anticuerpos que estimulan el receptor de TSH|receptor de tsh|¿Cuál es el mecanismo?|Anticuerpos que estimulan el receptor de TSH.",
    "Bocio difuso|bocio difuso|¿Cómo es la tiroides?|Con bocio difuso, agrandada de forma pareja.",
    "Oftalmopatía con exoftalmos|oftalmopatia;exoftalmos|¿Qué signo es propio de Graves?|La oftalmopatía con exoftalmos.",
    "TSH baja con hormonas altas|tsh baja|¿Qué muestra el laboratorio?|TSH baja con T4 o T3 libre altas."),
  oral("rtir-or-tto-hiper", 2, "tto-farmacologico", "¿Cómo trata un hipertiroidismo por Graves?",
    "Para los síntomas adrenérgicos uso betabloqueantes como el propranolol. Para frenar la producción tengo tres opciones: antitiroideos como el metimazol durante un tiempo prolongado, buscando la remisión; yodo radiactivo, que destruye la glándula y suele dejar hipotiroidismo; o cirugía, sobre todo con bocio grande, sospecha de cáncer u oftalmopatía grave. Con metimazol advierto que consulte si tiene fiebre o dolor de garganta, por la agranulocitosis.",
    null,
    "Betabloqueantes para los síntomas|betabloqueantes;propranolol|¿Qué usás para los síntomas?|Betabloqueantes como el propranolol.",
    "Metimazol buscando remisión|metimazol;remision|¿Cuál es una opción para frenar la producción?|El metimazol durante un tiempo prolongado, buscando la remisión.",
    "Yodo radiactivo o cirugía|yodo radiactivo;cirugia|¿Qué otras opciones hay?|El yodo radiactivo o la cirugía.",
    "Advertir por la agranulocitosis|agranulocitosis|¿Qué le advertís?|Que consulte con fiebre o dolor de garganta, por la agranulocitosis."),
  oral("rtir-or-emb", 2, "integracion", "¿Por qué importa la tiroides en el embarazo?",
    "Porque el feto depende de la T4 materna durante el primer trimestre para el desarrollo del sistema nervioso. El hipotiroidismo materno no tratado se asocia a aborto, preeclampsia, prematurez y alteraciones del neurodesarrollo. En la hipotiroidea que se embaraza aumento la levotiroxina apenas confirma el embarazo y controlo la TSH con metas propias. La gonadotrofina coriónica puede bajar la TSH al principio sin enfermedad.",
    null,
    "El feto depende de la T4 materna|t4 materna;sistema nervioso|¿Por qué el feto necesita la hormona materna?|Porque depende de la T4 materna para su sistema nervioso al principio.",
    "Hipotiroidismo materno con complicaciones|aborto;prematurez|¿Qué riesgos tiene el hipotiroidismo materno?|Aborto, preeclampsia, prematurez y alteraciones del neurodesarrollo.",
    "Aumentar la levotiroxina al confirmar el embarazo|aumento la levotiroxina|¿Qué hacés en una hipotiroidea embarazada?|Aumento la levotiroxina apenas confirma el embarazo.",
    "La gonadotrofina baja la TSH|gonadotrofina|¿Por qué puede estar baja la TSH al principio?|Porque la gonadotrofina coriónica estimula la tiroides."),
  oral("rtir-or-congenito", 1, "prevencion", "¿Cómo se detecta el hipotiroidismo congénito?",
    "Con la pesquisa neonatal obligatoria por ley: una muestra de sangre del talón en los primeros días de vida mide la TSH. Es importante porque el recién nacido casi no tiene síntomas al principio y, sin tratamiento temprano, se produce un daño irreversible del desarrollo intelectual. Si la pesquisa es positiva, se confirma con TSH y T4 en sangre y se empieza levotiroxina cuanto antes.",
    null,
    "Pesquisa neonatal obligatoria|pesquisa neonatal|¿Cómo se detecta?|Con la pesquisa neonatal obligatoria por ley.",
    "Sangre del talón con TSH|talon;tsh|¿Qué muestra se toma?|Sangre del talón en los primeros días, midiendo TSH.",
    "Sin tratamiento hay daño irreversible|irreversible|¿Por qué es tan importante?|Porque sin tratamiento temprano hay daño intelectual irreversible.",
    "Levotiroxina cuanto antes|levotiroxina cuanto antes|¿Qué hacés si se confirma?|Empiezo levotiroxina cuanto antes."),
  oral("rtir-or-nodulo", 3, "diagnostico", "¿Cómo estudia un nódulo tiroideo?",
    "Pido TSH primero: si está baja, hago un centellograma porque puede ser un nódulo autónomo, que casi nunca es maligno. Si es normal o alta, hago una ecografía tiroidea y clasifico el nódulo según sus características de riesgo: hipoecogenicidad, bordes irregulares, microcalcificaciones, forma más alta que ancha. Según el riesgo y el tamaño indico una punción con aguja fina, cuyo resultado se informa con el sistema de Bethesda.",
    null,
    "TSH primero|tsh primero|¿Qué pedís primero?|La TSH, que orienta todo el estudio.",
    "Centellograma si la TSH está baja|centellograma|¿Qué hacés si la TSH está baja?|Un centellograma, porque puede ser un nódulo autónomo.",
    "Ecografía con características de riesgo|ecografia;microcalcificaciones|¿Qué estudio hacés si es normal?|Una ecografía, buscando características de riesgo.",
    "Punción con aguja fina y Bethesda|puncion;bethesda|¿Cómo decidís la biopsia?|Según el riesgo y el tamaño hago punción, informada con Bethesda."),
];

export const TIROIDES_EXPEDIENTE: ExpedienteManual = {
  id: "tiroides",
  campaign: "tiroides",
  resumen:
    "Alteraciones del eje hipotálamo-hipófiso-tiroideo. El hipotiroidismo, sobre todo por tiroiditis de Hashimoto, da TSH alta y T4 baja, y se trata con levotiroxina. El hipertiroidismo, sobre todo por enfermedad de Graves, da TSH baja y hormonas altas, y se trata con betabloqueantes, antitiroideos, yodo radiactivo o cirugía. Son clave el embarazo, la pesquisa neonatal del hipotiroidismo congénito y el estudio de los nódulos.",
  relacionados: ["embarazo", "depresion", "ic", "anemia", "coronaria"],
  oral: TIROIDES_ORAL,
  secciones: {
    definicion: s("harrison-tir ata-tir", [
      t("A", "El hipotiroidismo es la producción insuficiente de hormona tiroidea; el hipertiroidismo es su producción excesiva por la tiroides, y la tirotoxicosis es el cuadro clínico por exceso de hormona de cualquier origen. Las formas subclínicas tienen TSH alterada con hormonas libres normales. La enfermedad tiroidea es muy frecuente, sobre todo en mujeres."),
      q("A", "rtir-def-1", "conocimiento", 1, "¿Qué es el hipotiroidismo subclínico?", "Una TSH alta con T4 libre normal, sin el cuadro completo de hipotiroidismo.",
        "+TSH alta con T4 libre normal|Es una forma leve o temprana.",
        "-TSH baja con T4 alta|Es hipertiroidismo.",
        "-TSH normal con T4 normal|Es la función normal.",
        "-T4 muy baja con TSH baja siempre|Sugiere un origen central."),
    ]),

    clasificacion: s("harrison-tir", [
      tab("A", "Clasificación", "Cuadro|Causas|Laboratorio", [
        "Hipotiroidismo primario|Hashimoto, posablación, posquirúrgico, déficit de yodo|TSH alta, T4 libre baja",
        "Hipotiroidismo central|Lesiones de hipófisis o hipotálamo|TSH baja o normal, T4 libre baja",
        "Hipertiroidismo|Graves, bocio multinodular tóxico, adenoma tóxico|TSH baja, hormonas altas, captación alta",
        "Tirotoxicosis sin hipertiroidismo|Tiroiditis subaguda o posparto, exceso de levotiroxina|TSH baja, captación baja",
      ]),
      q("B", "rtir-cla-1", "diagnostico", 2, "¿Qué sugiere una T4 libre baja con TSH normal o baja?", "Un hipotiroidismo central, por enfermedad de la hipófisis o el hipotálamo.",
        "+Un hipotiroidismo central|Por enfermedad de la hipófisis o el hipotálamo.",
        "-Un hipotiroidismo primario típico|Daría TSH alta.",
        "-Una enfermedad de Graves|Daría hormonas altas.",
        "-Una función normal|La T4 está baja."),
    ]),

    epidemiologia: s("harrison-tir ata-tir", [
      t("A", "El hipotiroidismo es muy frecuente, sobre todo en mujeres y con la edad. La tiroiditis de Hashimoto es la causa principal donde la ingesta de yodo es suficiente; la sal yodada en la Argentina redujo el bocio endémico. La enfermedad de Graves es la causa más frecuente de hipertiroidismo, en mujeres jóvenes. Los nódulos tiroideos son muy frecuentes y la mayoría son benignos."),
      q("A", "rtir-epi-1", "integracion", 1, "¿Qué medida de salud pública redujo el bocio endémico en la Argentina?", "La yodación obligatoria de la sal.",
        "+La yodación obligatoria de la sal|Corrigió el déficit de yodo.",
        "-La vacunación|No previene el bocio.",
        "-Prohibir el pescado|No es la medida.",
        "-La fluoración del agua|No previene el bocio."),
    ]),

    etiologia: s("robbins-tir harrison-tir", [
      t("A", "Hipotiroidismo: tiroiditis de Hashimoto, tratamiento con yodo radiactivo o cirugía, fármacos (amiodarona, litio, inmunoterapia), déficit o exceso de yodo, hipotiroidismo congénito (disgenesia o dishormonogénesis), causas centrales. Hipertiroidismo: Graves, bocio multinodular tóxico, adenoma tóxico, amiodarona, tiroiditis con liberación de hormona, exceso de levotiroxina."),
      q("B", "rtir-eti-1", "integracion", 2, "¿Qué antiarrítmico puede producir tanto hipo como hipertiroidismo?", "La amiodarona, por su alto contenido de yodo y su efecto tóxico sobre la tiroides.",
        "+La amiodarona|Por su yodo y su efecto tóxico.",
        "-La digoxina|No tiene ese efecto.",
        "-El atenolol|No tiene ese efecto.",
        "-La aspirina|No tiene ese efecto."),
    ]),

    factores: s("harrison-tir", [
      t("A", "Sexo femenino, edad, antecedentes familiares, otras enfermedades autoinmunes (diabetes tipo 1, celiaquía, vitiligo), posparto, síndrome de Down y de Turner, fármacos (amiodarona, litio), radiación del cuello, déficit de yodo, tabaco (empeora la oftalmopatía de Graves)."),
      q("B", "rtir-fac-1", "clinica", 2, "¿Por qué hay que controlar la TSH en un paciente que toma litio?", "Porque el litio puede producir hipotiroidismo y bocio.",
        "+Porque el litio produce hipotiroidismo y bocio|Se controla periódicamente.",
        "-Porque el litio cura el hipotiroidismo|Puede producirlo, no curarlo.",
        "-No hace falta|Hay riesgo real.",
        "-Porque el litio produce siempre Graves|No es lo típico."),
    ]),

    anatomia: s("robbins-tir", [
      t("A", "La tiroides está en la parte anterior del cuello, con dos lóbulos unidos por el istmo, por delante de la tráquea. Detrás están las paratiroides y el nervio laríngeo recurrente, que se pueden lesionar en la cirugía y producir hipocalcemia o disfonía. Un bocio grande puede comprimir la tráquea o el esófago o extenderse al mediastino."),
      corr("B", "Nervio laríngeo recurrente", "Inerva los músculos de la laringe que mueven las cuerdas vocales", "Lesionado en la tiroidectomía", "Disfonía y, si es bilateral, obstrucción de la vía aérea"),
      q("B", "rtir-ana-1", "integracion", 2, "¿Qué complicación metabólica puede aparecer después de una tiroidectomía total?", "Hipocalcemia por lesión o extirpación accidental de las paratiroides.",
        "+Hipocalcemia por lesión de las paratiroides|Se controla el calcio después de la cirugía.",
        "-Hiperglucemia por lesión del páncreas|No es lo típico.",
        "-Hiperpotasemia|No es lo típico.",
        "-Hipernatremia|No es lo típico."),
    ]),

    histologia: s("robbins-tir", [
      t("A", "La tiroides tiene folículos revestidos por células foliculares que rodean el coloide con tiroglobulina; entre ellos están las células C, que producen calcitonina. En Hashimoto hay infiltrado linfocitario con centros germinales y células de Hürthle. En Graves, hiperplasia folicular con coloide escaso y festoneado. El carcinoma papilar muestra núcleos en vidrio esmerilado y cuerpos de psamoma."),
      q("C", "rtir-his-1", "integracion", 3, "¿Qué hallazgo histológico caracteriza al carcinoma papilar de tiroides?", "Núcleos en vidrio esmerilado con surcos e inclusiones, y cuerpos de psamoma.",
        "+Núcleos en vidrio esmerilado y cuerpos de psamoma|Son típicos del carcinoma papilar.",
        "-Células C con amiloide|Es el carcinoma medular.",
        "-Infiltrado linfocitario aislado|Es la tiroiditis de Hashimoto.",
        "-Coloide abundante normal|No es un hallazgo tumoral."),
    ]),

    fisiologia: s("guyton-tir", [
      t("A", "Las hormonas tiroideas aumentan el metabolismo basal, el consumo de oxígeno y la producción de calor, aumentan la sensibilidad a las catecolaminas, la frecuencia y la contractilidad cardíacas, la motilidad intestinal y el recambio óseo. Son esenciales para el desarrollo del sistema nervioso y el crecimiento en la infancia. La mayor parte circula unida a proteínas; la fracción libre es la activa."),
      q("B", "rtir-fis-1", "fisiopatologia", 2, "¿Por qué el hipertiroidismo produce taquicardia y temblor?", "Porque las hormonas tiroideas aumentan la sensibilidad a las catecolaminas y el número de receptores beta.",
        "+Porque aumenta la sensibilidad a las catecolaminas|Por eso responden a los betabloqueantes.",
        "-Porque baja la glucemia siempre|No es el mecanismo.",
        "-Porque produce anemia|No es el mecanismo.",
        "-No los produce|Son síntomas típicos."),
    ]),

    bioquimica: s("guyton-tir goodman-tir", [
      t("A", "La síntesis requiere captar yodo por el cotransportador sodio-yodo, oxidarlo por la peroxidasa tiroidea, unirlo a la tiroglobulina y acoplar las yodotirosinas para formar T4 y T3. Las desyodasas convierten T4 en T3 en los tejidos o en T3 reversa inactiva, como ocurre en las enfermedades graves. Los antitiroideos bloquean la peroxidasa."),
      q("B", "rtir-bio-1", "terapeutica", 2, "¿Por qué el efecto del metimazol tarda semanas?", "Porque bloquea la síntesis de hormona nueva, pero no la liberación de la hormona ya almacenada en el coloide.",
        "+Porque no frena la hormona ya almacenada|Bloquea solo la síntesis nueva.",
        "-Porque se absorbe muy lento|No es el motivo.",
        "-Porque necesita una inyección|Se toma por boca.",
        "-Actúa en minutos|Tarda semanas."),
    ]),

    "fp-molecular": s("robbins-tir", [
      cad("A", "Autoinmunidad tiroidea", "Pérdida de tolerancia|Genética y ambiente|Linfocitos contra antígenos tiroideos.", "Hashimoto|Anticuerpos antiperoxidasa y destrucción celular|Hipotiroidismo progresivo.", "Graves|Anticuerpos que estimulan el receptor de TSH|Hipertiroidismo y bocio.", "Órbita|Fibroblastos con receptor de TSH|Oftalmopatía.", "Asociaciones|Otras enfermedades autoinmunes|Diabetes tipo 1, celiaquía, vitiligo."),
      q("B", "rtir-fpm-1", "fisiopatologia", 2, "¿Por qué en Graves la TSH está baja pero la tiroides sigue produciendo hormona?", "Porque los anticuerpos estimulan el receptor de TSH en lugar de la TSH, sin respetar la retroalimentación negativa.",
        "+Porque los anticuerpos estimulan el receptor de TSH|No respetan la retroalimentación.",
        "-Porque la hipófisis produce más TSH|La TSH está baja.",
        "-Porque falta yodo|No explica el cuadro.",
        "-Porque la tiroides se destruye|Eso sería hipotiroidismo."),
    ]),

    "fp-sistemica": s("harrison-tir", [
      cad("A", "Efectos del exceso y el déficit", "Corazón|Taquicardia y fibrilación auricular en el exceso; bradicardia en el déficit|Insuficiencia cardíaca en ambos extremos.", "Metabolismo|Pérdida de peso en el exceso; aumento leve en el déficit|Intolerancia al calor o al frío.", "Intestino|Diarrea en el exceso; constipación en el déficit|Motilidad.", "Hueso|Osteoporosis en el exceso|Recambio aumentado.", "Mente|Ansiedad en el exceso; depresión y lentitud en el déficit|Cognición."),
      q("A", "rtir-fps-1", "clinica", 1, "¿Qué arritmia hay que buscar en el hipertiroidismo, sobre todo en adultos mayores?", "La fibrilación auricular, que aumenta el riesgo de embolias.",
        "+La fibrilación auricular|Es frecuente en adultos mayores.",
        "-La bradicardia sinusal|Es más del hipotiroidismo.",
        "-El bloqueo completo|No es lo típico.",
        "-Ninguna|La fibrilación auricular es frecuente."),
    ]),

    "anatomia-patologica": s("robbins-tir", [
      t("A", "Hashimoto: glándula aumentada o atrófica con infiltrado linfoide. Graves: hiperplasia difusa. Bocio multinodular: nódulos de distinto tamaño con hemorragia y fibrosis. Carcinomas: papilar (el más frecuente, de buen pronóstico), folicular, medular (de células C, parte de las neoplasias endocrinas múltiples) y anaplásico (muy agresivo). Hashimoto aumenta el riesgo de linfoma tiroideo."),
      q("B", "rtir-ap-1", "integracion", 2, "¿Cuál es el cáncer de tiroides más frecuente y cómo es su pronóstico?", "El carcinoma papilar, que en general tiene muy buen pronóstico.",
        "+El carcinoma papilar, con buen pronóstico|Es el más frecuente.",
        "-El anaplásico, el más frecuente|Es raro y agresivo.",
        "-El medular, el más frecuente|Es menos frecuente.",
        "-El linfoma, el más frecuente|Es un tumor raro."),
    ]),

    manifestaciones: s("argente-tir harrison-tir", [
      t("A", "Hipotiroidismo: cansancio, frío, constipación, piel seca, caída del pelo, voz ronca, bradicardia, aumento de peso leve, depresión, alteraciones menstruales, mixedema. Hipertiroidismo: palpitaciones, temblor, sudoración, intolerancia al calor, pérdida de peso con apetito aumentado, diarrea, ansiedad, insomnio, debilidad muscular proximal. Graves: bocio difuso, oftalmopatía."),
      perla("B", "En el adulto mayor el hipertiroidismo puede presentarse apático, con pérdida de peso, fibrilación auricular o insuficiencia cardíaca, sin los síntomas clásicos."),
      q("A", "rtir-man-1", "clinica", 1, "¿Qué síntoma orienta a hipertiroidismo?", "La pérdida de peso con apetito aumentado, junto con palpitaciones, temblor e intolerancia al calor.",
        "+Pérdida de peso con apetito aumentado|Con palpitaciones y temblor.",
        "-Intolerancia al frío|Es del hipotiroidismo.",
        "-Constipación|Es del hipotiroidismo.",
        "-Bradicardia|Es del hipotiroidismo."),
    ]),

    semiologia: s("argente-tir", [
      t("A", "Inspección del cuello al tragar, palpación de la tiroides desde atrás (tamaño, consistencia, nódulos, dolor), adenopatías cervicales, búsqueda de soplo tiroideo en Graves, examen ocular (retracción palpebral, exoftalmos, motilidad), piel, temblor fino de las manos, reflejos osteotendinosos (relajación lenta en el hipotiroidismo), frecuencia y ritmo cardíacos."),
      q("B", "rtir-sem-1", "clinica", 2, "¿Qué hallazgo en los reflejos sugiere hipotiroidismo?", "La fase de relajación lenta del reflejo osteotendinoso, como el aquiliano.",
        "+La relajación lenta del reflejo|Por ejemplo, el aquiliano.",
        "-Los reflejos muy vivos|Sugieren hipertiroidismo.",
        "-La ausencia de reflejos siempre|No es lo típico.",
        "-El signo de Babinski|No es lo típico."),
    ]),

    diagnostico: s("ata-tir harrison-tir", [
      cad("A", "Diagnóstico", "TSH|Estudio inicial|Muy sensible para la disfunción primaria.", "T4 libre|Confirma y gradúa|Distingue clínica de subclínica.", "Anticuerpos|Antiperoxidasa en Hashimoto; contra el receptor de TSH en Graves|Causa.", "Captación o centellograma|En la tirotoxicosis|Alta en Graves y nódulos; baja en tiroiditis.", "Ecografía|Si hay nódulos o bocio|Riesgo de malignidad."),
      q("A", "rtir-dx-1", "diagnostico", 1, "¿Cuál es el mejor estudio inicial para evaluar la función tiroidea?", "La TSH, muy sensible para las alteraciones primarias.",
        "+La TSH|Muy sensible para las alteraciones primarias.",
        "-La T3 total sola|No es el estudio inicial.",
        "-La ecografía|No mide la función.",
        "-La calcitonina|No mide la función."),
    ]),

    criterios: s("ata-tir", [
      t("A", "Hipotiroidismo manifiesto: TSH alta con T4 libre baja. Subclínico: TSH alta con T4 libre normal. Hipertiroidismo manifiesto: TSH suprimida con T4 o T3 libre altas. Subclínico: TSH baja con hormonas normales. En el embarazo se usan rangos de referencia propios por trimestre. Los nódulos se clasifican por ecografía y por el sistema de Bethesda en la citología."),
      q("B", "rtir-cri-1", "diagnostico", 2, "¿Por qué la TSH tiene rangos propios en el embarazo?", "Porque la gonadotrofina coriónica estimula la tiroides y baja la TSH, sobre todo en el primer trimestre.",
        "+Porque la gonadotrofina coriónica baja la TSH|Sobre todo en el primer trimestre.",
        "-Porque el feto produce TSH para la madre|No es el motivo.",
        "-No tiene rangos propios|Sí los tiene.",
        "-Porque desaparece la tiroides|La tiroides sigue presente."),
    ], ["Valores de referencia y metas por trimestre según la guía vigente."]),

    laboratorio: s("ata-tir", [
      t("A", "TSH, T4 libre, T3 libre en la tirotoxicosis, anticuerpos antiperoxidasa y antitiroglobulina, anticuerpos contra el receptor de TSH, tiroglobulina en el seguimiento del cáncer, calcitonina si se sospecha carcinoma medular. En el hipotiroidismo puede haber colesterol alto, anemia, hiponatremia y CK elevada. En el tratamiento con antitiroideos, hemograma y hepatograma si hay síntomas."),
      q("B", "rtir-lab-1", "integracion", 2, "¿Qué alteración de los lípidos puede producir el hipotiroidismo?", "Hipercolesterolemia, que mejora con el tratamiento con levotiroxina.",
        "+Hipercolesterolemia|Mejora con la levotiroxina.",
        "-Colesterol muy bajo siempre|Es al revés.",
        "-Ninguna|Es frecuente.",
        "-Triglicéridos en cero|Ese valor no existe así."),
    ]),

    imagenes: s("ata-tir", [
      t("A", "La ecografía tiroidea evalúa el tamaño, los nódulos y sus características de riesgo, y guía la punción. El centellograma o la captación diferencian Graves (captación difusa alta), nódulos autónomos (captación focal) y tiroiditis (captación baja). La tomografía se usa en bocios que se extienden al mediastino. El yodo radiactivo de diagnóstico no se usa en el embarazo."),
      q("B", "rtir-img-1", "diagnostico", 2, "¿Qué muestra la captación de yodo en una tiroiditis subaguda con tirotoxicosis?", "Una captación baja, porque la hormona se libera por destrucción del tejido, no por mayor producción.",
        "+Una captación baja|La hormona sale por destrucción del tejido.",
        "-Una captación muy alta y difusa|Es la de Graves.",
        "-Una captación focal|Es la de un nódulo autónomo.",
        "-Una captación normal siempre|Suele ser baja."),
    ]),

    diferenciales: s("harrison-tir", [
      t("A", "Hipotiroidismo: depresión, anemia, síndrome de fatiga, insuficiencia renal, apnea del sueño. Hipertiroidismo: ansiedad, feocromocitoma, abstinencia, uso de estimulantes. Tirotoxicosis: diferenciar Graves, nódulos y tiroiditis porque el tratamiento cambia. Alteraciones de las pruebas en enfermedades graves sin enfermedad tiroidea (síndrome del eutiroideo enfermo)."),
      q("B", "rtir-dif-1", "diferencial", 2, "Una paciente con depresión y cansancio. ¿Qué estudio tiroideo pedís?", "Una TSH, porque el hipotiroidismo puede imitar o empeorar la depresión.",
        "+Una TSH|El hipotiroidismo puede imitar la depresión.",
        "-Ninguno|Es un diferencial frecuente.",
        "-Una calcitonina|No es el estudio adecuado.",
        "-Una ecografía de abdomen|No responde la pregunta."),
    ]),

    "tto-no-farmacologico": s("ata-tir", [
      t("A", "Educación sobre la toma de levotiroxina en ayunas y separada de calcio y hierro, dejar de fumar en la oftalmopatía de Graves, protección ocular, alimentación con sal yodada, evitar el exceso de yodo, cirugía en bocios compresivos o cáncer, yodo radiactivo en el hipertiroidismo, control del embarazo."),
      q("A", "rtir-tnf-1", "terapeutica", 1, "¿Cómo se toma la levotiroxina?", "En ayunas, con agua, separada del desayuno y de suplementos de calcio o hierro.",
        "+En ayunas, separada del calcio y el hierro|Para que se absorba bien.",
        "-Con el desayuno y un yogur|Reduce la absorción.",
        "-Junto con el hierro|Reduce la absorción.",
        "-Una vez por semana|Se toma todos los días."),
    ]),

    "tto-farmacologico": s("ata-tir goodman-tir", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Hipotiroidismo|Levotiroxina|Dosis menores al inicio en adultos mayores y cardiópatas",
        "Hipotiroidismo en el embarazo|Aumentar la levotiroxina|Metas de TSH propias",
        "Graves|Metimazol, yodo radiactivo o cirugía|Betabloqueante para los síntomas",
        "Hipertiroidismo en el primer trimestre|Propiltiouracilo|Metimazol después",
        "Tiroiditis con tirotoxicosis|Betabloqueante|No sirven los antitiroideos",
        "Tormenta tiroidea|Betabloqueante, propiltiouracilo, yodo, corticoides|Cuidados críticos",
      ]),
      far("A", "levotiroxina"),
      far("A", "antitiroideos"),
      far("B", "betabloqueantes-no-selectivos"),
      q("A", "rtir-tf-1", "terapeutica", 1, "¿Cómo se ajusta la dosis de levotiroxina?", "Según la TSH, medida unas semanas después de cada cambio.",
        "+Según la TSH, unas semanas después de cada cambio|Por la vida media larga de la T4.",
        "-Según el peso diario|No es el control.",
        "-Según la frecuencia cardíaca sola|No es el control principal.",
        "-No se ajusta nunca|Se ajusta según la TSH."),
      q("B", "rtir-tf-2", "terapeutica", 2, "¿Por qué no sirven los antitiroideos en una tiroiditis subaguda?", "Porque la tirotoxicosis se debe a la liberación de hormona preformada por destrucción, no a mayor síntesis.",
        "+Porque no hay mayor síntesis sino liberación por destrucción|Se tratan los síntomas.",
        "-Porque la tiroiditis es infecciosa siempre|No es el motivo.",
        "-Porque producen alergia siempre|No es el motivo.",
        "-Sí sirven|No sirven en este caso."),
      q("C", "rtir-tf-3", "terapeutica", 3, "Un adulto mayor con cardiopatía isquémica tiene hipotiroidismo. ¿Cómo empezás la levotiroxina?", "Con dosis bajas y aumentos graduales, porque una corrección rápida puede desencadenar angina o arritmias.",
        "+Con dosis bajas y aumentos graduales|Evita angina y arritmias.",
        "-Con la dosis completa desde el primer día|Puede desencadenar angina.",
        "-No se trata en cardiópatas|Se trata con cuidado.",
        "-Con antitiroideos|Es al revés."),
    ], ["Dosis, metas y esquemas según la guía vigente."]),

    mecanismos: s("goodman-tir", [
      t("A", "Levotiroxina: reemplazo de T4. Metimazol y propiltiouracilo: inhiben la peroxidasa; el propiltiouracilo también bloquea la conversión periférica. Betabloqueantes: controlan los síntomas adrenérgicos y el propranolol reduce algo la conversión de T4 a T3. Yodo radiactivo: lo capta la tiroides y la destruye por radiación. Yodo en dosis altas: bloquea la liberación de hormona de forma transitoria."),
      q("B", "rtir-mec-1", "terapeutica", 2, "¿Cómo actúa el yodo radiactivo en el hipertiroidismo?", "La tiroides lo capta como al yodo normal y la radiación destruye el tejido, lo que suele llevar al hipotiroidismo.",
        "+La tiroides lo capta y la radiación destruye el tejido|Suele dejar hipotiroidismo.",
        "-Estimula la producción de hormona|Es al revés.",
        "-Actúa como antibiótico|No es su mecanismo.",
        "-Bloquea los receptores beta|No es su mecanismo."),
    ]),

    indicaciones: s("ata-tir", [
      t("A", "Levotiroxina: hipotiroidismo manifiesto, hipotiroidismo congénito, subclínico con TSH muy alta, embarazo o síntomas según la guía. Yodo radiactivo: Graves que no remite, nódulos tóxicos; contraindicado en el embarazo y la lactancia. Cirugía: bocio compresivo, cáncer o sospecha, Graves con oftalmopatía grave o bocio grande. Punción: nódulos según la ecografía y el tamaño."),
      q("B", "rtir-ind-1", "terapeutica", 2, "¿En qué situación está contraindicado el yodo radiactivo?", "En el embarazo y la lactancia, por el daño a la tiroides del bebé.",
        "+En el embarazo y la lactancia|Daña la tiroides fetal.",
        "-En los adultos mayores siempre|No es una contraindicación absoluta.",
        "-En los nódulos tóxicos|Es una indicación.",
        "-En la enfermedad de Graves|Es una opción de tratamiento."),
    ]),

    adversos: s("goodman-tir", [
      t("A", "Levotiroxina en exceso: fibrilación auricular, osteoporosis, ansiedad. Antitiroideos: rash, agranulocitosis, hepatotoxicidad (más con propiltiouracilo), malformaciones con metimazol en el primer trimestre. Yodo radiactivo: hipotiroidismo, empeoramiento de la oftalmopatía. Cirugía: hipocalcemia, lesión del nervio recurrente."),
      q("A", "rtir-adv-1", "terapeutica", 1, "¿Qué síntoma obliga a consultar de urgencia con metimazol?", "Fiebre o dolor de garganta, para descartar agranulocitosis con un hemograma.",
        "+Fiebre o dolor de garganta|Para descartar agranulocitosis.",
        "-Sueño a la noche|No es una alarma.",
        "-Hambre|No es una alarma.",
        "-Un leve cansancio aislado|No es una alarma principal."),
    ]),

    "comp-agudas": s("harrison-tir", [
      t("A", "Tormenta tiroidea: tirotoxicosis grave con fiebre, taquicardia, insuficiencia cardíaca, delirio, desencadenada por infecciones, cirugía o suspensión del tratamiento. Coma mixedematoso: hipotiroidismo grave con hipotermia, bradicardia, hipoventilación, hiponatremia y alteración de la conciencia. Ambos son urgencias con alta mortalidad."),
      q("C", "rtir-ca-1", "terapeutica", 3, "¿Qué hay que dar antes de la levotiroxina en el coma mixedematoso si no se descartó insuficiencia suprarrenal?", "Hidrocortisona, porque la hormona tiroidea aumenta el metabolismo del cortisol y puede desencadenar una crisis suprarrenal.",
        "+Hidrocortisona|Evita desencadenar una crisis suprarrenal.",
        "-Metimazol|Empeoraría el hipotiroidismo.",
        "-Nada, solo levotiroxina|Hay riesgo de crisis suprarrenal.",
        "-Furosemida|No es la prioridad."),
    ]),

    "comp-cronicas": s("harrison-tir", [
      t("A", "Hipotiroidismo: dislipemia, insuficiencia cardíaca, infertilidad, alteraciones cognitivas. Hipertiroidismo: fibrilación auricular con embolias, osteoporosis, miocardiopatía, oftalmopatía con pérdida de visión. Hipotiroidismo congénito no tratado: discapacidad intelectual. Bocio: compresión de la vía aérea."),
      q("B", "rtir-cc-1", "clinica", 2, "¿Qué complicación ósea produce el hipertiroidismo prolongado?", "Osteoporosis, por el aumento del recambio óseo.",
        "+Osteoporosis|Por el aumento del recambio óseo.",
        "-Raquitismo en adultos|No es lo típico.",
        "-Gota|No es lo típico.",
        "-Ninguna|La osteoporosis es frecuente."),
    ]),

    pronostico: s("ata-tir", [
      t("A", "El hipotiroidismo tratado tiene un pronóstico excelente. La enfermedad de Graves puede remitir con antitiroideos o curarse con yodo o cirugía, a costa de un hipotiroidismo que se reemplaza. El cáncer papilar tiene muy buen pronóstico. El hipotiroidismo congénito tratado a tiempo permite un desarrollo normal."),
      q("A", "rtir-pro-1", "clinica", 1, "¿Cómo es el pronóstico de un niño con hipotiroidismo congénito tratado en los primeros días?", "Muy bueno: el tratamiento temprano permite un desarrollo intelectual normal.",
        "+Muy bueno, con desarrollo normal|Por eso se hace la pesquisa.",
        "-Malo siempre|El tratamiento temprano lo cambia.",
        "-Igual que sin tratar|El tratamiento lo cambia todo.",
        "-Necesita trasplante|Alcanza con levotiroxina."),
    ]),

    prevencion: s("ley-26279 ata-tir", [
      t("A", "Yodación de la sal, pesquisa neonatal obligatoria del hipotiroidismo congénito, control tiroideo en el embarazo según el riesgo, vigilancia de la función tiroidea con amiodarona, litio e inmunoterapia, cesación tabáquica en Graves."),
      q("A", "rtir-pre-1", "integracion", 1, "¿Qué ley garantiza la detección del hipotiroidismo congénito en la Argentina?", "La ley de pesquisa neonatal, que incluye la medición de TSH en todos los recién nacidos.",
        "+La ley de pesquisa neonatal|Incluye la TSH en todos los recién nacidos.",
        "-Ninguna|Existe una ley específica.",
        "-La ley de tránsito|No tiene relación.",
        "-La ley de alquileres|No tiene relación."),
    ]),

    seguimiento: s("ata-tir", [
      t("A", "Hipotiroidismo: TSH unas semanas después de cada cambio de dosis y luego una o dos veces por año. Graves con antitiroideos: función tiroidea periódica, síntomas de agranulocitosis. Posyodo o poscirugía: buscar el hipotiroidismo. Nódulos benignos: ecografía periódica según el riesgo. Cáncer: tiroglobulina y ecografía."),
      q("B", "rtir-seg-1", "clinica", 2, "¿Qué hay que controlar después del tratamiento con yodo radiactivo?", "La función tiroidea, porque suele aparecer hipotiroidismo que requiere levotiroxina.",
        "+La función tiroidea|Suele aparecer hipotiroidismo.",
        "-Nada|Puede aparecer hipotiroidismo.",
        "-Solo la presión|No alcanza.",
        "-La función renal sola|No es el control clave."),
    ]),

    comunitaria: s("ley-26279", [
      t("A", "La pesquisa neonatal universal, la sal yodada y el control prenatal son las grandes herramientas comunitarias. El acceso continuo a la levotiroxina, barata y eficaz, evita complicaciones. La información sobre la toma correcta mejora el control."),
      q("A", "rtir-com-1", "integracion", 1, "¿Por qué la pesquisa neonatal es tan costo-efectiva en el hipotiroidismo congénito?", "Porque con un análisis barato y un tratamiento simple evita una discapacidad intelectual irreversible.",
        "+Porque evita una discapacidad con un análisis barato|El tratamiento es simple.",
        "-Porque cura todas las enfermedades|Detecta algunas.",
        "-No es costo-efectiva|Lo es mucho.",
        "-Porque reemplaza el control pediátrico|No lo reemplaza."),
    ]),

    integracion: s("williams-tir nelson-tir", [
      tab("A", "Tiroides en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Aumentar la levotiroxina; antitiroideos según el trimestre",
        "Pediatría|Pesquisa neonatal; hipotiroidismo y crecimiento",
        "Cardiología|Fibrilación auricular; amiodarona",
        "Psiquiatría|Depresión, ansiedad, litio",
        "Ginecología|Alteraciones menstruales e infertilidad",
      ]),
      q("B", "rtir-int-1", "integracion", 2, "¿Qué estudio pedís en un paciente con fibrilación auricular nueva?", "La TSH, porque el hipertiroidismo es una causa tratable.",
        "+La TSH|El hipertiroidismo es una causa tratable.",
        "-Ninguno|Hay que buscar causas.",
        "-Una prueba de embarazo en hombres|No corresponde.",
        "-Una calcitonina|No es el estudio adecuado."),
    ]),

    casos: s("ata-tir harrison-tir", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Silvia, 45 años, cansancio, frío, constipación y TSH alta con T4 libre baja. ¿Qué hacés?", "Diagnostico hipotiroidismo primario, probablemente por Hashimoto (pido anticuerpos antiperoxidasa), indico levotiroxina en ayunas y controlo la TSH a las semanas para ajustar."),
      trib("B", "Caso 2 (ficticio). Camila, 28 años, palpitaciones, pérdida de peso, bocio difuso y exoftalmos. ¿Qué hacés?", "Sospecho Graves: TSH, T4 y T3 libres, anticuerpos contra el receptor de TSH; propranolol para los síntomas y metimazol con advertencia sobre agranulocitosis; cesación tabáquica y evaluación oftalmológica."),
      trib("C", "Caso 3 (ficticio). Laura, 32 años, hipotiroidea en tratamiento, con test de embarazo positivo. ¿Qué hacés?", "Aumento la levotiroxina apenas se confirma el embarazo, controlo la TSH con metas por trimestre y coordino con obstetricia."),
    ]),

    preguntas: s("guyton-tir robbins-tir", [
      trib("B", "¿Por qué la TSH es más sensible que la T4?", "Porque pequeñas variaciones de T4 producen grandes cambios de TSH por la retroalimentación logarítmica."),
      trib("B", "¿Por qué la oftalmopatía de Graves no siempre mejora al tratar el hipertiroidismo?", "Porque es un proceso autoinmune propio de la órbita, que puede seguir aunque se normalice la función."),
      trib("C", "¿Por qué el propiltiouracilo se prefiere en la tormenta tiroidea?", "Porque además de frenar la síntesis bloquea la conversión periférica de T4 a T3."),
      trib("C", "¿Por qué se evita el metimazol en el primer trimestre?", "Porque se asocia a malformaciones; el propiltiouracilo se usa en ese período y luego se cambia."),
    ]),

    bibliografia: s("ata-tir ley-26279 harrison-tir guyton-tir robbins-tir goodman-tir argente-tir williams-tir nelson-tir", [
      t("A", "El manejo sigue las guías de la Asociación Americana de Tiroides, la ley de pesquisa neonatal y los tratados de medicina interna, fisiología, patología, farmacología, semiología, obstetricia y pediatría. Las dosis y metas se cotejan con la edición vigente."),
    ]),
  },
};
