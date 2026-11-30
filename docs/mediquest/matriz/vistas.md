# MediQuest — Matriz maestra: vistas generadas

Generado por `generar.py` a partir de `datos.py`. No editar a mano: editar `datos.py` y regenerar.

Total de elementos: **266**.

## Resumen

| Prioridad | Elementos |
|---|---|
| A — Indispensable | 127 |
| B — Alta relevancia | 71 |
| C — Complementaria | 51 |
| D — Especializada | 17 |

| Tipo de contenido | Elementos |
|---|---|
| Enfermedad o entidad | 47 |
| Grupo de enfermedades | 102 |
| Síndrome clínico | 30 |
| Urgencia o emergencia | 28 |
| Trastorno fisiopatológico o bioquímico | 5 |
| Situación clínica | 20 |
| Módulo de problema o diagnóstico diferencial | 19 |
| Problema preventivo o de salud pública | 15 |

| Arquitectura | Elementos |
|---|---|
| Campaña propia | 55 |
| Módulo integrador | 27 |
| Dentro de otra campaña | 160 |
| Misión transversal | 24 |
| Contenido de recuperación | 0 |

| Origen | Elementos |
|---|---|
| Matriz inicial | 37 |
| Ampliación propuesta | 88 |
| Plan integrado | 35 |
| Agregado en la auditoría | 106 |

## 1. Por prioridad

### A — Indispensable (127)

| ID | Elemento | Tipo | Área | Arquitectura |
|---|---|---|---|---|
| CV-01 | Hipertensión arterial y riesgo cardiovascular global | Enfermedad o entidad | Cardiovascular | Campaña propia |
| CV-02 | Dislipemia | Enfermedad o entidad | Cardiovascular | Dentro de otra campaña (CV-01) |
| CV-03 | Aterosclerosis | Trastorno fisiopatológico o bioquímico | Cardiovascular | Dentro de otra campaña (CV-01) |
| CV-04 | Cardiopatía isquémica: síndrome coronario agudo y angina estable | Síndrome clínico | Cardiovascular | Campaña propia |
| CV-05 | Insuficiencia cardíaca | Síndrome clínico | Cardiovascular | Campaña propia |
| CV-10 | Enfermedad tromboembólica venosa (TVP y TEP) | Síndrome clínico | Cardiovascular | Campaña propia |
| CV-13 | Paro cardiorrespiratorio y reanimación | Urgencia o emergencia | Urgencias y toxicología | Misión transversal |
| RE-01 | Neumonía adquirida en la comunidad (adulto y niño) | Enfermedad o entidad | Respiratorio | Campaña propia |
| RE-03 | Asma (niño y adulto) | Enfermedad o entidad | Respiratorio | Campaña propia |
| RE-04 | EPOC | Enfermedad o entidad | Respiratorio | Dentro de otra campaña (RE-03) |
| RE-05 | Tromboembolismo de pulmón | Urgencia o emergencia | Respiratorio | Dentro de otra campaña (CV-10) |
| RE-08 | Insuficiencia respiratoria aguda e interpretación de gases | Trastorno fisiopatológico o bioquímico | Respiratorio | Misión transversal |
| RE-09 | Cáncer de pulmón y nódulo pulmonar | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-01) |
| NE-01 | Accidente cerebrovascular (isquémico, hemorrágico, AIT) | Síndrome clínico | Neurología | Campaña propia |
| NE-03 | Epilepsia y crisis convulsivas (incluye status y convulsión febril) | Síndrome clínico | Neurología | Campaña propia |
| NE-05 | Meningitis y encefalitis (adulto, niño y neonato) | Grupo de enfermedades | Neurología | Campaña propia |
| NE-06 | Delirium y síndrome confusional | Síndrome clínico | Neurología | Módulo integrador |
| SM-01 | Depresión | Enfermedad o entidad | Salud mental | Campaña propia |
| SM-03 | Conducta suicida e intento de suicidio | Urgencia o emergencia | Salud mental | Dentro de otra campaña (SM-01) |
| SM-05 | Consumo problemático de alcohol y otras sustancias | Grupo de enfermedades | Salud mental | Campaña propia |
| EN-01 | Diabetes mellitus (tipo 1, tipo 2, gestacional y otras) | Enfermedad o entidad | Endocrino-metabólico | Campaña propia |
| EN-02 | Complicaciones agudas de la diabetes (cetoacidosis, estado hiperosmolar, hipoglucemia) | Urgencia o emergencia | Endocrino-metabólico | Dentro de otra campaña (EN-01) |
| EN-03 | Obesidad y síndrome metabólico | Enfermedad o entidad | Endocrino-metabólico | Dentro de otra campaña (EN-01) |
| EN-04 | Hipotiroidismo e hipertiroidismo | Grupo de enfermedades | Endocrino-metabólico | Campaña propia |
| EN-09 | Osteoporosis | Enfermedad o entidad | Endocrino-metabólico | Campaña propia |
| NU-01 | Lesión renal aguda | Síndrome clínico | Nefrourología | Campaña propia |
| NU-02 | Enfermedad renal crónica | Enfermedad o entidad | Nefrourología | Campaña propia |
| NU-03 | Infección urinaria (cistitis, pielonefritis, en embarazo, asociada a sonda, en niños) | Grupo de enfermedades | Nefrourología | Campaña propia |
| NU-06 | Síndrome urémico hemolítico | Enfermedad o entidad | Pediatría | Dentro de otra campaña (PE-02) |
| GA-02 | Úlcera péptica y Helicobacter pylori | Enfermedad o entidad | Gastroenterología y hepatología | Campaña propia |
| GA-03 | Hemorragia digestiva alta y baja | Urgencia o emergencia | Gastroenterología y hepatología | Módulo integrador |
| GA-06 | Hepatitis virales (A, B, C) y hepatitis tóxicas | Grupo de enfermedades | Gastroenterología y hepatología | Campaña propia |
| GA-07 | Cirrosis e hipertensión portal (incluye hepatopatía alcohólica) | Enfermedad o entidad | Gastroenterología y hepatología | Campaña propia |
| GA-08 | Pancreatitis aguda y crónica | Enfermedad o entidad | Gastroenterología y hepatología | Dentro de otra campaña (TX-03) |
| CI-01 | Apendicitis aguda (adulto, niño, embarazo, adulto mayor) | Enfermedad o entidad | Cirugía general y vascular | Dentro de otra campaña (TX-03) |
| CI-02 | Patología biliar (cólico, colecistitis, coledocolitiasis, colangitis) | Grupo de enfermedades | Cirugía general y vascular | Dentro de otra campaña (TX-03) |
| CI-03 | Obstrucción intestinal y hernias de la pared abdominal | Grupo de enfermedades | Cirugía general y vascular | Dentro de otra campaña (TX-03) |
| CI-04 | Peritonitis y abscesos intraabdominales | Síndrome clínico | Cirugía general y vascular | Dentro de otra campaña (TX-03) |
| CI-08 | Quemaduras | Urgencia o emergencia | Cirugía general y vascular | Dentro de otra campaña (TR-02) |
| CI-10 | Patología mamaria benigna y cáncer de mama | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-02) |
| HE-01 | Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia) | Síndrome clínico | Hematología | Campaña propia |
| ON-01 | Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas) | Grupo de enfermedades | Oncología | Campaña propia |
| ON-02 | Cánceres de la mujer: cervicouterino (VPH) y de mama | Grupo de enfermedades | Oncología | Campaña propia |
| ON-03 | Cáncer colorrectal | Enfermedad o entidad | Oncología | Dentro de otra campaña (ON-01) |
| ON-05 | Cáncer de próstata | Enfermedad o entidad | Oncología | Dentro de otra campaña (ON-01) |
| ON-10 | Cáncer de piel (basocelular, espinocelular, melanoma) | Grupo de enfermedades | Dermatología | Campaña propia |
| IN-01 | Sepsis y shock séptico | Síndrome clínico | Infectología | Campaña propia |
| IN-02 | Síndrome febril y fiebre de origen desconocido | Módulo de problema o diagnóstico diferencial | Infectología | Módulo integrador |
| IN-03 | Tuberculosis | Enfermedad o entidad | Infectología | Campaña propia |
| IN-04 | Infección por VIH y sida | Enfermedad o entidad | Infectología | Campaña propia |
| IN-05 | Infecciones de transmisión sexual (sífilis, gonococo, clamidia, herpes genital, VPH, tricomonas) | Grupo de enfermedades | Infectología | Campaña propia |
| IN-06 | Dengue y otras arbovirosis (zika, chikungunya, fiebre amarilla) | Grupo de enfermedades | Infectología | Campaña propia |
| IN-07 | Enfermedad de Chagas (aguda, crónica y congénita) | Enfermedad o entidad | Infectología | Campaña propia |
| IN-09 | Infecciones de piel y partes blandas (impétigo, erisipela, celulitis, abscesos, fascitis necrotizante) | Grupo de enfermedades | Infectología | Dentro de otra campaña (DE-01) |
| IN-11 | Tétanos, rabia y heridas por mordedura | Grupo de enfermedades | Infectología | Dentro de otra campaña (IN-13) |
| IN-13 | Exantemas infecciosos de la infancia y enfermedades inmunoprevenibles (sarampión, rubéola, varicela, escarlatina, parotiditis, coqueluche) | Grupo de enfermedades | Infectología | Campaña propia |
| RH-01 | Artritis reumatoidea | Enfermedad o entidad | Reumatología | Campaña propia |
| RH-04 | Monoartritis y poliartritis (módulo de dolor articular) | Módulo de problema o diagnóstico diferencial | Reumatología | Módulo integrador |
| RH-06 | Artrosis | Enfermedad o entidad | Reumatología | Dentro de otra campaña (TR-01) |
| AL-01 | Anafilaxia, urticaria y angioedema | Urgencia o emergencia | Alergia e inmunología | Campaña propia |
| TR-01 | Fracturas y luxaciones: principios y lesiones frecuentes | Grupo de enfermedades | Traumatología y ortopedia | Campaña propia |
| TR-02 | Politraumatismo (ABCDE), trauma de tórax y abdomen | Urgencia o emergencia | Traumatología y ortopedia | Campaña propia |
| TR-03 | Fractura de cadera en el adulto mayor | Enfermedad o entidad | Traumatología y ortopedia | Dentro de otra campaña (TR-01) |
| TR-04 | Fracturas expuestas y síndrome compartimental | Urgencia o emergencia | Traumatología y ortopedia | Dentro de otra campaña (TR-01) |
| TR-06 | Lumbalgia, ciática y patología de columna | Síndrome clínico | Traumatología y ortopedia | Módulo integrador |
| TR-07 | Traumatismo craneoencefálico (incluye hematomas epidural y subdural) | Urgencia o emergencia | Neurología | Dentro de otra campaña (TR-02) |
| DE-01 | Lesiones elementales y dermatosis frecuentes (campaña de piel) | Grupo de enfermedades | Dermatología | Campaña propia |
| DE-03 | Dermatitis (atópica, de contacto, seborreica, del pañal) | Grupo de enfermedades | Dermatología | Dentro de otra campaña (DE-01) |
| DE-05 | Micosis superficiales, escabiosis y pediculosis | Grupo de enfermedades | Dermatología | Dentro de otra campaña (DE-01) |
| OF-01 | Ojo rojo (conjuntivitis, queratitis, uveítis, glaucoma agudo, trauma) | Módulo de problema o diagnóstico diferencial | Oftalmología | Módulo integrador |
| OF-03 | Glaucoma (crónico de ángulo abierto y agudo de ángulo cerrado) | Grupo de enfermedades | Oftalmología | Campaña propia |
| OF-04 | Retinopatías (diabética, hipertensiva, desprendimiento, oclusiones vasculares, DMAE) | Grupo de enfermedades | Oftalmología | Dentro de otra campaña (OF-03) |
| OR-02 | Faringoamigdalitis y absceso periamigdalino | Grupo de enfermedades | Otorrinolaringología | Dentro de otra campaña (PE-03) |
| OR-06 | Cuerpo extraño en vía aérea y laringitis (crup, epiglotitis) | Urgencia o emergencia | Otorrinolaringología | Dentro de otra campaña (PE-03) |
| GI-01 | Anticoncepción y planificación familiar | Problema preventivo o de salud pública | Ginecología | Campaña propia |
| GI-02 | Vulvovaginitis y enfermedad inflamatoria pélvica | Grupo de enfermedades | Ginecología | Dentro de otra campaña (IN-05) |
| GI-03 | Sangrado uterino anormal | Síndrome clínico | Ginecología | Módulo integrador |
| GI-05 | Abdomen agudo ginecológico (torsión anexial, quiste roto, embarazo ectópico) | Urgencia o emergencia | Ginecología | Dentro de otra campaña (TX-03) |
| GI-07 | Climaterio y menopausia | Situación clínica | Ginecología | Dentro de otra campaña (EN-09) |
| OB-01 | Embarazo normal y control prenatal | Situación clínica | Obstetricia | Campaña propia |
| OB-02 | Hemorragias de la primera mitad (aborto, embarazo ectópico, mola) | Grupo de enfermedades | Obstetricia | Dentro de otra campaña (OB-11) |
| OB-03 | Parto normal, puerperio y lactancia | Situación clínica | Obstetricia | Dentro de otra campaña (OB-01) |
| OB-04 | Estados hipertensivos del embarazo (preeclampsia, eclampsia, HELLP) | Síndrome clínico | Obstetricia | Campaña propia |
| OB-05 | Amenaza de parto pretérmino y rotura prematura de membranas | Síndrome clínico | Obstetricia | Dentro de otra campaña (OB-01) |
| OB-06 | Diabetes gestacional y pregestacional | Enfermedad o entidad | Obstetricia | Dentro de otra campaña (EN-01) |
| OB-08 | Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU) | Grupo de enfermedades | Obstetricia | Dentro de otra campaña (OB-01) |
| OB-11 | Hemorragias obstétricas (módulo): primera mitad, segunda mitad y posparto | Módulo de problema o diagnóstico diferencial | Obstetricia | Campaña propia |
| OB-12 | Hemorragia posparto | Urgencia o emergencia | Obstetricia | Dentro de otra campaña (OB-11) |
| OB-13 | Placenta previa, desprendimiento y acretismo | Grupo de enfermedades | Obstetricia | Dentro de otra campaña (OB-11) |
| PE-01 | Control de salud, crecimiento y desarrollo del niño y el adolescente | Situación clínica | Pediatría | Campaña propia |
| PE-02 | Diarrea aguda y deshidratación en el niño | Síndrome clínico | Pediatría | Campaña propia |
| PE-03 | Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis) | Grupo de enfermedades | Pediatría | Campaña propia |
| PE-05 | Desnutrición, obesidad infantil y alimentación | Grupo de enfermedades | Pediatría | Dentro de otra campaña (PE-01) |
| PE-06 | Maltrato infantil y abuso sexual | Situación clínica | Pediatría | Dentro de otra campaña (ML-01) |
| PE-07 | Urgencias pediátricas: dificultad respiratoria, shock y convulsiones | Módulo de problema o diagnóstico diferencial | Pediatría | Módulo integrador |
| PE-08 | Lactancia materna y alimentación del lactante | Problema preventivo o de salud pública | Pediatría | Dentro de otra campaña (PE-01) |
| PE-09 | Diabetes tipo 1 en la infancia | Enfermedad o entidad | Pediatría | Dentro de otra campaña (EN-01) |
| NN-01 | Recién nacido normal y adaptación neonatal (incluye reanimación) | Situación clínica | Neonatología | Campaña propia |
| NN-02 | Prematurez y síndrome de dificultad respiratoria | Síndrome clínico | Neonatología | Dentro de otra campaña (NN-01) |
| NN-03 | Sepsis neonatal y conjuntivitis neonatal | Urgencia o emergencia | Neonatología | Dentro de otra campaña (NN-01) |
| NN-04 | Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera) | Problema preventivo o de salud pública | Neonatología | Dentro de otra campaña (NN-01) |
| NN-05 | Sífilis y Chagas congénitos | Enfermedad o entidad | Neonatología | Dentro de otra campaña (NN-01) |
| NN-06 | Ictericia neonatal | Síndrome clínico | Neonatología | Dentro de otra campaña (NN-01) |
| UR-01 | Abordaje inicial del paciente crítico (ABCDE) | Situación clínica | Urgencias y toxicología | Misión transversal |
| UR-02 | Intoxicaciones medicamentosas (paracetamol, benzodiacepinas, tricíclicos, digoxina, litio, opioides) | Grupo de enfermedades | Urgencias y toxicología | Campaña propia |
| UR-03 | Intoxicaciones ambientales (monóxido de carbono, organofosforados, cáusticos, plantas) | Grupo de enfermedades | Urgencias y toxicología | Dentro de otra campaña (UR-02) |
| UR-04 | Intoxicación alcohólica aguda y abstinencia | Urgencia o emergencia | Urgencias y toxicología | Dentro de otra campaña (SM-05) |
| GE-01 | Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia) | Situación clínica | Geriatría | Módulo integrador |
| SC-01 | Determinantes de la salud, APS y sistema de salud argentino | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-02 | Tamizajes en el adulto (cáncer de cuello, mama, colon; HTA, diabetes, dislipemia) | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-03 | Calendario nacional de vacunación e inmunoprevenibles | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-04 | Salud sexual y reproductiva, embarazo adolescente | Problema preventivo o de salud pública | Salud comunitaria y prevención | Dentro de otra campaña (GI-01) |
| SC-05 | Tabaquismo | Problema preventivo o de salud pública | Salud comunitaria y prevención | Campaña propia |
| SC-06 | Alimentación saludable, sedentarismo y enfermedades crónicas no transmisibles | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-08 | Vigilancia epidemiológica, notificación obligatoria y brotes | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-09 | Epidemiología clínica y lectura crítica (sensibilidad, especificidad, NNT, sesgos) | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-11 | Uso racional de medicamentos y farmacovigilancia | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| ML-01 | Violencia de género, violencia sexual y maltrato (abordaje y obligaciones legales) | Situación clínica | Medicina legal | Campaña propia |
| TX-01 | Dolor torácico | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |
| TX-02 | Disnea | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |
| TX-03 | Abdomen agudo | Módulo de problema o diagnóstico diferencial | Transversal | Campaña propia |
| TX-04 | Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico) | Trastorno fisiopatológico o bioquímico | Transversal | Módulo integrador |
| TX-05 | Alteración del sensorio y coma | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |
| TX-06 | Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases) | Trastorno fisiopatológico o bioquímico | Transversal | Módulo integrador |
| TX-12 | Interpretación de laboratorio, ECG e imágenes básicas | Situación clínica | Transversal | Misión transversal |
| TX-13 | Farmacología por grupos (mecanismos, efectos adversos, interacciones) | Situación clínica | Transversal | Misión transversal |
| TX-14 | Anatomía aplicada | Situación clínica | Transversal | Misión transversal |

### B — Alta relevancia (71)

