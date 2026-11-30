# MediQuest — Matriz maestra de patologías (auditoría y base curricular)

Estado: versión 1 para revisión. Fecha: 2026-11-30.
Alcance: auditoría de la matriz y construcción de la base curricular. No incluye el diseño de campañas individuales ni código de la app.

## Archivos

| Archivo | Qué es |
|---|---|
| `04-matriz-maestra.md` (este) | Documento maestro: auditoría, criterios, análisis curricular, arquitectura, ranking y faltantes. |
| `matriz/datos.py` | **Fuente única** de la matriz: 266 elementos con todos sus campos. Se edita acá. |
| `matriz/matriz-maestra.csv` | La matriz completa en una tabla, lista para abrir en Excel o Sheets o importar a una base de datos. Generada. |
| `matriz/vistas.md` | Vistas generadas: por prioridad, por especialidad, por tipo, mapeo contra las 14 materias, cobertura, nodos y arquitectura. |
| `matriz/generar.py` | Valida la matriz (ids únicos, relaciones existentes, que cada contenido cuelgue de una campaña o módulo) y genera el CSV y las vistas. |

Para actualizar: editar `datos.py` y correr `python3 docs/mediquest/matriz/generar.py` desde la raíz del repo.

---

## 0. Método y grado de evidencia

### Fuentes usadas

1. **Matriz inicial y ampliaciones** del prompt (secciones 1 y 2).
2. **Plan de estudio integrado del usuario** (PDF del 2026-11-04), cargado en `lib/programa/ejes.ts`: 10 ejes clínicos y 10 problemas complementarios, cada uno con sus patologías y las filas por materia.
3. **Programas oficiales de la FCM-UNC, revisión 2024**, resumidos por unidad en `lib/programa/materias.ts` (fuente: PROGRAMAS-2024 publicado por la facultad). Se usaron para verificar qué materia nombra cada tema.
4. **Los 838 casos clínicos de For her**, como control de faltantes: cada caso tenía que poder ubicarse en algún elemento de la matriz.

### Cuatro grados de evidencia, separados en la matriz

| Grado | Qué significa | Dónde se ve |
|---|---|---|
| **Evidencia verificada** | La unidad del programa oficial FCM 2024 nombra el tema en esa materia. | Columna `en_programa_oficial` (✓ en el mapeo). |
| **Matriz del usuario** | El tema estaba en la matriz inicial, en las ampliaciones o en el plan integrado. | Columna `origen`. |
| **Inferencia curricular** | Relación de una materia con el tema que propongo por su contenido, sin que el programa lo nombre. | Columnas `materias_directas` e `indirectas` sin ✓. |
| **Propuesta estratégica** | Prioridad, arquitectura (campaña, módulo, misión) y ranking. | Columnas `prioridad`, `arquitectura` y la sección 9. |

Advertencias honestas:
- La verificación de programas se hizo **contra el resumen cargado en el repo**, no contra el PDF original en esta sesión. Antes de usar la matriz como fuente para otros estudiantes hay que contrastarla con los programas completos.
- **No hay cifras epidemiológicas.** La importancia epidemiológica es cualitativa (alta, media, baja, regional) y toda afirmación del tipo "primera causa de…" está marcada "a verificar". Las fuentes para verificarlas son la Encuesta Nacional de Factores de Riesgo, el Boletín Epidemiológico Nacional, las estadísticas vitales de la DEIS y los informes del Ministerio de Salud.
- **No hay datos de frecuencia en exámenes.** La relevancia para el examen se infirió de su presencia en programas y en el plan integrado, no de estadísticas de mesas.

---

## 1. Auditoría de la matriz inicial (entregable 1)

### 1.1 Problemas estructurales detectados

1. **Mezcla de tipos.** La lista ponía en el mismo nivel enfermedades (diabetes), síndromes (insuficiencia cardíaca, sepsis), trastornos bioquímicos (hiponatremia), grupos de lesiones (fracturas), agentes (VPH) y situaciones (politraumatismo). Ahora cada elemento tiene un **tipo** de ocho categorías (sección 5).
2. **Duplicados con nombres distintos.** Por ejemplo, "infección urinaria" y "pielonefritis"; "osteomielitis", "artritis séptica" e "infecciones osteoarticulares"; "meningitis" y "meningitis pediátrica"; "síndrome nefrótico" y "síndrome nefrótico infantil".
3. **Agrupaciones demasiado amplias** que no permiten enseñar: "fracturas", "retinopatías", "dermatitis", "artritis inflamatoria", "hemorragia obstétrica", "infecciones respiratorias pediátricas".
4. **Sesgo hacia la clínica médica del adulto.** El núcleo de 15 propuesto no tocaba Traumatología ni Dermatología y apenas Ginecología, aunque son 3 de las 14 materias.
5. **Áreas enteras ausentes:** otorrinolaringología, neonatología, toxicología, urgencias básicas (paro cardiorrespiratorio), geriatría, medicina legal y la mayor parte de la prevención.
6. **Faltaba la fisiología de la normalidad como situación:** embarazo normal, recién nacido normal y control del niño sano. Son el marco para enseñar sus patologías.

