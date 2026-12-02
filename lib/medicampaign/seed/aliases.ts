/*
 * Tablas a mano para unir el Plan Maestro consigo mismo: los nombres cortos de las semanas y de los ejes
 * ("CAD", "Arritmias FA") con las filas del mapa de 440 patologías, y las materias con los troncos.
 * Si el plan cambia y algo no resuelve, el test del parser dice qué agregar acá.
 */

import type { EjeCode } from "../types";

const CLINICA = ["Clínica médica", "Semiología", "Infectología", "Farmacología I", "Farmacología II", "Cirugía", "Traumatología", "Pediatría", "Ginecología", "Dermatología", "Oftalmología", "Neurología", "Salud mental"];
const BASES = ["Anatomía", "Fisiología", "Histología", "Bioquímica", "Patología"];
const COMUNITARIA = ["Salud Comunitaria I", "Salud Comunitaria II", "Salud Comunitaria III"];

/** Materia como la escribe el plan (normalizada: minúsculas, sin acentos ni signos) → troncos. */
export const TRUNK_ALIAS: Record<string, string[]> = {
  anatomia: ["Anatomía"],
  patologia: ["Patología"],
  "fco i": ["Farmacología I"],
  "fco ii": ["Farmacología II"],
  "fco i y ii": ["Farmacología I", "Farmacología II"],
  dermatologia: ["Dermatología"],
  oftalmologia: ["Oftalmología"],
  traumatologia: ["Traumatología"],
  cirugia: ["Cirugía"],
  infectologia: ["Infectología"],
  ginecologia: ["Ginecología"],
  pediatria: ["Pediatría"],
  neurologia: ["Neurología"],
  "clinica medica": ["Clínica médica"],
  "salud mental": ["Salud mental"],
  "sal com": COMUNITARIA,
  "sal com i ii iii": COMUNITARIA,
  // No son troncos propios: se estudian dentro de otro.
  bacteriologia: ["Infectología"],
  hematologia: ["Clínica médica"],
  endocrino: ["Clínica médica"],
  inmunologia: ["Clínica médica"],
  todas: [...BASES, ...CLINICA, ...COMUNITARIA],
};