| ID | Elemento | Tipo | Área | Arquitectura |
|---|---|---|---|---|
| CV-06 | Fibrilación auricular y otras arritmias | Grupo de enfermedades | Cardiovascular | Dentro de otra campaña (CV-05) |
| CV-07 | Valvulopatías (estenosis aórtica, insuficiencia mitral, estenosis mitral) | Grupo de enfermedades | Cardiovascular | Dentro de otra campaña (CV-05) |
| CV-08 | Endocarditis infecciosa | Enfermedad o entidad | Cardiovascular | Dentro de otra campaña (IN-01) |
| CV-09 | Pericarditis y taponamiento cardíaco | Síndrome clínico | Cardiovascular | Dentro de otra campaña (TX-01) |
| CV-11 | Enfermedad de la aorta (aneurisma y disección) | Grupo de enfermedades | Cardiovascular | Dentro de otra campaña (CI-12) |
| CV-12 | Síncope | Síndrome clínico | Cardiovascular | Módulo integrador |
| CV-14 | Enfermedad arterial periférica e isquemia aguda de miembro | Grupo de enfermedades | Cirugía general y vascular | Dentro de otra campaña (CI-12) |
| RE-02 | Infecciones respiratorias agudas virales (influenza, COVID-19, VSR) | Grupo de enfermedades | Respiratorio | Dentro de otra campaña (RE-01) |
| RE-06 | Neumotórax | Urgencia o emergencia | Respiratorio | Dentro de otra campaña (TR-02) |
| RE-07 | Derrame pleural | Síndrome clínico | Respiratorio | Módulo integrador |
| NE-02 | Hemorragia subaracnoidea | Urgencia o emergencia | Neurología | Dentro de otra campaña (NE-01) |
| NE-04 | Cefaleas (migraña, tensional, en racimos, signos de alarma) | Módulo de problema o diagnóstico diferencial | Neurología | Módulo integrador |
| NE-07 | Demencias (Alzheimer, vascular, cuerpos de Lewy, frontotemporal) | Grupo de enfermedades | Neurología | Dentro de otra campaña (GE-01) |
| NE-11 | Compresión medular y síndrome de cola de caballo | Urgencia o emergencia | Neurología | Dentro de otra campaña (TR-06) |
| SM-02 | Trastornos de ansiedad y pánico | Grupo de enfermedades | Salud mental | Dentro de otra campaña (SM-01) |
| EN-05 | Nódulo tiroideo y cáncer de tiroides | Grupo de enfermedades | Endocrino-metabólico | Dentro de otra campaña (EN-04) |
| EN-06 | Patología suprarrenal (insuficiencia, Cushing, hiperaldosteronismo, feocromocitoma, incidentaloma) | Grupo de enfermedades | Endocrino-metabólico | Campaña propia |
| NU-04 | Litiasis urinaria y cólico renal | Enfermedad o entidad | Nefrourología | Dentro de otra campaña (TX-03) |
| NU-05 | Síndrome nefrótico y síndrome nefrítico (incluye glomerulonefritis postestreptocócica) | Síndrome clínico | Nefrourología | Dentro de otra campaña (NU-02) |
| NU-07 | Hiperplasia prostática benigna y retención urinaria | Enfermedad o entidad | Nefrourología | Dentro de otra campaña (GE-01) |
| NU-08 | Escroto agudo (torsión testicular, epididimitis) y varicocele | Urgencia o emergencia | Nefrourología | Dentro de otra campaña (TX-03) |
| GA-01 | Enfermedad por reflujo gastroesofágico, dispepsia y trastornos esofágicos (acalasia, esofagitis eosinofílica) | Síndrome clínico | Gastroenterología y hepatología | Dentro de otra campaña (GA-02) |
| GA-04 | Diarrea aguda en adultos y parasitosis intestinales | Grupo de enfermedades | Gastroenterología y hepatología | Dentro de otra campaña (PE-02) |
| GA-05 | Hígado graso asociado a disfunción metabólica | Enfermedad o entidad | Gastroenterología y hepatología | Dentro de otra campaña (GA-07) |
| GA-09 | Enfermedad celíaca, diarrea crónica y malabsorción | Enfermedad o entidad | Gastroenterología y hepatología | Campaña propia |
| CI-05 | Diverticulitis | Enfermedad o entidad | Cirugía general y vascular | Dentro de otra campaña (TX-03) |
| CI-06 | Isquemia mesentérica | Urgencia o emergencia | Cirugía general y vascular | Dentro de otra campaña (TX-03) |
| CI-07 | Heridas, infección del sitio quirúrgico y cuidado perioperatorio | Situación clínica | Cirugía general y vascular | Misión transversal |
| CI-09 | Hidatidosis (quiste hidatídico) | Enfermedad o entidad | Infectología | Dentro de otra campaña (IN-08) |
| CI-12 | Patología vascular periférica (módulo) | Módulo de problema o diagnóstico diferencial | Cirugía general y vascular | Módulo integrador |
| CI-14 | Cuidados paliativos y dolor oncológico | Situación clínica | Oncología | Misión transversal |
| HE-02 | Leucemias | Grupo de enfermedades | Hematología | Dentro de otra campaña (ON-08) |
| HE-03 | Púrpuras y trastornos plaquetarios (PTI, PTT, SUH) | Grupo de enfermedades | Hematología | Dentro de otra campaña (HE-04) |
| HE-04 | Trastornos de la coagulación (hemofilia, von Willebrand, CID, anticoagulación) | Grupo de enfermedades | Hematología | Campaña propia |
| HE-05 | Linfomas y mieloma | Grupo de enfermedades | Hematología | Dentro de otra campaña (ON-08) |
| ON-04 | Cáncer gástrico y de esófago | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-01) |
| ON-08 | Hemato-oncología: leucemias, linfomas y mieloma | Grupo de enfermedades | Oncología | Campaña propia |
| ON-09 | Cáncer de endometrio y de ovario | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-02) |
| ON-12 | Urgencias oncológicas (neutropenia febril, compresión medular, hipercalcemia, lisis tumoral, vena cava superior) | Urgencia o emergencia | Oncología | Módulo integrador |
| IN-08 | Zoonosis y enfermedades regionales (hantavirus, leptospirosis, brucelosis, triquinosis, psitacosis) | Grupo de enfermedades | Infectología | Campaña propia |
| IN-10 | Infecciones osteoarticulares (osteomielitis y artritis séptica) | Grupo de enfermedades | Infectología | Dentro de otra campaña (TR-01) |
| IN-12 | Infecciones asociadas al cuidado de la salud y uso racional de antimicrobianos | Grupo de enfermedades | Infectología | Misión transversal |
| IN-14 | Toxoplasmosis y otras infecciones de transmisión vertical (TORCH, estreptococo B, CMV) | Grupo de enfermedades | Infectología | Dentro de otra campaña (OB-01) |
| IN-18 | Herpes simple y herpes zóster | Grupo de enfermedades | Infectología | Dentro de otra campaña (DE-01) |
| RH-02 | Lupus eritematoso sistémico y conectivopatías (esclerodermia, Sjögren, dermatomiositis) | Grupo de enfermedades | Reumatología | Dentro de otra campaña (RH-01) |
| RH-03 | Gota y artropatía por cristales | Enfermedad o entidad | Reumatología | Dentro de otra campaña (RH-04) |
| AL-02 | Reacciones adversas graves a fármacos (Stevens-Johnson, NET, DRESS) | Urgencia o emergencia | Alergia e inmunología | Dentro de otra campaña (AL-01) |
| TR-05 | Ortopedia infantil (displasia de cadera, epifisiólisis, Perthes, fracturas en niños, pronación dolorosa) | Grupo de enfermedades | Traumatología y ortopedia | Dentro de otra campaña (TR-01) |
| DE-02 | Psoriasis | Enfermedad o entidad | Dermatología | Dentro de otra campaña (DE-01) |
| DE-06 | Acné y rosácea | Grupo de enfermedades | Dermatología | Dentro de otra campaña (DE-01) |
| OF-02 | Conjuntivitis y queratitis | Grupo de enfermedades | Oftalmología | Dentro de otra campaña (OF-01) |
| OF-05 | Pérdida aguda de la visión (módulo) | Módulo de problema o diagnóstico diferencial | Oftalmología | Módulo integrador |
| OF-06 | Cataratas | Enfermedad o entidad | Oftalmología | Dentro de otra campaña (OF-03) |
| OF-08 | Traumatismos oculares y quemaduras químicas | Urgencia o emergencia | Oftalmología | Dentro de otra campaña (OF-01) |
| OF-09 | Estrabismo, ambliopía y defectos de refracción | Grupo de enfermedades | Oftalmología | Dentro de otra campaña (PE-01) |
| OR-01 | Otitis media aguda, otitis externa y mastoiditis | Grupo de enfermedades | Otorrinolaringología | Dentro de otra campaña (PE-03) |
| GI-04 | Miomatosis, endometriosis y quistes de ovario | Grupo de enfermedades | Ginecología | Dentro de otra campaña (GI-03) |
| GI-06 | Amenorrea y síndrome de ovario poliquístico | Grupo de enfermedades | Ginecología | Dentro de otra campaña (GI-03) |
| OB-07 | Restricción del crecimiento fetal, oligoamnios y bienestar fetal | Grupo de enfermedades | Obstetricia | Dentro de otra campaña (OB-01) |
| OB-14 | Infección puerperal y mastitis | Grupo de enfermedades | Obstetricia | Dentro de otra campaña (OB-01) |
| PE-04 | Fiebre sin foco en el lactante y niño pequeño | Síndrome clínico | Pediatría | Dentro de otra campaña (IN-02) |
| PE-11 | Patología quirúrgica pediátrica (estenosis pilórica, invaginación, criptorquidia, hernia inguinal) | Grupo de enfermedades | Pediatría | Dentro de otra campaña (TX-03) |
| PE-12 | Salud del adolescente (consumos, sexualidad, salud mental) | Situación clínica | Pediatría | Dentro de otra campaña (PE-01) |
| NN-07 | Hipoglucemia neonatal y asfixia perinatal | Urgencia o emergencia | Neonatología | Dentro de otra campaña (NN-01) |
| UR-05 | Envenenamiento por animales ponzoñosos (ofidismo, escorpionismo, latrodectismo, loxoscelismo) | Grupo de enfermedades | Urgencias y toxicología | Campaña propia |
| SC-07 | Salud ambiental (agua segura, HACRE, residuos, monóxido) | Problema preventivo o de salud pública | Salud comunitaria y prevención | Misión transversal |
| SC-10 | Lesiones por siniestros viales y prevención de lesiones | Problema preventivo o de salud pública | Salud comunitaria y prevención | Dentro de otra campaña (TR-02) |
| ML-02 | Interrupción voluntaria y legal del embarazo | Situación clínica | Medicina legal | Dentro de otra campaña (OB-11) |
| TX-07 | Hemorragias (abordaje y transfusión) | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |
| TX-08 | Edema (cardíaco, renal, hepático, venoso, linfático) | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |
| TX-09 | Síndrome ictérico | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |

### C — Complementaria (51)

| ID | Elemento | Tipo | Área | Arquitectura |
|---|---|---|---|---|
| CV-15 | Cardiopatías congénitas | Grupo de enfermedades | Pediatría | Dentro de otra campaña (PE-01) |
| RE-11 | Apnea obstructiva del sueño | Enfermedad o entidad | Respiratorio | Dentro de otra campaña (CV-01) |
| NE-08 | Enfermedad de Parkinson y trastornos del movimiento | Enfermedad o entidad | Neurología | Dentro de otra campaña (GE-01) |
| NE-09 | Neuropatías periféricas y enfermedad neuromuscular (Guillain-Barré, miastenia, polineuropatía) | Grupo de enfermedades | Neurología | Dentro de otra campaña (NE-01) |
| NE-12 | Vértigo y mareo (VPPB, neuritis vestibular, vértigo central) | Módulo de problema o diagnóstico diferencial | Otorrinolaringología | Módulo integrador |
| NE-13 | Parálisis facial periférica y neuralgias (Bell, trigémino, posherpética) | Grupo de enfermedades | Neurología | Dentro de otra campaña (NE-04) |
| NE-14 | Otras urgencias neurológicas (trombosis venosa cerebral, encefalopatía posterior reversible, Wernicke) | Grupo de enfermedades | Neurología | Dentro de otra campaña (TX-05) |
| RE-12 | Tos crónica (módulo) | Módulo de problema o diagnóstico diferencial | Respiratorio | Módulo integrador |
| IN-20 | Botulismo (alimentario y del lactante) | Enfermedad o entidad | Infectología | Dentro de otra campaña (IN-08) |
| SM-04 | Trastornos mentales graves: bipolaridad, esquizofrenia y trastornos de la personalidad | Grupo de enfermedades | Salud mental | Dentro de otra campaña (SM-01) |
| SM-06 | Trastornos de la conducta alimentaria | Grupo de enfermedades | Salud mental | Dentro de otra campaña (PE-01) |
| SM-07 | Insomnio y uso racional de hipnóticos | Enfermedad o entidad | Salud mental | Misión transversal |
| SM-08 | TDAH y trastornos del neurodesarrollo (TEA) | Grupo de enfermedades | Pediatría | Dentro de otra campaña (PE-01) |
| EN-07 | Hipófisis (prolactinoma, acromegalia, diabetes insípida, SIADH, Sheehan) | Grupo de enfermedades | Endocrino-metabólico | Dentro de otra campaña (EN-06) |
| EN-08 | Calcio y paratiroides (hiperparatiroidismo, hipocalcemia) | Trastorno fisiopatológico o bioquímico | Endocrino-metabólico | Dentro de otra campaña (TX-06) |
| NU-09 | Incontinencia urinaria | Síndrome clínico | Nefrourología | Dentro de otra campaña (GE-01) |
| GA-10 | Enfermedad inflamatoria intestinal | Grupo de enfermedades | Gastroenterología y hepatología | Dentro de otra campaña (GA-09) |
| GA-11 | Síndrome de intestino irritable y constipación | Síndrome clínico | Gastroenterología y hepatología | Dentro de otra campaña (GA-02) |
| GA-12 | Patología anorrectal (hemorroides, fisura, absceso y fístula) | Grupo de enfermedades | Cirugía general y vascular | Dentro de otra campaña (TX-07) |
| CI-11 | Insuficiencia venosa crónica, várices y úlceras de miembros inferiores | Grupo de enfermedades | Cirugía general y vascular | Dentro de otra campaña (CI-12) |
| CI-13 | Nutrición clínica y paciente quirúrgico | Situación clínica | Cirugía general y vascular | Misión transversal |
| HE-07 | Transfusión de hemoderivados y reacciones transfusionales | Situación clínica | Hematología | Misión transversal |
| ON-06 | Cáncer de páncreas, hígado y vía biliar | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-01) |
| ON-07 | Cáncer renal, vesical y testicular | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-01) |
| IN-17 | Mononucleosis y síndrome mononucleósico | Síndrome clínico | Infectología | Dentro de otra campaña (IN-02) |
| RH-05 | Espondiloartritis (espondilitis anquilosante, artritis psoriásica, reactiva) | Grupo de enfermedades | Reumatología | Dentro de otra campaña (RH-01) |
| RH-07 | Polimialgia reumática, arteritis temporal y vasculitis | Grupo de enfermedades | Reumatología | Dentro de otra campaña (RH-01) |
| RH-09 | Fiebre reumática | Enfermedad o entidad | Reumatología | Dentro de otra campaña (IN-13) |
| TR-08 | Lesiones deportivas de rodilla y hombro (LCA, menisco, manguito rotador) | Grupo de enfermedades | Traumatología y ortopedia | Dentro de otra campaña (TR-01) |
| TR-09 | Síndromes de atrapamiento (túnel carpiano) | Enfermedad o entidad | Traumatología y ortopedia | Dentro de otra campaña (TR-01) |
| DE-04 | Urticaria crónica y prurito | Síndrome clínico | Dermatología | Dentro de otra campaña (AL-01) |
| DE-08 | Lepra | Enfermedad o entidad | Dermatología | Dentro de otra campaña (DE-01) |
| DE-09 | Hidroarsenicismo crónico regional endémico (HACRE) y dermatosis precancerosas | Grupo de enfermedades | Dermatología | Dentro de otra campaña (ON-10) |
| OF-07 | Neuroftalmología (neuritis óptica, edema de papila, diplopía) | Grupo de enfermedades | Oftalmología | Dentro de otra campaña (OF-05) |
| OF-10 | Celulitis orbitaria y patología de anexos | Urgencia o emergencia | Oftalmología | Dentro de otra campaña (OF-01) |
| OR-03 | Rinosinusitis y rinitis alérgica | Grupo de enfermedades | Otorrinolaringología | Dentro de otra campaña (PE-03) |
| OR-04 | Epistaxis | Urgencia o emergencia | Otorrinolaringología | Dentro de otra campaña (CV-01) |
| OR-05 | Hipoacusia (súbita, del adulto mayor y pesquisa neonatal) | Grupo de enfermedades | Otorrinolaringología | Dentro de otra campaña (PE-01) |
| GI-08 | Prolapso genital e incontinencia | Grupo de enfermedades | Ginecología | Dentro de otra campaña (GI-03) |
| GI-09 | Infertilidad: estudio inicial de la pareja | Situación clínica | Ginecología | Misión transversal |
| OB-09 | Isoinmunización Rh | Enfermedad o entidad | Obstetricia | Dentro de otra campaña (OB-01) |
| OB-10 | Hiperémesis gravídica | Síndrome clínico | Obstetricia | Dentro de otra campaña (OB-01) |
| OB-15 | Salud mental perinatal (depresión posparto, psicosis puerperal) | Grupo de enfermedades | Obstetricia | Dentro de otra campaña (SM-01) |
| PE-10 | Kawasaki y vasculitis de la infancia (Schönlein-Henoch) | Grupo de enfermedades | Pediatría | Dentro de otra campaña (RH-01) |
| PE-13 | Muerte súbita del lactante, BRUE y sueño seguro | Problema preventivo o de salud pública | Pediatría | Dentro de otra campaña (PE-01) |
| PE-14 | Enuresis, ITU recurrente y reflujo vesicoureteral | Grupo de enfermedades | Pediatría | Dentro de otra campaña (NU-03) |
| UR-06 | Trastornos por calor, frío y ahogamiento | Grupo de enfermedades | Urgencias y toxicología | Misión transversal |
| UR-08 | Reacciones extrapiramidales y síndromes por psicofármacos | Urgencia o emergencia | Urgencias y toxicología | Dentro de otra campaña (UR-02) |
| ML-03 | Consentimiento informado, secreto profesional y certificado de defunción | Situación clínica | Medicina legal | Misión transversal |
| TX-10 | Adenopatías y síndrome mononucleósico | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |
| TX-11 | Pérdida de peso involuntaria | Módulo de problema o diagnóstico diferencial | Transversal | Módulo integrador |

### D — Especializada (17)

| ID | Elemento | Tipo | Área | Arquitectura |
|---|---|---|---|---|
| RE-10 | Bronquiectasias, intersticiopatías y fibrosis quística | Grupo de enfermedades | Respiratorio | Dentro de otra campaña (RE-03) |
| NE-10 | Esclerosis múltiple y neuritis óptica | Enfermedad o entidad | Neurología | Dentro de otra campaña (NE-01) |
| NE-15 | Neurocisticercosis y parasitosis del sistema nervioso | Enfermedad o entidad | Neurología | Dentro de otra campaña (NE-03) |
| NE-16 | Trastornos neurológicos funcionales | Síndrome clínico | Neurología | Dentro de otra campaña (SM-01) |
| GA-13 | Hepatopatías metabólicas y autoinmunes (Wilson, hemocromatosis, hepatitis autoinmune, colangitis biliar) | Grupo de enfermedades | Gastroenterología y hepatología | Dentro de otra campaña (GA-07) |
| EN-10 | Hipogonadismo e insuficiencia ovárica | Grupo de enfermedades | Endocrino-metabólico | Dentro de otra campaña (GI-03) |
| HE-06 | Neoplasias mieloproliferativas y mielodisplasia | Grupo de enfermedades | Hematología | Dentro de otra campaña (ON-08) |
| ON-11 | Tumores del sistema nervioso, óseos y pediátricos (Wilms, neuroblastoma, osteosarcoma) | Grupo de enfermedades | Oncología | Dentro de otra campaña (ON-01) |
| ON-13 | Cáncer de laringe y de cabeza y cuello | Grupo de enfermedades | Otorrinolaringología | Dentro de otra campaña (ON-01) |
| IN-15 | Parasitosis y micosis regionales (leishmaniasis, paludismo importado, paracoccidioidomicosis) | Grupo de enfermedades | Infectología | Dentro de otra campaña (IN-08) |
| IN-16 | Fiebre tifoidea | Enfermedad o entidad | Infectología | Dentro de otra campaña (IN-02) |
| IN-19 | Infecciones emergentes y viajero (mpox, malaria, fiebres hemorrágicas) | Grupo de enfermedades | Infectología | Misión transversal |
| RH-08 | Fibromialgia | Síndrome clínico | Reumatología | Dentro de otra campaña (RH-04) |
| DE-07 | Dermatosis ampollares (pénfigo y penfigoide) | Grupo de enfermedades | Dermatología | Dentro de otra campaña (DE-01) |
| DE-10 | Pitiriasis rosada, vitiligo, alopecias y otras dermatosis | Grupo de enfermedades | Dermatología | Dentro de otra campaña (DE-01) |
| GI-10 | Ginecología infantojuvenil (vulvovaginitis prepuberal, liquen escleroso) | Grupo de enfermedades | Ginecología | Dentro de otra campaña (GI-03) |
| UR-07 | Electrocución y trauma por electricidad | Urgencia o emergencia | Urgencias y toxicología | Dentro de otra campaña (TR-02) |

