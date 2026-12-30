import type { Farmaco } from "../types";
import { FARMACOS_DM } from "./farmacos-dm";
import { FARMACOS_HTA } from "./farmacos-hta";
import { FARMACOS_SEPSIS } from "./farmacos-sepsis";
import { FARMACOS_NAC } from "./farmacos-nac";
import { FARMACOS_PREECLAMPSIA } from "./farmacos-preeclampsia";
import { FARMACOS_IRA } from "./farmacos-ira";
import { FARMACOS_BILIAR } from "./farmacos-biliar";
import { FARMACOS_TEC } from "./tec";
import { FARMACOS_QUEMADURAS } from "./quemaduras";
import { FARMACOS_OJO } from "./ojo";
import { FARMACOS_MUJER } from "./mujer";
import { FARMACOS_ICTERICIA } from "./ictericia";
import { FARMACOS_FRACTURAS } from "./fracturas";
import { FARMACOS_ALCOHOL } from "./alcohol";
import { FARMACOS_COLORRECTAL } from "./colorrectal";
import { FARMACOS_ARTRITIS } from "./artritis";
import { FARMACOS_ANTICONCEPCION } from "./anticoncepcion";
import { FARMACOS_DELIRIUM } from "./delirium";
import { FARMACOS_LRA } from "./lra";
import { FARMACOS_HEPATITIS } from "./hepatitis";
import { FARMACOS_ULCERA } from "./ulcera";
import { FARMACOS_HEMORRAGIAS } from "./hemorragias";
import { FARMACOS_TIROIDES } from "./tiroides";
import { FARMACOS_CIRROSIS } from "./cirrosis";
import { FARMACOS_TRAUMA } from "./trauma";
import { FARMACOS_ITS } from "./its";
import { FARMACOS_ABDOMEN } from "./abdomen";
import { FARMACOS_EXANTEMAS } from "./exantemas";
import { FARMACOS_DENGUE } from "./dengue";
import { FARMACOS_CHAGAS } from "./chagas";
import { FARMACOS_VIH } from "./vih";
import { FARMACOS_TBC } from "./tbc";
import { FARMACOS_EPILEPSIA } from "./epilepsia";
import { FARMACOS_ANAFILAXIA } from "./anafilaxia";
import { FARMACOS_ANEMIA } from "./anemia";
import { FARMACOS_ERC } from "./erc";
import { FARMACOS_EPOC } from "./epoc";
import { FARMACOS_EMBARAZO } from "./embarazo";
import { FARMACOS_MENINGITIS } from "./meningitis";
import { FARMACOS_TEV } from "./tev";
import { FARMACOS_ASMA } from "./asma";
import { FARMACOS_CORONARIA } from "./coronaria";
import { FARMACOS_DEPRESION } from "./depresion";
import { FARMACOS_DIARREA } from "./diarrea";
import { FARMACOS_ACV } from "./acv";
import { FARMACOS_URINARIA } from "./urinaria";
import { FARMACOS_IC } from "./ic";