/** Nombre corto (semana o eje) → título exacto de la fila del mapa (o de EXTRA_PATOLOGIAS). */
export const PATOLOGIA_ALIAS: Record<string, string> = {
  // E1
  "DM tipo 1": "Diabetes mellitus tipo 1",
  "DM tipo 2": "Diabetes mellitus tipo 2",
  CAD: "Cetoacidosis diabética",
  EHH: "Estado hiperglucémico hiperosmolar",
  "Nódulo tiroideo": "Bocio y nódulo tiroideo",
  Cushing: "Síndrome de Cushing",
  Feocromocitoma: "Hiperparatiroidismo / Hipoparatiroidismo / Hiperaldosteronismo primario / Feocromocitoma",
  Conn: "Hiperparatiroidismo / Hipoparatiroidismo / Hiperaldosteronismo primario / Feocromocitoma",
  // E2
  HTA: "Hipertensión arterial",
  "Urgencia/emergencia hipertensiva": "Crisis hipertensiva (urgencia/emergencia)",
  IAM: "Infarto agudo de miocardio (SCACEST/SCASEST)",
  "IAM SCACEST/SCASEST": "Infarto agudo de miocardio (SCACEST/SCASEST)",
  "Valvulopatías EA/IM": "Valvulopatías (EA, IA, EM, IM)",
  "Shock cardiogénico": "Shock (hipovolémico, cardiogénico, distributivo, obstructivo)",
  "Pericarditis/taponamiento": "Pericarditis y derrame pericárdico",
  TEP: "TVP / TEP",
  "Cardiopatías congénitas": "Cardiopatías congénitas (CIV, CIA, PCA, Fallot, coartación)",
  // E3
  "Shock séptico": "Sepsis y shock séptico",
  "Sepsis/shock séptico": "Sepsis y shock séptico",
  "NAC/NIH": "NAC y neumonía intrahospitalaria",
  NAC: "NAC y neumonía intrahospitalaria",
  "NAC/NAC grave": "NAC y neumonía intrahospitalaria",
  "TBC pulmonar": "TBC pulmonar y extrapulmonar",
  "Meningitis/encefalitis": "Meningitis (bacteriana, viral, TBC)",
  Meningitis: "Meningitis (bacteriana, viral, TBC)",
  Encefalitis: "Meningitis (bacteriana, viral, TBC)",
  "VIH/SIDA + oportunistas": "VIH/SIDA + infecciones oportunistas",
  "Sífilis (I-IV + congénita)": "Sífilis (I-IV, neurosífilis, congénita)",
  EIP: "Gonorrea / Chlamydia / EIP / HPV / Herpes genital",
  HPV: "Gonorrea / Chlamydia / EIP / HPV / Herpes genital",
  "Hepatitis A/B/C": "Hepatitis A, B y C",
  "SAMR/C.diff": "C. difficile / Candidiasis invasiva / Aspergilosis / Criptococosis / Mononucleosis",
  Toxoplasmosis: "Malaria / Leishmaniasis / Toxoplasmosis / Hidatidosis / Parasitosis intestinales",
  Hidatidosis: "Malaria / Leishmaniasis / Toxoplasmosis / Hidatidosis / Parasitosis intestinales",
  Anemias: "Anemia ferropénica / Megaloblástica / Hemolítica / Enfermedad crónica",
  PBS: "Cirrosis / HTP / Ascitis / PBS / Encefalopatía hepática / SHR",
  "Encefalopatía hepática": "Cirrosis / HTP / Ascitis / PBS / Encefalopatía hepática / SHR",
  // E4
  "Ca. cuello uterino": "Ca. cuello uterino + LIE / Ca. mama",
  "Ca. mama": "Ca. cuello uterino + LIE / Ca. mama",
  "Cáncer de cuello uterino + LIE": "Ca. cuello uterino + LIE / Ca. mama",
  "Cáncer de mama": "Ca. cuello uterino + LIE / Ca. mama",
  "Ca. colorrectal": "Cáncer colorrectal / Cáncer gástrico / Ca. páncreas / Ca. hígado",
  "Cáncer gástrico": "Cáncer colorrectal / Cáncer gástrico / Ca. páncreas / Ca. hígado",
  "Ca. hepatocelular": "Cáncer colorrectal / Cáncer gástrico / Ca. páncreas / Ca. hígado",
  "Ca. páncreas": "Cáncer colorrectal / Cáncer gástrico / Ca. páncreas / Ca. hígado",
  "Cáncer de pulmón": "Cáncer de pulmón (tipos histológicos, síndrome VCS)",
  Linfomas: "Leucemias agudas y crónicas / Linfomas / Mieloma múltiple",
  "Linfomas Hodgkin/no Hodgkin": "Leucemias agudas y crónicas / Linfomas / Mieloma múltiple",
  "Mieloma múltiple": "Leucemias agudas y crónicas / Linfomas / Mieloma múltiple",
  Melanoma: "Melanoma / Carcinoma basocelular y espinocelular",
  "Ca. basocelular/espinocelular": "Melanoma / Carcinoma basocelular y espinocelular",
  "Melanoma/CBE/CCE": "Melanoma / Carcinoma basocelular y espinocelular",
  // E5
  "Control prenatal": "Embarazo normal y control prenatal",
  HELLP: "Preeclampsia / Eclampsia / HELLP",
  "DBT gestacional": "Diabetes gestacional",
  "Amenaza PP/RPM": "Amenaza de PP / RPM / Isoinmunización Rh",
  "Amenaza de PP y RPM": "Amenaza de PP / RPM / Isoinmunización Rh",
  "Isoinmunización Rh": "Amenaza de PP / RPM / Isoinmunización Rh",
  Endometriosis: "SOP / Endometriosis / Miomatosis / Anticoncepción",
  Miomatosis: "SOP / Endometriosis / Miomatosis / Anticoncepción",
  Anticoncepción: "SOP / Endometriosis / Miomatosis / Anticoncepción",
  "Meningitis pediátrica": "Síndrome nefrótico infantil / ITU infantil / Sepsis/meningitis pediátrica",
  // E6
  "Apendicitis aguda": "Abdomen agudo / Apendicitis aguda / Peritonitis",
  Peritonitis: "Abdomen agudo / Apendicitis aguda / Peritonitis",
  "Colecistitis/colangitis": "Colelitiasis / Colecistitis / Coledocolitiasis / Colangitis (Charcot, Reynolds)",
  "Colecistitis/coledocolitiasis/colangitis": "Colelitiasis / Colecistitis / Coledocolitiasis / Colangitis (Charcot, Reynolds)",
  Hernias: "Obstrucción intestinal / Perforación de víscera / Hernias",
  "Hernias (inguinal, crural, estrangulada)": "Obstrucción intestinal / Perforación de víscera / Hernias",
  "HDA variceal": "HDA / Hemorragia digestiva (Forrest, Blatchford)",
  "Esguinces/lesiones ligamentarias": "Luxaciones / Esguinces / Lesiones meniscales / Manguito",
  "Fractura de cadera": "Fracturas (cerradas, expuestas, patológicas, por fragilidad)",
  Politraumatizado: "Trauma abdominal / torácico / TCE",
  "Trauma abdominal/torácico/TCE": "Trauma abdominal / torácico / TCE",
  "Artritis reumatoidea": "Osteoporosis / Artrosis / Artritis reumatoidea",
  Gota: "Túnel carpiano / Tendinopatías / Bursitis / Fascitis / Gota / Artritis reumatoidea",
  // E7
  "IRA: prerrenal, NTA, postrenal": "IRA (prerrenal, NTA, contraste) / ERC / Estadios KDIGO",
  "IRA prerrenal/NTA": "IRA (prerrenal, NTA, contraste) / ERC / Estadios KDIGO",
  ERC: "IRA (prerrenal, NTA, contraste) / ERC / Estadios KDIGO",
  "ERC + estadios KDIGO": "IRA (prerrenal, NTA, contraste) / ERC / Estadios KDIGO",
  "Síndrome nefrótico": "Síndrome nefrítico / Nefrótico / Glomerulonefritis",
  Glomerulonefritis: "Síndrome nefrítico / Nefrótico / Glomerulonefritis",
  HBP: "Litiasis renal / Cólico renal / HBP / Ca. próstata / Ca. vejiga",
  "Acidosis metabólica con AG elevado/normal": "Acidosis metabólica",
  SIADH: "Diabetes insípida / SIADH / Disturbios Na/K",
  "Hiponatremia/SIADH": "Diabetes insípida / SIADH / Disturbios Na/K",
  Hiperpotasemia: "Diabetes insípida / SIADH / Disturbios Na/K",
  // E8
  "EPOC: bronquitis, enfisema, exacerbación": "EPOC (bronquitis crónica, enfisema, exacerbación)",
  "IR aguda (tipo I y II)": "Insuficiencia respiratoria aguda (I y II)",
  Empiema: "Derrame pleural / Empiema / Neumotórax",
  Neumotórax: "Derrame pleural / Empiema / Neumotórax",
  // E9
  "ACV hemorrágico": "ACV isquémico/hemorrágico / AIT (ventana, contraindicaciones)",
  "ACV hemorrágico/HSA": "ACV isquémico/hemorrágico / AIT (ventana, contraindicaciones)",
  AIT: "ACV isquémico/hemorrágico / AIT (ventana, contraindicaciones)",
  "Status epiléptico": "Epilepsia / Status epiléptico (manejo urgente)",
  Alzheimer: "Parkinson / Alzheimer / Demencias / Delirium",
  "Alzheimer/demencias": "Parkinson / Alzheimer / Demencias / Delirium",
  Delirium: "Parkinson / Alzheimer / Demencias / Delirium",
  "Guillain-Barré": "Esclerosis múltiple / Neuropatías / Guillain-Barré / Miastenia",
  "Convulsiones febriles": "Convulsiones febriles (simple/compleja)",
  // E10
  Psoriasis: "Dermatitis atópica/contacto / Psoriasis / Urticaria",
  "Urticaria/angioedema": "Dermatitis atópica/contacto / Psoriasis / Urticaria",
  "Pénfigo/penfigoide": "Anafilaxia / Pénfigo / SJS / NET",
  "Stevens-Johnson/NET": "Anafilaxia / Pénfigo / SJS / NET",
  "SJS/NET": "Anafilaxia / Pénfigo / SJS / NET",
  Escabiosis: "Micosis superficiales / Escabiosis / Pediculosis",
  "Vitiligo/alopecia areata": "Rosácea / Vitiligo / Alopecia areata/androgenética / Liquen plano / Eritema nodoso",
  "Glaucoma agudo": "Glaucoma (abierto/cerrado) / Cataratas / Desprendimiento retina",
  "Retinopatía diabética/hipertensiva": "Retinopatía diabética e hipertensiva (estadios)",
  LES: "Lupus eritematoso sistémico",
};