## 2. Por especialidad

### Cardiovascular (12)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| CV-01 | Hipertensión arterial y riesgo cardiovascular global | A | Enfermedad o entidad | Media | Alta | Alta |
| CV-02 | Dislipemia | A | Enfermedad o entidad | Baja | Alta | Alta |
| CV-03 | Aterosclerosis | A | Trastorno fisiopatológico o bioquímico | Baja | Alta | Alta |
| CV-04 | Cardiopatía isquémica: síndrome coronario agudo y angina estable | A | Síndrome clínico | Alta | Alta | Alta |
| CV-05 | Insuficiencia cardíaca | A | Síndrome clínico | Alta | Alta | Alta |
| CV-06 | Fibrilación auricular y otras arritmias | B | Grupo de enfermedades | Alta | Alta | Media |
| CV-07 | Valvulopatías (estenosis aórtica, insuficiencia mitral, estenosis mitral) | B | Grupo de enfermedades | Media | Media | Media |
| CV-08 | Endocarditis infecciosa | B | Enfermedad o entidad | Alta | Media | Alta |
| CV-09 | Pericarditis y taponamiento cardíaco | B | Síndrome clínico | Alta | Media | Media |
| CV-10 | Enfermedad tromboembólica venosa (TVP y TEP) | A | Síndrome clínico | Alta | Alta | Alta |
| CV-11 | Enfermedad de la aorta (aneurisma y disección) | B | Grupo de enfermedades | Alta | Media | Media |
| CV-12 | Síncope | B | Síndrome clínico | Media | Media | Alta |

### Urgencias y toxicología (9)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| CV-13 | Paro cardiorrespiratorio y reanimación | A | Urgencia o emergencia | Alta | Alta | Media |
| UR-01 | Abordaje inicial del paciente crítico (ABCDE) | A | Situación clínica | Alta | Alta | Alta |
| UR-02 | Intoxicaciones medicamentosas (paracetamol, benzodiacepinas, tricíclicos, digoxina, litio, opioides) | A | Grupo de enfermedades | Alta | Alta | Alta |
| UR-03 | Intoxicaciones ambientales (monóxido de carbono, organofosforados, cáusticos, plantas) | A | Grupo de enfermedades | Alta | Alta | Alta |
| UR-04 | Intoxicación alcohólica aguda y abstinencia | A | Urgencia o emergencia | Alta | Alta | Alta |
| UR-05 | Envenenamiento por animales ponzoñosos (ofidismo, escorpionismo, latrodectismo, loxoscelismo) | B | Grupo de enfermedades | Alta | Regional | Media |
| UR-06 | Trastornos por calor, frío y ahogamiento | C | Grupo de enfermedades | Alta | Media | Media |
| UR-07 | Electrocución y trauma por electricidad | D | Urgencia o emergencia | Alta | Baja | Baja |
| UR-08 | Reacciones extrapiramidales y síndromes por psicofármacos | C | Urgencia o emergencia | Alta | Media | Media |

### Cirugía general y vascular (13)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| CV-14 | Enfermedad arterial periférica e isquemia aguda de miembro | B | Grupo de enfermedades | Alta | Media | Media |
| GA-12 | Patología anorrectal (hemorroides, fisura, absceso y fístula) | C | Grupo de enfermedades | Media | Alta | Baja |
| CI-01 | Apendicitis aguda (adulto, niño, embarazo, adulto mayor) | A | Enfermedad o entidad | Alta | Alta | Alta |
| CI-02 | Patología biliar (cólico, colecistitis, coledocolitiasis, colangitis) | A | Grupo de enfermedades | Alta | Alta | Alta |
| CI-03 | Obstrucción intestinal y hernias de la pared abdominal | A | Grupo de enfermedades | Alta | Alta | Alta |
| CI-04 | Peritonitis y abscesos intraabdominales | A | Síndrome clínico | Alta | Media | Alta |
| CI-05 | Diverticulitis | B | Enfermedad o entidad | Alta | Media | Media |
| CI-06 | Isquemia mesentérica | B | Urgencia o emergencia | Alta | Baja | Media |
| CI-07 | Heridas, infección del sitio quirúrgico y cuidado perioperatorio | B | Situación clínica | Media | Alta | Media |
| CI-08 | Quemaduras | A | Urgencia o emergencia | Alta | Media | Alta |
| CI-11 | Insuficiencia venosa crónica, várices y úlceras de miembros inferiores | C | Grupo de enfermedades | Baja | Alta | Media |
| CI-12 | Patología vascular periférica (módulo) | B | Módulo de problema o diagnóstico diferencial | Alta | Media | Alta |
| CI-13 | Nutrición clínica y paciente quirúrgico | C | Situación clínica | Baja | Media | Media |

### Pediatría (17)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| CV-15 | Cardiopatías congénitas | C | Grupo de enfermedades | Media | Media | Media |
| SM-08 | TDAH y trastornos del neurodesarrollo (TEA) | C | Grupo de enfermedades | Baja | Media | Media |
| NU-06 | Síndrome urémico hemolítico | A | Enfermedad o entidad | Alta | Alta | Alta |
| PE-01 | Control de salud, crecimiento y desarrollo del niño y el adolescente | A | Situación clínica | Baja | Alta | Alta |
| PE-02 | Diarrea aguda y deshidratación en el niño | A | Síndrome clínico | Alta | Alta | Alta |
| PE-03 | Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis) | A | Grupo de enfermedades | Alta | Alta | Alta |
| PE-04 | Fiebre sin foco en el lactante y niño pequeño | B | Síndrome clínico | Alta | Alta | Alta |
| PE-05 | Desnutrición, obesidad infantil y alimentación | A | Grupo de enfermedades | Media | Alta | Alta |
| PE-06 | Maltrato infantil y abuso sexual | A | Situación clínica | Alta | Alta | Alta |
| PE-07 | Urgencias pediátricas: dificultad respiratoria, shock y convulsiones | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| PE-08 | Lactancia materna y alimentación del lactante | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| PE-09 | Diabetes tipo 1 en la infancia | A | Enfermedad o entidad | Alta | Media | Alta |
| PE-10 | Kawasaki y vasculitis de la infancia (Schönlein-Henoch) | C | Grupo de enfermedades | Alta | Baja | Media |
| PE-11 | Patología quirúrgica pediátrica (estenosis pilórica, invaginación, criptorquidia, hernia inguinal) | B | Grupo de enfermedades | Alta | Media | Media |
| PE-12 | Salud del adolescente (consumos, sexualidad, salud mental) | B | Situación clínica | Media | Alta | Alta |
| PE-13 | Muerte súbita del lactante, BRUE y sueño seguro | C | Problema preventivo o de salud pública | Alta | Media | Media |
| PE-14 | Enuresis, ITU recurrente y reflujo vesicoureteral | C | Grupo de enfermedades | Baja | Media | Baja |

### Respiratorio (11)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| RE-01 | Neumonía adquirida en la comunidad (adulto y niño) | A | Enfermedad o entidad | Alta | Alta | Alta |
| RE-02 | Infecciones respiratorias agudas virales (influenza, COVID-19, VSR) | B | Grupo de enfermedades | Media | Alta | Media |
| RE-03 | Asma (niño y adulto) | A | Enfermedad o entidad | Alta | Alta | Alta |
| RE-04 | EPOC | A | Enfermedad o entidad | Media | Alta | Alta |
| RE-05 | Tromboembolismo de pulmón | A | Urgencia o emergencia | Alta | Media | Alta |
| RE-06 | Neumotórax | B | Urgencia o emergencia | Alta | Media | Media |
| RE-07 | Derrame pleural | B | Síndrome clínico | Media | Media | Alta |
| RE-08 | Insuficiencia respiratoria aguda e interpretación de gases | A | Trastorno fisiopatológico o bioquímico | Alta | Media | Alta |
| RE-10 | Bronquiectasias, intersticiopatías y fibrosis quística | D | Grupo de enfermedades | Baja | Baja | Baja |
| RE-11 | Apnea obstructiva del sueño | C | Enfermedad o entidad | Baja | Media | Media |
| RE-12 | Tos crónica (módulo) | C | Módulo de problema o diagnóstico diferencial | Baja | Alta | Alta |

### Oncología (14)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| RE-09 | Cáncer de pulmón y nódulo pulmonar | A | Grupo de enfermedades | Baja | Alta | Media |
| CI-10 | Patología mamaria benigna y cáncer de mama | A | Grupo de enfermedades | Baja | Alta | Alta |
| CI-14 | Cuidados paliativos y dolor oncológico | B | Situación clínica | Baja | Alta | Alta |
| ON-01 | Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas) | A | Grupo de enfermedades | Baja | Alta | Alta |
| ON-02 | Cánceres de la mujer: cervicouterino (VPH) y de mama | A | Grupo de enfermedades | Baja | Alta | Alta |
| ON-03 | Cáncer colorrectal | A | Enfermedad o entidad | Media | Alta | Alta |
| ON-04 | Cáncer gástrico y de esófago | B | Grupo de enfermedades | Media | Media | Media |
| ON-05 | Cáncer de próstata | A | Enfermedad o entidad | Media | Alta | Media |
| ON-06 | Cáncer de páncreas, hígado y vía biliar | C | Grupo de enfermedades | Baja | Media | Media |
| ON-07 | Cáncer renal, vesical y testicular | C | Grupo de enfermedades | Baja | Media | Baja |
| ON-08 | Hemato-oncología: leucemias, linfomas y mieloma | B | Grupo de enfermedades | Alta | Media | Media |
| ON-09 | Cáncer de endometrio y de ovario | B | Grupo de enfermedades | Baja | Media | Media |
| ON-11 | Tumores del sistema nervioso, óseos y pediátricos (Wilms, neuroblastoma, osteosarcoma) | D | Grupo de enfermedades | Media | Baja | Baja |
| ON-12 | Urgencias oncológicas (neutropenia febril, compresión medular, hipercalcemia, lisis tumoral, vena cava superior) | B | Urgencia o emergencia | Alta | Media | Alta |

### Neurología (16)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| NE-01 | Accidente cerebrovascular (isquémico, hemorrágico, AIT) | A | Síndrome clínico | Alta | Alta | Alta |
| NE-02 | Hemorragia subaracnoidea | B | Urgencia o emergencia | Alta | Media | Media |
| NE-03 | Epilepsia y crisis convulsivas (incluye status y convulsión febril) | A | Síndrome clínico | Alta | Media | Alta |
| NE-04 | Cefaleas (migraña, tensional, en racimos, signos de alarma) | B | Módulo de problema o diagnóstico diferencial | Media | Alta | Alta |
| NE-05 | Meningitis y encefalitis (adulto, niño y neonato) | A | Grupo de enfermedades | Alta | Media | Alta |
| NE-06 | Delirium y síndrome confusional | A | Síndrome clínico | Alta | Alta | Alta |
| NE-07 | Demencias (Alzheimer, vascular, cuerpos de Lewy, frontotemporal) | B | Grupo de enfermedades | Baja | Alta | Media |
| NE-08 | Enfermedad de Parkinson y trastornos del movimiento | C | Enfermedad o entidad | Baja | Media | Media |
| NE-09 | Neuropatías periféricas y enfermedad neuromuscular (Guillain-Barré, miastenia, polineuropatía) | C | Grupo de enfermedades | Media | Baja | Media |
| NE-10 | Esclerosis múltiple y neuritis óptica | D | Enfermedad o entidad | Baja | Baja | Baja |
| NE-11 | Compresión medular y síndrome de cola de caballo | B | Urgencia o emergencia | Alta | Baja | Media |
| NE-13 | Parálisis facial periférica y neuralgias (Bell, trigémino, posherpética) | C | Grupo de enfermedades | Media | Alta | Media |
| NE-14 | Otras urgencias neurológicas (trombosis venosa cerebral, encefalopatía posterior reversible, Wernicke) | C | Grupo de enfermedades | Alta | Baja | Media |
| NE-15 | Neurocisticercosis y parasitosis del sistema nervioso | D | Enfermedad o entidad | Media | Regional | Media |
| NE-16 | Trastornos neurológicos funcionales | D | Síndrome clínico | Media | Media | Baja |
| TR-07 | Traumatismo craneoencefálico (incluye hematomas epidural y subdural) | A | Urgencia o emergencia | Alta | Alta | Alta |

### Otorrinolaringología (8)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| NE-12 | Vértigo y mareo (VPPB, neuritis vestibular, vértigo central) | C | Módulo de problema o diagnóstico diferencial | Media | Media | Media |
| ON-13 | Cáncer de laringe y de cabeza y cuello | D | Grupo de enfermedades | Baja | Baja | Baja |
| OR-01 | Otitis media aguda, otitis externa y mastoiditis | B | Grupo de enfermedades | Media | Alta | Media |
| OR-02 | Faringoamigdalitis y absceso periamigdalino | A | Grupo de enfermedades | Media | Alta | Alta |
| OR-03 | Rinosinusitis y rinitis alérgica | C | Grupo de enfermedades | Baja | Alta | Media |
| OR-04 | Epistaxis | C | Urgencia o emergencia | Alta | Media | Baja |
| OR-05 | Hipoacusia (súbita, del adulto mayor y pesquisa neonatal) | C | Grupo de enfermedades | Media | Media | Media |
| OR-06 | Cuerpo extraño en vía aérea y laringitis (crup, epiglotitis) | A | Urgencia o emergencia | Alta | Alta | Media |

### Gastroenterología y hepatología (12)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| GA-13 | Hepatopatías metabólicas y autoinmunes (Wilson, hemocromatosis, hepatitis autoinmune, colangitis biliar) | D | Grupo de enfermedades | Baja | Baja | Media |
| GA-01 | Enfermedad por reflujo gastroesofágico, dispepsia y trastornos esofágicos (acalasia, esofagitis eosinofílica) | B | Síndrome clínico | Baja | Alta | Media |
| GA-02 | Úlcera péptica y Helicobacter pylori | A | Enfermedad o entidad | Alta | Alta | Alta |
| GA-03 | Hemorragia digestiva alta y baja | A | Urgencia o emergencia | Alta | Alta | Alta |
| GA-04 | Diarrea aguda en adultos y parasitosis intestinales | B | Grupo de enfermedades | Media | Alta | Media |
| GA-05 | Hígado graso asociado a disfunción metabólica | B | Enfermedad o entidad | Baja | Alta | Alta |
| GA-06 | Hepatitis virales (A, B, C) y hepatitis tóxicas | A | Grupo de enfermedades | Media | Alta | Alta |
| GA-07 | Cirrosis e hipertensión portal (incluye hepatopatía alcohólica) | A | Enfermedad o entidad | Alta | Alta | Alta |
| GA-08 | Pancreatitis aguda y crónica | A | Enfermedad o entidad | Alta | Alta | Alta |
| GA-09 | Enfermedad celíaca, diarrea crónica y malabsorción | B | Enfermedad o entidad | Baja | Alta | Media |
| GA-10 | Enfermedad inflamatoria intestinal | C | Grupo de enfermedades | Media | Media | Media |
| GA-11 | Síndrome de intestino irritable y constipación | C | Síndrome clínico | Baja | Alta | Baja |

### Infectología (21)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| IN-20 | Botulismo (alimentario y del lactante) | C | Enfermedad o entidad | Alta | Media | Media |
| CI-09 | Hidatidosis (quiste hidatídico) | B | Enfermedad o entidad | Baja | Regional | Alta |
| IN-01 | Sepsis y shock séptico | A | Síndrome clínico | Alta | Alta | Alta |
| IN-02 | Síndrome febril y fiebre de origen desconocido | A | Módulo de problema o diagnóstico diferencial | Media | Alta | Alta |
| IN-03 | Tuberculosis | A | Enfermedad o entidad | Media | Alta | Alta |
| IN-04 | Infección por VIH y sida | A | Enfermedad o entidad | Media | Alta | Alta |
| IN-05 | Infecciones de transmisión sexual (sífilis, gonococo, clamidia, herpes genital, VPH, tricomonas) | A | Grupo de enfermedades | Baja | Alta | Alta |
| IN-06 | Dengue y otras arbovirosis (zika, chikungunya, fiebre amarilla) | A | Grupo de enfermedades | Alta | Alta | Alta |
| IN-07 | Enfermedad de Chagas (aguda, crónica y congénita) | A | Enfermedad o entidad | Media | Alta | Alta |
| IN-08 | Zoonosis y enfermedades regionales (hantavirus, leptospirosis, brucelosis, triquinosis, psitacosis) | B | Grupo de enfermedades | Alta | Regional | Alta |
| IN-09 | Infecciones de piel y partes blandas (impétigo, erisipela, celulitis, abscesos, fascitis necrotizante) | A | Grupo de enfermedades | Alta | Alta | Alta |
| IN-10 | Infecciones osteoarticulares (osteomielitis y artritis séptica) | B | Grupo de enfermedades | Alta | Media | Media |
| IN-11 | Tétanos, rabia y heridas por mordedura | A | Grupo de enfermedades | Alta | Media | Alta |
| IN-12 | Infecciones asociadas al cuidado de la salud y uso racional de antimicrobianos | B | Grupo de enfermedades | Media | Alta | Alta |
| IN-13 | Exantemas infecciosos de la infancia y enfermedades inmunoprevenibles (sarampión, rubéola, varicela, escarlatina, parotiditis, coqueluche) | A | Grupo de enfermedades | Media | Alta | Alta |
| IN-14 | Toxoplasmosis y otras infecciones de transmisión vertical (TORCH, estreptococo B, CMV) | B | Grupo de enfermedades | Media | Media | Alta |
| IN-15 | Parasitosis y micosis regionales (leishmaniasis, paludismo importado, paracoccidioidomicosis) | D | Grupo de enfermedades | Media | Regional | Media |
| IN-16 | Fiebre tifoidea | D | Enfermedad o entidad | Media | Baja | Baja |
| IN-17 | Mononucleosis y síndrome mononucleósico | C | Síndrome clínico | Baja | Media | Media |
| IN-18 | Herpes simple y herpes zóster | B | Grupo de enfermedades | Baja | Alta | Media |
| IN-19 | Infecciones emergentes y viajero (mpox, malaria, fiebres hemorrágicas) | D | Grupo de enfermedades | Media | Baja | Baja |

### Salud mental (7)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| SM-01 | Depresión | A | Enfermedad o entidad | Media | Alta | Alta |
| SM-02 | Trastornos de ansiedad y pánico | B | Grupo de enfermedades | Media | Alta | Media |
| SM-03 | Conducta suicida e intento de suicidio | A | Urgencia o emergencia | Alta | Alta | Media |
| SM-04 | Trastornos mentales graves: bipolaridad, esquizofrenia y trastornos de la personalidad | C | Grupo de enfermedades | Media | Media | Media |
| SM-05 | Consumo problemático de alcohol y otras sustancias | A | Grupo de enfermedades | Alta | Alta | Alta |
| SM-06 | Trastornos de la conducta alimentaria | C | Grupo de enfermedades | Media | Media | Media |
| SM-07 | Insomnio y uso racional de hipnóticos | C | Enfermedad o entidad | Baja | Alta | Baja |

### Endocrino-metabólico (10)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| EN-01 | Diabetes mellitus (tipo 1, tipo 2, gestacional y otras) | A | Enfermedad o entidad | Alta | Alta | Alta |
| EN-02 | Complicaciones agudas de la diabetes (cetoacidosis, estado hiperosmolar, hipoglucemia) | A | Urgencia o emergencia | Alta | Alta | Alta |
| EN-03 | Obesidad y síndrome metabólico | A | Enfermedad o entidad | Baja | Alta | Alta |
| EN-04 | Hipotiroidismo e hipertiroidismo | A | Grupo de enfermedades | Media | Alta | Alta |
| EN-05 | Nódulo tiroideo y cáncer de tiroides | B | Grupo de enfermedades | Baja | Media | Media |
| EN-06 | Patología suprarrenal (insuficiencia, Cushing, hiperaldosteronismo, feocromocitoma, incidentaloma) | B | Grupo de enfermedades | Alta | Baja | Alta |
| EN-07 | Hipófisis (prolactinoma, acromegalia, diabetes insípida, SIADH, Sheehan) | C | Grupo de enfermedades | Media | Baja | Media |
| EN-08 | Calcio y paratiroides (hiperparatiroidismo, hipocalcemia) | C | Trastorno fisiopatológico o bioquímico | Media | Baja | Media |
| EN-09 | Osteoporosis | A | Enfermedad o entidad | Baja | Alta | Alta |
| EN-10 | Hipogonadismo e insuficiencia ovárica | D | Grupo de enfermedades | Baja | Baja | Baja |