### 1.2 Qué se mantiene, subdivide, fusiona, reubica y elimina

| Elemento original | Decisión | Resultado en la matriz | Motivo |
|---|---|---|---|
| Diabetes mellitus | Se mantiene | EN-01, campaña | Nodo integrador máximo |
| Hipertensión arterial | Se mantiene y se amplía | CV-01 "HTA y riesgo cardiovascular global", con dislipemia (CV-02) adentro | Enseñar el riesgo cardiovascular global, no la presión aislada |
| Aterosclerosis | Se reclasifica | CV-03, trastorno fisiopatológico dentro de CV-01 | Es un proceso, no una enfermedad que se diagnostica sola |
| Obesidad | Se reubica | EN-03 "Obesidad y síndrome metabólico", dentro de diabetes | Comparte fisiopatología y casos |
| VIH / SIDA | Se mantiene | IN-04, campaña | — |
| Tuberculosis | Se mantiene | IN-03, campaña | — |
| Sepsis | Se mantiene | IN-01, campaña | — |
| Neumonía | Se precisa | RE-01 "NAC (adulto y niño)"; la intrahospitalaria pasa a IN-12 | Distinta microbiología y abordaje |
| Infección urinaria | Se fusiona con "pielonefritis" | NU-03, con cistitis, pielonefritis, embarazo, sonda y niños | Duplicado |
| ITS, sífilis congénita, VPH | Se reorganizan | IN-05 campaña de ITS con la sífilis como eje; NN-05 sífilis y Chagas congénitos; ON-02 cáncer cervicouterino con VPH | El VPH es un agente; su valor curricular está en ITS y en cáncer de cuello |
| Dengue | Se amplía | IN-06 "Dengue y otras arbovirosis" | Zika, chikungunya y fiebre amarilla comparten vigilancia y vector |
| Tétanos | Se amplía | IN-11 "Tétanos, rabia y mordeduras" | Misma lógica de profilaxis posexposición |
| Cáncer cervicouterino y mamario | Se agrupan | ON-02 "Cánceres de la mujer" | Comparten tamizaje y programa |
| Endometriosis | Se agrupa | GI-04 con miomas y quistes | Patología benigna pelviana, como en el programa |
| Embarazo ectópico | Se reubica | OB-02, hemorragias de la primera mitad; y GI-05, abdomen agudo ginecológico | — |
| Hemorragia obstétrica | Se subdivide | OB-11, campaña con tres arcos: primera mitad (OB-02), segunda mitad (OB-13) y posparto (OB-12) | Demasiado amplia |
| Preeclampsia / eclampsia | Se mantiene y se amplía | OB-04 "Estados hipertensivos del embarazo" con HELLP | — |
| Anemia ferropénica | Se amplía | HE-01, campaña de síndrome anémico con todos los tipos | La ferropénica sola no enseña el razonamiento de la anemia |
| Fracturas | Se subdivide | TR-01, campaña de principios con lesiones frecuentes, más TR-03 cadera, TR-04 expuestas y TR-05 ortopedia infantil | Demasiado amplia |
| Osteoporosis | Se mantiene | EN-09, campaña | — |
| Artritis inflamatoria | Se subdivide | RH-01 artritis reumatoidea, RH-05 espondiloartritis, RH-03 gota y RH-04 módulo de monoartritis y poliartritis | Término ambiguo |
| Osteomielitis, artritis séptica | Se fusionan | IN-10 "Infecciones osteoarticulares" | Triplicado con la ampliación |
| Asma | Se mantiene | RE-03, campaña con EPOC adentro | Comparten la unidad de Farmacología II |
| Enfermedad renal crónica | Se mantiene | NU-02, campaña | — |
| Enfermedad celíaca | Se amplía | GA-09 "Celiaquía, diarrea crónica y malabsorción" | — |
| Cáncer de piel / melanoma | Se subdivide | ON-10 con basocelular, espinocelular, melanoma y precancerosas | Tres entidades distintas |
| Dermatitis | Se subdivide | DE-03 atópica, de contacto, seborreica y del pañal | Término ambiguo |
| Psoriasis | Se mantiene | DE-02 | — |
| Glaucoma, cataratas | Se mantienen | OF-03 (campaña) y OF-06 | — |
| Retinopatías | Se subdividen | OF-04 con diabética, hipertensiva, desprendimiento, oclusiones y DMAE | Demasiado amplia |

### 1.3 Ampliaciones: qué se depuró