/* Fichas de fármacos. Cada una se puede abrir desde cualquier expediente que la nombre. */
export const FARMACOS: Record<string, Farmaco> = {
  ...FARMACOS_DM,
  ...FARMACOS_HTA,
  ...FARMACOS_SEPSIS,
  ...FARMACOS_NAC,
  ...FARMACOS_PREECLAMPSIA,
  ...FARMACOS_IRA,
  ...FARMACOS_BILIAR,
  ...FARMACOS_TEC,
  ...FARMACOS_QUEMADURAS,
  ...FARMACOS_OJO,
  ...FARMACOS_MUJER,
  ...FARMACOS_ICTERICIA,
  ...FARMACOS_FRACTURAS,
  ...FARMACOS_ALCOHOL,
  ...FARMACOS_COLORRECTAL,
  ...FARMACOS_ARTRITIS,
  ...FARMACOS_ANTICONCEPCION,
  ...FARMACOS_DELIRIUM,
  ...FARMACOS_LRA,
  ...FARMACOS_HEPATITIS,
  ...FARMACOS_ULCERA,
  ...FARMACOS_HEMORRAGIAS,
  ...FARMACOS_TIROIDES,
  ...FARMACOS_CIRROSIS,
  ...FARMACOS_TRAUMA,
  ...FARMACOS_ITS,
  ...FARMACOS_ABDOMEN,
  ...FARMACOS_EXANTEMAS,
  ...FARMACOS_DENGUE,
  ...FARMACOS_CHAGAS,
  ...FARMACOS_VIH,
  ...FARMACOS_TBC,
  ...FARMACOS_EPILEPSIA,
  ...FARMACOS_ANAFILAXIA,
  ...FARMACOS_ANEMIA,
  ...FARMACOS_ERC,
  ...FARMACOS_EPOC,
  ...FARMACOS_EMBARAZO,
  ...FARMACOS_MENINGITIS,
  ...FARMACOS_TEV,
  ...FARMACOS_ASMA,
  ...FARMACOS_CORONARIA,
  ...FARMACOS_DEPRESION,
  ...FARMACOS_DIARREA,
  ...FARMACOS_ACV,
  ...FARMACOS_URINARIA,
  ...FARMACOS_IC,
  metformina: {
    id: "metformina",
    nombre: "Metformina",
    grupo: "Biguanidas (sensibilizador de la insulina)",
    diana: "Mitocondria del hepatocito. El mecanismo exacto sigue en discusión: reduce el estado energético de la célula y activa la AMPK.",
    mecanismo:
      "Al bajar la disponibilidad de energía en el hepatocito, frena la gluconeogénesis y con eso la producción hepática de glucosa, que es la principal causa de la hiperglucemia en ayunas de la DM2. Mejora además la captación periférica y actúa en el intestino. No estimula la secreción de insulina.",
    efectos: "Baja la glucemia en ayunas y la HbA1c. Peso neutro o leve descenso. Mejora el perfil lipídico de forma discreta.",
    indicaciones: "Primera línea farmacológica en la DM2 si no hay contraindicación, junto con los cambios de hábitos. También se usa en prediabetes de alto riesgo y en el síndrome de ovario poliquístico.",
    contraindicaciones:
      "Filtrado glomerular bajo (no iniciar y ajustar dosis según el filtrado; suspender en la insuficiencia renal avanzada). Estados con riesgo de hipoxia o hipoperfusión: shock, sepsis, insuficiencia cardíaca o respiratoria descompensadas. Insuficiencia hepática grave y consumo excesivo de alcohol. Se suspende transitoriamente ante contraste iodado con riesgo renal y en cirugía mayor.",
    adversos:
      "Digestivos (diarrea, náuseas, sabor metálico): son los más frecuentes y se reducen empezando con dosis baja, con las comidas, o con la presentación de liberación prolongada. Déficit de vitamina B12 con el uso prolongado: hay que controlarla, sobre todo si aparece neuropatía o anemia. Acidosis láctica: rara, casi siempre en presencia de insuficiencia renal o hipoxia.",
    interacciones: "Contraste iodado (riesgo de lesión renal aguda y acumulación). Alcohol. En monoterapia no produce hipoglucemia; sí puede contribuir asociada a insulina o sulfonilureas.",
    eleccion:
      "Se elige primero porque ataca el mecanismo dominante de la hiperglucemia en ayunas, no causa hipoglucemia, no hace subir de peso, es barata y tiene mucha experiencia de uso. Cuando hay enfermedad cardiovascular, insuficiencia cardíaca o enfermedad renal, las guías actuales suman un inhibidor de SGLT2 o un agonista de GLP-1 por su beneficio orgánico, más allá de la HbA1c.",
    fuentes: ["goodman", "ada", "msal-dm2"],
    verificar: ["Umbrales de filtrado glomerular para iniciar, ajustar y suspender según la guía vigente.", "Lugar de la metformina frente a iSGLT2 y aGLP-1 en pacientes con enfermedad cardiovascular o renal según ADA y SAD vigentes."],
  },
  insulina: {
    id: "insulina",
    nombre: "Insulina humana y análogos",
    grupo: "Hormona peptídica (sustitución)",
    diana: "Receptor de insulina, un receptor con actividad tirosina quinasa en hígado, músculo y tejido adiposo.",
    mecanismo:
      "Reemplaza a la hormona que falta. Al unirse al receptor activa la vía IRS–PI3K–Akt: el músculo y el tejido adiposo incorporan GLUT4 a la membrana y captan glucosa, el hígado deja de producir glucosa y guarda glucógeno, se frena la lipólisis y, por lo tanto, la cetogénesis. También hace entrar potasio a las células al estimular la bomba Na+/K+-ATPasa.",
    efectos: "Baja la glucemia sin techo de dosis. Frena la producción de cuerpos cetónicos. Es anabólica: favorece la ganancia de peso.",
    indicaciones:
      "DM1 siempre. Cetoacidosis y estado hiperglucémico hiperosmolar. DM2 con hiperglucemia marcada o síntomas catabólicos, cuando no se alcanzan las metas con otros fármacos, o con contraindicación para ellos. Diabetes en el embarazo cuando no alcanza el plan alimentario. Pacientes internados y críticos.",
    contraindicaciones: "Hipoglucemia en curso. En la cetoacidosis no se inicia la infusión si el potasio está por debajo del umbral que fija la guía: primero se repone potasio, porque la insulina lo baja más.",
    adversos:
      "Hipoglucemia (el más importante). Aumento de peso. Lipohipertrofia si se inyecta siempre en el mismo lugar, que además altera la absorción. Hipopotasemia, por el ingreso de potasio a la célula. Edema transitorio al iniciar.",
    interacciones:
      "Los betabloqueantes enmascaran los síntomas adrenérgicos de la hipoglucemia. Los glucocorticoides y otros fármacos hiperglucemiantes aumentan el requerimiento. El alcohol inhibe la gluconeogénesis y favorece hipoglucemias tardías.",
    eleccion:
      "Es el único tratamiento que corrige un déficit absoluto de insulina: en la DM1 y en la cetoacidosis no hay alternativa. El esquema basal-bolo imita la secreción fisiológica: una insulina basal cubre la producción hepática entre comidas y una rápida cubre cada ingesta.",
    fuentes: ["goodman", "ada", "sad"],
    verificar: ["Umbral de potasio para iniciar la insulina en la cetoacidosis según la guía vigente."],
  },
};