### Nefrourología (8)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| NU-01 | Lesión renal aguda | A | Síndrome clínico | Alta | Alta | Alta |
| NU-02 | Enfermedad renal crónica | A | Enfermedad o entidad | Media | Alta | Alta |
| NU-03 | Infección urinaria (cistitis, pielonefritis, en embarazo, asociada a sonda, en niños) | A | Grupo de enfermedades | Media | Alta | Alta |
| NU-04 | Litiasis urinaria y cólico renal | B | Enfermedad o entidad | Alta | Alta | Media |
| NU-05 | Síndrome nefrótico y síndrome nefrítico (incluye glomerulonefritis postestreptocócica) | B | Síndrome clínico | Media | Media | Alta |
| NU-07 | Hiperplasia prostática benigna y retención urinaria | B | Enfermedad o entidad | Media | Alta | Media |
| NU-08 | Escroto agudo (torsión testicular, epididimitis) y varicocele | B | Urgencia o emergencia | Alta | Media | Media |
| NU-09 | Incontinencia urinaria | C | Síndrome clínico | Baja | Alta | Baja |

### Hematología (7)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| HE-01 | Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia) | A | Síndrome clínico | Media | Alta | Alta |
| HE-02 | Leucemias | B | Grupo de enfermedades | Alta | Media | Media |
| HE-03 | Púrpuras y trastornos plaquetarios (PTI, PTT, SUH) | B | Grupo de enfermedades | Alta | Media | Media |
| HE-04 | Trastornos de la coagulación (hemofilia, von Willebrand, CID, anticoagulación) | B | Grupo de enfermedades | Alta | Media | Alta |
| HE-05 | Linfomas y mieloma | B | Grupo de enfermedades | Media | Media | Media |
| HE-06 | Neoplasias mieloproliferativas y mielodisplasia | D | Grupo de enfermedades | Baja | Baja | Baja |
| HE-07 | Transfusión de hemoderivados y reacciones transfusionales | C | Situación clínica | Alta | Media | Media |

### Dermatología (11)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| ON-10 | Cáncer de piel (basocelular, espinocelular, melanoma) | A | Grupo de enfermedades | Baja | Alta | Media |
| DE-01 | Lesiones elementales y dermatosis frecuentes (campaña de piel) | A | Grupo de enfermedades | Baja | Alta | Alta |
| DE-02 | Psoriasis | B | Enfermedad o entidad | Baja | Alta | Media |
| DE-03 | Dermatitis (atópica, de contacto, seborreica, del pañal) | A | Grupo de enfermedades | Baja | Alta | Media |
| DE-04 | Urticaria crónica y prurito | C | Síndrome clínico | Baja | Alta | Media |
| DE-05 | Micosis superficiales, escabiosis y pediculosis | A | Grupo de enfermedades | Baja | Alta | Media |
| DE-06 | Acné y rosácea | B | Grupo de enfermedades | Baja | Alta | Baja |
| DE-07 | Dermatosis ampollares (pénfigo y penfigoide) | D | Grupo de enfermedades | Media | Baja | Baja |
| DE-08 | Lepra | C | Enfermedad o entidad | Baja | Regional | Media |
| DE-09 | Hidroarsenicismo crónico regional endémico (HACRE) y dermatosis precancerosas | C | Grupo de enfermedades | Baja | Regional | Alta |
| DE-10 | Pitiriasis rosada, vitiligo, alopecias y otras dermatosis | D | Grupo de enfermedades | Baja | Media | Baja |

### Reumatología (9)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| RH-01 | Artritis reumatoidea | A | Enfermedad o entidad | Baja | Alta | Alta |
| RH-02 | Lupus eritematoso sistémico y conectivopatías (esclerodermia, Sjögren, dermatomiositis) | B | Grupo de enfermedades | Media | Media | Alta |
| RH-03 | Gota y artropatía por cristales | B | Enfermedad o entidad | Media | Alta | Media |
| RH-04 | Monoartritis y poliartritis (módulo de dolor articular) | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| RH-05 | Espondiloartritis (espondilitis anquilosante, artritis psoriásica, reactiva) | C | Grupo de enfermedades | Baja | Media | Media |
| RH-06 | Artrosis | A | Enfermedad o entidad | Baja | Alta | Media |
| RH-07 | Polimialgia reumática, arteritis temporal y vasculitis | C | Grupo de enfermedades | Alta | Baja | Media |
| RH-08 | Fibromialgia | D | Síndrome clínico | Baja | Media | Baja |
| RH-09 | Fiebre reumática | C | Enfermedad o entidad | Media | Baja | Media |

### Alergia e inmunología (2)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| AL-01 | Anafilaxia, urticaria y angioedema | A | Urgencia o emergencia | Alta | Alta | Alta |
| AL-02 | Reacciones adversas graves a fármacos (Stevens-Johnson, NET, DRESS) | B | Urgencia o emergencia | Alta | Media | Media |

### Traumatología y ortopedia (8)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| TR-01 | Fracturas y luxaciones: principios y lesiones frecuentes | A | Grupo de enfermedades | Alta | Alta | Alta |
| TR-02 | Politraumatismo (ABCDE), trauma de tórax y abdomen | A | Urgencia o emergencia | Alta | Alta | Alta |
| TR-03 | Fractura de cadera en el adulto mayor | A | Enfermedad o entidad | Alta | Alta | Alta |
| TR-04 | Fracturas expuestas y síndrome compartimental | A | Urgencia o emergencia | Alta | Media | Media |
| TR-05 | Ortopedia infantil (displasia de cadera, epifisiólisis, Perthes, fracturas en niños, pronación dolorosa) | B | Grupo de enfermedades | Media | Media | Media |
| TR-06 | Lumbalgia, ciática y patología de columna | A | Síndrome clínico | Media | Alta | Alta |
| TR-08 | Lesiones deportivas de rodilla y hombro (LCA, menisco, manguito rotador) | C | Grupo de enfermedades | Baja | Media | Baja |
| TR-09 | Síndromes de atrapamiento (túnel carpiano) | C | Enfermedad o entidad | Baja | Media | Media |

### Oftalmología (10)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| OF-01 | Ojo rojo (conjuntivitis, queratitis, uveítis, glaucoma agudo, trauma) | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| OF-02 | Conjuntivitis y queratitis | B | Grupo de enfermedades | Media | Alta | Media |
| OF-03 | Glaucoma (crónico de ángulo abierto y agudo de ángulo cerrado) | A | Grupo de enfermedades | Alta | Alta | Media |
| OF-04 | Retinopatías (diabética, hipertensiva, desprendimiento, oclusiones vasculares, DMAE) | A | Grupo de enfermedades | Alta | Alta | Alta |
| OF-05 | Pérdida aguda de la visión (módulo) | B | Módulo de problema o diagnóstico diferencial | Alta | Media | Alta |
| OF-06 | Cataratas | B | Enfermedad o entidad | Baja | Alta | Baja |
| OF-07 | Neuroftalmología (neuritis óptica, edema de papila, diplopía) | C | Grupo de enfermedades | Media | Baja | Media |
| OF-08 | Traumatismos oculares y quemaduras químicas | B | Urgencia o emergencia | Alta | Media | Media |
| OF-09 | Estrabismo, ambliopía y defectos de refracción | B | Grupo de enfermedades | Baja | Alta | Media |
| OF-10 | Celulitis orbitaria y patología de anexos | C | Urgencia o emergencia | Alta | Baja | Media |

### Ginecología (10)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| GI-01 | Anticoncepción y planificación familiar | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| GI-02 | Vulvovaginitis y enfermedad inflamatoria pélvica | A | Grupo de enfermedades | Media | Alta | Media |
| GI-03 | Sangrado uterino anormal | A | Síndrome clínico | Media | Alta | Alta |
| GI-04 | Miomatosis, endometriosis y quistes de ovario | B | Grupo de enfermedades | Media | Alta | Media |
| GI-05 | Abdomen agudo ginecológico (torsión anexial, quiste roto, embarazo ectópico) | A | Urgencia o emergencia | Alta | Alta | Alta |
| GI-06 | Amenorrea y síndrome de ovario poliquístico | B | Grupo de enfermedades | Baja | Alta | Alta |
| GI-07 | Climaterio y menopausia | A | Situación clínica | Baja | Alta | Alta |
| GI-08 | Prolapso genital e incontinencia | C | Grupo de enfermedades | Baja | Media | Baja |
| GI-09 | Infertilidad: estudio inicial de la pareja | C | Situación clínica | Baja | Media | Media |
| GI-10 | Ginecología infantojuvenil (vulvovaginitis prepuberal, liquen escleroso) | D | Grupo de enfermedades | Baja | Media | Baja |

### Obstetricia (15)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| OB-01 | Embarazo normal y control prenatal | A | Situación clínica | Baja | Alta | Alta |
| OB-02 | Hemorragias de la primera mitad (aborto, embarazo ectópico, mola) | A | Grupo de enfermedades | Alta | Alta | Alta |
| OB-03 | Parto normal, puerperio y lactancia | A | Situación clínica | Media | Alta | Alta |
| OB-04 | Estados hipertensivos del embarazo (preeclampsia, eclampsia, HELLP) | A | Síndrome clínico | Alta | Alta | Alta |
| OB-05 | Amenaza de parto pretérmino y rotura prematura de membranas | A | Síndrome clínico | Alta | Alta | Alta |
| OB-06 | Diabetes gestacional y pregestacional | A | Enfermedad o entidad | Media | Alta | Alta |
| OB-07 | Restricción del crecimiento fetal, oligoamnios y bienestar fetal | B | Grupo de enfermedades | Media | Media | Media |
| OB-08 | Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU) | A | Grupo de enfermedades | Media | Alta | Alta |
| OB-09 | Isoinmunización Rh | C | Enfermedad o entidad | Media | Media | Media |
| OB-10 | Hiperémesis gravídica | C | Síndrome clínico | Media | Media | Baja |
| OB-11 | Hemorragias obstétricas (módulo): primera mitad, segunda mitad y posparto | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| OB-12 | Hemorragia posparto | A | Urgencia o emergencia | Alta | Alta | Alta |
| OB-13 | Placenta previa, desprendimiento y acretismo | A | Grupo de enfermedades | Alta | Media | Media |
| OB-14 | Infección puerperal y mastitis | B | Grupo de enfermedades | Alta | Media | Media |
| OB-15 | Salud mental perinatal (depresión posparto, psicosis puerperal) | C | Grupo de enfermedades | Alta | Media | Media |

### Neonatología (7)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| NN-01 | Recién nacido normal y adaptación neonatal (incluye reanimación) | A | Situación clínica | Alta | Alta | Alta |
| NN-02 | Prematurez y síndrome de dificultad respiratoria | A | Síndrome clínico | Alta | Alta | Alta |
| NN-03 | Sepsis neonatal y conjuntivitis neonatal | A | Urgencia o emergencia | Alta | Alta | Alta |
| NN-04 | Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera) | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| NN-05 | Sífilis y Chagas congénitos | A | Enfermedad o entidad | Media | Alta | Alta |
| NN-06 | Ictericia neonatal | A | Síndrome clínico | Alta | Alta | Alta |
| NN-07 | Hipoglucemia neonatal y asfixia perinatal | B | Urgencia o emergencia | Alta | Media | Media |

### Geriatría (1)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| GE-01 | Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia) | A | Situación clínica | Media | Alta | Alta |

### Salud comunitaria y prevención (11)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| SC-01 | Determinantes de la salud, APS y sistema de salud argentino | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-02 | Tamizajes en el adulto (cáncer de cuello, mama, colon; HTA, diabetes, dislipemia) | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-03 | Calendario nacional de vacunación e inmunoprevenibles | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-04 | Salud sexual y reproductiva, embarazo adolescente | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-05 | Tabaquismo | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-06 | Alimentación saludable, sedentarismo y enfermedades crónicas no transmisibles | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-07 | Salud ambiental (agua segura, HACRE, residuos, monóxido) | B | Problema preventivo o de salud pública | Baja | Regional | Alta |
| SC-08 | Vigilancia epidemiológica, notificación obligatoria y brotes | A | Problema preventivo o de salud pública | Media | Alta | Alta |
| SC-09 | Epidemiología clínica y lectura crítica (sensibilidad, especificidad, NNT, sesgos) | A | Problema preventivo o de salud pública | Baja | Alta | Alta |
| SC-10 | Lesiones por siniestros viales y prevención de lesiones | B | Problema preventivo o de salud pública | Alta | Alta | Media |
| SC-11 | Uso racional de medicamentos y farmacovigilancia | A | Problema preventivo o de salud pública | Baja | Alta | Alta |

### Medicina legal (3)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| ML-01 | Violencia de género, violencia sexual y maltrato (abordaje y obligaciones legales) | A | Situación clínica | Alta | Alta | Alta |
| ML-02 | Interrupción voluntaria y legal del embarazo | B | Situación clínica | Media | Alta | Media |
| ML-03 | Consentimiento informado, secreto profesional y certificado de defunción | C | Situación clínica | Baja | Alta | Media |

### Transversal (14)

| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |
|---|---|---|---|---|---|---|
| TX-01 | Dolor torácico | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| TX-02 | Disnea | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| TX-03 | Abdomen agudo | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| TX-04 | Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico) | A | Trastorno fisiopatológico o bioquímico | Alta | Alta | Alta |
| TX-05 | Alteración del sensorio y coma | A | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| TX-06 | Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases) | A | Trastorno fisiopatológico o bioquímico | Alta | Alta | Alta |
| TX-07 | Hemorragias (abordaje y transfusión) | B | Módulo de problema o diagnóstico diferencial | Alta | Alta | Alta |
| TX-08 | Edema (cardíaco, renal, hepático, venoso, linfático) | B | Módulo de problema o diagnóstico diferencial | Media | Alta | Alta |
| TX-09 | Síndrome ictérico | B | Módulo de problema o diagnóstico diferencial | Media | Alta | Alta |
| TX-10 | Adenopatías y síndrome mononucleósico | C | Módulo de problema o diagnóstico diferencial | Baja | Media | Alta |
| TX-11 | Pérdida de peso involuntaria | C | Módulo de problema o diagnóstico diferencial | Baja | Media | Alta |
| TX-12 | Interpretación de laboratorio, ECG e imágenes básicas | A | Situación clínica | Media | Alta | Alta |
| TX-13 | Farmacología por grupos (mecanismos, efectos adversos, interacciones) | A | Situación clínica | Baja | Alta | Alta |
| TX-14 | Anatomía aplicada | A | Situación clínica | Baja | Alta | Alta |

## 3. Por tipo de contenido

### Enfermedad o entidad (47)

CV-01 Hipertensión arterial y riesgo cardiovascular global, CV-02 Dislipemia, CV-08 Endocarditis infecciosa, RE-01 Neumonía adquirida en la comunidad (adulto y niño), RE-03 Asma (niño y adulto), RE-04 EPOC, RE-11 Apnea obstructiva del sueño, NE-08 Enfermedad de Parkinson y trastornos del movimiento, NE-10 Esclerosis múltiple y neuritis óptica, NE-15 Neurocisticercosis y parasitosis del sistema nervioso, IN-20 Botulismo (alimentario y del lactante), SM-01 Depresión, SM-07 Insomnio y uso racional de hipnóticos, EN-01 Diabetes mellitus (tipo 1, tipo 2, gestacional y otras), EN-03 Obesidad y síndrome metabólico, EN-09 Osteoporosis, NU-02 Enfermedad renal crónica, NU-04 Litiasis urinaria y cólico renal, NU-06 Síndrome urémico hemolítico, NU-07 Hiperplasia prostática benigna y retención urinaria, GA-02 Úlcera péptica y Helicobacter pylori, GA-05 Hígado graso asociado a disfunción metabólica, GA-07 Cirrosis e hipertensión portal (incluye hepatopatía alcohólica), GA-08 Pancreatitis aguda y crónica, GA-09 Enfermedad celíaca, diarrea crónica y malabsorción, CI-01 Apendicitis aguda (adulto, niño, embarazo, adulto mayor), CI-05 Diverticulitis, CI-09 Hidatidosis (quiste hidatídico), ON-03 Cáncer colorrectal, ON-05 Cáncer de próstata, IN-03 Tuberculosis, IN-04 Infección por VIH y sida, IN-07 Enfermedad de Chagas (aguda, crónica y congénita), IN-16 Fiebre tifoidea, RH-01 Artritis reumatoidea, RH-03 Gota y artropatía por cristales, RH-06 Artrosis, RH-09 Fiebre reumática, TR-03 Fractura de cadera en el adulto mayor, TR-09 Síndromes de atrapamiento (túnel carpiano), DE-02 Psoriasis, DE-08 Lepra, OF-06 Cataratas, OB-06 Diabetes gestacional y pregestacional, OB-09 Isoinmunización Rh, PE-09 Diabetes tipo 1 en la infancia, NN-05 Sífilis y Chagas congénitos

### Grupo de enfermedades (102)