- **Duplicados fusionados:**
  - "Fibrilación auricular" con "arritmias" (CV-06).
  - "Meningitis y encefalitis" con "meningitis pediátrica" (NE-05).
  - "Síndrome nefrótico" y "síndrome nefrítico", del adulto y del niño, en un único NU-05: son síndromes.
  - "Hiponatremia/hipernatremia" con "hiperkalemia/hipokalemia" (TX-06, módulo de medio interno).
  - "Gastroenteritis aguda" con "deshidratación pediátrica" (PE-02).
  - "Celulitis y erisipela" con "abscesos cutáneos" (IN-09).
  - "Politraumatismo" con "trauma torácico" y "trauma abdominal" (TR-02).
  - "Hernias" con "obstrucción intestinal" (CI-03).
  - "Alcohol" con "sustancias" (SM-05).
- **Reclasificados como módulos y no como campañas:**
  - Abdomen agudo (TX-03; es campaña-módulo porque contiene a sus causas).
  - Shock (TX-04).
  - Hemorragia digestiva (GA-03).
  - Síndrome febril (IN-02).
  - Derrame pleural (RE-07).
  - Delirium (NE-06).
  - Lumbalgia (TR-06).
  - Sangrado uterino anormal (GI-03).
- **"Patología biliar"** deja de ser campaña propia: es un arco del módulo de abdomen agudo (CI-02).
- **"Diabetes tipo 1 en pediatría"** y **"diabetes gestacional"** quedan dentro de la campaña de diabetes, como misiones con su materia.
- **Baja prioridad por contexto argentino:**
  - Fiebre tifoidea y paludismo: importados o de baja frecuencia (a verificar), quedan como diferenciales del síndrome febril.
  - Leishmaniasis: regional.
- **Nada se eliminó por irrelevante.** Lo que no entra en el núcleo quedó con prioridad C o D.

### 1.4 Faltantes detectados (agregados en la auditoría)

Hay 106 elementos con origen "agregado en la auditoría". Los más importantes:

| Faltante | Por qué |
|---|---|
| **Paro cardiorrespiratorio y reanimación** (CV-13) | Competencia básica de todo médico; no estaba en ninguna lista. |
| **Síndrome urémico hemolítico** (NU-06) | Problema de alta relevancia en Argentina (dato a verificar con el Ministerio de Salud); integra pediatría, riñón, hematología y salud pública. |
| **Anafilaxia, urticaria y angioedema** (AL-01) | Urgencia de minutos; inmunopatología y dermatología del programa. |
| **Intoxicaciones** (UR-02, UR-03, UR-05) | Medicamentosas, monóxido de carbono, organofosforados y animales ponzoñosos: relevantes en guardia y en el contexto argentino. |
| **Embarazo normal, recién nacido normal y control del niño sano** (OB-01, NN-01, PE-01) | Son el marco de la obstetricia y la pediatría del programa. |
| **Anticoncepción** (GI-01) | Tiene unidad en Ginecología, Farmacología I y Salud Comunitaria II. |
| **Tabaquismo** (SC-05) | Principal causa evitable de enfermedad; integra EPOC, cáncer, cardiovascular y embarazo. |
| **Dislipemia** (CV-02) | Base del riesgo cardiovascular; unidad de Farmacología I. |
| **Enfermedad tromboembólica venosa** (CV-10) | Atraviesa cirugía, traumatología, obstetricia y oncología. |
| **Zoonosis regionales** (IN-08, CI-09) | Hantavirus, leptospirosis, brucelosis, triquinosis e hidatidosis: programa de Infectología y de Salud Comunitaria III. |
| **Exantemas e inmunoprevenibles** (IN-13) | Sarampión, rubéola, varicela, escarlatina y coqueluche; vacunas y notificación. |
| **Otorrinolaringología** (OR-01 a OR-06) | Área ausente: faringitis, otitis, sinusitis, epistaxis, hipoacusia, vía aérea. |
| **Ojo rojo y pérdida aguda de la visión** (OF-01, OF-05) | Unidades del programa de Oftalmología. |
| **Lesiones elementales y dermatosis frecuentes** (DE-01, DE-05) | Micosis, escabiosis y pediculosis, muy frecuentes en atención primaria. |
| **HACRE** (DE-09) | Patología regional argentina en el programa de Dermatología; une salud ambiental. |
| **Síndromes geriátricos** (GE-01) | Transición demográfica, polifarmacia y caídas. |
| **Violencia de género, sexual y maltrato** (ML-01, PE-06) | Problema clínico con obligaciones legales. |
| **Interrupción legal del embarazo, consentimiento y certificado de defunción** (ML-02, ML-03) | Medicina legal aplicada. |
| **Cuidados paliativos y dolor** (CI-14) | Escalera analgésica (Farmacología I) y medicina paliativa (Cirugía). |
| **Módulos de síntomas cardinales** (TX-01 a TX-11) | Dolor torácico, disnea, sensorio, edema, ictericia, adenopatías, pérdida de peso y tos crónica. |
| **Competencias transversales** (TX-12 a TX-14, SC-09, SC-11) | Laboratorio, ECG e imágenes, farmacología por grupos, anatomía aplicada, epidemiología clínica y uso racional de medicamentos. |