/**
 * Patologías nivel 1 que el plan nombra en los ejes pero no figuran en el mapa de la sección 4.
 * Se crean como nodos propios (grupo "Fuera del mapa").
 */
export const EXTRA_PATOLOGIAS: Array<{ title: string; eje: EjeCode; level: 1 | 2 | 3 }> = [
  { title: "Tumores óseos primarios", eje: "E4", level: 1 },
  { title: "Trauma abdominal / torácico / TCE", eje: "E6", level: 1 },
  { title: "Acidosis metabólica", eje: "E7", level: 1 },
  { title: "Alcalosis metabólica", eje: "E7", level: 1 },
  { title: "TCE", eje: "E9", level: 1 },
  { title: "Lesión medular", eje: "E9", level: 1 },
  { title: "Acné", eje: "E10", level: 1 },
  { title: "Lupus eritematoso sistémico", eje: "E10", level: 1 },
  { title: "Vasculitis", eje: "E10", level: 1 },
  { title: "Sarcoidosis", eje: "E10", level: 1 },
];

/**
 * Temas de semana que no son patologías del mapa (Salud mental, integración, repaso).
 * Se crean como nodo de esa semana. Valor: eje, o "-" = el de la semana (puede no tener).
 */
export const WEEK_ONLY: Record<string, EjeCode | "-"> = {
  SAF: "E10",
  "Depresión mayor": "-",
  "Trastorno bipolar": "-",
  Esquizofrenia: "-",
  "Abstinencia alcohólica": "-",
  "Integración E1+E2+E7": "-",
  "Integración E3+E7": "-",
  "Integración E3+E9": "-",
  "Integración E5": "-",
  "Farmacología cardiovascular": "-",
  Antimicrobianos: "-",
  "Fármacos en embarazo": "-",
  Intoxicaciones: "-",
  "Repaso global P1": "-",
  "Repaso errores identificados": "-",
  "Los 20 núcleos del PDF integrado": "-",
};