CV-06 Fibrilación auricular y otras arritmias, CV-07 Valvulopatías (estenosis aórtica, insuficiencia mitral, estenosis mitral), CV-11 Enfermedad de la aorta (aneurisma y disección), CV-14 Enfermedad arterial periférica e isquemia aguda de miembro, CV-15 Cardiopatías congénitas, RE-02 Infecciones respiratorias agudas virales (influenza, COVID-19, VSR), RE-09 Cáncer de pulmón y nódulo pulmonar, RE-10 Bronquiectasias, intersticiopatías y fibrosis quística, NE-05 Meningitis y encefalitis (adulto, niño y neonato), NE-07 Demencias (Alzheimer, vascular, cuerpos de Lewy, frontotemporal), NE-09 Neuropatías periféricas y enfermedad neuromuscular (Guillain-Barré, miastenia, polineuropatía), NE-13 Parálisis facial periférica y neuralgias (Bell, trigémino, posherpética), NE-14 Otras urgencias neurológicas (trombosis venosa cerebral, encefalopatía posterior reversible, Wernicke), GA-13 Hepatopatías metabólicas y autoinmunes (Wilson, hemocromatosis, hepatitis autoinmune, colangitis biliar), SM-02 Trastornos de ansiedad y pánico, SM-04 Trastornos mentales graves: bipolaridad, esquizofrenia y trastornos de la personalidad, SM-05 Consumo problemático de alcohol y otras sustancias, SM-06 Trastornos de la conducta alimentaria, SM-08 TDAH y trastornos del neurodesarrollo (TEA), EN-04 Hipotiroidismo e hipertiroidismo, EN-05 Nódulo tiroideo y cáncer de tiroides, EN-06 Patología suprarrenal (insuficiencia, Cushing, hiperaldosteronismo, feocromocitoma, incidentaloma), EN-07 Hipófisis (prolactinoma, acromegalia, diabetes insípida, SIADH, Sheehan), EN-10 Hipogonadismo e insuficiencia ovárica, NU-03 Infección urinaria (cistitis, pielonefritis, en embarazo, asociada a sonda, en niños), GA-04 Diarrea aguda en adultos y parasitosis intestinales, GA-06 Hepatitis virales (A, B, C) y hepatitis tóxicas, GA-10 Enfermedad inflamatoria intestinal, GA-12 Patología anorrectal (hemorroides, fisura, absceso y fístula), CI-02 Patología biliar (cólico, colecistitis, coledocolitiasis, colangitis), CI-03 Obstrucción intestinal y hernias de la pared abdominal, CI-10 Patología mamaria benigna y cáncer de mama, CI-11 Insuficiencia venosa crónica, várices y úlceras de miembros inferiores, HE-02 Leucemias, HE-03 Púrpuras y trastornos plaquetarios (PTI, PTT, SUH), HE-04 Trastornos de la coagulación (hemofilia, von Willebrand, CID, anticoagulación), HE-05 Linfomas y mieloma, HE-06 Neoplasias mieloproliferativas y mielodisplasia, ON-01 Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas), ON-02 Cánceres de la mujer: cervicouterino (VPH) y de mama, ON-04 Cáncer gástrico y de esófago, ON-06 Cáncer de páncreas, hígado y vía biliar, ON-07 Cáncer renal, vesical y testicular, ON-08 Hemato-oncología: leucemias, linfomas y mieloma, ON-09 Cáncer de endometrio y de ovario, ON-10 Cáncer de piel (basocelular, espinocelular, melanoma), ON-11 Tumores del sistema nervioso, óseos y pediátricos (Wilms, neuroblastoma, osteosarcoma), ON-13 Cáncer de laringe y de cabeza y cuello, IN-05 Infecciones de transmisión sexual (sífilis, gonococo, clamidia, herpes genital, VPH, tricomonas), IN-06 Dengue y otras arbovirosis (zika, chikungunya, fiebre amarilla), IN-08 Zoonosis y enfermedades regionales (hantavirus, leptospirosis, brucelosis, triquinosis, psitacosis), IN-09 Infecciones de piel y partes blandas (impétigo, erisipela, celulitis, abscesos, fascitis necrotizante), IN-10 Infecciones osteoarticulares (osteomielitis y artritis séptica), IN-11 Tétanos, rabia y heridas por mordedura, IN-12 Infecciones asociadas al cuidado de la salud y uso racional de antimicrobianos, IN-13 Exantemas infecciosos de la infancia y enfermedades inmunoprevenibles (sarampión, rubéola, varicela, escarlatina, parotiditis, coqueluche), IN-14 Toxoplasmosis y otras infecciones de transmisión vertical (TORCH, estreptococo B, CMV), IN-15 Parasitosis y micosis regionales (leishmaniasis, paludismo importado, paracoccidioidomicosis), IN-18 Herpes simple y herpes zóster, IN-19 Infecciones emergentes y viajero (mpox, malaria, fiebres hemorrágicas), RH-02 Lupus eritematoso sistémico y conectivopatías (esclerodermia, Sjögren, dermatomiositis), RH-05 Espondiloartritis (espondilitis anquilosante, artritis psoriásica, reactiva), RH-07 Polimialgia reumática, arteritis temporal y vasculitis, TR-01 Fracturas y luxaciones: principios y lesiones frecuentes, TR-05 Ortopedia infantil (displasia de cadera, epifisiólisis, Perthes, fracturas en niños, pronación dolorosa), TR-08 Lesiones deportivas de rodilla y hombro (LCA, menisco, manguito rotador), DE-01 Lesiones elementales y dermatosis frecuentes (campaña de piel), DE-03 Dermatitis (atópica, de contacto, seborreica, del pañal), DE-05 Micosis superficiales, escabiosis y pediculosis, DE-06 Acné y rosácea, DE-07 Dermatosis ampollares (pénfigo y penfigoide), DE-09 Hidroarsenicismo crónico regional endémico (HACRE) y dermatosis precancerosas, DE-10 Pitiriasis rosada, vitiligo, alopecias y otras dermatosis, OF-02 Conjuntivitis y queratitis, OF-03 Glaucoma (crónico de ángulo abierto y agudo de ángulo cerrado), OF-04 Retinopatías (diabética, hipertensiva, desprendimiento, oclusiones vasculares, DMAE), OF-07 Neuroftalmología (neuritis óptica, edema de papila, diplopía), OF-09 Estrabismo, ambliopía y defectos de refracción, OR-01 Otitis media aguda, otitis externa y mastoiditis, OR-02 Faringoamigdalitis y absceso periamigdalino, OR-03 Rinosinusitis y rinitis alérgica, OR-05 Hipoacusia (súbita, del adulto mayor y pesquisa neonatal), GI-02 Vulvovaginitis y enfermedad inflamatoria pélvica, GI-04 Miomatosis, endometriosis y quistes de ovario, GI-06 Amenorrea y síndrome de ovario poliquístico, GI-08 Prolapso genital e incontinencia, GI-10 Ginecología infantojuvenil (vulvovaginitis prepuberal, liquen escleroso), OB-02 Hemorragias de la primera mitad (aborto, embarazo ectópico, mola), OB-07 Restricción del crecimiento fetal, oligoamnios y bienestar fetal, OB-08 Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU), OB-13 Placenta previa, desprendimiento y acretismo, OB-14 Infección puerperal y mastitis, OB-15 Salud mental perinatal (depresión posparto, psicosis puerperal), PE-03 Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis), PE-05 Desnutrición, obesidad infantil y alimentación, PE-10 Kawasaki y vasculitis de la infancia (Schönlein-Henoch), PE-11 Patología quirúrgica pediátrica (estenosis pilórica, invaginación, criptorquidia, hernia inguinal), PE-14 Enuresis, ITU recurrente y reflujo vesicoureteral, UR-02 Intoxicaciones medicamentosas (paracetamol, benzodiacepinas, tricíclicos, digoxina, litio, opioides), UR-03 Intoxicaciones ambientales (monóxido de carbono, organofosforados, cáusticos, plantas), UR-05 Envenenamiento por animales ponzoñosos (ofidismo, escorpionismo, latrodectismo, loxoscelismo), UR-06 Trastornos por calor, frío y ahogamiento

### Síndrome clínico (30)

CV-04 Cardiopatía isquémica: síndrome coronario agudo y angina estable, CV-05 Insuficiencia cardíaca, CV-09 Pericarditis y taponamiento cardíaco, CV-10 Enfermedad tromboembólica venosa (TVP y TEP), CV-12 Síncope, RE-07 Derrame pleural, NE-01 Accidente cerebrovascular (isquémico, hemorrágico, AIT), NE-03 Epilepsia y crisis convulsivas (incluye status y convulsión febril), NE-06 Delirium y síndrome confusional, NE-16 Trastornos neurológicos funcionales, NU-01 Lesión renal aguda, NU-05 Síndrome nefrótico y síndrome nefrítico (incluye glomerulonefritis postestreptocócica), NU-09 Incontinencia urinaria, GA-01 Enfermedad por reflujo gastroesofágico, dispepsia y trastornos esofágicos (acalasia, esofagitis eosinofílica), GA-11 Síndrome de intestino irritable y constipación, CI-04 Peritonitis y abscesos intraabdominales, HE-01 Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia), IN-01 Sepsis y shock séptico, IN-17 Mononucleosis y síndrome mononucleósico, RH-08 Fibromialgia, TR-06 Lumbalgia, ciática y patología de columna, DE-04 Urticaria crónica y prurito, GI-03 Sangrado uterino anormal, OB-04 Estados hipertensivos del embarazo (preeclampsia, eclampsia, HELLP), OB-05 Amenaza de parto pretérmino y rotura prematura de membranas, OB-10 Hiperémesis gravídica, PE-02 Diarrea aguda y deshidratación en el niño, PE-04 Fiebre sin foco en el lactante y niño pequeño, NN-02 Prematurez y síndrome de dificultad respiratoria, NN-06 Ictericia neonatal

### Urgencia o emergencia (28)

CV-13 Paro cardiorrespiratorio y reanimación, RE-05 Tromboembolismo de pulmón, RE-06 Neumotórax, NE-02 Hemorragia subaracnoidea, NE-11 Compresión medular y síndrome de cola de caballo, SM-03 Conducta suicida e intento de suicidio, EN-02 Complicaciones agudas de la diabetes (cetoacidosis, estado hiperosmolar, hipoglucemia), NU-08 Escroto agudo (torsión testicular, epididimitis) y varicocele, GA-03 Hemorragia digestiva alta y baja, CI-06 Isquemia mesentérica, CI-08 Quemaduras, ON-12 Urgencias oncológicas (neutropenia febril, compresión medular, hipercalcemia, lisis tumoral, vena cava superior), AL-01 Anafilaxia, urticaria y angioedema, AL-02 Reacciones adversas graves a fármacos (Stevens-Johnson, NET, DRESS), TR-02 Politraumatismo (ABCDE), trauma de tórax y abdomen, TR-04 Fracturas expuestas y síndrome compartimental, TR-07 Traumatismo craneoencefálico (incluye hematomas epidural y subdural), OF-08 Traumatismos oculares y quemaduras químicas, OF-10 Celulitis orbitaria y patología de anexos, OR-04 Epistaxis, OR-06 Cuerpo extraño en vía aérea y laringitis (crup, epiglotitis), GI-05 Abdomen agudo ginecológico (torsión anexial, quiste roto, embarazo ectópico), OB-12 Hemorragia posparto, NN-03 Sepsis neonatal y conjuntivitis neonatal, NN-07 Hipoglucemia neonatal y asfixia perinatal, UR-04 Intoxicación alcohólica aguda y abstinencia, UR-07 Electrocución y trauma por electricidad, UR-08 Reacciones extrapiramidales y síndromes por psicofármacos

### Trastorno fisiopatológico o bioquímico (5)

CV-03 Aterosclerosis, RE-08 Insuficiencia respiratoria aguda e interpretación de gases, EN-08 Calcio y paratiroides (hiperparatiroidismo, hipocalcemia), TX-04 Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico), TX-06 Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases)

### Situación clínica (20)

CI-07 Heridas, infección del sitio quirúrgico y cuidado perioperatorio, CI-13 Nutrición clínica y paciente quirúrgico, CI-14 Cuidados paliativos y dolor oncológico, HE-07 Transfusión de hemoderivados y reacciones transfusionales, GI-07 Climaterio y menopausia, GI-09 Infertilidad: estudio inicial de la pareja, OB-01 Embarazo normal y control prenatal, OB-03 Parto normal, puerperio y lactancia, PE-01 Control de salud, crecimiento y desarrollo del niño y el adolescente, PE-06 Maltrato infantil y abuso sexual, PE-12 Salud del adolescente (consumos, sexualidad, salud mental), NN-01 Recién nacido normal y adaptación neonatal (incluye reanimación), UR-01 Abordaje inicial del paciente crítico (ABCDE), GE-01 Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia), ML-01 Violencia de género, violencia sexual y maltrato (abordaje y obligaciones legales), ML-02 Interrupción voluntaria y legal del embarazo, ML-03 Consentimiento informado, secreto profesional y certificado de defunción, TX-12 Interpretación de laboratorio, ECG e imágenes básicas, TX-13 Farmacología por grupos (mecanismos, efectos adversos, interacciones), TX-14 Anatomía aplicada

### Módulo de problema o diagnóstico diferencial (19)

NE-04 Cefaleas (migraña, tensional, en racimos, signos de alarma), NE-12 Vértigo y mareo (VPPB, neuritis vestibular, vértigo central), RE-12 Tos crónica (módulo), CI-12 Patología vascular periférica (módulo), IN-02 Síndrome febril y fiebre de origen desconocido, RH-04 Monoartritis y poliartritis (módulo de dolor articular), OF-01 Ojo rojo (conjuntivitis, queratitis, uveítis, glaucoma agudo, trauma), OF-05 Pérdida aguda de la visión (módulo), OB-11 Hemorragias obstétricas (módulo): primera mitad, segunda mitad y posparto, PE-07 Urgencias pediátricas: dificultad respiratoria, shock y convulsiones, TX-01 Dolor torácico, TX-02 Disnea, TX-03 Abdomen agudo, TX-05 Alteración del sensorio y coma, TX-07 Hemorragias (abordaje y transfusión), TX-08 Edema (cardíaco, renal, hepático, venoso, linfático), TX-09 Síndrome ictérico, TX-10 Adenopatías y síndrome mononucleósico, TX-11 Pérdida de peso involuntaria

### Problema preventivo o de salud pública (15)

GI-01 Anticoncepción y planificación familiar, PE-08 Lactancia materna y alimentación del lactante, PE-13 Muerte súbita del lactante, BRUE y sueño seguro, NN-04 Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera), SC-01 Determinantes de la salud, APS y sistema de salud argentino, SC-02 Tamizajes en el adulto (cáncer de cuello, mama, colon; HTA, diabetes, dislipemia), SC-03 Calendario nacional de vacunación e inmunoprevenibles, SC-04 Salud sexual y reproductiva, embarazo adolescente, SC-05 Tabaquismo, SC-06 Alimentación saludable, sedentarismo y enfermedades crónicas no transmisibles, SC-07 Salud ambiental (agua segura, HACRE, residuos, monóxido), SC-08 Vigilancia epidemiológica, notificación obligatoria y brotes, SC-09 Epidemiología clínica y lectura crítica (sensibilidad, especificidad, NNT, sesgos), SC-10 Lesiones por siniestros viales y prevención de lesiones, SC-11 Uso racional de medicamentos y farmacovigilancia

## 4. Mapeo curricular contra las 14 materias

● relación directa · ○ relación indirecta o complementaria · ✓ el programa oficial FCM 2024 nombra el tema (evidencia verificada).