El control contra los 838 casos rápidos detectó además faltantes que no estaban en ninguna lista:
- neurología: parálisis facial, neuralgias, trombosis venosa cerebral, encefalopatías (NE-13 a NE-16);
- respiratorio: tos crónica (RE-12);
- hígado: hepatopatías metabólicas (GA-13);
- infectología: botulismo (IN-20).

Hoy **los 838 casos quedan vinculados** a algún elemento de la matriz.

---

## 2. La matriz maestra (entregable 2)

La matriz completa está en `matriz/matriz-maestra.csv`. Cada fila tiene estos campos:
- **Identificación:** id, nombre, tipo, área y subcategoría.
- **Prioridad y arquitectura:** prioridad, arquitectura y campaña madre.
- **Materias:** directas, indirectas y en programa oficial.
- **Valoraciones:** importancia en urgencias, epidemiología en Argentina y potencial integrador.
- **Trazabilidad:** origen, estado de validación, justificación, relaciones y cantidad de casos rápidos existentes.

| Total | 266 elementos |
|---|---|
| Por prioridad | A 127 · B 71 · C 51 · D 17 |
| Por tipo | Grupo 102 · Enfermedad 47 · Síndrome 30 · Urgencia 28 · Situación 20 · Módulo 19 · Preventivo 15 · Trastorno fisiopatológico 5 |
| Por arquitectura | Campaña 55 · Módulo integrador 27 · Dentro de otra campaña 160 · Misión transversal 24 |
| Por origen | Matriz inicial 37 · Ampliación 88 · Plan integrado 35 · Auditoría 106 |

El número no se fijó de antemano: sale de recorrer 26 áreas y del control con los casos. "Grupo" es el tipo más frecuente a propósito: agrupa entidades que se enseñan juntas (por ejemplo, "Hepatitis virales A, B y C") sin dejar de nombrarlas a todas.

---

## 3. Criterios de prioridad (entregable 3)

La prioridad es **de desarrollo y cobertura del producto**, no de importancia clínica. Una enfermedad en D puede ser grave; solo no forma parte del núcleo inicial.

| Prioridad | Criterio | Ejemplos |
|---|---|---|
| **A — Indispensable** (127) | Cumple al menos tres: figura en el programa oficial o en el plan integrado; alta frecuencia en atención primaria, guardia o internación en Argentina; riesgo vital tiempo-dependiente; nodo integrador; fundamento de otras patologías. Su omisión deja un hueco evidente en la formación general. | Diabetes, HTA, sepsis, NAC, embarazo, abdomen agudo, TBC, sífilis, politrauma, SUH, paro cardiorrespiratorio |
| **B — Alta relevancia** (71) | Importante y frecuente, pero puede desarrollarse como arco dentro de una campaña A o en una segunda etapa. | Valvulopatías, leucemias, cáncer gástrico, diverticulitis, zoonosis, ortopedia infantil |
| **C — Complementaria** (51) | Valor formativo claro, menor frecuencia o menor integración; se cubre con misiones. | Bronquiectasias, fiebre reumática, IVE, transfusión, enuresis |
| **D — Especializada** (17) | Especializada, rara en el contexto argentino o propia de posgrado. | Esclerosis múltiple, pénfigo, fiebre tifoidea, mielodisplasia, tumores pediátricos |

Por qué hay tantos A: 127 elementos A no equivalen a 127 campañas. Son contenidos que el sistema tiene que cubrir. La mayoría viven **dentro** de una campaña A (apendicitis dentro de abdomen agudo, por ejemplo). Las campañas A son 49 y el orden de desarrollo lo da el ranking de la sección 9.

La lista completa por prioridad está en `vistas.md`, sección 1.

---

## 4. Por especialidad (entregable 4)

`vistas.md`, sección 2, tiene las 26 áreas con su tabla de prioridad, tipo, urgencias, epidemiología e integración. Cantidad de elementos por área:

| Área | Elementos |
|---|---|
| Infectología | 21 |
| Pediatría | 17 |
| Neurología | 16 |
| Obstetricia | 15 |
| Oncología | 14 |
| Transversal (módulos y competencias) | 14 |
| Cirugía general y vascular | 13 |
| Cardiovascular | 12 |
| Gastroenterología y hepatología | 12 |
| Respiratorio | 11 |
| Dermatología | 11 |
| Salud comunitaria y prevención | 11 |
| Endocrino-metabólico | 10 |
| Oftalmología | 10 |
| Ginecología | 10 |
| Urgencias y toxicología | 9 |
| Reumatología | 9 |
| Otorrinolaringología | 8 |
| Nefrourología | 8 |
| Traumatología y ortopedia | 8 |
| Salud mental | 7 |
| Hematología | 7 |
| Neonatología | 7 |
| Medicina legal | 3 |
| Alergia e inmunología | 2 |
| Geriatría | 1 |

