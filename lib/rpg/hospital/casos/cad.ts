import type { Caso, Ctx, Valores } from "../types";

/*
 * Caso ficticio: cetoacidosis diabética grave con potasio bajo al ingreso. La trampa es iniciar la insulina sin
 * conocer o sin corregir el potasio. Las dosis y umbrales son los de los consensos clásicos y están en "verificar".
 */

type F = ReadonlySet<string>;
const insulinaOn = (f: F) => f.has("insulina-on") || f.has("insulina-sin-k") || f.has("insulina-k-bajo");
const ag = (na: number, cl: number, hco3: number) => na - cl - hco3;
const num = (c: Ctx, k: string) => c.v[k] as number;
/** Número con coma decimal para los textos. */
const fx = (c: Ctx, k: string, dec = 0) => num(c, k).toFixed(dec).replace(".", ",");

function k3(f: F) {
  return Math.round((3.0 - (f.has("insulina-sin-k") ? 0.6 : 0) - (f.has("bicarb") ? 0.3 : 0) + (f.has("k-repuesto") ? 0.7 : -0.2) - (f.has("insulina-k-bajo") ? 0.6 : 0)) * 10) / 10;
}

export const CASO_CAD: Caso = {
  id: "cad-lucia",
  expediente: "diabetes",
  titulo: "Cetoacidosis en la guardia",
  nivel: "guardia",
  dificultad: 3,
  paciente: { nombre: "Lucía", edad: 19, sexo: "F", resumen: "Diabetes tipo 1 desde los 12 años. Pesa 55 kg. Caso ficticio." },
  parametros: [
    { id: "fc", label: "Frecuencia cardíaca", unidad: "lpm", normal: [60, 100], grupo: "signos" },
    { id: "tas", label: "Presión sistólica", unidad: "mmHg", normal: [90, 140], grupo: "signos" },
    { id: "tad", label: "Presión diastólica", unidad: "mmHg", normal: [60, 90], grupo: "signos" },
    { id: "fr", label: "Frecuencia respiratoria", unidad: "rpm", normal: [12, 20], grupo: "signos" },
    { id: "sat", label: "Saturación", unidad: "%", normal: [94, 100], grupo: "signos" },
    { id: "temp", label: "Temperatura", unidad: "°C", normal: [36, 37.5], grupo: "signos", dec: 1 },
    { id: "glasgow", label: "Glasgow", normal: [15, 15], grupo: "signos" },
    { id: "glucemia", label: "Glucemia", unidad: "mg/dL", normal: [70, 140], grupo: "laboratorio" },
    { id: "ph", label: "pH", normal: [7.35, 7.45], grupo: "laboratorio", dec: 2 },
    { id: "hco3", label: "Bicarbonato", unidad: "mEq/L", normal: [22, 26], grupo: "laboratorio" },
    { id: "na", label: "Sodio", unidad: "mEq/L", normal: [135, 145], grupo: "laboratorio" },
    { id: "k", label: "Potasio", unidad: "mEq/L", normal: [3.5, 5], grupo: "laboratorio", dec: 1 },
    { id: "cl", label: "Cloro", unidad: "mEq/L", normal: [98, 106], grupo: "laboratorio" },
    { id: "ag", label: "Anión restante", unidad: "mEq/L", normal: [8, 12], grupo: "laboratorio" },
    { id: "cetonemia", label: "Beta-hidroxibutirato", unidad: "mmol/L", normal: [0, 0.6], grupo: "laboratorio", dec: 1 },
    { id: "creat", label: "Creatinina", unidad: "mg/dL", normal: [0.5, 1.1], grupo: "laboratorio", dec: 1 },
    { id: "leuco", label: "Leucocitos", unidad: "/mm³", normal: [4000, 10000], grupo: "laboratorio" },
    { id: "ecg", label: "Electrocardiograma", grupo: "ecg" },
  ],
  visibles: ["fc", "tas", "tad", "fr", "sat", "temp", "glasgow"],
  fases: [
    {
      id: "ingreso",
      tiempo: "Minuto 0 · Ingreso",
      relato: () =>
        "Lucía llega a la guardia con su madre. Hace tres días empezó con vómitos y diarrea; como casi no comía, dejó de ponerse la insulina. Hoy está somnolienta, con dolor abdominal, y respira hondo y rápido. Tiene la boca seca y el aliento con olor a fruta. ¿Qué indicás en los primeros minutos?",
      valores: () => ({ fc: 124, tas: 96, tad: 58, fr: 30, sat: 98, temp: 36.9, glasgow: 14, glucemia: 520, ph: 7.08, hco3: 7, na: 131, k: 3.0, cl: 96, ag: ag(131, 96, 7), cetonemia: 6.2, creat: 1.4, leuco: 16500, ecg: "Taquicardia sinusal. Ondas T aplanadas y ondas U." }),
      ordenes: [
        { id: "glucemia", label: "Glucemia capilar", tipo: "estudio", clase: "clave", por: "Confirma la hiperglucemia en segundos y orienta el cuadro.", revela: ["glucemia"] },
        { id: "gases", label: "Estado ácido-base (gasometría venosa)", tipo: "estudio", clase: "clave", por: "Define si hay acidosis y su gravedad: el pH y el bicarbonato clasifican la cetoacidosis.", revela: ["ph", "hco3"] },
        { id: "iono", label: "Ionograma (sodio, potasio, cloro)", tipo: "estudio", clase: "clave", por: "El potasio decide cuándo se puede empezar la insulina, y con sodio y cloro se calcula el anión restante.", revela: ["na", "k", "cl", "ag"] },
        { id: "ecg", label: "Electrocardiograma", tipo: "estudio", clase: "clave", por: "Muestra el efecto del potasio sobre el corazón antes de tener el laboratorio: T aplanadas y ondas U sugieren hipopotasemia.", revela: ["ecg"] },
        { id: "cetonas", label: "Cetonemia (beta-hidroxibutirato)", tipo: "estudio", clase: "util", por: "Confirma la cetosis y sirve para seguir la respuesta; es mejor que la tira de orina.", revela: ["cetonemia"] },
        { id: "renal", label: "Urea y creatinina", tipo: "estudio", clase: "util", por: "Evalúa la lesión renal prerrenal por deshidratación y ayuda a ajustar el potasio.", revela: ["creat"] },
        { id: "hemo", label: "Hemograma", tipo: "estudio", clase: "util", por: "Parte de la búsqueda del desencadenante; la leucocitosis es frecuente en la cetoacidosis aun sin infección.", revela: ["leuco"] },
        { id: "cultivos", label: "Hemocultivos y urocultivo", tipo: "estudio", clase: "neutro", por: "Se piden si hay fiebre o sospecha de foco. Acá el desencadenante probable es la suspensión de la insulina." },
        { id: "rx", label: "Radiografía de tórax", tipo: "estudio", clase: "neutro", por: "No hay síntomas respiratorios: la taquipnea es compensatoria de la acidosis (Kussmaul)." },
        { id: "tc", label: "Tomografía de cerebro", tipo: "estudio", clase: "innecesario", por: "La somnolencia se explica por la acidosis y la hiperosmolalidad. No hay foco neurológico que la justifique." },
        { id: "monitor", label: "Monitor cardíaco y oximetría", tipo: "monitoreo", clase: "util", por: "Los cambios del potasio durante el tratamiento pueden dar arritmias: se monitoriza desde el inicio." },
        { id: "vias", label: "Dos vías periféricas", tipo: "conducta", clase: "util", por: "Hacen falta para líquidos, potasio e insulina en paralelo." },
        { id: "sf", label: "Solución fisiológica 0,9 %: 1 litro en la primera hora", tipo: "tratamiento", clase: "clave", por: "La deshidratación es grave: reponer volumen mejora la perfusión y el filtrado, y ya baja la glucemia por dilución y glucosuria.", flags: ["liquidos"] },
        { id: "insulina-bolo", label: "Insulina regular 10 unidades intravenosas ya", tipo: "tratamiento", clase: "riesgoso", por: "Sin conocer el potasio, la insulina puede bajarlo de golpe: hace entrar potasio a las células.", flags: ["insulina-sin-k"] },
        { id: "bicarb", label: "Bicarbonato de sodio intravenoso", tipo: "tratamiento", clase: "riesgoso", por: "No está indicado sin conocer el pH, y con un pH de 7,08 tampoco. Además mete potasio en las células y puede empeorar la hipopotasemia.", flags: ["bicarb"] },
        { id: "dextrosa", label: "Dextrosa al 10 % porque no comió", tipo: "tratamiento", clase: "riesgoso", por: "La glucemia ya está muy alta. La glucosa se agrega recién cuando la insulina la haya bajado." },
      ],
      claves: () => ["glucemia", "gases", "iono", "ecg", "sf"],
      eventos: [
        { id: "ev-insulina-temprana", si: (_c, s) => s.has("insulina-bolo"), titulo: "El potasio cae", explica: "La insulina activó la bomba Na+/K+-ATPasa y el potasio entró a las células. Lucía ya tenía 3,0 mEq/L: ahora tiene 2,4 y el monitor muestra extrasístoles ventriculares. El potasio plasmático no reflejaba el déficit corporal total.", flags: ["arritmia"] },
        { id: "ev-bicarb", si: (_c, s) => s.has("bicarb"), titulo: "El bicarbonato también baja el potasio", explica: "Al alcalinizar, el potasio entra a la célula a cambio de hidrogeniones. Además el bicarbonato puede empeorar la acidosis del líquido cefalorraquídeo porque el CO2 que produce difunde al sistema nervioso." },
      ],
    },
    {
      id: "hora-1",
      tiempo: "Hora 1 · Llegan los resultados",
      relato: (c) =>
        (c.flags.has("liquidos") ? "Pasó el primer litro de solución fisiológica: Lucía está algo más despierta y empezó a orinar. " : "No recibió líquidos: sigue taquicárdica, con la presión más baja y casi sin orinar. ") +
        (c.flags.has("arritmia") ? "En el monitor hay extrasístoles ventriculares frecuentes. " : "") +
        "Ya están los resultados del laboratorio que pediste. ¿Qué indicás ahora?",
      valores: (f) => {
        const liq = f.has("liquidos");
        const na = liq ? 133 : 131;
        const cl = liq ? 100 : 96;
        const hco3 = f.has("bicarb") ? 9 : 7;
        const k = Math.round((3.0 - (f.has("insulina-sin-k") ? 0.6 : 0) - (f.has("bicarb") ? 0.3 : 0)) * 10) / 10;
        return { fc: liq ? 112 : 130, tas: liq ? 104 : 88, tad: liq ? 64 : 52, fr: 28, sat: 98, temp: 36.8, glasgow: liq ? 15 : 14, glucemia: f.has("insulina-sin-k") ? 430 : liq ? 470 : 515, ph: f.has("bicarb") ? 7.12 : 7.08, hco3, na, k, cl, ag: ag(na, cl, hco3), cetonemia: 6.0, creat: liq ? 1.3 : 1.6, leuco: 16000, ecg: f.has("arritmia") ? "Extrasístoles ventriculares frecuentes. T aplanadas, ondas U prominentes." : "Taquicardia sinusal. Ondas T aplanadas y ondas U." } satisfies Valores;
      },
      ordenes: [
        { id: "iono-tarde", label: "Pedir ionograma (todavía no lo tenés)", tipo: "estudio", clase: "clave", por: "Sin el potasio no se puede decidir cuándo empezar la insulina.", revela: ["na", "k", "cl", "ag"], visible: (c) => !c.conocidos.has("k") },
        { id: "gases-tarde", label: "Pedir estado ácido-base (todavía no lo tenés)", tipo: "estudio", clase: "clave", por: "Sin pH y bicarbonato no se sabe la gravedad ni cuándo se resuelve.", revela: ["ph", "hco3"], visible: (c) => !c.conocidos.has("ph") },
        { id: "kcl", label: "Cloruro de potasio intravenoso (10 a 20 mEq por hora) y diferir la insulina", tipo: "tratamiento", clase: (c) => (num(c, "k") < 3.3 ? "clave" : "util"), por: "Con potasio menor a 3,3 mEq/L primero se repone potasio: la insulina lo va a bajar todavía más.", flags: ["k-repuesto"] },
        { id: "insulina", label: "Iniciar infusión de insulina regular 0,1 U/kg/h", tipo: "tratamiento", clase: (c) => (!c.conocidos.has("k") || num(c, "k") < 3.3 ? "riesgoso" : "clave"), por: (c) => (!c.conocidos.has("k") ? "Todavía no conocés el potasio: no se empieza la insulina a ciegas." : num(c, "k") < 3.3 ? `Con potasio de ${fx(c, "k", 1)} mEq/L la insulina puede llevarlo a valores que producen arritmias. Primero se repone.` : "Con el potasio en un valor seguro, la insulina frena la cetogénesis."), flags: (c) => (!c.conocidos.has("k") || num(c, "k") < 3.3 ? ["insulina-on", "insulina-k-bajo"] : ["insulina-on"]) },
        { id: "sf2", label: "Continuar solución fisiológica", tipo: "tratamiento", clase: "clave", por: "El déficit de agua en la cetoacidosis grave es de varios litros: el primer litro no alcanza.", flags: ["liquidos"] },
        { id: "control", label: "Glucemia capilar cada hora e ionograma cada 2 a 4 horas", tipo: "monitoreo", clase: "clave", por: "El potasio y la glucemia cambian rápido con el tratamiento: sin controles frecuentes no se ven a tiempo." },
        { id: "desencadenante", label: "Preguntar por la insulina de los últimos días y por síntomas de infección", tipo: "conducta", clase: "util", por: "Buscar el desencadenante es parte del tratamiento: acá fue la suspensión de la insulina durante una gastroenteritis." },
        { id: "bicarb2", label: "Bicarbonato de sodio intravenoso", tipo: "tratamiento", clase: "riesgoso", por: "Con pH de 7,08 no está indicado según los consensos clásicos. La acidosis se corrige al frenar la cetogénesis.", flags: ["bicarb"] },
        { id: "fosfato", label: "Reponer fosfato", tipo: "tratamiento", clase: "neutro", por: "El fósforo baja durante el tratamiento, pero se repone solo si cae mucho o hay debilidad muscular o falla cardíaca o respiratoria." },
        { id: "atb", label: "Antibióticos empíricos de amplio espectro", tipo: "tratamiento", clase: "innecesario", por: "No hay fiebre ni foco. La leucocitosis es frecuente en la cetoacidosis por el estrés y la cetosis." },
        { id: "suspender-liq", label: "Suspender los líquidos: ya recibió un litro", tipo: "tratamiento", clase: "riesgoso", por: "Sigue deshidratada; cortar los líquidos empeora la perfusión y el filtrado." },
      ],
      claves: (c) => [...(!c.conocidos.has("k") ? ["iono-tarde"] : []), ...(!c.conocidos.has("ph") ? ["gases-tarde"] : []), ...(c.conocidos.has("k") && num(c, "k") < 3.3 ? ["kcl"] : []), "sf2", "control"],
      eventos: [
        { id: "ev-insulina-k-bajo", si: (c, s) => s.has("insulina") && (!c.conocidos.has("k") || num(c, "k") < 3.3), titulo: "Arritmia por hipopotasemia", explica: "La insulina hizo entrar el potasio a las células y el potasio plasmático cayó por debajo de 2,5 mEq/L. Aparecen extrasístoles frecuentes y salvas de taquicardia ventricular. Por eso, con potasio menor a 3,3, primero se repone y la insulina espera.", flags: ["arritmia"] },
        { id: "ev-sin-k", si: (c, s) => c.conocidos.has("k") && num(c, "k") < 3.3 && !s.has("kcl"), titulo: "El potasio sigue bajando", explica: "La diuresis osmótica sigue perdiendo potasio por la orina. Sin reposición, el potasio baja aunque no se haya dado insulina." },
      ],
    },
    {
      id: "hora-3",
      tiempo: "Hora 3 · Segundo control",
      relato: (c) => {
        const k = num(c, "k");
        if (c.flags.has("arritmia") && k < 3.3) return `El potasio está en ${k.toFixed(1).replace(".", ",")} mEq/L y el monitor sigue con extrasístoles. La insulina está corriendo. ¿Qué hacés?`;
        if (insulinaOn(c.flags)) return `La insulina está corriendo. El potasio está en ${k.toFixed(1).replace(".", ",")} mEq/L. La glucemia baja, pero la acidosis todavía es importante. ¿Cómo seguís?`;
        return `El potasio está en ${k.toFixed(1).replace(".", ",")} mEq/L. Lucía sigue con acidosis y todavía no recibe insulina. ¿Qué indicás?`;
      },
      valores: (f) => {
        const k = k3(f);
        const on = insulinaOn(f);
        const liq = f.has("liquidos");
        const hco3 = on ? 9 : 8;
        return { fc: liq ? 104 : 120, tas: liq ? 110 : 96, tad: liq ? 68 : 60, fr: 26, sat: 98, temp: 36.8, glasgow: 15, glucemia: on ? 330 : 400, ph: on ? 7.14 : 7.1, hco3, na: 135, k, cl: 104, ag: ag(135, 104, hco3), cetonemia: on ? 4.6 : 5.8, creat: liq ? 1.1 : 1.5, leuco: 14000, ecg: f.has("arritmia") ? (k < 3 ? "Extrasístoles frecuentes y salvas de taquicardia ventricular no sostenida." : "Extrasístoles aisladas. T aplanadas.") : k < 3.3 ? "T aplanadas y ondas U." : "Taquicardia sinusal leve. Sin ondas U." } satisfies Valores;
      },
      ordenes: [
        { id: "insulina3", label: "Iniciar o mantener la infusión de insulina 0,1 U/kg/h", tipo: "tratamiento", clase: (c) => (num(c, "k") >= 3.3 ? "clave" : "riesgoso"), por: (c) => (num(c, "k") >= 3.3 ? "El potasio ya está por encima de 3,3: ahora sí la insulina, para frenar la cetogénesis y cerrar el anión restante." : `Con potasio de ${fx(c, "k", 1)} mEq/L seguir con insulina profundiza la hipopotasemia.`), flags: (c) => (num(c, "k") >= 3.3 ? ["insulina-on"] : ["insulina-on", "insulina-k-bajo"]) },
        { id: "suspender-ins3", label: "Suspender la insulina hasta que el potasio supere 3,3", tipo: "tratamiento", clase: "clave", por: "La hipopotasemia con arritmia es la prioridad: se corrige el potasio y después se retoma la insulina.", visible: (c) => insulinaOn(c.flags) && num(c, "k") < 3.3, flags: ["insulina-pausada"] },
        { id: "kcl3", label: "Mantener potasio en los sueros (20 a 30 mEq por litro) para sostenerlo entre 4 y 5", tipo: "tratamiento", clase: "clave", por: "Con la insulina el potasio vuelve a bajar: se sigue reponiendo mientras dure el tratamiento.", flags: ["k-repuesto"] },
        { id: "solucion", label: "Pasar a solución al 0,45 % porque el sodio corregido es normal", tipo: "tratamiento", clase: "util", por: "El sodio medido baja por la hiperglucemia; corregido por la glucemia está normal, y se puede seguir con una solución más hipotónica según el consenso." },
        { id: "control3", label: "Seguir con glucemia horaria e ionograma cada 2 a 4 horas", tipo: "monitoreo", clase: "util", por: "Los controles marcan cuándo agregar glucosa y cuándo se resolvió la cetoacidosis." },
        { id: "kcl-bolo", label: "Potasio en bolo intravenoso rápido para corregirlo ya", tipo: "tratamiento", clase: "riesgoso", por: "El potasio nunca se da en bolo: un aumento brusco puede producir un paro cardíaco. Se infunde a velocidad controlada." },
        { id: "bicarb3", label: "Bicarbonato de sodio intravenoso", tipo: "tratamiento", clase: "riesgoso", por: "No está indicado con este pH, y baja el potasio.", flags: ["bicarb"] },
      ],
      claves: (c) => (num(c, "k") >= 3.3 ? ["insulina3", "kcl3"] : [...(insulinaOn(c.flags) ? ["suspender-ins3"] : []), "kcl3"]),
      eventos: [
        { id: "ev-kcl-bolo", si: (_c, s) => s.has("kcl-bolo"), titulo: "Arritmia grave por bolo de potasio", explica: "El potasio en bolo sube de golpe la concentración plasmática y despolariza el miocardio: puede producir bloqueo, fibrilación ventricular y paro. Por eso se infunde a velocidad controlada y con monitor." },
      ],
    },
    {
      id: "hora-7",
      tiempo: "Hora 7 · La glucemia bajó",
      relato: (c) =>
        insulinaOn(c.flags) && !c.flags.has("insulina-pausada")
          ? `La glucemia está en ${num(c, "glucemia")} mg/dL. El pH está en ${fx(c, "ph", 2)} y el anión restante en ${num(c, "ag")}: la cetoacidosis todavía no se resolvió. ¿Qué hacés con los sueros y la insulina?`
          : c.flags.has("insulina-pausada")
            ? `La insulina quedó suspendida mientras se corregía el potasio, que ahora está en ${fx(c, "k", 1)} mEq/L. La acidosis sigue: pH ${fx(c, "ph", 2)}. ¿Qué indicás?`
            : `Lucía todavía no recibe insulina. La glucemia está en ${num(c, "glucemia")} mg/dL y la acidosis sigue: pH ${fx(c, "ph", 2)}. ¿Qué indicás?`,
      valores: (f) => {
        const on = insulinaOn(f) && !f.has("insulina-pausada");
        const hco3 = on ? 13 : 9;
        return { fc: on ? 96 : 104, tas: 116, tad: 70, fr: on ? 22 : 26, sat: 98, temp: 36.7, glasgow: 15, glucemia: on ? 190 : 340, ph: on ? 7.24 : 7.13, hco3, na: 138, k: f.has("arritmia") ? 3.6 : 4.0, cl: 107, ag: ag(138, 107, hco3), cetonemia: on ? 3.1 : 5.0, creat: 1.0, leuco: 12000, ecg: "Ritmo sinusal. Sin alteraciones." } satisfies Valores;
      },
      ordenes: [
        { id: "dextrosa4", label: "Agregar dextrosa al 5 % a los sueros y mantener la insulina", tipo: "tratamiento", clase: (c) => (num(c, "glucemia") <= 250 ? "clave" : "innecesario"), por: (c) => (num(c, "glucemia") <= 250 ? "La glucemia bajó pero la cetosis sigue: la glucosa permite seguir con la insulina sin producir hipoglucemia." : "Con la glucemia todavía alta, agregar glucosa no hace falta."), flags: ["dextrosa"] },
        { id: "reducir4", label: "Bajar la infusión de insulina a la mitad", tipo: "tratamiento", clase: "util", por: "Con dextrosa en los sueros, muchos consensos bajan la infusión para mantener la glucemia en el rango objetivo mientras se cierra el anión restante.", visible: (c) => insulinaOn(c.flags) && !c.flags.has("insulina-pausada") },
        { id: "iniciar4", label: "Iniciar la infusión de insulina 0,1 U/kg/h", tipo: "tratamiento", clase: (c) => (num(c, "k") >= 3.3 ? "clave" : "riesgoso"), por: "Sin insulina la cetoacidosis no se corrige: los líquidos solos bajan la glucemia pero no frenan la cetogénesis.", visible: (c) => !insulinaOn(c.flags) || c.flags.has("insulina-pausada"), flags: ["insulina-on", "insulina-tarde"] },
        { id: "suspender4", label: "Suspender la insulina: la glucemia ya está bien", tipo: "tratamiento", clase: "riesgoso", por: "El objetivo de la insulina es frenar la cetogénesis, no solo bajar la glucemia. Si se suspende, la cetosis vuelve.", visible: (c) => insulinaOn(c.flags) && !c.flags.has("insulina-pausada"), flags: ["rebote"] },
        { id: "subcutanea4", label: "Cortar la infusión y pasar ya a insulina subcutánea", tipo: "tratamiento", clase: "riesgoso", por: "La cetoacidosis no se resolvió. Además, la insulina intravenosa dura minutos: cortarla sin superponer la subcutánea deja a la paciente sin insulina.", visible: (c) => insulinaOn(c.flags) && !c.flags.has("insulina-pausada"), flags: ["rebote"] },
        { id: "kcl4", label: "Seguir con potasio en los sueros", tipo: "tratamiento", clase: "clave", por: "Mientras haya insulina corriendo, el potasio sigue entrando a las células." },
      ],
      claves: (c) => (insulinaOn(c.flags) && !c.flags.has("insulina-pausada") ? ["dextrosa4", "kcl4"] : ["iniciar4", "kcl4"]),
      eventos: [
        { id: "ev-rebote", si: (_c, s) => s.has("suspender4") || s.has("subcutanea4"), titulo: "La cetosis vuelve", explica: "Sin insulina en sangre, en pocas horas se reactivan la lipólisis y la cetogénesis: el anión restante vuelve a abrirse y el pH baja. Es la complicación más frecuente de cortar la infusión antes de tiempo." },
      ],
    },
    {
      id: "hora-14",
      tiempo: "Hora 14 · Criterios de resolución",
      relato: (c) =>
        c.flags.has("rebote")
          ? `La cetoacidosis volvió: pH ${fx(c, "ph", 2)}, anión restante ${num(c, "ag")}. ¿Qué hacés?`
          : num(c, "ph") >= 7.3
            ? `Glucemia ${num(c, "glucemia")} mg/dL, pH ${fx(c, "ph", 2)}, bicarbonato ${fx(c, "hco3")} y anión restante ${num(c, "ag")}. Lucía tiene hambre y tolera líquidos por boca. ¿Cómo terminás el tratamiento?`
            : `Mejora, pero todavía no está resuelta: pH ${fx(c, "ph", 2)} y anión restante ${num(c, "ag")}. ¿Qué hacés?`,
      valores: (f) => {
        if (f.has("rebote")) return { fc: 108, tas: 110, tad: 68, fr: 26, sat: 98, temp: 36.7, glasgow: 15, glucemia: 260, ph: 7.17, hco3: 10, na: 137, k: 4.2, cl: 105, ag: ag(137, 105, 10), cetonemia: 4.0, creat: 1.0, leuco: 11000, ecg: "Taquicardia sinusal." };
        if (f.has("insulina-tarde")) return { fc: 98, tas: 114, tad: 70, fr: 22, sat: 98, temp: 36.7, glasgow: 15, glucemia: 210, ph: 7.26, hco3: 14, na: 138, k: 4.0, cl: 108, ag: ag(138, 108, 14), cetonemia: 2.4, creat: 0.9, leuco: 10500, ecg: "Ritmo sinusal." };
        return { fc: 88, tas: 118, tad: 72, fr: 18, sat: 99, temp: 36.6, glasgow: 15, glucemia: 170, ph: 7.34, hco3: 19, na: 139, k: 4.1, cl: 110, ag: ag(139, 110, 19), cetonemia: 0.5, creat: 0.8, leuco: 9500, ecg: "Ritmo sinusal." };
      },
      ordenes: [
        { id: "basal", label: "Indicar insulina basal subcutánea y cortar la infusión 1 a 2 horas después", tipo: "tratamiento", clase: (c) => (!c.flags.has("rebote") && num(c, "ph") >= 7.3 ? "clave" : "riesgoso"), por: (c) => (!c.flags.has("rebote") && num(c, "ph") >= 7.3 ? "Se cumplen los criterios de resolución. Superponer la subcutánea evita que quede un período sin insulina." : "Todavía no se cumplen los criterios de resolución: la infusión sigue."), flags: ["transicion"] },
        { id: "seguir5", label: "Mantener la infusión hasta cumplir los criterios de resolución", tipo: "tratamiento", clase: (c) => (c.flags.has("rebote") || num(c, "ph") < 7.3 ? "clave" : "innecesario"), por: (c) => (c.flags.has("rebote") || num(c, "ph") < 7.3 ? "La cetoacidosis no se resolvió: se mantiene la insulina intravenosa con glucosa y potasio en los sueros." : "Ya se cumplen los criterios: se puede pasar a subcutánea.") },
        { id: "cortar5", label: "Cortar la infusión ahora y dar la insulina subcutánea con el desayuno", tipo: "tratamiento", clase: "riesgoso", por: "La insulina intravenosa se va en minutos: sin superposición, la cetosis puede volver antes del desayuno." },
        { id: "educacion", label: "Educación en días de enfermedad: no suspender la basal, medir cetonas, consultar temprano", tipo: "conducta", clase: "clave", por: "El desencadenante fue suspender la insulina por no comer. Si no se trabaja esto, vuelve a pasar." },
        { id: "control5", label: "Control de glucemia y potasio en las horas siguientes al pase", tipo: "monitoreo", clase: "util", por: "La transición es el momento de riesgo de hipoglucemia o de reaparición de la cetosis." },
        { id: "alta5", label: "Alta hoy mismo", tipo: "conducta", clase: "innecesario", por: "Después de una cetoacidosis grave se observa la transición a la insulina subcutánea antes del alta." },
      ],
      claves: (c) => (!c.flags.has("rebote") && num(c, "ph") >= 7.3 ? ["basal", "educacion"] : ["seguir5", "educacion"]),
    },
  ],
  informe: {
    diagnostico: "Cetoacidosis diabética grave (bicarbonato menor a 10 mEq/L) desencadenada por la suspensión de la insulina durante una gastroenteritis, con hipopotasemia al ingreso.",
    diferenciales: [
      "Estado hiperglucémico hiperosmolar: glucemia más alta, sin acidosis importante ni cetosis.",
      "Cetoacidosis alcohólica o de ayuno: cetosis con glucemia normal o baja.",
      "Acidosis láctica (sepsis, shock): anión restante aumentado sin cetonemia importante.",
      "Abdomen agudo quirúrgico: el dolor abdominal de la cetoacidosis mejora al corregir la acidosis; si persiste, se reevalúa.",
    ],
    fisiopatologia:
      "Sin insulina y con las hormonas de estrés altas, la lipólisis libera ácidos grasos que el hígado convierte en cuerpos cetónicos: acidosis metabólica con anión restante aumentado. La hiperglucemia produce diuresis osmótica, con pérdida de agua, sodio y potasio. El potasio plasmático puede estar normal o alto porque sale de las células, pero el total corporal está bajo; en Lucía ya estaba bajo al ingreso, señal de un déficit muy grande.",
    conducta:
      "Líquidos primero. Potasio antes de la insulina: con menos de 3,3 mEq/L se repone y la insulina espera. Insulina intravenosa en infusión para frenar la cetogénesis. Dextrosa en los sueros cuando baja la glucemia, sin suspender la insulina. Insulina subcutánea superpuesta antes de cortar la infusión. Educación en días de enfermedad.",
    temas: ["comp-agudas", "laboratorio", "tto-farmacologico", "fp-sistemica"],
    fuentes: ["ada", "sad", "sati"],
    verificar: ["Criterios vigentes de gravedad y de resolución de la cetoacidosis (el consenso internacional se actualizó).", "Umbral de potasio para iniciar la insulina, dosis de potasio y de insulina, y glucemia para agregar dextrosa."],
  },
};