| ID | Elemento | ANA | PAT | FA1 | FA2 | INF | DER | OFT | GIN | PED | TRA | CIR | SC1 | SC2 | SC3 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CV-01 | Hipertensión arterial y riesgo cardiovascular global | ○ | ● | ●✓ |  |  |  | ○ | ○ | ○ |  |  |  | ●✓ | ○ |
| CV-02 | Dislipemia |  | ● | ●✓ |  |  |  |  |  |  |  |  |  | ○ |  |
| CV-03 | Aterosclerosis | ● | ●✓ | ○ |  |  |  |  |  |  |  |  |  |  |  |
| CV-04 | Cardiopatía isquémica: síndrome coronario agudo y angina estable | ● | ● | ●✓ |  |  |  |  |  |  |  |  |  | ○ |  |
| CV-05 | Insuficiencia cardíaca | ○ | ● | ●✓ |  |  |  |  |  |  |  |  |  | ○ |  |
| CV-06 | Fibrilación auricular y otras arritmias |  | ○ | ● |  |  |  |  |  |  |  |  |  |  |  |
| CV-07 | Valvulopatías (estenosis aórtica, insuficiencia mitral, estenosis mitral) | ● | ● | ○ |  |  |  |  |  |  |  |  |  |  |  |
| CV-08 | Endocarditis infecciosa |  | ● |  | ○ | ● |  |  |  |  |  |  |  |  |  |
| CV-09 | Pericarditis y taponamiento cardíaco | ○ | ● | ○ |  |  |  |  |  |  |  |  |  |  |  |
| CV-10 | Enfermedad tromboembólica venosa (TVP y TEP) |  | ●✓ | ● |  |  |  |  | ○ |  | ○ | ●✓ |  |  |  |
| CV-11 | Enfermedad de la aorta (aneurisma y disección) | ● | ● |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| CV-12 | Síncope |  |  | ○ |  |  |  |  |  | ○ |  |  |  |  |  |
| CV-13 | Paro cardiorrespiratorio y reanimación |  |  |  |  |  |  |  |  | ●✓ |  | ○ |  |  |  |
| CV-14 | Enfermedad arterial periférica e isquemia aguda de miembro | ● |  | ○ |  |  |  |  |  |  |  | ●✓ |  |  |  |
| CV-15 | Cardiopatías congénitas | ○ | ○ |  |  |  |  |  |  | ● |  |  |  |  |  |
| RE-01 | Neumonía adquirida en la comunidad (adulto y niño) |  | ●✓ |  | ● | ● |  |  |  | ● |  |  |  | ○ | ○ |
| RE-02 | Infecciones respiratorias agudas virales (influenza, COVID-19, VSR) |  |  |  | ○ | ● |  |  |  | ○ |  |  |  |  | ● |
| RE-03 | Asma (niño y adulto) |  | ● |  | ●✓ |  |  |  |  | ● |  |  |  | ○ |  |
| RE-04 | EPOC |  | ●✓ |  | ●✓ |  |  |  |  |  |  |  |  | ○ | ○ |
| RE-05 | Tromboembolismo de pulmón |  | ● |  |  |  |  |  | ○ |  |  | ○ |  |  |  |
| RE-06 | Neumotórax | ● |  |  |  |  |  |  |  |  |  | ● |  |  |  |
| RE-07 | Derrame pleural | ○ | ● |  |  | ○ |  |  |  |  |  |  |  |  |  |
| RE-08 | Insuficiencia respiratoria aguda e interpretación de gases |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |
| RE-09 | Cáncer de pulmón y nódulo pulmonar |  | ●✓ |  |  |  |  |  |  |  |  | ○ |  | ○ |  |
| RE-10 | Bronquiectasias, intersticiopatías y fibrosis quística |  | ● |  |  |  |  |  |  | ○ |  |  |  |  |  |
| RE-11 | Apnea obstructiva del sueño |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |
| NE-01 | Accidente cerebrovascular (isquémico, hemorrágico, AIT) | ●✓ | ●✓ | ● |  |  |  | ○ |  |  |  |  |  | ○ |  |
| NE-02 | Hemorragia subaracnoidea | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |
| NE-03 | Epilepsia y crisis convulsivas (incluye status y convulsión febril) |  | ○ |  | ●✓ |  |  |  | ○ | ●✓ |  |  |  |  |  |
| NE-04 | Cefaleas (migraña, tensional, en racimos, signos de alarma) |  |  | ○ |  |  |  | ○ |  |  |  |  |  |  |  |
| NE-05 | Meningitis y encefalitis (adulto, niño y neonato) |  | ●✓ |  | ○ | ● |  |  |  | ● |  |  |  |  | ○ |
| NE-06 | Delirium y síndrome confusional |  |  |  | ● |  |  |  |  |  |  |  |  | ○ |  |
| NE-07 | Demencias (Alzheimer, vascular, cuerpos de Lewy, frontotemporal) |  | ● |  | ○ |  |  |  |  |  |  |  |  | ○ |  |
| NE-08 | Enfermedad de Parkinson y trastornos del movimiento |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |
| NE-09 | Neuropatías periféricas y enfermedad neuromuscular (Guillain-Barré, miastenia, polineuropatía) | ○ | ● |  |  |  |  |  |  | ○ |  |  |  |  |  |
| NE-10 | Esclerosis múltiple y neuritis óptica |  | ○ |  |  |  |  | ●✓ |  |  |  |  |  |  |  |
| NE-11 | Compresión medular y síndrome de cola de caballo | ● | ○ |  |  |  |  |  |  |  | ● |  |  |  |  |
| NE-12 | Vértigo y mareo (VPPB, neuritis vestibular, vértigo central) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| NE-13 | Parálisis facial periférica y neuralgias (Bell, trigémino, posherpética) | ●✓ |  |  | ○ | ○ |  |  |  |  |  |  |  |  |  |
| NE-14 | Otras urgencias neurológicas (trombosis venosa cerebral, encefalopatía posterior reversible, Wernicke) |  | ● |  | ○ |  |  |  | ○ |  |  |  |  |  |  |
| NE-15 | Neurocisticercosis y parasitosis del sistema nervioso |  | ○ |  |  | ● |  |  |  |  |  |  |  |  | ○ |
| NE-16 | Trastornos neurológicos funcionales |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| RE-12 | Tos crónica (módulo) |  |  | ● |  | ○ |  |  |  |  |  |  |  |  |  |
| GA-13 | Hepatopatías metabólicas y autoinmunes (Wilson, hemocromatosis, hepatitis autoinmune, colangitis biliar) |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |
| IN-20 | Botulismo (alimentario y del lactante) |  |  |  |  | ● |  |  |  | ○ |  |  |  |  | ● |
| SM-01 | Depresión |  |  |  | ●✓ |  |  |  |  | ○ |  |  |  | ○ |  |
| SM-02 | Trastornos de ansiedad y pánico |  |  |  | ●✓ |  |  |  |  |  |  |  |  |  |  |
| SM-03 | Conducta suicida e intento de suicidio |  |  |  | ○ |  |  |  |  | ○ |  |  |  | ○ |  |
| SM-04 | Trastornos mentales graves: bipolaridad, esquizofrenia y trastornos de la personalidad |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |
| SM-05 | Consumo problemático de alcohol y otras sustancias |  | ○ |  | ● |  |  |  |  | ○✓ |  |  |  | ● |  |
| SM-06 | Trastornos de la conducta alimentaria |  |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |
| SM-07 | Insomnio y uso racional de hipnóticos |  |  |  | ●✓ |  |  |  |  |  |  |  |  |  |  |
| SM-08 | TDAH y trastornos del neurodesarrollo (TEA) |  |  |  | ○ |  |  |  |  | ●✓ |  |  |  |  |  |
| EN-01 | Diabetes mellitus (tipo 1, tipo 2, gestacional y otras) | ● | ●✓ | ○ | ●✓ | ● | ○ | ●✓ | ●✓ | ● | ○ | ● |  | ●✓ | ○ |
| EN-02 | Complicaciones agudas de la diabetes (cetoacidosis, estado hiperosmolar, hipoglucemia) |  |  |  | ● |  |  |  |  | ● |  |  |  |  |  |
| EN-03 | Obesidad y síndrome metabólico |  | ○ |  | ○ |  |  |  |  | ● |  | ●✓ |  | ● |  |
| EN-04 | Hipotiroidismo e hipertiroidismo | ● | ●✓ |  |  |  |  | ○ | ○ | ○ |  |  |  |  |  |
| EN-05 | Nódulo tiroideo y cáncer de tiroides | ● | ●✓ |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| EN-06 | Patología suprarrenal (insuficiencia, Cushing, hiperaldosteronismo, feocromocitoma, incidentaloma) | ● | ●✓ |  | ○ |  |  |  |  |  |  |  |  |  |  |
| EN-07 | Hipófisis (prolactinoma, acromegalia, diabetes insípida, SIADH, Sheehan) | ● | ●✓ |  |  |  |  |  | ○ |  |  |  |  |  |  |
| EN-08 | Calcio y paratiroides (hiperparatiroidismo, hipocalcemia) |  | ● |  |  |  |  |  |  |  |  | ○ |  |  |  |
| EN-09 | Osteoporosis |  | ○ |  | ●✓ |  |  |  | ●✓ |  | ● |  |  | ○ |  |
| EN-10 | Hipogonadismo e insuficiencia ovárica |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |
| NU-01 | Lesión renal aguda |  | ● |  | ● |  |  |  |  | ○ |  | ○ |  |  |  |
| NU-02 | Enfermedad renal crónica |  | ●✓ | ● | ● |  |  |  |  |  |  |  |  | ○ |  |
| NU-03 | Infección urinaria (cistitis, pielonefritis, en embarazo, asociada a sonda, en niños) |  | ○ |  | ● | ●✓ |  |  | ●✓ | ● |  |  |  |  |  |
| NU-04 | Litiasis urinaria y cólico renal | ● |  | ○ |  |  |  |  |  |  |  |  |  |  |  |
| NU-05 | Síndrome nefrótico y síndrome nefrítico (incluye glomerulonefritis postestreptocócica) |  | ●✓ |  |  | ○ |  |  |  | ● |  |  |  |  |  |
| NU-06 | Síndrome urémico hemolítico |  | ● |  |  | ○ |  |  |  | ● |  |  |  |  | ○ |
| NU-07 | Hiperplasia prostática benigna y retención urinaria | ● | ●✓ | ○ |  |  |  |  |  |  |  |  |  |  |  |
| NU-08 | Escroto agudo (torsión testicular, epididimitis) y varicocele | ● |  |  |  |  |  |  |  | ● |  | ● |  |  |  |
| NU-09 | Incontinencia urinaria |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| GA-01 | Enfermedad por reflujo gastroesofágico, dispepsia y trastornos esofágicos (acalasia, esofagitis eosinofílica) |  |  | ●✓ |  |  |  |  |  |  |  | ○ |  |  |  |
| GA-02 | Úlcera péptica y Helicobacter pylori |  | ●✓ | ●✓ |  | ○ |  |  |  |  |  | ●✓ |  |  |  |
| GA-03 | Hemorragia digestiva alta y baja |  | ○ | ○ |  |  |  |  |  |  |  | ●✓ |  |  |  |
| GA-04 | Diarrea aguda en adultos y parasitosis intestinales |  |  |  |  | ● |  |  |  | ○ |  |  |  |  | ●✓ |
| GA-05 | Hígado graso asociado a disfunción metabólica |  | ●✓ |  |  |  |  |  |  |  |  |  |  | ○ |  |
| GA-06 | Hepatitis virales (A, B, C) y hepatitis tóxicas |  | ● |  | ○ | ● |  |  | ○ | ○ |  |  |  |  | ●✓ |
| GA-07 | Cirrosis e hipertensión portal (incluye hepatopatía alcohólica) | ○ | ● |  | ○ |  |  |  |  |  |  | ●✓ |  |  |  |
| GA-08 | Pancreatitis aguda y crónica | ● | ● |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| GA-09 | Enfermedad celíaca, diarrea crónica y malabsorción |  | ● |  |  |  |  |  |  | ●✓ |  |  |  | ○ |  |
| GA-10 | Enfermedad inflamatoria intestinal |  | ●✓ |  |  |  |  |  |  |  |  | ○ |  |  |  |
| GA-11 | Síndrome de intestino irritable y constipación |  |  | ●✓ |  |  |  |  |  | ○ |  |  |  |  |  |
| GA-12 | Patología anorrectal (hemorroides, fisura, absceso y fístula) | ● |  |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| CI-01 | Apendicitis aguda (adulto, niño, embarazo, adulto mayor) | ● |  |  |  |  |  |  | ○ | ● |  | ●✓ |  |  |  |
| CI-02 | Patología biliar (cólico, colecistitis, coledocolitiasis, colangitis) | ● | ● |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| CI-03 | Obstrucción intestinal y hernias de la pared abdominal | ●✓ |  |  |  |  |  |  |  | ○ |  | ●✓ |  |  |  |
| CI-04 | Peritonitis y abscesos intraabdominales |  |  |  |  | ●✓ |  |  |  |  |  | ●✓ |  |  |  |
| CI-05 | Diverticulitis |  |  |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| CI-06 | Isquemia mesentérica | ● |  |  |  |  |  |  |  |  |  | ● |  |  |  |
| CI-07 | Heridas, infección del sitio quirúrgico y cuidado perioperatorio |  |  |  |  | ●✓ |  |  |  |  |  | ●✓ |  |  |  |
| CI-08 | Quemaduras |  |  |  |  |  | ● |  |  | ○ |  | ●✓ |  |  |  |
| CI-09 | Hidatidosis (quiste hidatídico) | ○ |  |  |  | ● |  |  |  |  |  | ●✓ |  |  | ● |
| CI-10 | Patología mamaria benigna y cáncer de mama |  | ● |  |  |  |  |  | ●✓ |  |  | ○ |  | ○ |  |
| CI-11 | Insuficiencia venosa crónica, várices y úlceras de miembros inferiores |  |  |  |  |  | ●✓ |  |  |  |  | ●✓ |  |  |  |
| CI-12 | Patología vascular periférica (módulo) | ● |  |  |  |  | ○ |  |  |  |  | ●✓ |  |  |  |
| CI-13 | Nutrición clínica y paciente quirúrgico |  |  |  |  |  |  |  |  | ○ |  | ●✓ |  |  |  |
| CI-14 | Cuidados paliativos y dolor oncológico |  |  | ●✓ |  |  |  |  |  |  |  | ●✓ |  |  | ○ |
| HE-01 | Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia) |  | ●✓ |  | ○ |  |  |  | ● | ● |  |  |  | ○ |  |
| HE-02 | Leucemias |  | ●✓ |  |  |  |  |  |  | ● |  |  |  |  |  |
| HE-03 | Púrpuras y trastornos plaquetarios (PTI, PTT, SUH) |  | ● |  |  |  |  |  |  | ● |  |  |  |  |  |
| HE-04 | Trastornos de la coagulación (hemofilia, von Willebrand, CID, anticoagulación) |  | ● | ● |  |  |  |  | ○ |  |  | ○ |  |  |  |
| HE-05 | Linfomas y mieloma |  | ●✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| HE-06 | Neoplasias mieloproliferativas y mielodisplasia |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |
| HE-07 | Transfusión de hemoderivados y reacciones transfusionales |  |  |  |  |  |  |  | ○ |  |  | ○ |  |  |  |
| ON-01 | Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas) |  | ●✓ | ○ |  |  |  |  | ○ |  |  | ○ |  | ●✓ |  |
| ON-02 | Cánceres de la mujer: cervicouterino (VPH) y de mama |  | ● |  |  | ○ |  |  | ●✓ |  |  | ○ |  | ●✓ |  |
| ON-03 | Cáncer colorrectal |  | ●✓ |  |  |  |  |  |  |  |  | ●✓ |  | ● |  |
| ON-04 | Cáncer gástrico y de esófago |  | ●✓ |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| ON-05 | Cáncer de próstata |  | ●✓ |  |  |  |  |  |  |  |  |  |  | ○ |  |
| ON-06 | Cáncer de páncreas, hígado y vía biliar |  | ● |  |  |  |  |  |  |  |  | ●✓ |  |  |  |
| ON-07 | Cáncer renal, vesical y testicular |  | ●✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| ON-08 | Hemato-oncología: leucemias, linfomas y mieloma |  | ●✓ |  |  |  |  |  |  | ● |  |  |  |  |  |
| ON-09 | Cáncer de endometrio y de ovario |  | ● |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| ON-10 | Cáncer de piel (basocelular, espinocelular, melanoma) |  | ●✓ |  |  |  | ●✓ |  |  |  |  |  |  | ○ |  |
| ON-11 | Tumores del sistema nervioso, óseos y pediátricos (Wilms, neuroblastoma, osteosarcoma) |  | ● |  |  |  |  |  |  | ● | ●✓ |  |  |  |  |
| ON-12 | Urgencias oncológicas (neutropenia febril, compresión medular, hipercalcemia, lisis tumoral, vena cava superior) |  | ○ |  |  | ●✓ |  |  |  |  |  |  |  |  |  |
| ON-13 | Cáncer de laringe y de cabeza y cuello |  | ●✓ |  |  |  |  |  |  |  |  | ○ |  |  |  |
| IN-01 | Sepsis y shock séptico |  | ● |  | ● | ●✓ |  |  | ○ | ○ |  | ○ |  |  |  |
| IN-02 | Síndrome febril y fiebre de origen desconocido |  |  |  |  | ●✓ |  |  |  | ○ |  |  |  |  |  |
| IN-03 | Tuberculosis |  | ● |  | ○ | ● |  |  |  | ○ |  |  |  | ○ | ●✓ |
| IN-04 | Infección por VIH y sida |  | ● |  | ○ | ●✓ | ○ |  | ○ | ○ |  |  |  |  | ● |
| IN-05 | Infecciones de transmisión sexual (sífilis, gonococo, clamidia, herpes genital, VPH, tricomonas) |  |  |  |  | ●✓ | ●✓ |  | ●✓ | ○ |  |  |  | ●✓ | ○ |
| IN-06 | Dengue y otras arbovirosis (zika, chikungunya, fiebre amarilla) |  |  |  |  | ●✓ |  |  | ○ | ○ |  |  | ○ |  | ● |
| IN-07 | Enfermedad de Chagas (aguda, crónica y congénita) |  | ○ |  | ○ | ●✓ |  |  | ● | ● |  |  |  |  | ● |
| IN-08 | Zoonosis y enfermedades regionales (hantavirus, leptospirosis, brucelosis, triquinosis, psitacosis) |  |  |  |  | ●✓ |  |  |  |  |  |  | ○ |  | ●✓ |
| IN-09 | Infecciones de piel y partes blandas (impétigo, erisipela, celulitis, abscesos, fascitis necrotizante) |  |  |  |  | ●✓ | ●✓ |  |  | ○ |  | ● |  |  |  |
| IN-10 | Infecciones osteoarticulares (osteomielitis y artritis séptica) |  | ●✓ |  |  | ●✓ |  |  |  | ○ | ●✓ |  |  |  |  |
| IN-11 | Tétanos, rabia y heridas por mordedura |  |  |  |  | ● |  |  |  |  |  | ● |  |  | ●✓ |
| IN-12 | Infecciones asociadas al cuidado de la salud y uso racional de antimicrobianos |  |  |  | ●✓ | ●✓ |  |  |  |  |  | ○ |  |  |  |
| IN-13 | Exantemas infecciosos de la infancia y enfermedades inmunoprevenibles (sarampión, rubéola, varicela, escarlatina, parotiditis, coqueluche) |  |  |  |  | ● | ●✓ |  | ○ | ●✓ |  |  |  |  | ●✓ |
| IN-14 | Toxoplasmosis y otras infecciones de transmisión vertical (TORCH, estreptococo B, CMV) |  |  |  |  | ● |  | ○ | ●✓ | ● |  |  |  |  |  |
| IN-15 | Parasitosis y micosis regionales (leishmaniasis, paludismo importado, paracoccidioidomicosis) |  |  |  |  | ●✓ | ●✓ |  |  |  |  |  |  |  | ○ |
| IN-16 | Fiebre tifoidea |  |  |  |  | ● |  |  |  |  |  |  |  |  | ○ |
| IN-17 | Mononucleosis y síndrome mononucleósico |  |  |  |  | ●✓ |  |  |  | ○ |  |  |  |  |  |
| IN-18 | Herpes simple y herpes zóster |  |  |  | ○ | ● | ●✓ | ○ |  |  |  |  |  |  |  |
| IN-19 | Infecciones emergentes y viajero (mpox, malaria, fiebres hemorrágicas) |  |  |  |  | ●✓ |  |  |  |  |  |  |  |  | ● |
| RH-01 | Artritis reumatoidea |  | ●✓ |  | ○ |  |  |  |  |  | ●✓ |  |  |  |  |
| RH-02 | Lupus eritematoso sistémico y conectivopatías (esclerodermia, Sjögren, dermatomiositis) |  | ● |  |  |  | ●✓ |  | ○ |  |  |  |  |  |  |
| RH-03 | Gota y artropatía por cristales |  |  |  | ●✓ |  |  |  |  |  |  |  |  |  |  |
| RH-04 | Monoartritis y poliartritis (módulo de dolor articular) |  | ○ |  |  | ○ |  |  |  |  | ●✓ |  |  |  |  |
| RH-05 | Espondiloartritis (espondilitis anquilosante, artritis psoriásica, reactiva) |  |  |  |  |  | ○ | ○ |  |  | ● |  |  |  |  |
| RH-06 | Artrosis |  |  | ○ |  |  |  |  |  |  | ●✓ |  |  |  |  |
| RH-07 | Polimialgia reumática, arteritis temporal y vasculitis |  | ○ |  |  |  | ○ | ● |  |  |  |  |  |  |  |
| RH-08 | Fibromialgia |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |
| RH-09 | Fiebre reumática |  | ○ |  |  | ● |  |  |  | ● |  |  |  |  |  |
| AL-01 | Anafilaxia, urticaria y angioedema |  | ●✓ |  | ○ |  | ●✓ |  |  | ○ |  |  |  |  |  |
| AL-02 | Reacciones adversas graves a fármacos (Stevens-Johnson, NET, DRESS) |  |  | ●✓ |  |  | ● |  |  |  |  |  |  |  |  |
| TR-01 | Fracturas y luxaciones: principios y lesiones frecuentes | ● |  |  |  |  |  |  |  | ○ | ●✓ | ○ |  |  |  |
| TR-02 | Politraumatismo (ABCDE), trauma de tórax y abdomen | ● |  |  |  |  |  |  |  | ○ | ●✓ | ●✓ |  |  |  |
| TR-03 | Fractura de cadera en el adulto mayor |  |  |  | ○ |  |  |  |  |  | ● |  |  | ○ |  |
| TR-04 | Fracturas expuestas y síndrome compartimental |  |  |  |  | ● |  |  |  |  | ●✓ | ○ |  |  |  |
| TR-05 | Ortopedia infantil (displasia de cadera, epifisiólisis, Perthes, fracturas en niños, pronación dolorosa) |  |  |  |  |  |  |  |  | ●✓ | ●✓ |  |  |  |  |
| TR-06 | Lumbalgia, ciática y patología de columna |  |  | ○ |  |  |  |  |  |  | ●✓ |  |  |  |  |
| TR-07 | Traumatismo craneoencefálico (incluye hematomas epidural y subdural) | ● |  |  |  |  |  |  |  | ○ | ○ | ● |  |  |  |
| TR-08 | Lesiones deportivas de rodilla y hombro (LCA, menisco, manguito rotador) | ● |  |  |  |  |  |  |  |  | ●✓ |  |  |  |  |
| TR-09 | Síndromes de atrapamiento (túnel carpiano) | ● |  |  |  |  |  |  |  |  | ● |  |  |  |  |
| DE-01 | Lesiones elementales y dermatosis frecuentes (campaña de piel) |  | ○ |  |  |  | ●✓ |  |  | ○ |  |  |  |  |  |
| DE-02 | Psoriasis |  | ○ |  |  |  | ●✓ |  |  |  |  |  |  |  |  |
| DE-03 | Dermatitis (atópica, de contacto, seborreica, del pañal) |  |  |  |  |  | ●✓ |  |  | ● |  |  |  |  |  |
| DE-04 | Urticaria crónica y prurito |  |  |  |  |  | ●✓ |  |  |  |  |  |  |  |  |
| DE-05 | Micosis superficiales, escabiosis y pediculosis |  |  |  |  |  | ●✓ |  |  | ○ |  |  | ○ |  |  |
| DE-06 | Acné y rosácea |  |  |  |  |  | ● |  |  | ○ |  |  |  |  |  |
| DE-07 | Dermatosis ampollares (pénfigo y penfigoide) |  | ○ |  |  |  | ●✓ |  |  |  |  |  |  |  |  |
| DE-08 | Lepra |  |  |  |  | ● | ●✓ |  |  |  |  |  |  |  | ○ |
| DE-09 | Hidroarsenicismo crónico regional endémico (HACRE) y dermatosis precancerosas |  | ○ |  |  |  | ●✓ |  |  |  |  |  | ●✓ |  |  |
| DE-10 | Pitiriasis rosada, vitiligo, alopecias y otras dermatosis |  |  |  |  |  | ●✓ |  |  |  |  |  |  |  |  |
| OF-01 | Ojo rojo (conjuntivitis, queratitis, uveítis, glaucoma agudo, trauma) |  |  |  |  | ○ |  | ●✓ |  | ○ |  |  |  |  |  |
| OF-02 | Conjuntivitis y queratitis |  |  |  |  | ○ |  | ●✓ |  | ○ |  |  |  |  |  |
| OF-03 | Glaucoma (crónico de ángulo abierto y agudo de ángulo cerrado) |  |  | ○ |  |  |  | ●✓ |  |  |  |  |  | ○ |  |
| OF-04 | Retinopatías (diabética, hipertensiva, desprendimiento, oclusiones vasculares, DMAE) |  | ○ |  |  |  |  | ●✓ |  |  |  |  |  |  |  |
| OF-05 | Pérdida aguda de la visión (módulo) |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |  |
| OF-06 | Cataratas |  |  |  |  |  |  | ●✓ |  |  |  |  |  | ○ |  |
| OF-07 | Neuroftalmología (neuritis óptica, edema de papila, diplopía) |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |  |
| OF-08 | Traumatismos oculares y quemaduras químicas |  |  |  |  |  |  | ●✓ |  |  |  | ○ |  |  |  |
| OF-09 | Estrabismo, ambliopía y defectos de refracción |  |  |  |  |  |  | ●✓ |  | ● |  |  |  | ○ |  |
| OF-10 | Celulitis orbitaria y patología de anexos |  |  |  |  | ● |  | ●✓ |  | ○ |  |  |  |  |  |
| OR-01 | Otitis media aguda, otitis externa y mastoiditis |  |  |  | ○ | ● |  |  |  | ● |  |  |  |  |  |
| OR-02 | Faringoamigdalitis y absceso periamigdalino |  |  |  | ● | ● |  |  |  | ● |  |  |  |  |  |
| OR-03 | Rinosinusitis y rinitis alérgica |  |  |  | ○ | ● |  |  |  |  |  |  |  |  |  |
| OR-04 | Epistaxis | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |
| OR-05 | Hipoacusia (súbita, del adulto mayor y pesquisa neonatal) |  |  |  |  |  |  |  |  | ● |  |  |  | ○ |  |
| OR-06 | Cuerpo extraño en vía aérea y laringitis (crup, epiglotitis) | ○ |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |
| GI-01 | Anticoncepción y planificación familiar |  |  | ●✓ |  |  |  |  | ●✓ | ○ |  |  |  | ●✓ |  |
| GI-02 | Vulvovaginitis y enfermedad inflamatoria pélvica |  |  |  | ○ | ●✓ |  |  | ●✓ |  |  |  |  |  |  |
| GI-03 | Sangrado uterino anormal |  | ○ |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| GI-04 | Miomatosis, endometriosis y quistes de ovario |  | ○ |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| GI-05 | Abdomen agudo ginecológico (torsión anexial, quiste roto, embarazo ectópico) | ● |  |  |  |  |  |  | ●✓ |  |  | ○ |  |  |  |
| GI-06 | Amenorrea y síndrome de ovario poliquístico |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| GI-07 | Climaterio y menopausia |  |  |  | ○ |  |  |  | ●✓ |  |  |  |  | ○ |  |
| GI-08 | Prolapso genital e incontinencia | ● |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| GI-09 | Infertilidad: estudio inicial de la pareja |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| GI-10 | Ginecología infantojuvenil (vulvovaginitis prepuberal, liquen escleroso) |  |  |  |  |  |  |  | ●✓ | ● |  |  |  |  |  |
| OB-01 | Embarazo normal y control prenatal |  |  |  | ○ | ○ |  |  | ●✓ | ○ |  |  |  | ●✓ |  |
| OB-02 | Hemorragias de la primera mitad (aborto, embarazo ectópico, mola) | ○ |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| OB-03 | Parto normal, puerperio y lactancia |  |  |  |  |  |  |  | ●✓ | ● |  |  |  | ○ |  |
| OB-04 | Estados hipertensivos del embarazo (preeclampsia, eclampsia, HELLP) |  | ○ | ○ |  |  |  |  | ●✓ |  |  |  |  |  |  |
| OB-05 | Amenaza de parto pretérmino y rotura prematura de membranas |  |  |  |  |  |  |  | ●✓ | ○ |  |  |  |  |  |
| OB-06 | Diabetes gestacional y pregestacional |  |  |  |  |  |  |  | ●✓ | ○ |  |  |  |  |  |
| OB-07 | Restricción del crecimiento fetal, oligoamnios y bienestar fetal |  |  |  |  |  |  |  | ●✓ | ○ |  |  |  |  |  |
| OB-08 | Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU) |  |  |  |  | ● |  |  | ●✓ | ○ |  |  |  | ●✓ |  |
| OB-09 | Isoinmunización Rh |  |  |  |  |  |  |  | ● | ○ |  |  |  |  |  |
| OB-10 | Hiperémesis gravídica |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| OB-11 | Hemorragias obstétricas (módulo): primera mitad, segunda mitad y posparto | ○ |  |  |  |  |  |  | ●✓ |  |  |  |  |  |  |
| OB-12 | Hemorragia posparto |  |  | ○ |  |  |  |  | ● |  |  |  |  |  |  |
| OB-13 | Placenta previa, desprendimiento y acretismo |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |
| OB-14 | Infección puerperal y mastitis |  |  |  |  | ●✓ |  |  | ● |  |  |  |  |  |  |
| OB-15 | Salud mental perinatal (depresión posparto, psicosis puerperal) |  |  |  | ○ |  |  |  | ● |  |  |  |  |  |  |
| PE-01 | Control de salud, crecimiento y desarrollo del niño y el adolescente |  |  |  |  |  |  | ○ |  | ●✓ |  |  | ○ | ●✓ |  |
| PE-02 | Diarrea aguda y deshidratación en el niño |  |  |  |  | ● |  |  |  | ●✓ |  |  | ○ |  | ● |
| PE-03 | Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis) |  |  |  | ● | ● |  |  |  | ●✓ |  |  |  | ○ | ○ |
| PE-04 | Fiebre sin foco en el lactante y niño pequeño |  |  |  |  | ● |  |  |  | ●✓ |  |  |  |  |  |
| PE-05 | Desnutrición, obesidad infantil y alimentación |  |  |  |  |  |  |  |  | ●✓ |  |  |  | ● |  |
| PE-06 | Maltrato infantil y abuso sexual |  |  |  |  |  |  |  | ○ | ●✓ |  |  | ○ |  |  |
| PE-07 | Urgencias pediátricas: dificultad respiratoria, shock y convulsiones |  |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |
| PE-08 | Lactancia materna y alimentación del lactante |  |  |  |  |  |  |  | ● | ●✓ |  |  |  | ●✓ |  |
| PE-09 | Diabetes tipo 1 en la infancia |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |
| PE-10 | Kawasaki y vasculitis de la infancia (Schönlein-Henoch) |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |
| PE-11 | Patología quirúrgica pediátrica (estenosis pilórica, invaginación, criptorquidia, hernia inguinal) | ○ |  |  |  |  |  |  |  | ● |  | ●✓ |  |  |  |
| PE-12 | Salud del adolescente (consumos, sexualidad, salud mental) |  |  |  |  |  |  |  | ○ | ●✓ |  |  |  | ○ |  |
| PE-13 | Muerte súbita del lactante, BRUE y sueño seguro |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |
| PE-14 | Enuresis, ITU recurrente y reflujo vesicoureteral |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |
| NN-01 | Recién nacido normal y adaptación neonatal (incluye reanimación) |  |  |  |  |  |  |  | ●✓ | ●✓ |  |  |  | ○ |  |
| NN-02 | Prematurez y síndrome de dificultad respiratoria |  |  |  |  |  |  |  | ●✓ | ● |  |  |  |  |  |
| NN-03 | Sepsis neonatal y conjuntivitis neonatal |  |  |  |  | ● |  | ○ |  | ● |  |  |  |  |  |
| NN-04 | Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera) |  |  |  |  |  |  |  |  | ●✓ | ○ |  |  | ● |  |
| NN-05 | Sífilis y Chagas congénitos |  |  |  |  | ●✓ |  |  | ○ | ● |  |  |  |  | ● |
| NN-06 | Ictericia neonatal |  |  |  |  |  |  |  |  | ●✓ |  |  |  |  |  |
| NN-07 | Hipoglucemia neonatal y asfixia perinatal |  |  |  |  |  |  |  | ○ | ● |  |  |  |  |  |
| UR-01 | Abordaje inicial del paciente crítico (ABCDE) |  |  |  |  |  |  |  |  | ● |  | ●✓ |  |  |  |
| UR-02 | Intoxicaciones medicamentosas (paracetamol, benzodiacepinas, tricíclicos, digoxina, litio, opioides) |  |  | ●✓ | ● |  |  |  |  | ○ |  |  |  |  |  |
| UR-03 | Intoxicaciones ambientales (monóxido de carbono, organofosforados, cáusticos, plantas) |  |  |  |  |  |  |  |  | ● |  |  | ●✓ |  | ○ |
| UR-04 | Intoxicación alcohólica aguda y abstinencia |  |  |  | ○ |  |  |  |  |  |  |  |  | ● |  |
| UR-05 | Envenenamiento por animales ponzoñosos (ofidismo, escorpionismo, latrodectismo, loxoscelismo) |  |  |  |  | ○ |  |  |  | ○ |  |  |  |  | ● |
| UR-06 | Trastornos por calor, frío y ahogamiento |  |  |  |  |  |  |  |  | ○ |  |  | ● |  |  |
| UR-07 | Electrocución y trauma por electricidad |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |
| UR-08 | Reacciones extrapiramidales y síndromes por psicofármacos |  |  |  | ●✓ |  |  |  |  |  |  |  |  |  |  |
| GE-01 | Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia) |  | ○✓ | ● |  |  |  |  |  |  | ○ |  |  | ●✓ |  |
| SC-01 | Determinantes de la salud, APS y sistema de salud argentino |  |  |  |  |  |  |  |  |  |  |  | ●✓ |  | ●✓ |
| SC-02 | Tamizajes en el adulto (cáncer de cuello, mama, colon; HTA, diabetes, dislipemia) |  |  |  |  |  |  |  | ○ |  |  |  |  | ●✓ | ●✓ |
| SC-03 | Calendario nacional de vacunación e inmunoprevenibles |  |  |  |  | ○ |  |  | ○ | ●✓ |  |  |  | ●✓ | ●✓ |
| SC-04 | Salud sexual y reproductiva, embarazo adolescente |  |  |  |  |  |  |  | ● | ○ |  |  |  | ●✓ |  |
| SC-05 | Tabaquismo |  | ○ | ● |  |  |  |  |  |  |  |  |  | ● |  |
| SC-06 | Alimentación saludable, sedentarismo y enfermedades crónicas no transmisibles |  |  |  |  |  |  |  |  |  |  |  | ○ | ●✓ |  |
| SC-07 | Salud ambiental (agua segura, HACRE, residuos, monóxido) |  |  |  |  |  | ○ |  |  | ○ |  |  | ●✓ |  |  |
| SC-08 | Vigilancia epidemiológica, notificación obligatoria y brotes |  |  |  |  | ● |  |  |  |  |  |  |  | ○ | ●✓ |
| SC-09 | Epidemiología clínica y lectura crítica (sensibilidad, especificidad, NNT, sesgos) |  |  | ●✓ |  |  |  |  |  |  |  |  |  | ● | ●✓ |
| SC-10 | Lesiones por siniestros viales y prevención de lesiones |  |  |  |  |  |  |  |  | ●✓ | ○ |  |  | ● |  |
| SC-11 | Uso racional de medicamentos y farmacovigilancia |  |  | ●✓ | ●✓ |  |  |  |  |  |  |  |  |  |  |
| ML-01 | Violencia de género, violencia sexual y maltrato (abordaje y obligaciones legales) |  |  |  |  | ○ |  |  | ● | ● |  |  |  | ● |  |
| ML-02 | Interrupción voluntaria y legal del embarazo |  |  | ○ |  |  |  |  | ● |  |  |  |  | ● |  |
| ML-03 | Consentimiento informado, secreto profesional y certificado de defunción |  |  |  |  |  |  |  |  |  |  |  | ●✓ |  |  |
| TX-01 | Dolor torácico | ● |  | ○ |  |  |  |  |  |  |  |  |  |  |  |
| TX-02 | Disnea |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |
| TX-03 | Abdomen agudo | ● |  |  |  |  |  |  | ● | ○ |  | ●✓ |  |  |  |
| TX-04 | Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico) |  | ●✓ |  |  |  |  |  |  | ○ |  | ○ |  |  |  |
| TX-05 | Alteración del sensorio y coma |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |
| TX-06 | Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases) |  | ○ |  |  |  |  |  |  | ● |  |  |  |  |  |
| TX-07 | Hemorragias (abordaje y transfusión) |  | ●✓ |  |  |  |  |  | ○ |  |  | ● |  |  |  |
| TX-08 | Edema (cardíaco, renal, hepático, venoso, linfático) |  | ●✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| TX-09 | Síndrome ictérico |  | ○ |  |  |  |  |  |  | ● |  | ●✓ |  |  |  |
| TX-10 | Adenopatías y síndrome mononucleósico |  | ● |  |  | ●✓ |  |  |  |  |  |  |  |  |  |
| TX-11 | Pérdida de peso involuntaria |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| TX-12 | Interpretación de laboratorio, ECG e imágenes básicas |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| TX-13 | Farmacología por grupos (mecanismos, efectos adversos, interacciones) |  |  | ●✓ | ●✓ |  |  |  |  |  |  |  |  |  |  |
| TX-14 | Anatomía aplicada | ●✓ |  |  |  |  |  |  |  |  |  |  |  |  |  |