## 5. Por tipo de contenido (entregable 5)

Ocho tipos, para no mezclar niveles:

| Tipo | Definición | Ejemplos |
|---|---|---|
| Enfermedad o entidad | Diagnóstico etiológico concreto | Diabetes, tuberculosis, enfermedad de Chagas |
| Grupo de enfermedades | Entidades que se enseñan juntas, cada una nombrada | Hepatitis virales; ITS; cánceres de la mujer |
| Síndrome clínico | Conjunto de signos con varias causas | Insuficiencia cardíaca, sepsis, síndrome nefrótico, ACV |
| Urgencia o emergencia | Situación tiempo-dependiente | Anafilaxia, TEP, hemorragia posparto, politrauma |
| Trastorno fisiopatológico | Alteración de un mecanismo o del medio interno | Shock, aterosclerosis, trastornos hidroelectrolíticos |
| Situación clínica | Escenario sin enfermedad o con marco particular | Embarazo normal, recién nacido, control del niño sano, violencia |
| Módulo de problema | Abordaje de un síntoma con su diagnóstico diferencial | Dolor torácico, disnea, ojo rojo, monoartritis |
| Problema preventivo | Salud pública y prevención | Vacunas, tamizajes, tabaquismo, vigilancia |

Listado completo por tipo: `vistas.md`, sección 3.

---

## 6. Mapeo curricular contra las 14 materias (entregable 6)

El mapeo elemento por elemento está en `vistas.md`, sección 4. Usa tres marcas: ● para relación directa, ○ para indirecta y ✓ cuando el programa oficial nombra el tema.

### 6.1 Cobertura por materia

| Materia | Directa | Indirecta | Verificado en programa | Lectura |
|---|---|---|---|---|
| Patología | 73 | — | 36 | Muy bien cubierta: es transversal por naturaleza. |
| Pediatría | 63 | — | 23 | Muy bien cubierta tras agregar neonatología, niño sano y urgencias. |
| Infectología | 50 | — | 21 | Muy bien cubierta. |
| Ginecología (incluye obstetricia) | 44 | — | 31 | Bien cubierta tras subdividir la hemorragia y agregar embarazo normal. |
| Cirugía | 39 | — | 30 | Bien cubierta. |
| Anatomía | 36 | — | 4 | Cubierta por inferencia. El programa se organiza por regiones y no nombra enfermedades, por eso casi no hay ✓: la anatomía entra como **anatomía aplicada** dentro de cada caso (misión TX-14). |
| Salud Comunitaria II | 26 | — | 15 | Bien cubierta: tamizajes, control del embarazo, niño y adulto. |
| Farmacología Aplicada II | 25 | — | 13 | Adecuada: coincide con sus unidades (antimicrobianos, asma y EPOC, diabetes, gota, osteoporosis, psicofármacos, epilepsia). |
| Farmacología Aplicada I | 22 | — | 14 | Adecuada: HTA, dislipemia, cardiopatía isquémica, insuficiencia cardíaca, dolor, dispepsia y anticoncepción. |
| Dermatología | 21 | — | 18 | Antes casi vacía (3 ítems); ahora cubre las unidades del programa. |
| Salud Comunitaria III | 21 | — | 11 | Adecuada: transmisibles, zoonosis, vigilancia y epidemiología analítica. |
| Traumatología | 16 | — | 11 | Escasa en el núcleo original; ahora cubre sus unidades, pero con pocos elementos A. |
| Oftalmología | 13 | — | 12 | Cubierta, pero con pocos elementos: es la materia más chica. |
| Salud Comunitaria I | 6 | — | 5 | **Escasa**, y es esperable: sus contenidos son conceptuales (determinantes, APS, derecho a la salud, demografía, salud ambiental). Se cubren como misiones transversales y como capa de recuperación en todas las campañas, no como patologías. |

(La columna "indirecta" se ve por elemento en el CSV.)

### 6.2 Qué revela el mapeo

1. **Faltantes importantes de la lista de 14 materias.** Neurología, salud mental, cardiología, neumonología, nefrología, endocrinología y otorrinolaringología **no tienen una materia propia** entre las 14. Su contenido clínico vive en materias de base que el Programa integrado también tiene cargadas: Clínica Médica I y II, Semiología y Farmacología General.
   - **Consecuencia:** si MediQuest mide la cobertura solo contra las 14, campañas como ACV, epilepsia, depresión o insuficiencia cardíaca parecen menos importantes de lo que son.
   - **Recomendación:** medir la cobertura también contra Clínica Médica y Semiología, que ya existen en `lib/programa`.