/** Slugs cortos para las patologías que más se nombran (el resto sale de las primeras palabras). */
export const SLUG_OVERRIDE: Record<string, string> = {
  "Diabetes mellitus tipo 1": "e1-dm1",
  "Diabetes mellitus tipo 2": "e1-dm2",
  "Cetoacidosis diabética": "e1-cad",
  "Estado hiperglucémico hiperosmolar": "e1-ehh",
  "Hipertensión arterial": "e2-hta",
  "Angina estable e inestable": "e2-angina",
  "Infarto agudo de miocardio (SCACEST/SCASEST)": "e2-iam",
  "Arritmias: FA, flutter, TSV, TV, FV, bloqueos AV": "e2-arritmias",
  "Sepsis y shock séptico": "e3-sepsis",
  "NAC y neumonía intrahospitalaria": "e3-nac",
  "TBC pulmonar y extrapulmonar": "e3-tbc",
  "VIH/SIDA + infecciones oportunistas": "e3-vih",
};

/** Núcleo integrador (sección 8) → regla sobre el título normalizado (sin acentos ni signos) de las patologías. */
export const NUCLEO_MATCH: Record<number, RegExp> = {
  1: /^(diabetes mellitus|cetoacidosis|estado hiperglucemico|hipoglucemia|retinopatia diabetica$|nefropatia diabetica|neuropatia diabetica|pie diabetico)/,
  2: /^(hipertension arterial|crisis hipertensiva)/,
  3: /^(aterosclerosis|enfermedad arterial periferica)/,
  4: /^(insuficiencia cardiaca|cardiopatia isquemica|angina|infarto agudo)/,
  5: /^sepsis y shock/,
  6: /^(nac y neumonia|insuficiencia respiratoria aguda|sdra)/,
  7: /^(asma bronquial|epoc)/,
  8: /^(vih|sifilis|gonorrea)/,
  9: /^tbc/,
  10: /^itu /,
  11: /^meningitis/,
  12: /^(embarazo normal|embarazo ectopico|aborto|amenaza de pp|diabetes gestacional)/,
  13: /^preeclampsia/,
  14: /^hemorragia obstetrica/,
  15: /^abdomen agudo/,
  16: /^(colelitiasis|pancreatitis)/,
  17: /^(ca cuello|cancer|melanoma|leucemias|ca endometrio|tumores oseos)/,
  18: /^(fracturas|luxaciones|sindrome compartimental)/,
  19: /^(anemia|cid pti)/,
  20: /^(sepsis neonatal|ictericia neonatal|emh ttrn)/,
};