## 5. Cobertura por materia

| Materia | Directa | Indirecta | Verificado en programa | Directa en prioridad A |
|---|---|---|---|---|
| Anatomía | 36 | 12 | 4 | 16 |
| Patología | 73 | 28 | 36 | 36 |
| Farmacología Aplicada I | 22 | 18 | 14 | 15 |
| Farmacología Aplicada II | 25 | 30 | 13 | 19 |
| Infectología | 50 | 14 | 21 | 25 |
| Dermatología | 21 | 6 | 18 | 9 |
| Oftalmología | 13 | 9 | 12 | 4 |
| Ginecología | 44 | 24 | 31 | 29 |
| Pediatría | 63 | 53 | 23 | 37 |
| Traumatología | 16 | 6 | 11 | 9 |
| Cirugía | 39 | 20 | 30 | 19 |
| Salud Comunitaria I | 6 | 7 | 5 | 2 |
| Salud Comunitaria II | 26 | 32 | 15 | 24 |
| Salud Comunitaria III | 21 | 14 | 11 | 14 |

## 6. Nodos integradores

Elementos con más conexiones (salientes más entrantes) y cantidad de materias directas:

| ID | Elemento | Conexiones | Materias directas |
|---|---|---|---|
| CV-01 | Hipertensión arterial y riesgo cardiovascular global | 24 | 3 |
| EN-01 | Diabetes mellitus (tipo 1, tipo 2, gestacional y otras) | 22 | 9 |
| TX-03 | Abdomen agudo | 20 | 3 |
| IN-01 | Sepsis y shock séptico | 17 | 3 |
| OB-08 | Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU) | 15 | 3 |
| CV-05 | Insuficiencia cardíaca | 13 | 2 |
| SC-03 | Calendario nacional de vacunación e inmunoprevenibles | 13 | 3 |
| HE-01 | Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia) | 13 | 3 |
| GA-07 | Cirrosis e hipertensión portal (incluye hepatopatía alcohólica) | 12 | 2 |
| SC-08 | Vigilancia epidemiológica, notificación obligatoria y brotes | 12 | 2 |
| NU-02 | Enfermedad renal crónica | 11 | 3 |
| NE-01 | Accidente cerebrovascular (isquémico, hemorrágico, AIT) | 11 | 3 |
| EN-03 | Obesidad y síndrome metabólico | 11 | 3 |
| CV-04 | Cardiopatía isquémica: síndrome coronario agudo y angina estable | 11 | 3 |
| RE-01 | Neumonía adquirida en la comunidad (adulto y niño) | 11 | 4 |
| PE-03 | Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis) | 11 | 3 |
| TR-02 | Politraumatismo (ABCDE), trauma de tórax y abdomen | 11 | 3 |
| ON-01 | Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas) | 11 | 2 |
| GE-01 | Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia) | 11 | 2 |
| RE-03 | Asma (niño y adulto) | 10 | 3 |
| IN-03 | Tuberculosis | 10 | 3 |
| TX-06 | Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases) | 10 | 1 |
| OB-01 | Embarazo normal y control prenatal | 10 | 2 |
| TX-04 | Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico) | 10 | 1 |
| ON-02 | Cánceres de la mujer: cervicouterino (VPH) y de mama | 10 | 3 |
| TX-01 | Dolor torácico | 9 | 1 |
| TX-02 | Disnea | 9 | 0 |
| NN-04 | Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera) | 9 | 2 |
| SM-05 | Consumo problemático de alcohol y otras sustancias | 9 | 2 |
| TX-09 | Síndrome ictérico | 9 | 2 |

## 7. Arquitectura: campañas, módulos y su contenido

### Campaña propia (55)

- **CV-01 Hipertensión arterial y riesgo cardiovascular global** (prioridad A; casos rápidos relacionados: 16)
  - CV-02 Dislipemia (A)
  - CV-03 Aterosclerosis (A)
  - RE-11 Apnea obstructiva del sueño (C)
  - OR-04 Epistaxis (C)
- **CV-04 Cardiopatía isquémica: síndrome coronario agudo y angina estable** (prioridad A; casos rápidos relacionados: 11)
- **CV-05 Insuficiencia cardíaca** (prioridad A; casos rápidos relacionados: 25)
  - CV-06 Fibrilación auricular y otras arritmias (B)
  - CV-07 Valvulopatías (estenosis aórtica, insuficiencia mitral, estenosis mitral) (B)
- **CV-10 Enfermedad tromboembólica venosa (TVP y TEP)** (prioridad A; casos rápidos relacionados: 19)
  - RE-05 Tromboembolismo de pulmón (A)
- **RE-01 Neumonía adquirida en la comunidad (adulto y niño)** (prioridad A; casos rápidos relacionados: 18)
  - RE-02 Infecciones respiratorias agudas virales (influenza, COVID-19, VSR) (B)
- **RE-03 Asma (niño y adulto)** (prioridad A; casos rápidos relacionados: 17)
  - RE-04 EPOC (A)
  - RE-10 Bronquiectasias, intersticiopatías y fibrosis quística (D)
- **NE-01 Accidente cerebrovascular (isquémico, hemorrágico, AIT)** (prioridad A; casos rápidos relacionados: 25)
  - NE-02 Hemorragia subaracnoidea (B)
  - NE-09 Neuropatías periféricas y enfermedad neuromuscular (Guillain-Barré, miastenia, polineuropatía) (C)
  - NE-10 Esclerosis múltiple y neuritis óptica (D)
- **NE-03 Epilepsia y crisis convulsivas (incluye status y convulsión febril)** (prioridad A; casos rápidos relacionados: 11)
  - NE-15 Neurocisticercosis y parasitosis del sistema nervioso (D)
- **NE-05 Meningitis y encefalitis (adulto, niño y neonato)** (prioridad A; casos rápidos relacionados: 9)
- **SM-01 Depresión** (prioridad A; casos rápidos relacionados: 28)
  - NE-16 Trastornos neurológicos funcionales (D)
  - SM-02 Trastornos de ansiedad y pánico (B)
  - SM-03 Conducta suicida e intento de suicidio (A)
  - SM-04 Trastornos mentales graves: bipolaridad, esquizofrenia y trastornos de la personalidad (C)
  - OB-15 Salud mental perinatal (depresión posparto, psicosis puerperal) (C)
- **SM-05 Consumo problemático de alcohol y otras sustancias** (prioridad A; casos rápidos relacionados: 19)
  - UR-04 Intoxicación alcohólica aguda y abstinencia (A)
- **EN-01 Diabetes mellitus (tipo 1, tipo 2, gestacional y otras)** (prioridad A; casos rápidos relacionados: 48)
  - EN-02 Complicaciones agudas de la diabetes (cetoacidosis, estado hiperosmolar, hipoglucemia) (A)
  - EN-03 Obesidad y síndrome metabólico (A)
  - OB-06 Diabetes gestacional y pregestacional (A)
  - PE-09 Diabetes tipo 1 en la infancia (A)
- **EN-04 Hipotiroidismo e hipertiroidismo** (prioridad A; casos rápidos relacionados: 19)
  - EN-05 Nódulo tiroideo y cáncer de tiroides (B)
- **EN-06 Patología suprarrenal (insuficiencia, Cushing, hiperaldosteronismo, feocromocitoma, incidentaloma)** (prioridad B; casos rápidos relacionados: 13)
  - EN-07 Hipófisis (prolactinoma, acromegalia, diabetes insípida, SIADH, Sheehan) (C)
- **EN-09 Osteoporosis** (prioridad A; casos rápidos relacionados: 5)
  - GI-07 Climaterio y menopausia (A)
- **NU-01 Lesión renal aguda** (prioridad A; casos rápidos relacionados: 6)
- **NU-02 Enfermedad renal crónica** (prioridad A; casos rápidos relacionados: 9)
  - NU-05 Síndrome nefrótico y síndrome nefrítico (incluye glomerulonefritis postestreptocócica) (B)
- **NU-03 Infección urinaria (cistitis, pielonefritis, en embarazo, asociada a sonda, en niños)** (prioridad A; casos rápidos relacionados: 21)
  - PE-14 Enuresis, ITU recurrente y reflujo vesicoureteral (C)
- **GA-02 Úlcera péptica y Helicobacter pylori** (prioridad A; casos rápidos relacionados: 17)
  - GA-01 Enfermedad por reflujo gastroesofágico, dispepsia y trastornos esofágicos (acalasia, esofagitis eosinofílica) (B)
  - GA-11 Síndrome de intestino irritable y constipación (C)