2. **Redundancias útiles, no problemas.** Infecciones del embarazo y de transmisión vertical aparecen en Ginecología, Infectología, Pediatría y Salud Comunitaria II. No se duplican en la matriz (son un solo elemento, OB-08), pero se marcan en las cuatro materias: es justamente donde la integración rinde.
3. **Farmacología I y II se reparten bien por sistema.** Conviene que cada campaña declare qué unidad de qué farmacología recupera, para que las misiones de farmacología no se pisen.
4. **Salud Comunitaria es la capa que más se recupera.** Vacunas, tamizajes, vigilancia y epidemiología clínica aparecen en decenas de elementos. Por eso conviene diseñarla como **misiones transversales** que se activan dentro de las campañas, no como campañas sueltas.

---

## 7. Mapa de conexiones (entregable 7)

`vistas.md`, sección 6, lista los 30 elementos con más conexiones. Los nodos principales:

| Nodo | Conexiones | Por qué es un nodo |
|---|---|---|
| CV-01 HTA y riesgo cardiovascular | 24 | Lesión de órgano blanco en retina, riñón, corazón y cerebro; preeclampsia; epistaxis; apnea del sueño |
| EN-01 Diabetes | 22 | Toca las 14 materias; une metabolismo, riñón, ojo, pie, embarazo, infecciones y cirugía |
| TX-03 Abdomen agudo | 20 | Contiene apendicitis, biliar, pancreatitis, obstrucción, perforación, causas ginecológicas y urológicas |
| IN-01 Sepsis | 17 | Vía final de neumonía, ITU, peritonitis, meningitis, piel, puerperio y neonato |
| OB-08 Infecciones en el embarazo | 15 | Sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU |
| CV-05 Insuficiencia cardíaca | 13 | Destino de HTA, isquemia, valvulopatías y Chagas |
| SC-03 Vacunación | 13 | Neumonía, hepatitis, VPH, sarampión, tétanos, embarazo |
| HE-01 Anemias | 13 | Celiaquía, riñón, embarazo, nutrición infantil, artritis, cáncer colorrectal |
| GA-07 Cirrosis | 12 | Alcohol, hepatitis, hígado graso, hemorragia, ascitis, cáncer |
| SC-08 Vigilancia | 12 | Dengue, TBC, zoonosis, sarampión, SUH, brotes |

### Cuatro redes que la arquitectura explota a propósito

1. **Red cardiometabólica:** obesidad, insulinorresistencia, diabetes, HTA, dislipemia y aterosclerosis llevan a la cardiopatía isquémica, el ACV, la enfermedad renal crónica, la arteriopatía periférica y la insuficiencia cardíaca. Un paciente con diabetes, HTA y ERC tiene que **recuperar** conceptos de las tres campañas.
2. **Red infecciosa:** el foco (neumonía, ITU, piel, abdomen, SNC) puede llevar a la sepsis y el shock, y de ahí a la lesión renal aguda y la coagulación intravascular, con los antimicrobianos y la vigilancia como capa común.
3. **Red materno-infantil:** el control prenatal (tamizajes, vacunas, ITS) da paso al parto y al recién nacido (pesquisa, ictericia, sepsis neonatal) y después al control del niño sano (crecimiento, nutrición, vacunas).
4. **Red de consumos:** el alcohol y las sustancias se conectan con el hígado, el páncreas, el trauma, la violencia, las intoxicaciones, la conducta suicida y la salud pública.

---

## 8. Arquitectura de campañas (entregable 8)

El detalle de cada campaña y módulo con su contenido está en `vistas.md`, sección 7.

| Nivel | Cuántos | Qué es | Criterio para estar acá |
|---|---|---|---|
| **A. Campañas principales** | 55 | Experiencias profundas con historias clínicas largas, escalera del porqué y examen propio | Entidad o grupo con suficiente fisiopatología, clínica, tratamiento y prevención para sostener varias misiones |
| **B. Módulos integradores** | 27 | Recorridos por síntoma o problema que cruzan campañas | El valor está en el diagnóstico diferencial entre entidades que ya se estudian en otras campañas: dolor torácico, disnea, sensorio, shock, medio interno, edema, ictericia, hemorragias, síndrome febril, ojo rojo, monoartritis, lumbalgia, sangrado uterino, cefalea, tos crónica y otros |
| **C. Misiones transversales** | 24 | Misiones cortas que recuperan conocimientos | Competencias que no son una patología: laboratorio, ECG e imágenes, farmacología por grupos, anatomía aplicada, epidemiología clínica, vacunas, tamizajes, vigilancia, ABCDE, reanimación, transfusión, uso racional de medicamentos |
| **Contenido dentro de campañas** | 160 | Arcos, misiones o casos dentro de una campaña o módulo | Entidad importante cuyo mejor lugar de aprendizaje es junto a sus vecinas (apendicitis en abdomen agudo, EPOC junto a asma, diabetes gestacional en diabetes) |
| **D. Recuperación** | Todos | Red de conceptos que se reactivan | Cada elemento tiene sus relaciones: cuando un caso combina entidades, el motor activa los conceptos ya estudiados de cada una para repasarlos en ese contexto |