- **GA-06 Hepatitis virales (A, B, C) y hepatitis tóxicas** (prioridad A; casos rápidos relacionados: 13)
- **GA-07 Cirrosis e hipertensión portal (incluye hepatopatía alcohólica)** (prioridad A; casos rápidos relacionados: 13)
  - GA-13 Hepatopatías metabólicas y autoinmunes (Wilson, hemocromatosis, hepatitis autoinmune, colangitis biliar) (D)
  - GA-05 Hígado graso asociado a disfunción metabólica (B)
- **GA-09 Enfermedad celíaca, diarrea crónica y malabsorción** (prioridad B; casos rápidos relacionados: 8)
  - GA-10 Enfermedad inflamatoria intestinal (C)
- **HE-01 Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia)** (prioridad A; casos rápidos relacionados: 12)
- **HE-04 Trastornos de la coagulación (hemofilia, von Willebrand, CID, anticoagulación)** (prioridad B; casos rápidos relacionados: 28)
  - HE-03 Púrpuras y trastornos plaquetarios (PTI, PTT, SUH) (B)
- **ON-01 Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas)** (prioridad A; casos rápidos relacionados: 44)
  - RE-09 Cáncer de pulmón y nódulo pulmonar (A)
  - ON-03 Cáncer colorrectal (A)
  - ON-04 Cáncer gástrico y de esófago (B)
  - ON-05 Cáncer de próstata (A)
  - ON-06 Cáncer de páncreas, hígado y vía biliar (C)
  - ON-07 Cáncer renal, vesical y testicular (C)
  - ON-11 Tumores del sistema nervioso, óseos y pediátricos (Wilms, neuroblastoma, osteosarcoma) (D)
  - ON-13 Cáncer de laringe y de cabeza y cuello (D)
- **ON-02 Cánceres de la mujer: cervicouterino (VPH) y de mama** (prioridad A; casos rápidos relacionados: 13)
  - CI-10 Patología mamaria benigna y cáncer de mama (A)
  - ON-09 Cáncer de endometrio y de ovario (B)
- **ON-08 Hemato-oncología: leucemias, linfomas y mieloma** (prioridad B; casos rápidos relacionados: 12)
  - HE-02 Leucemias (B)
  - HE-05 Linfomas y mieloma (B)
  - HE-06 Neoplasias mieloproliferativas y mielodisplasia (D)
- **ON-10 Cáncer de piel (basocelular, espinocelular, melanoma)** (prioridad A; casos rápidos relacionados: 4)
  - DE-09 Hidroarsenicismo crónico regional endémico (HACRE) y dermatosis precancerosas (C)
- **IN-01 Sepsis y shock séptico** (prioridad A; casos rápidos relacionados: 9)
  - CV-08 Endocarditis infecciosa (B)
- **IN-03 Tuberculosis** (prioridad A; casos rápidos relacionados: 9)
- **IN-04 Infección por VIH y sida** (prioridad A; casos rápidos relacionados: 11)
- **IN-05 Infecciones de transmisión sexual (sífilis, gonococo, clamidia, herpes genital, VPH, tricomonas)** (prioridad A; casos rápidos relacionados: 22)
  - GI-02 Vulvovaginitis y enfermedad inflamatoria pélvica (A)
- **IN-06 Dengue y otras arbovirosis (zika, chikungunya, fiebre amarilla)** (prioridad A; casos rápidos relacionados: 8)
- **IN-07 Enfermedad de Chagas (aguda, crónica y congénita)** (prioridad A; casos rápidos relacionados: 6)
- **IN-08 Zoonosis y enfermedades regionales (hantavirus, leptospirosis, brucelosis, triquinosis, psitacosis)** (prioridad B; casos rápidos relacionados: 14)
  - IN-20 Botulismo (alimentario y del lactante) (C)
  - CI-09 Hidatidosis (quiste hidatídico) (B)
  - IN-15 Parasitosis y micosis regionales (leishmaniasis, paludismo importado, paracoccidioidomicosis) (D)
- **IN-13 Exantemas infecciosos de la infancia y enfermedades inmunoprevenibles (sarampión, rubéola, varicela, escarlatina, parotiditis, coqueluche)** (prioridad A; casos rápidos relacionados: 20)
  - IN-11 Tétanos, rabia y heridas por mordedura (A)
  - RH-09 Fiebre reumática (C)
- **RH-01 Artritis reumatoidea** (prioridad A; casos rápidos relacionados: 23)
  - RH-02 Lupus eritematoso sistémico y conectivopatías (esclerodermia, Sjögren, dermatomiositis) (B)
  - RH-05 Espondiloartritis (espondilitis anquilosante, artritis psoriásica, reactiva) (C)
  - RH-07 Polimialgia reumática, arteritis temporal y vasculitis (C)
  - PE-10 Kawasaki y vasculitis de la infancia (Schönlein-Henoch) (C)
- **AL-01 Anafilaxia, urticaria y angioedema** (prioridad A; casos rápidos relacionados: 8)
  - AL-02 Reacciones adversas graves a fármacos (Stevens-Johnson, NET, DRESS) (B)
  - DE-04 Urticaria crónica y prurito (C)
- **TR-01 Fracturas y luxaciones: principios y lesiones frecuentes** (prioridad A; casos rápidos relacionados: 39)
  - IN-10 Infecciones osteoarticulares (osteomielitis y artritis séptica) (B)
  - RH-06 Artrosis (A)
  - TR-03 Fractura de cadera en el adulto mayor (A)
  - TR-04 Fracturas expuestas y síndrome compartimental (A)
  - TR-05 Ortopedia infantil (displasia de cadera, epifisiólisis, Perthes, fracturas en niños, pronación dolorosa) (B)
  - TR-08 Lesiones deportivas de rodilla y hombro (LCA, menisco, manguito rotador) (C)
  - TR-09 Síndromes de atrapamiento (túnel carpiano) (C)
- **TR-02 Politraumatismo (ABCDE), trauma de tórax y abdomen** (prioridad A; casos rápidos relacionados: 20)
  - RE-06 Neumotórax (B)
  - CI-08 Quemaduras (A)
  - TR-07 Traumatismo craneoencefálico (incluye hematomas epidural y subdural) (A)
  - UR-07 Electrocución y trauma por electricidad (D)
  - SC-10 Lesiones por siniestros viales y prevención de lesiones (B)
- **DE-01 Lesiones elementales y dermatosis frecuentes (campaña de piel)** (prioridad A; casos rápidos relacionados: 44)
  - IN-09 Infecciones de piel y partes blandas (impétigo, erisipela, celulitis, abscesos, fascitis necrotizante) (A)
  - IN-18 Herpes simple y herpes zóster (B)
  - DE-02 Psoriasis (B)
  - DE-03 Dermatitis (atópica, de contacto, seborreica, del pañal) (A)
  - DE-05 Micosis superficiales, escabiosis y pediculosis (A)
  - DE-06 Acné y rosácea (B)
  - DE-07 Dermatosis ampollares (pénfigo y penfigoide) (D)
  - DE-08 Lepra (C)
  - DE-10 Pitiriasis rosada, vitiligo, alopecias y otras dermatosis (D)
- **OF-03 Glaucoma (crónico de ángulo abierto y agudo de ángulo cerrado)** (prioridad A; casos rápidos relacionados: 6)
  - OF-04 Retinopatías (diabética, hipertensiva, desprendimiento, oclusiones vasculares, DMAE) (A)
  - OF-06 Cataratas (B)
- **GI-01 Anticoncepción y planificación familiar** (prioridad A; casos rápidos relacionados: 4)
  - SC-04 Salud sexual y reproductiva, embarazo adolescente (A)
- **OB-01 Embarazo normal y control prenatal** (prioridad A; casos rápidos relacionados: 52)
  - IN-14 Toxoplasmosis y otras infecciones de transmisión vertical (TORCH, estreptococo B, CMV) (B)
  - OB-03 Parto normal, puerperio y lactancia (A)
  - OB-05 Amenaza de parto pretérmino y rotura prematura de membranas (A)
  - OB-07 Restricción del crecimiento fetal, oligoamnios y bienestar fetal (B)
  - OB-08 Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU) (A)
  - OB-09 Isoinmunización Rh (C)
  - OB-10 Hiperémesis gravídica (C)
  - OB-14 Infección puerperal y mastitis (B)
- **OB-04 Estados hipertensivos del embarazo (preeclampsia, eclampsia, HELLP)** (prioridad A; casos rápidos relacionados: 5)
- **OB-11 Hemorragias obstétricas (módulo): primera mitad, segunda mitad y posparto** (prioridad A; casos rápidos relacionados: 22)
  - OB-02 Hemorragias de la primera mitad (aborto, embarazo ectópico, mola) (A)
  - OB-12 Hemorragia posparto (A)
  - OB-13 Placenta previa, desprendimiento y acretismo (A)
  - ML-02 Interrupción voluntaria y legal del embarazo (B)
- **PE-01 Control de salud, crecimiento y desarrollo del niño y el adolescente** (prioridad A; casos rápidos relacionados: 35)
  - CV-15 Cardiopatías congénitas (C)
  - SM-06 Trastornos de la conducta alimentaria (C)
  - SM-08 TDAH y trastornos del neurodesarrollo (TEA) (C)
  - OF-09 Estrabismo, ambliopía y defectos de refracción (B)
  - OR-05 Hipoacusia (súbita, del adulto mayor y pesquisa neonatal) (C)
  - PE-05 Desnutrición, obesidad infantil y alimentación (A)
  - PE-08 Lactancia materna y alimentación del lactante (A)
  - PE-12 Salud del adolescente (consumos, sexualidad, salud mental) (B)
  - PE-13 Muerte súbita del lactante, BRUE y sueño seguro (C)
- **PE-02 Diarrea aguda y deshidratación en el niño** (prioridad A; casos rápidos relacionados: 16)
  - NU-06 Síndrome urémico hemolítico (A)
  - GA-04 Diarrea aguda en adultos y parasitosis intestinales (B)
- **PE-03 Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis)** (prioridad A; casos rápidos relacionados: 31)
  - OR-01 Otitis media aguda, otitis externa y mastoiditis (B)
  - OR-02 Faringoamigdalitis y absceso periamigdalino (A)
  - OR-03 Rinosinusitis y rinitis alérgica (C)
  - OR-06 Cuerpo extraño en vía aérea y laringitis (crup, epiglotitis) (A)
- **NN-01 Recién nacido normal y adaptación neonatal (incluye reanimación)** (prioridad A; casos rápidos relacionados: 15)
  - NN-02 Prematurez y síndrome de dificultad respiratoria (A)
  - NN-03 Sepsis neonatal y conjuntivitis neonatal (A)
  - NN-04 Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera) (A)
  - NN-05 Sífilis y Chagas congénitos (A)
  - NN-06 Ictericia neonatal (A)
  - NN-07 Hipoglucemia neonatal y asfixia perinatal (B)
- **UR-02 Intoxicaciones medicamentosas (paracetamol, benzodiacepinas, tricíclicos, digoxina, litio, opioides)** (prioridad A; casos rápidos relacionados: 23)
  - UR-03 Intoxicaciones ambientales (monóxido de carbono, organofosforados, cáusticos, plantas) (A)
  - UR-08 Reacciones extrapiramidales y síndromes por psicofármacos (C)
- **UR-05 Envenenamiento por animales ponzoñosos (ofidismo, escorpionismo, latrodectismo, loxoscelismo)** (prioridad B; casos rápidos relacionados: 5)
- **SC-05 Tabaquismo** (prioridad A; casos rápidos relacionados: 1)
- **ML-01 Violencia de género, violencia sexual y maltrato (abordaje y obligaciones legales)** (prioridad A; casos rápidos relacionados: 4)
  - PE-06 Maltrato infantil y abuso sexual (A)
- **TX-03 Abdomen agudo** (prioridad A; casos rápidos relacionados: 58)
  - NU-04 Litiasis urinaria y cólico renal (B)
  - NU-08 Escroto agudo (torsión testicular, epididimitis) y varicocele (B)
  - GA-08 Pancreatitis aguda y crónica (A)
  - CI-01 Apendicitis aguda (adulto, niño, embarazo, adulto mayor) (A)
  - CI-02 Patología biliar (cólico, colecistitis, coledocolitiasis, colangitis) (A)
  - CI-03 Obstrucción intestinal y hernias de la pared abdominal (A)
  - CI-04 Peritonitis y abscesos intraabdominales (A)
  - CI-05 Diverticulitis (B)
  - CI-06 Isquemia mesentérica (B)
  - GI-05 Abdomen agudo ginecológico (torsión anexial, quiste roto, embarazo ectópico) (A)
  - PE-11 Patología quirúrgica pediátrica (estenosis pilórica, invaginación, criptorquidia, hernia inguinal) (B)

### Módulo integrador (27)

- **CV-12 Síncope** (prioridad B; casos rápidos relacionados: 4)
- **RE-07 Derrame pleural** (prioridad B; casos rápidos relacionados: 3)
- **NE-04 Cefaleas (migraña, tensional, en racimos, signos de alarma)** (prioridad B; casos rápidos relacionados: 12)
  - NE-13 Parálisis facial periférica y neuralgias (Bell, trigémino, posherpética) (C)
- **NE-06 Delirium y síndrome confusional** (prioridad A; casos rápidos relacionados: 3)
- **NE-12 Vértigo y mareo (VPPB, neuritis vestibular, vértigo central)** (prioridad C; casos rápidos relacionados: 2)
- **RE-12 Tos crónica (módulo)** (prioridad C; casos rápidos relacionados: 1)
- **GA-03 Hemorragia digestiva alta y baja** (prioridad A; casos rápidos relacionados: 7)
- **CI-12 Patología vascular periférica (módulo)** (prioridad B; casos rápidos relacionados: 7)
  - CV-11 Enfermedad de la aorta (aneurisma y disección) (B)
  - CV-14 Enfermedad arterial periférica e isquemia aguda de miembro (B)
  - CI-11 Insuficiencia venosa crónica, várices y úlceras de miembros inferiores (C)
- **ON-12 Urgencias oncológicas (neutropenia febril, compresión medular, hipercalcemia, lisis tumoral, vena cava superior)** (prioridad B; casos rápidos relacionados: 6)
- **IN-02 Síndrome febril y fiebre de origen desconocido** (prioridad A; casos rápidos relacionados: 7)
  - IN-16 Fiebre tifoidea (D)
  - IN-17 Mononucleosis y síndrome mononucleósico (C)
  - PE-04 Fiebre sin foco en el lactante y niño pequeño (B)
- **RH-04 Monoartritis y poliartritis (módulo de dolor articular)** (prioridad A; casos rápidos relacionados: 5)
  - RH-03 Gota y artropatía por cristales (B)
  - RH-08 Fibromialgia (D)
- **TR-06 Lumbalgia, ciática y patología de columna** (prioridad A; casos rápidos relacionados: 10)
  - NE-11 Compresión medular y síndrome de cola de caballo (B)
- **OF-01 Ojo rojo (conjuntivitis, queratitis, uveítis, glaucoma agudo, trauma)** (prioridad A; casos rápidos relacionados: 12)
  - OF-02 Conjuntivitis y queratitis (B)
  - OF-08 Traumatismos oculares y quemaduras químicas (B)
  - OF-10 Celulitis orbitaria y patología de anexos (C)
- **OF-05 Pérdida aguda de la visión (módulo)** (prioridad B; casos rápidos relacionados: 3)
  - OF-07 Neuroftalmología (neuritis óptica, edema de papila, diplopía) (C)
- **GI-03 Sangrado uterino anormal** (prioridad A; casos rápidos relacionados: 16)
  - EN-10 Hipogonadismo e insuficiencia ovárica (D)
  - GI-04 Miomatosis, endometriosis y quistes de ovario (B)
  - GI-06 Amenorrea y síndrome de ovario poliquístico (B)
  - GI-08 Prolapso genital e incontinencia (C)
  - GI-10 Ginecología infantojuvenil (vulvovaginitis prepuberal, liquen escleroso) (D)
- **PE-07 Urgencias pediátricas: dificultad respiratoria, shock y convulsiones** (prioridad A; casos rápidos relacionados: 0)
- **GE-01 Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia)** (prioridad A; casos rápidos relacionados: 33)
  - NE-07 Demencias (Alzheimer, vascular, cuerpos de Lewy, frontotemporal) (B)
  - NE-08 Enfermedad de Parkinson y trastornos del movimiento (C)
  - NU-07 Hiperplasia prostática benigna y retención urinaria (B)
  - NU-09 Incontinencia urinaria (C)
- **TX-01 Dolor torácico** (prioridad A; casos rápidos relacionados: 3)
  - CV-09 Pericarditis y taponamiento cardíaco (B)
- **TX-02 Disnea** (prioridad A; casos rápidos relacionados: 0)
- **TX-04 Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico)** (prioridad A; casos rápidos relacionados: 4)
- **TX-05 Alteración del sensorio y coma** (prioridad A; casos rápidos relacionados: 3)
  - NE-14 Otras urgencias neurológicas (trombosis venosa cerebral, encefalopatía posterior reversible, Wernicke) (C)
- **TX-06 Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases)** (prioridad A; casos rápidos relacionados: 14)
  - EN-08 Calcio y paratiroides (hiperparatiroidismo, hipocalcemia) (C)
- **TX-07 Hemorragias (abordaje y transfusión)** (prioridad B; casos rápidos relacionados: 4)
  - GA-12 Patología anorrectal (hemorroides, fisura, absceso y fístula) (C)
- **TX-08 Edema (cardíaco, renal, hepático, venoso, linfático)** (prioridad B; casos rápidos relacionados: 0)
- **TX-09 Síndrome ictérico** (prioridad B; casos rápidos relacionados: 0)
- **TX-10 Adenopatías y síndrome mononucleósico** (prioridad C; casos rápidos relacionados: 1)
- **TX-11 Pérdida de peso involuntaria** (prioridad C; casos rápidos relacionados: 0)

### Misión transversal (24)

- CV-13 Paro cardiorrespiratorio y reanimación (A)
- RE-08 Insuficiencia respiratoria aguda e interpretación de gases (A)
- SM-07 Insomnio y uso racional de hipnóticos (C)
- CI-07 Heridas, infección del sitio quirúrgico y cuidado perioperatorio (B)
- CI-13 Nutrición clínica y paciente quirúrgico (C)
- CI-14 Cuidados paliativos y dolor oncológico (B)
- HE-07 Transfusión de hemoderivados y reacciones transfusionales (C)
- IN-12 Infecciones asociadas al cuidado de la salud y uso racional de antimicrobianos (B)
- IN-19 Infecciones emergentes y viajero (mpox, malaria, fiebres hemorrágicas) (D)
- GI-09 Infertilidad: estudio inicial de la pareja (C)
- UR-01 Abordaje inicial del paciente crítico (ABCDE) (A)
- UR-06 Trastornos por calor, frío y ahogamiento (C)
- SC-01 Determinantes de la salud, APS y sistema de salud argentino (A)
- SC-02 Tamizajes en el adulto (cáncer de cuello, mama, colon; HTA, diabetes, dislipemia) (A)
- SC-03 Calendario nacional de vacunación e inmunoprevenibles (A)
- SC-06 Alimentación saludable, sedentarismo y enfermedades crónicas no transmisibles (A)
- SC-07 Salud ambiental (agua segura, HACRE, residuos, monóxido) (B)
- SC-08 Vigilancia epidemiológica, notificación obligatoria y brotes (A)
- SC-09 Epidemiología clínica y lectura crítica (sensibilidad, especificidad, NNT, sesgos) (A)
- SC-11 Uso racional de medicamentos y farmacovigilancia (A)
- ML-03 Consentimiento informado, secreto profesional y certificado de defunción (C)
- TX-12 Interpretación de laboratorio, ECG e imágenes básicas (A)
- TX-13 Farmacología por grupos (mecanismos, efectos adversos, interacciones) (A)
- TX-14 Anatomía aplicada (A)

## 8. Contenido ya existente en For her

De los 838 casos rápidos actuales, 838 quedan vinculados a algún elemento de la matriz por coincidencia de nombre (aproximado).

Elementos con palabra clave y sin ningún caso rápido todavía: 0.

Casos rápidos que no quedaron vinculados (0): 