### Reglas de recuperación (propuesta para el motor)

- Cada caso declara sus comorbilidades con ids de la matriz (por ejemplo, un paciente con EN-01, CV-01, NU-02 y CV-04).
- Al jugarlo, el motor revisa los conceptos de esas campañas que el jugador ya vio y que están por vencer en la repetición espaciada. Inserta en el caso uno o dos desafíos de recuperación ("antes de seguir: ¿por qué el IECA protege el riñón de este paciente?").
- Si el jugador no jugó todavía esa campaña, no le pregunta como si la supiera. Le ofrece una tarjeta de concepto y lo anota como pendiente.
- Las misiones transversales se alimentan de lo jugado: la misión de ECG usa los trazados de las campañas que el jugador ya hizo.

---

## 9. Ranking de las primeras 15 campañas (entregable 9)

### 9.1 Auditoría de la selección propuesta

La lista propuesta (diabetes, HTA, cardiopatía isquémica, insuficiencia cardíaca, NAC, asma, EPOC, ERC, IRA, sepsis, ACV, anemia, cirrosis, abdomen agudo y patología biliar) es **sólida desde la clínica médica**, pero tiene cuatro problemas:

1. **No representa las 14 materias.** Midiendo materias directas, ese núcleo deja en 0 a Dermatología, Traumatología y Salud Comunitaria I, y casi en 0 a Ginecología (5) e Infectología (6). Las 14 materias tienen más Ginecología, Pediatría, Cirugía, Infectología y Salud Comunitaria que Clínica Médica.
2. **Ignora problemas de alta carga en Argentina:** tuberculosis, sífilis, Chagas, dengue, SUH y diarrea infantil.
3. **Tiene redundancias:** la patología biliar está contenida en abdomen agudo. EPOC y asma comparten unidad de Farmacología y fisiopatología obstructiva. IRA y ERC comparten las bases de fisiología renal.
4. **No tiene ninguna situación de normalidad** (embarazo, niño sano) ni trauma.

### 9.2 Criterios para el núcleo inicial

En orden de peso:
1. **Cobertura de las 14 materias** en el conjunto de las 15.
2. **Carga en Argentina y en el plan integrado:** se privilegian los ejes P1.
3. **Potencial integrador:** nodos con muchas conexiones, que después alimentan la recuperación.
4. **Fundamento de otras campañas:** conviene construir primero las que otras necesitan.
5. **Contenido ya existente:** casos rápidos que se pueden reutilizar.

### 9.3 Ranking propuesto

| # | Campaña | Por qué en este lugar | Materias directas que aporta | Cambio respecto de la propuesta |
|---|---|---|---|---|
| 1 | EN-01 Diabetes mellitus | Nodo máximo, ya diseñada (pasos 1 a 3) | Las 14 | Se mantiene |
| 2 | CV-01 HTA y riesgo cardiovascular (con dislipemia y tabaco) | Segundo nodo; base de cardiopatía, ACV, ERC y preeclampsia | PAT, FA1, SC2 | Se mantiene y se amplía |
| 3 | IN-01 Sepsis y shock | Tiempo-dependiente; vía final de las infecciones; enseña shock y medio interno | INF, PAT, FA2 | Sube |
| 4 | OB-01 Embarazo normal y control prenatal | Marco de toda la obstetricia y de la prevención; eje P1 | GIN, SC2 | **Nueva** |
| 5 | RE-01 Neumonía (adulto y niño) | Infección grave más frecuente; antimicrobianos y vacunas | INF, PAT, FA2, PED | Se mantiene |
| 6 | PE-02 Diarrea aguda, deshidratación y SUH | Pediatría prevalente y problema argentino; agua segura y vigilancia | PED, SC3, INF | **Nueva** |
| 7 | TX-03 Abdomen agudo (incluye patología biliar) | Cirugía y anatomía; diferencial por excelencia | CIR, ANA, GIN | Se mantiene y absorbe biliar |
| 8 | CV-04 Cardiopatía isquémica y dolor torácico | Alta mortalidad; recupera HTA y dislipemia | FA1, PAT, ANA | Baja un poco |
| 9 | IN-05 ITS con sífilis como eje (adquirida, del embarazo y congénita) | Problema en aumento (a verificar con el Boletín); cubre Dermatología y Ginecología | INF, DER, GIN, SC2 | **Nueva** |
| 10 | IN-03 Tuberculosis | Alta carga, determinantes sociales, Salud Comunitaria III | INF, SC3, PAT | **Nueva** |
| 11 | TR-02 Politraumatismo (ABCDE, tórax, abdomen, TEC, quemaduras) | Primera causa de muerte en jóvenes (a verificar); Cirugía y Traumatología | CIR, TRA, ANA | **Nueva** |
| 12 | HE-01 Anemias | Síndrome muy integrador (celiaquía, riñón, embarazo, niño) | PAT, PED, GIN | Se mantiene y se amplía |
| 13 | ON-02 Cánceres de la mujer (cuello con VPH, mama) | Prevención secundaria modelo; Ginecología y Salud Comunitaria | GIN, PAT, SC2 | **Nueva** |
| 14 | OB-04 Estados hipertensivos del embarazo | Primeras causas de muerte materna (a verificar); recupera HTA | GIN | **Nueva** |
| 15 | TR-01 Fracturas y luxaciones | Traumatología casi no aparecía en el núcleo; principios de consolidación y lesiones frecuentes | TRA, ANA | **Nueva** |

### 9.4 Segunda ola (16 a 25), en orden

| # | Campaña | Nota |
|---|---|---|
| 16 | NE-01 ACV | Sale del top 15 solo por la cobertura de las 14 materias. Clínicamente es de primera línea. En el top 15 aparece igual como lesión de órgano blanco dentro de HTA. |
| 17 | CV-05 Insuficiencia cardíaca, con IN-07 Chagas en paralelo | — |
| 18 | NU-01 y NU-02 Lesión renal aguda y enfermedad renal crónica | Comparten bases. Pueden diseñarse juntas, con la ERC recuperando diabetes e HTA. |
| 19 | RE-03 Asma y EPOC | — |
| 20 | PE-03 IRA pediátricas (bronquiolitis, crup, otitis, faringitis) | — |
| 21 | IN-04 VIH | — |
| 22 | GA-06 y GA-07 Hepatitis virales y cirrosis | — |
| 23 | DE-01 Dermatología básica | Lesiones elementales y dermatosis frecuentes. |
| 24 | OF-01 y OF-03 Ojo rojo y glaucoma | — |
| 25 | PE-01 Control de salud del niño | — |

La propuesta original queda casi entera dentro de las primeras 25: cambia el orden, no el contenido.

---

## 10. Faltantes críticos: revisión final (entregable 10)

### Qué se revisó

Recorrí las 31 áreas del prompt. El control final con los 838 casos dejó **cero casos sin ubicar**.

### Qué queda fuera a propósito (y por qué)

| Tema | Por qué no entra ahora | Cómo podría entrar |
|---|---|---|
| Odontología y salud bucal | No es materia de la carrera; aparece en el control del niño sano | Misión dentro de PE-01 |
| Medicina del trabajo | No es troncal en las 14 | Dentro de EPOC (ocupacional), asma ocupacional, silicosis |
| Genética clínica y enfermedades raras | Especializadas; la genética aparece en Patología | Misiones en Down, fibrosis quística y hemofilia |
| Trasplante e inmunosupresión | Posgrado | Como contexto en casos (por ejemplo, PRES por ciclosporina) |
| Terapia intensiva avanzada (ventilación mecánica) | Posgrado | Se cubre lo básico en insuficiencia respiratoria y shock |
| Cirugía bariátrica y plástica | Especializadas | Mención dentro de obesidad y quemaduras |
| Sexualidad y diversidad, salud LGBTIQ+ | Hoy está dentro de salud sexual (SC-04) | Podría ser una misión propia si el programa la trae |

### Riesgos que requieren revisión humana antes de usar la matriz

- Las afirmaciones marcadas "a verificar":
  - carga del SUH, la TBC, la sífilis y el dengue en Argentina;
  - causas de muerte materna;
  - siniestros viales;
  - botulismo del lactante;
  - leyes citadas.
- El mapeo **directo** de Anatomía y de Salud Comunitaria I es inferencia: sus programas no nombran enfermedades.
- La lista de las 14 materias no incluye Clínica Médica ni Semiología, donde vive mucho contenido clínico. Hay que decidir si MediQuest mide cobertura también contra ellas (recomendado, ya están en `lib/programa`).

---

## 11. Cómo usar este documento (entregable 11)

- **Base de datos:** `matriz-maestra.csv` tiene una fila por elemento con ids estables. Las relaciones son listas de ids. La campaña madre y las materias están en columnas propias. Se puede importar tal cual a Supabase o a una planilla.
- **Diseño de campañas:** cada campaña nueva parte de su elemento en la matriz.
  - Sus elementos "dentro" son sus arcos.
  - Sus relaciones son lo que tiene que recuperar.
  - Sus materias son lo que la escalera del porqué tiene que tocar.
  - Sus casos rápidos existentes son material reutilizable.
- **Seguimiento curricular:** la sección 5 de `vistas.md` se recalcula sola. Al sumar campañas, muestra cómo cambia la cobertura de cada materia.
- **Próximo paso sugerido:**
  - Revisar y ajustar esta matriz.
  - Verificar los puntos marcados.
  - Volver al paso 4 (motor en código), con la campaña de diabetes como primera.
  - Diseñar la campaña 2 (HTA y riesgo cardiovascular) siguiendo el mismo formato del paso 2.
