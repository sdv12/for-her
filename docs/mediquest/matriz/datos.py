"""
Matriz maestra de patologías de MediQuest: fuente única.

Cada elemento es una llamada a e(...) con estos campos, en orden:
  id        identificador único (prefijo de área + número)
  nombre    patología, síndrome, urgencia, trastorno, grupo, situación, módulo o problema
  tipo      ENF enfermedad o entidad | GRU grupo de enfermedades | SIN síndrome clínico |
            URG urgencia o emergencia | TFP trastorno fisiopatológico o bioquímico |
            SIT situación clínica | MOD módulo de problema o diagnóstico diferencial |
            PRE problema preventivo o de salud pública
  area      especialidad o área (ver AREAS)
  sub       subcategoría
  prio      A indispensable | B alta relevancia | C complementaria | D especializada
            (prioridad de desarrollo del producto, no de atención médica)
  arq       CAMP campaña propia | MODI módulo integrador | DENTRO contenido dentro de otra campaña |
            MIST misión transversal | REC contenido de recuperación
  madre     id de la campaña o módulo que lo contiene (vacío si es CAMP o MODI)
  dir       materias de las 14 con relación directa (códigos de MATERIAS)
  ind       materias de las 14 con relación indirecta o complementaria
  urg       importancia en urgencias: A alta, M media, B baja
  epi       importancia epidemiológica en Argentina (cualitativa): A alta, M media, B baja, R regional
  integ     potencial integrador: A alto, M medio, B bajo
  origen    MI matriz inicial | AP ampliación propuesta | PI plan integrado (ejes y problemas) | AU agregado en la auditoría
  prog      materias cuyo PROGRAMA OFICIAL FCM 2024 (lib/programa/materias.ts) nombra el tema en una unidad: evidencia verificada
  just      justificación de su inclusión y de su prioridad
  rel       ids relacionados
  kw        expresión para contar casos rápidos ya existentes en For her (aproximado)

Reglas: no hay cifras epidemiológicas. "epi" es una valoración cualitativa que debe verificarse con fuentes
oficiales (ENFR, Boletín Epidemiológico Nacional, DEIS) antes de mostrarse al estudiante.
"""

MATERIAS = {
    "ANA": "Anatomía", "PAT": "Patología", "FA1": "Farmacología Aplicada I", "FA2": "Farmacología Aplicada II",
    "INF": "Infectología", "DER": "Dermatología", "OFT": "Oftalmología", "GIN": "Ginecología",
    "PED": "Pediatría", "TRA": "Traumatología", "CIR": "Cirugía", "SC1": "Salud Comunitaria I",
    "SC2": "Salud Comunitaria II", "SC3": "Salud Comunitaria III",
}

TIPOS = {
    "ENF": "Enfermedad o entidad", "GRU": "Grupo de enfermedades", "SIN": "Síndrome clínico",
    "URG": "Urgencia o emergencia", "TFP": "Trastorno fisiopatológico o bioquímico",
    "SIT": "Situación clínica", "MOD": "Módulo de problema o diagnóstico diferencial",
    "PRE": "Problema preventivo o de salud pública",
}

ARQ = {
    "CAMP": "Campaña propia", "MODI": "Módulo integrador", "DENTRO": "Dentro de otra campaña",
    "MIST": "Misión transversal", "REC": "Contenido de recuperación",
}

E = []


def e(id, nombre, tipo, area, sub, prio, arq, madre, dir, ind, urg, epi, integ, origen, prog, just, rel="", kw=""):
    E.append(dict(id=id, nombre=nombre, tipo=tipo, area=area, sub=sub, prio=prio, arq=arq, madre=madre,
                  dir=dir.split(), ind=ind.split(), urg=urg, epi=epi, integ=integ, origen=origen,
                  prog=prog.split(), just=just, rel=rel.split(), kw=kw))


# ---------------------------------------------------------------------------
# CARDIOVASCULAR
# ---------------------------------------------------------------------------
A = "Cardiovascular"
e("CV-01", "Hipertensión arterial y riesgo cardiovascular global", "ENF", A, "Factores de riesgo", "A", "CAMP", "",
  "PAT FA1 SC2", "ANA OFT GIN PED SC3", "M", "A", "A", "MI", "FA1 SC2",
  "Nodo central: lesión de órgano blanco en ojo, riñón, corazón y cerebro; primera causa modificable de muerte cardiovascular.",
  "CV-02 CV-03 CV-05 NU-02 NE-01 OB-04 EN-01", "^hta|hipertensi|urgencia-hipert|emergencia-hipert")
e("CV-02", "Dislipemia", "ENF", A, "Factores de riesgo", "A", "DENTRO", "CV-01",
  "FA1 PAT", "SC2", "B", "A", "A", "AU", "FA1",
  "Faltaba en la matriz inicial. Base del riesgo cardiovascular y de la farmacología de estatinas.",
  "CV-01 CV-03 EN-01 EN-03", "dislipem|hipercolesterol")
e("CV-03", "Aterosclerosis", "TFP", A, "Proceso patológico", "A", "DENTRO", "CV-01",
  "PAT ANA", "FA1", "B", "A", "A", "MI", "PAT",
  "Es un proceso fisiopatológico, no una enfermedad aislada: se enseña como el mecanismo común de cardiopatía isquémica, ACV y arteriopatía periférica.",
  "CV-04 NE-01 CI-12 CV-01", "")
e("CV-04", "Cardiopatía isquémica: síndrome coronario agudo y angina estable", "SIN", A, "Coronaria", "A", "CAMP", "",
  "FA1 PAT ANA", "SC2", "A", "A", "A", "AP", "FA1",
  "Una de las primeras causas de muerte en Argentina (verificar con DEIS); integra anatomía coronaria, patología del infarto y antiagregación.",
  "CV-03 CV-05 TX-01 UR-01", "iam|scasest|angina")
e("CV-05", "Insuficiencia cardíaca", "SIN", A, "Miocardio", "A", "CAMP", "",
  "FA1 PAT", "ANA SC2", "A", "A", "A", "AP", "FA1",
  "Síndrome final común de HTA, isquemia, valvulopatías y Chagas; unidad propia de Farmacología I.",
  "CV-01 CV-04 IN-08 CV-07 NU-01", "^ic-|insuficiencia-card|miocardiopat|miocardit|takotsubo")
e("CV-06", "Fibrilación auricular y otras arritmias", "GRU", A, "Ritmo", "B", "DENTRO", "CV-05",
  "FA1", "PAT", "A", "A", "M", "AP", "",
  "Se fusionan 'fibrilación auricular' y 'arritmias' de la ampliación, que estaban duplicadas. FA como entidad principal; TSV, bloqueos y TV como misiones.",
  "CV-05 NE-01 TX-02", "^fa-|fibrilacion|flutter|taquicardia|bloqueo|brugada|nodo-sinusal|wolff")
e("CV-07", "Valvulopatías (estenosis aórtica, insuficiencia mitral, estenosis mitral)", "GRU", A, "Válvulas", "B", "DENTRO", "CV-05",
  "PAT ANA", "FA1", "M", "M", "M", "AP", "",
  "Semiología de soplos y fisiopatología de sobrecarga; fiebre reumática como causa prevenible.",
  "CV-05 CV-08 RH-09", "estenosis-aort|estenosis-mitral|insuficiencia-mitral|insuficiencia-aort")
e("CV-08", "Endocarditis infecciosa", "ENF", A, "Infecciosa", "B", "DENTRO", "IN-01",
  "INF PAT", "FA2", "A", "M", "A", "AP", "",
  "Integra infectología, cardiología, dermatología (estigmas) y uso de drogas; buen caso de hemocultivos y criterios.",
  "IN-01 CV-07 IN-12", "endocarditis")
e("CV-09", "Pericarditis y taponamiento cardíaco", "SIN", A, "Pericardio", "B", "DENTRO", "TX-01",
  "PAT", "ANA FA1", "A", "M", "M", "AP", "",
  "Diferencial obligado del dolor torácico; el taponamiento es una urgencia.",
  "TX-01 NU-02", "pericardit|taponamiento")
e("CV-10", "Enfermedad tromboembólica venosa (TVP y TEP)", "SIN", A, "Venosa", "A", "CAMP", "",
  "PAT CIR FA1", "GIN TRA", "A", "A", "A", "AP", "PAT CIR",
  "Atraviesa cirugía, traumatología, obstetricia y oncología; integra Virchow, anticoagulación y probabilidad clínica.",
  "RE-05 OB-11 ON-12 TR-03", "^tvp|^tep|tromboflebitis")
e("CV-11", "Enfermedad de la aorta (aneurisma y disección)", "GRU", A, "Grandes vasos", "B", "DENTRO", "CI-12",
  "CIR ANA PAT", "", "A", "M", "M", "PI", "CIR",
  "Unidad propia de Cirugía; el aneurisma roto simula cólico renal y la disección, un SCA.",
  "CI-12 TX-01 CV-01", "aaa|diseccion-aort")
e("CV-12", "Síncope", "SIN", A, "Síntoma de alarma", "B", "MODI", "",
  "", "FA1 PED", "M", "M", "A", "AU", "",
  "Faltaba. Excelente módulo de diagnóstico diferencial (reflejo, ortostático, cardíaco) y de estratificación de riesgo.",
  "CV-06 CV-07 RE-05 NE-04", "sincope")
e("CV-13", "Paro cardiorrespiratorio y reanimación", "URG", "Urgencias y toxicología", "Soporte vital", "A", "MIST", "",
  "PED", "CIR", "A", "A", "M", "AU", "PED",
  "Faltante crítico: ninguna lista lo incluía. Es competencia básica de todo médico, en adultos y niños.",
  "CV-04 CV-06 UR-02", "")
e("CV-14", "Enfermedad arterial periférica e isquemia aguda de miembro", "GRU", "Cirugía general y vascular", "Arterial", "B", "DENTRO", "CI-12",
  "CIR ANA", "FA1", "A", "M", "M", "AU", "CIR",
  "Faltaba. Programa de Cirugía la nombra; une aterosclerosis, diabetes y tabaquismo.",
  "CV-03 EN-01 CI-12", "claudicacion|isquemia-aguda")
e("CV-15", "Cardiopatías congénitas", "GRU", "Pediatría", "Cardiología pediátrica", "C", "DENTRO", "PE-01",
  "PED", "ANA PAT", "M", "M", "M", "AU", "",
  "Fundamento embriológico y causa de cianosis neonatal; se cubre con pocas entidades (CIV, Fallot, coartación).",
  "PE-01 NN-01", "comunicacion-interv|tetralogia|coartacion")

# ---------------------------------------------------------------------------
# RESPIRATORIO
# ---------------------------------------------------------------------------
A = "Respiratorio"
e("RE-01", "Neumonía adquirida en la comunidad (adulto y niño)", "ENF", A, "Infecciones respiratorias", "A", "CAMP", "",
  "INF PAT FA2 PED", "SC2 SC3", "A", "A", "A", "MI", "PAT",
  "Infección grave más frecuente del adulto y del niño; integra antimicrobianos, vacunas y estratificación.",
  "IN-01 RE-02 PE-03 SC-03", "^nac|neumonia")
e("RE-02", "Infecciones respiratorias agudas virales (influenza, COVID-19, VSR)", "GRU", A, "Infecciones respiratorias", "B", "DENTRO", "RE-01",
  "INF SC3", "PED FA2", "M", "A", "M", "AU", "",
  "Faltaba como grupo: estacionalidad, vacunación y vigilancia en Argentina.",
  "RE-01 PE-03 SC-03", "influenza|covid|bronquitis-aguda")
e("RE-03", "Asma (niño y adulto)", "ENF", A, "Obstructivas", "A", "CAMP", "",
  "FA2 PED PAT", "SC2", "A", "A", "A", "MI", "FA2",
  "Unidad de Farmacología II; enfermedad crónica más común de la infancia; enseña técnica inhalatoria y crisis.",
  "RE-04 DE-04 AL-01", "asma|crisis-asmatica")
e("RE-04", "EPOC", "ENF", A, "Obstructivas", "A", "DENTRO", "RE-03",
  "FA2 PAT", "SC2 SC3", "M", "A", "A", "AP", "FA2 PAT",
  "Se enseña junto con asma (comparten unidad de Farmacología II y fisiopatología obstructiva), con su propio arco: tabaco, biomasa y cor pulmonale.",
  "RE-03 SC-05 RE-08", "epoc")
e("RE-05", "Tromboembolismo de pulmón", "URG", A, "Vascular pulmonar", "A", "DENTRO", "CV-10",
  "PAT", "CIR GIN", "A", "M", "A", "AP", "",
  "Se ubica dentro de la campaña de enfermedad tromboembólica para no duplicar.",
  "CV-10 TX-02", "^tep")
e("RE-06", "Neumotórax", "URG", A, "Pleura", "B", "DENTRO", "TR-02",
  "CIR ANA", "", "A", "M", "M", "AP", "",
  "Espontáneo y traumático; el hipertensivo es una urgencia de minutos.",
  "TR-02 RE-07", "neumotorax")
e("RE-07", "Derrame pleural", "SIN", A, "Pleura", "B", "MODI", "",
  "PAT", "INF ANA", "M", "M", "A", "AP", "",
  "Módulo de diagnóstico diferencial (trasudado y exudado, Light) que conecta IC, neumonía, TBC y cáncer.",
  "CV-05 RE-01 IN-03 ON-03", "derrame|empiema")
e("RE-08", "Insuficiencia respiratoria aguda e interpretación de gases", "TFP", A, "Fisiopatología", "A", "MIST", "",
  "", "PED", "A", "M", "A", "AP", "",
  "Más que una enfermedad, es una competencia transversal: gases arteriales, hipoxemia e hipercapnia, oxigenoterapia.",
  "RE-03 RE-04 RE-01 TX-02", "sdra|hipoventilacion")
e("RE-09", "Cáncer de pulmón y nódulo pulmonar", "GRU", "Oncología", "Tórax", "A", "DENTRO", "ON-01",
  "PAT", "CIR SC2", "B", "A", "M", "AP", "PAT",
  "Primera causa de muerte por cáncer en Argentina (verificar con DEIS); une tabaquismo y prevención.",
  "SC-05 ON-01", "cancer-pulmon|nodulo-pulmonar")
e("RE-10", "Bronquiectasias, intersticiopatías y fibrosis quística", "GRU", A, "Crónicas", "D", "DENTRO", "RE-03",
  "PAT", "PED", "B", "B", "B", "AU", "",
  "Menor prioridad inicial; la fibrosis quística entra por la pesquisa neonatal.",
  "NN-04", "bronquiectasias|fibrosis-pulmonar|fibrosis-quistica|neumonitis|silicosis|sarcoidosis")
e("RE-11", "Apnea obstructiva del sueño", "ENF", A, "Sueño", "C", "DENTRO", "CV-01",
  "", "FA2", "B", "M", "M", "AU", "",
  "Causa de HTA resistente y somnolencia; buen ejemplo de integración con obesidad.",
  "CV-01 EN-03", "apnea-sueno")

# ---------------------------------------------------------------------------
# NEUROLOGÍA
# ---------------------------------------------------------------------------
A = "Neurología"
e("NE-01", "Accidente cerebrovascular (isquémico, hemorrágico, AIT)", "SIN", A, "Vascular", "A", "CAMP", "",
  "PAT ANA FA1", "SC2 OFT", "A", "A", "A", "AP", "PAT ANA",
  "Entidad con varias etiologías: se enseña como síndrome con tiempo-dependencia y anatomía vascular cerebral.",
  "CV-01 CV-06 NE-02 TX-03", "^acv|^ait|estenosis-carot")
e("NE-02", "Hemorragia subaracnoidea", "URG", A, "Vascular", "B", "DENTRO", "NE-01",
  "PAT ANA", "", "A", "M", "M", "PI", "",
  "Cefalea en trueno: diferencial que no se puede perder.",
  "NE-01 NE-05", "^hsa")
e("NE-03", "Epilepsia y crisis convulsivas (incluye status y convulsión febril)", "SIN", A, "Paroxísticos", "A", "CAMP", "",
  "FA2 PED", "PAT GIN", "A", "M", "A", "AP", "FA2 PED",
  "Unidad de Farmacología II y de urgencias pediátricas; se fusiona con 'convulsiones febriles' de pediatría.",
  "PE-07 OB-04 TX-03", "convuls|epilep|status")
e("NE-04", "Cefaleas (migraña, tensional, en racimos, signos de alarma)", "MOD", A, "Dolor", "B", "MODI", "",
  "", "FA1 OFT", "M", "A", "A", "AP", "",
  "Motivo de consulta muy frecuente; módulo de banderas rojas que conecta HSA, meningitis, HTA intracraneal y glaucoma.",
  "NE-02 NE-05 OF-03", "migrana|cefalea")
e("NE-05", "Meningitis y encefalitis (adulto, niño y neonato)", "GRU", A, "Infecciones del SNC", "A", "CAMP", "",
  "INF PED PAT", "FA2 SC3", "A", "M", "A", "AP", "PAT",
  "Se fusionan 'meningitis y encefalitis' y 'meningitis pediátrica', que estaban duplicadas; el arco pediátrico y neonatal va adentro.",
  "IN-01 NN-03 SC-03", "meningit|encefalit|meningococ")
e("NE-06", "Delirium y síndrome confusional", "SIN", A, "Neurocognición", "A", "MODI", "",
  "FA2", "SC2", "A", "A", "A", "AP", "",
  "Muy frecuente en adultos mayores internados y casi siempre secundario: módulo de alteración del sensorio.",
  "NE-07 GE-01 SM-06", "delirium")
e("NE-07", "Demencias (Alzheimer, vascular, cuerpos de Lewy, frontotemporal)", "GRU", A, "Neurocognición", "B", "DENTRO", "GE-01",
  "PAT", "FA2 SC2", "B", "A", "M", "AP", "",
  "Carga creciente por envejecimiento; diferencia con delirium y depresión.",
  "NE-06 GE-01", "demencia|alzheimer|hidrocefalia")
e("NE-08", "Enfermedad de Parkinson y trastornos del movimiento", "ENF", A, "Movimiento", "C", "DENTRO", "GE-01",
  "", "FA2", "B", "M", "M", "AP", "",
  "Valor farmacológico (dopamina) y diferencial con temblor esencial y parkinsonismo por fármacos.",
  "GE-01 UR-08", "parkinson|temblor|piernas-inquietas")
e("NE-09", "Neuropatías periféricas y enfermedad neuromuscular (Guillain-Barré, miastenia, polineuropatía)", "GRU", A, "Periférico", "C", "DENTRO", "NE-01",
  "PAT", "ANA PED", "M", "B", "M", "PI", "",
  "Guillain-Barré y miastenia figuran en el eje neurológico del plan; la polineuropatía diabética entra por diabetes.",
  "EN-01", "guillain|miasten|polineuropat|ela$")
e("NE-10", "Esclerosis múltiple y neuritis óptica", "ENF", A, "Desmielinizante", "D", "DENTRO", "NE-01",
  "OFT", "PAT", "B", "B", "B", "AU", "OFT",
  "Especializada; entra por oftalmología (neuritis óptica).",
  "OF-07", "esclerosis-multiple|neuritis-optica")
e("NE-11", "Compresión medular y síndrome de cola de caballo", "URG", A, "Médula", "B", "DENTRO", "TR-06",
  "TRA ANA", "PAT", "A", "B", "M", "AU", "",
  "Bandera roja de la lumbalgia y urgencia oncológica.",
  "TR-06 ON-12", "cola-de-caballo|compresion-medular|lesion-medular|mielopatia")
e("NE-12", "Vértigo y mareo (VPPB, neuritis vestibular, vértigo central)", "MOD", "Otorrinolaringología", "Vestibular", "C", "MODI", "",
  "", "", "M", "M", "M", "AU", "",
  "Faltaba ORL. Módulo de diagnóstico diferencial periférico y central.",
  "NE-01 OR-01", "vppb|neuritis-vestib")


e("NE-13", "Parálisis facial periférica y neuralgias (Bell, trigémino, posherpética)", "GRU", "Neurología", "Pares craneales", "C", "DENTRO", "NE-04",
  "ANA", "INF FA2", "M", "A", "M", "AU", "ANA",
  "Faltaba (detectado por casos sin vincular): anatomía de pares craneales aplicada; diferencial central y periférico.",
  "NE-04 IN-18", "paralisis-bell|neuralgia")
e("NE-14", "Otras urgencias neurológicas (trombosis venosa cerebral, encefalopatía posterior reversible, Wernicke)", "GRU", "Neurología", "Urgencias", "C", "DENTRO", "TX-05",
  "PAT", "GIN FA2", "A", "B", "M", "AU", "",
  "Faltaban: diferenciales graves de cefalea, convulsión y confusión; Wernicke conecta con alcohol y realimentación.",
  "TX-05 NE-04 SM-05", "trombosis-venosa-cer|encefalopatia-post|wernicke")
e("NE-15", "Neurocisticercosis y parasitosis del sistema nervioso", "ENF", "Neurología", "Infecciones del SNC", "D", "DENTRO", "NE-03",
  "INF", "PAT SC3", "M", "R", "M", "AU", "",
  "Causa de epilepsia adquirida en migrantes de zonas endémicas y en el NOA (verificar).", "NE-03", "neurocisticerc")
e("NE-16", "Trastornos neurológicos funcionales", "SIN", "Neurología", "Neuropsiquiatría", "D", "DENTRO", "SM-01",
  "", "", "M", "M", "B", "AU", "", "Diagnóstico por signos positivos, no por exclusión.", "SM-02", "neurologico-funcional")
e("RE-12", "Tos crónica (módulo)", "MOD", "Respiratorio", "Abordaje", "C", "MODI", "",
  "FA1", "INF", "B", "A", "A", "AU", "",
  "Faltaba: módulo de diagnóstico diferencial (goteo posnasal, asma, reflujo, IECA, TBC, cáncer) que recupera farmacología de la HTA.",
  "RE-03 GA-01 IN-03 RE-09 CV-01", "tos-iecas")
e("GA-13", "Hepatopatías metabólicas y autoinmunes (Wilson, hemocromatosis, hepatitis autoinmune, colangitis biliar)", "GRU", "Gastroenterología y hepatología", "Hígado", "D", "DENTRO", "GA-07",
  "PAT", "", "B", "B", "M", "AU", "", "Diferencial de hepatopatía sin causa en el joven.", "GA-07 TX-09", "wilson|hemocromat|hepatitis-autoin|colangitis-biliar")
e("IN-20", "Botulismo (alimentario y del lactante)", "ENF", "Infectología", "Toxiinfecciones", "C", "DENTRO", "IN-08",
  "INF SC3", "PED", "A", "M", "M", "AU", "",
  "Faltaba: el botulismo del lactante tiene relevancia en Argentina (verificar con el Ministerio de Salud); notificación inmediata y antitoxina.",
  "SC-08 NE-09", "botulismo")

# ---------------------------------------------------------------------------
# SALUD MENTAL
# ---------------------------------------------------------------------------
A = "Salud mental"
e("SM-01", "Depresión", "ENF", A, "Afectivos", "A", "CAMP", "",
  "FA2", "PED SC2", "M", "A", "A", "AP", "FA2",
  "Muy prevalente, subdiagnosticada y ligada a suicidio y enfermedades crónicas.",
  "SM-03 SM-02 GE-01", "depresion")
e("SM-02", "Trastornos de ansiedad y pánico", "GRU", A, "Ansiedad", "B", "DENTRO", "SM-01",
  "FA2", "", "M", "A", "M", "AP", "FA2",
  "Diferencial del dolor torácico y la disnea; riesgos de benzodiacepinas.",
  "SM-01 CV-04", "ansiedad|panico|tept|toc$")
e("SM-03", "Conducta suicida e intento de suicidio", "URG", A, "Riesgo", "A", "DENTRO", "SM-01",
  "", "PED SC2 FA2", "A", "A", "M", "AP", "",
  "Urgencia de salud mental con marco legal propio (Ley de Salud Mental 26.657, a verificar).",
  "SM-01 UR-04 PE-12", "suicid|autolesion")
e("SM-04", "Trastornos mentales graves: bipolaridad, esquizofrenia y trastornos de la personalidad", "GRU", A, "Psicosis", "C", "DENTRO", "SM-01",
  "FA2", "", "M", "M", "M", "AP", "",
  "Se agrupan como trastornos mentales graves para el núcleo inicial; foco en primer episodio y psicofármacos.",
  "SM-01 UR-08", "psicot|maniaco|psicosis|trastorno-limite")
e("SM-05", "Consumo problemático de alcohol y otras sustancias", "GRU", A, "Consumos", "A", "CAMP", "",
  "SC2 FA2", "PED PAT", "A", "A", "A", "AP", "PED",
  "Se fusionan 'alcohol' y 'sustancias'. Nodo integrador: hígado, páncreas, trauma, violencia, abstinencia y salud pública.",
  "GA-06 GA-07 UR-04 SM-03", "alcohol|abstinencia|cocaina|opioides|hiperemesis-cannab")
e("SM-06", "Trastornos de la conducta alimentaria", "GRU", A, "Alimentación", "C", "DENTRO", "PE-01",
  "PED", "", "M", "M", "M", "AU", "PED",
  "Faltaba. Adolescencia, complicaciones médicas graves y síndrome de realimentación.",
  "PE-08 EN-03", "anorexia|bulimia|realimentacion")
e("SM-07", "Insomnio y uso racional de hipnóticos", "ENF", A, "Sueño", "C", "MIST", "",
  "FA2", "", "B", "A", "B", "AU", "FA2",
  "Unidad de Farmacología II (trastornos del sueño); valor como misión de prescripción.",
  "SM-02", "insomnio")
e("SM-08", "TDAH y trastornos del neurodesarrollo (TEA)", "GRU", "Pediatría", "Neurodesarrollo", "C", "DENTRO", "PE-01",
  "PED", "FA2", "B", "M", "M", "AU", "PED",
  "Pesquisa del desarrollo en el control del niño sano.",
  "PE-01", "tdah|retraso-desarrollo")

# ---------------------------------------------------------------------------
# ENDOCRINO Y METABÓLICO
# ---------------------------------------------------------------------------
A = "Endocrino-metabólico"
e("EN-01", "Diabetes mellitus (tipo 1, tipo 2, gestacional y otras)", "ENF", A, "Metabolismo", "A", "CAMP", "",
  "PAT FA2 OFT GIN PED SC2 ANA INF CIR", "DER TRA FA1 SC3", "A", "A", "A", "MI", "PAT FA2 OFT GIN SC2",
  "Nodo integrador máximo: toca las 14 materias. Campaña 1 ya diseñada.",
  "EN-02 CV-01 NU-02 OF-04 OB-06 PE-09", "diabet|^dm|cetoacid|hipogluc|hiperosmolar|lada|cad-|hiperglucemia-cortic")
e("EN-02", "Complicaciones agudas de la diabetes (cetoacidosis, estado hiperosmolar, hipoglucemia)", "URG", A, "Metabolismo", "A", "DENTRO", "EN-01",
  "FA2 PED", "", "A", "A", "A", "PI", "",
  "Arco 4 de la campaña de diabetes.", "EN-01 TX-06", "cetoacid|hiperosmolar|hipogluc|insulinoma")
e("EN-03", "Obesidad y síndrome metabólico", "ENF", A, "Metabolismo", "A", "DENTRO", "EN-01",
  "CIR SC2 PED", "PAT FA2", "B", "A", "A", "MI", "CIR",
  "Problema de salud pública de primer orden; Cirugía tiene unidad de obesidad y síndrome metabólico.",
  "EN-01 CV-01 GA-05 SC-06", "obesidad|sindrome-metabolico")
e("EN-04", "Hipotiroidismo e hipertiroidismo", "GRU", A, "Tiroides", "A", "CAMP", "",
  "PAT ANA", "GIN PED OFT", "M", "A", "A", "AP", "PAT",
  "Tiroides es prevalente, toca embarazo, pediatría (congénito) y oftalmología (orbitopatía).",
  "EN-05 NN-04 OB-01", "hipotiroid|hipertiroid|graves|tiroidit|coma-mixed|tormenta|bocio")
e("EN-05", "Nódulo tiroideo y cáncer de tiroides", "GRU", A, "Tiroides", "B", "DENTRO", "EN-04",
  "PAT CIR ANA", "", "B", "M", "M", "AP", "PAT CIR",
  "Hallazgo frecuente; integra anatomía del cuello y cirugía.",
  "EN-04 ON-01", "nodulo-tiroid|cancer-tiroides")
e("EN-06", "Patología suprarrenal (insuficiencia, Cushing, hiperaldosteronismo, feocromocitoma, incidentaloma)", "GRU", A, "Suprarrenal", "B", "CAMP", "",
  "PAT ANA", "FA2", "A", "B", "A", "AP", "PAT",
  "Baja frecuencia pero gran valor fisiopatológico; la crisis suprarrenal es urgencia y el Cushing iatrogénico es frecuente.",
  "CV-01 TX-04", "suprarrenal|cushing|hiperaldost|feocromo|incidentaloma")
e("EN-07", "Hipófisis (prolactinoma, acromegalia, diabetes insípida, SIADH, Sheehan)", "GRU", A, "Hipófisis", "C", "DENTRO", "EN-06",
  "PAT ANA", "GIN", "M", "B", "M", "AU", "PAT",
  "Fisiología del eje y del agua; el SIADH conecta con hiponatremia.",
  "TX-06 GI-06", "prolactin|acromegal|diabetes-insip|siadh|sheehan")
e("EN-08", "Calcio y paratiroides (hiperparatiroidismo, hipocalcemia)", "TFP", A, "Calcio", "C", "DENTRO", "TX-06",
  "PAT", "CIR", "M", "B", "M", "AU", "",
  "Se enseña dentro del módulo de medio interno.",
  "TX-06 RH-06 ON-12", "hiperparatiroid|hipocalcemia")
e("EN-09", "Osteoporosis", "ENF", A, "Metabolismo óseo", "A", "CAMP", "",
  "FA2 GIN TRA", "PAT SC2", "B", "A", "A", "MI", "FA2 GIN",
  "Une climaterio, fractura de cadera, corticoides y farmacología (unidad de Farmacología II).",
  "TR-04 GI-07 RH-06", "osteoporosis|fractura-vertebral")
e("EN-10", "Hipogonadismo e insuficiencia ovárica", "GRU", A, "Gónadas", "D", "DENTRO", "GI-03",
  "GIN", "", "B", "B", "B", "AU", "",
  "Especializado.", "GI-06", "hipogonad|insuficiencia-ovarica")

# ---------------------------------------------------------------------------
# NEFROUROLOGÍA
# ---------------------------------------------------------------------------
A = "Nefrourología"
e("NU-01", "Lesión renal aguda", "SIN", A, "Función renal", "A", "CAMP", "",
  "PAT FA2", "CIR PED", "A", "A", "A", "AP", "",
  "Síndrome con causas prerrenales, renales y posrenales; base del ajuste de fármacos. Se enseña junto con medio interno.",
  "NU-02 TX-06 IN-01", "^ira-|insuficiencia-renal|nefritis-interst")
e("NU-02", "Enfermedad renal crónica", "ENF", A, "Función renal", "A", "CAMP", "",
  "PAT FA1 FA2", "SC2", "M", "A", "A", "MI", "PAT",
  "Destino común de diabetes e HTA; ajuste de dosis, anemia y hiperpotasemia.",
  "EN-01 CV-01 NU-01 HE-01", "^erc|hiperpotasemia-dialisis")
e("NU-03", "Infección urinaria (cistitis, pielonefritis, en embarazo, asociada a sonda, en niños)", "GRU", A, "Infecciones", "A", "CAMP", "",
  "INF PED GIN FA2", "PAT", "M", "A", "A", "MI", "INF GIN",
  "Se fusionan 'infección urinaria' (inicial) y 'pielonefritis' (ampliación), que estaban duplicadas.",
  "OB-01 PE-03 IN-01", "cistitis|pielonef|itu-|bacteriuria|prostatitis")
e("NU-04", "Litiasis urinaria y cólico renal", "ENF", A, "Obstructiva", "B", "DENTRO", "TX-03",
  "ANA", "FA1", "A", "A", "M", "AP", "",
  "Diferencial del abdomen agudo; la obstrucción infectada es urgencia.",
  "TX-03 NU-03 CV-11", "colico-renal|litiasis")
e("NU-05", "Síndrome nefrótico y síndrome nefrítico (incluye glomerulonefritis postestreptocócica)", "SIN", A, "Glomerular", "B", "DENTRO", "NU-02",
  "PAT PED", "INF", "M", "M", "A", "AP", "PAT",
  "Se fusionan las cuatro entradas duplicadas (nefrótico y nefrítico, adulto e infantil). Son síndromes, no enfermedades.",
  "PE-03 RH-02", "nefrotic|glomerulo|nefropatia-iga")
e("NU-06", "Síndrome urémico hemolítico", "ENF", "Pediatría", "Nefrología pediátrica", "A", "DENTRO", "PE-02",
  "PED PAT", "SC3 INF", "A", "A", "A", "PI", "",
  "Faltante crítico en la matriz inicial: Argentina tiene una de las incidencias más altas del mundo (dato a verificar con el Ministerio de Salud). Integra diarrea, riñón, hematología y salud pública.",
  "PE-02 NU-01 HE-03", "^suh")
e("NU-07", "Hiperplasia prostática benigna y retención urinaria", "ENF", A, "Próstata", "B", "DENTRO", "GE-01",
  "ANA PAT", "FA1", "M", "A", "M", "AP", "PAT",
  "Frecuente en varones mayores; causa de lesión renal posrenal.",
  "NU-01 ON-05", "hiperplasia-prostat|retencion-urinaria|ira-obstructiva")
e("NU-08", "Escroto agudo (torsión testicular, epididimitis) y varicocele", "URG", A, "Genital masculino", "B", "DENTRO", "TX-03",
  "ANA CIR PED", "", "A", "M", "M", "AU", "",
  "Faltaba: la torsión testicular es una urgencia de horas.",
  "TX-03", "torsion-testic|epididim|varicocele|parafimosis|priapismo")
e("NU-09", "Incontinencia urinaria", "SIN", A, "Uroginecología", "C", "DENTRO", "GE-01",
  "GIN", "", "B", "A", "B", "AU", "GIN",
  "Síndrome geriátrico y uroginecológico.", "GI-08 GE-01", "incontinencia")

# ---------------------------------------------------------------------------
# GASTROENTEROLOGÍA Y HEPATOLOGÍA
# ---------------------------------------------------------------------------
A = "Gastroenterología y hepatología"
e("GA-01", "Enfermedad por reflujo gastroesofágico, dispepsia y trastornos esofágicos (acalasia, esofagitis eosinofílica)", "SIN", A, "Esófago y estómago", "B", "DENTRO", "GA-02",
  "FA1", "CIR", "B", "A", "M", "AP", "FA1",
  "Muy frecuente en atención primaria; uso racional de IBP.",
  "GA-02", "erge|dispepsia|acalasia|esofagitis")
e("GA-02", "Úlcera péptica y Helicobacter pylori", "ENF", A, "Estómago", "A", "CAMP", "",
  "FA1 PAT CIR", "INF", "A", "A", "A", "AP", "FA1 PAT CIR",
  "Unidad explícita de Farmacología I y de Cirugía (úlcera complicada); puerta a hemorragia digestiva y cáncer gástrico.",
  "GA-03 ON-04 TX-07", "ulcera|hda-|helicob")
e("GA-03", "Hemorragia digestiva alta y baja", "URG", A, "Sangrado", "A", "MODI", "",
  "CIR", "FA1 PAT", "A", "A", "A", "AP", "CIR",
  "Presentación clínica con múltiples causas (úlcera, várices, divertículos, cáncer): módulo integrador de abordaje.",
  "GA-02 GA-07 ON-04 TX-07", "^hda|hemorragia-digestiva|mallory")
e("GA-04", "Diarrea aguda en adultos y parasitosis intestinales", "GRU", A, "Intestino", "B", "DENTRO", "PE-02",
  "INF SC3", "PED", "M", "A", "M", "AU", "SC3",
  "Faltaba la diarrea del adulto y las parasitosis (frecuentes en contextos de pobreza). Clostridioides difficile como infección asociada a antibióticos.",
  "PE-02 IN-12", "diarrea|disenteria|giardiasis|c-difficile|ascarid|oxiur|amebiasis|estrongiloid|toxocar")
e("GA-05", "Hígado graso asociado a disfunción metabólica", "ENF", A, "Hígado", "B", "DENTRO", "GA-07",
  "PAT", "SC2", "B", "A", "A", "PI", "PAT",
  "Faltaba en la matriz inicial; muy prevalente y ligado a obesidad y diabetes.",
  "EN-03 GA-07", "higado-graso")
e("GA-06", "Hepatitis virales (A, B, C) y hepatitis tóxicas", "GRU", A, "Hígado", "A", "CAMP", "",
  "INF SC3 PAT", "GIN PED FA2", "M", "A", "A", "AP", "SC3",
  "Transmisión vertical (B), vacunación (A y B), tratamiento curativo (C); paracetamol como causa tóxica.",
  "GA-07 OB-08 SC-03 UR-04", "hepatitis|paracetamol")
e("GA-07", "Cirrosis e hipertensión portal (incluye hepatopatía alcohólica)", "ENF", A, "Hígado", "A", "CAMP", "",
  "PAT CIR", "FA2 ANA", "A", "A", "A", "MI", "CIR",
  "Complicaciones de manual (ascitis, PBE, encefalopatía, várices, hepatorrenal); integra alcohol, hepatitis y anatomía portal.",
  "GA-06 GA-05 SM-05 GA-03", "cirrosis|hda-variceal|hepatitis-alcoh|hepatocarcin")
e("GA-08", "Pancreatitis aguda y crónica", "ENF", A, "Páncreas", "A", "DENTRO", "TX-03",
  "CIR PAT ANA", "", "A", "A", "A", "AP", "CIR",
  "Dentro del módulo de abdomen agudo; une litiasis biliar, alcohol e hipertrigliceridemia.",
  "TX-03 CI-02 SM-05", "pancreatit")
e("GA-09", "Enfermedad celíaca, diarrea crónica y malabsorción", "ENF", A, "Intestino", "B", "CAMP", "",
  "PED PAT", "SC2", "B", "A", "M", "MI", "PED",
  "Prevalente en Argentina (verificar), de presentación variada; ejemplo de anemia que no responde al hierro.",
  "HE-01 PE-08", "celiaq|intolerancia-lactosa")
e("GA-10", "Enfermedad inflamatoria intestinal", "GRU", A, "Intestino", "C", "DENTRO", "GA-09",
  "PAT", "CIR", "M", "M", "M", "AP", "PAT",
  "Crohn y colitis ulcerosa: manifestaciones extraintestinales y diferencial de diarrea crónica.",
  "GA-09 RH-05", "crohn|colitis-ulcer")
e("GA-11", "Síndrome de intestino irritable y constipación", "SIN", A, "Intestino funcional", "C", "DENTRO", "GA-02",
  "FA1", "PED", "B", "A", "B", "PI", "FA1",
  "Unidad de Farmacología I (intestino irritable); diagnóstico por exclusión con banderas rojas.",
  "GA-01 ON-02", "intestino-irritable|constipacion")
e("GA-12", "Patología anorrectal (hemorroides, fisura, absceso y fístula)", "GRU", "Cirugía general y vascular", "Anorrecto", "C", "DENTRO", "TX-07",
  "CIR ANA", "", "M", "A", "B", "AU", "CIR",
  "Unidad de Cirugía (colon, recto y ano); motivo de consulta frecuente.",
  "ON-02", "hemorroid|fisura-anal|absceso-perianal")

# ---------------------------------------------------------------------------
# CIRUGÍA GENERAL Y VASCULAR
# ---------------------------------------------------------------------------
A = "Cirugía general y vascular"
e("CI-01", "Apendicitis aguda (adulto, niño, embarazo, adulto mayor)", "ENF", A, "Abdomen agudo", "A", "DENTRO", "TX-03",
  "CIR ANA PED", "GIN", "A", "A", "A", "AP", "CIR",
  "Urgencia quirúrgica más frecuente; enseña semiología abdominal y variaciones por edad.",
  "TX-03", "apendicit")
e("CI-02", "Patología biliar (cólico, colecistitis, coledocolitiasis, colangitis)", "GRU", A, "Vía biliar", "A", "DENTRO", "TX-03",
  "CIR ANA PAT", "", "A", "A", "A", "AP", "CIR",
  "En la propuesta inicial era campaña propia; se integra al módulo de abdomen agudo con su propio arco, porque comparte semiología y abordaje.",
  "TX-03 GA-08", "colico-biliar|colecist|coledoc|colangit")
e("CI-03", "Obstrucción intestinal y hernias de la pared abdominal", "GRU", A, "Intestino y pared", "A", "DENTRO", "TX-03",
  "CIR ANA", "PED", "A", "A", "A", "AP", "CIR ANA",
  "Se fusionan 'hernias abdominales' y 'obstrucción intestinal': la hernia atascada es una de sus causas principales.",
  "TX-03", "obstruccion|hernia|volvulo|bridas|invaginac")
e("CI-04", "Peritonitis y abscesos intraabdominales", "SIN", A, "Peritoneo", "A", "DENTRO", "TX-03",
  "CIR INF", "", "A", "M", "A", "AP", "CIR INF",
  "Unidad de Cirugía y de Infectología; vía final de perforaciones.",
  "TX-03 IN-01", "peritonit|absceso-hepat|diverticulitis-absceso")
e("CI-05", "Diverticulitis", "ENF", A, "Colon", "B", "DENTRO", "TX-03",
  "CIR", "", "A", "M", "M", "AP", "CIR", "Abdomen agudo izquierdo; unidad de Cirugía.", "TX-03", "divertic")
e("CI-06", "Isquemia mesentérica", "URG", A, "Vascular abdominal", "B", "DENTRO", "TX-03",
  "CIR ANA", "", "A", "B", "M", "PI", "", "Dolor desproporcionado al examen en adulto mayor con FA.", "CV-06 TX-03", "isquemia-mesent|colitis-isquem")
e("CI-07", "Heridas, infección del sitio quirúrgico y cuidado perioperatorio", "SIT", A, "Bases de la cirugía", "B", "MIST", "",
  "CIR INF", "", "M", "A", "M", "AU", "CIR INF",
  "Faltaba: asepsia, profilaxis, suturas, drenaje de abscesos, profilaxis antitetánica y valoración prequirúrgica.",
  "IN-11 IN-12", "infeccion-sitio|herida")
e("CI-08", "Quemaduras", "URG", A, "Trauma térmico", "A", "DENTRO", "TR-02",
  "CIR DER", "PED", "A", "M", "A", "MI", "CIR",
  "Unidad propia de Cirugía; muy frecuente en niños y adultos mayores.",
  "TR-02", "quemadura")
e("CI-09", "Hidatidosis (quiste hidatídico)", "ENF", "Infectología", "Zoonosis", "B", "DENTRO", "IN-08",
  "CIR INF SC3", "ANA", "B", "R", "A", "AU", "CIR",
  "Faltaba: zoonosis regional (Patagonia, zonas rurales) presente en Cirugía y en Salud Comunitaria III.",
  "IN-10 SC-08", "hidatid")
e("CI-10", "Patología mamaria benigna y cáncer de mama", "GRU", "Oncología", "Mama", "A", "DENTRO", "ON-02",
  "GIN PAT", "CIR SC2", "B", "A", "A", "MI", "GIN",
  "Ver campaña de cánceres de la mujer.", "ON-02", "cancer-mama|fibroadenoma|mastitis|absceso-mamario")
e("CI-11", "Insuficiencia venosa crónica, várices y úlceras de miembros inferiores", "GRU", A, "Venosa", "C", "DENTRO", "CI-12",
  "CIR DER", "", "B", "A", "M", "AU", "CIR DER",
  "Unidades de Cirugía (várices) y Dermatología (úlceras).", "CI-12 CV-10", "insuficiencia-venosa|ulcera-venosa|tromboflebitis")
e("CI-12", "Patología vascular periférica (módulo)", "MOD", A, "Vascular", "B", "MODI", "",
  "CIR ANA", "DER", "A", "M", "A", "AU", "CIR",
  "Agrupa aorta, isquemia de miembro, várices y úlceras como módulo de cirugía vascular.",
  "CV-11 CV-14 CI-11 EN-01", "")
e("CI-13", "Nutrición clínica y paciente quirúrgico", "SIT", A, "Bases de la cirugía", "C", "MIST", "",
  "CIR", "PED", "B", "M", "M", "AU", "CIR", "Unidad de Cirugía (enteral y parenteral); desnutrición hospitalaria.", "PE-08", "")
e("CI-14", "Cuidados paliativos y dolor oncológico", "SIT", "Oncología", "Paliativos", "B", "MIST", "",
  "CIR FA1", "SC3", "B", "A", "A", "AU", "CIR FA1",
  "Faltaba: escalera analgésica (Farmacología I) y medicina paliativa (Cirugía).", "ON-01", "")

# ---------------------------------------------------------------------------
# HEMATOLOGÍA
# ---------------------------------------------------------------------------
A = "Hematología"
e("HE-01", "Anemias (ferropénica, megaloblástica, de enfermedad crónica, hemolíticas, talasemia)", "SIN", A, "Serie roja", "A", "CAMP", "",
  "PAT PED GIN", "FA2 SC2", "M", "A", "A", "MI", "PAT",
  "La matriz inicial solo tenía la ferropénica; se amplía a campaña de síndrome anémico con cada tipo como arco.",
  "GA-09 NU-02 OB-01 PE-08 RH-01", "anemia|talasemia|esferocit")
e("HE-02", "Leucemias", "GRU", A, "Hemato-oncología", "B", "DENTRO", "ON-08",
  "PAT PED", "", "A", "M", "M", "AP", "PAT", "Cáncer más frecuente de la infancia (LLA).", "ON-08 HE-05", "leucemia")
e("HE-03", "Púrpuras y trastornos plaquetarios (PTI, PTT, SUH)", "GRU", A, "Hemostasia", "B", "DENTRO", "HE-04",
  "PAT PED", "", "A", "M", "M", "AP", "", "Diferencial de la púrpura; conecta con SUH y trombocitopenia por heparina.", "NU-06 HE-04", "pti|ptt|purpura|trombocitopenia")
e("HE-04", "Trastornos de la coagulación (hemofilia, von Willebrand, CID, anticoagulación)", "GRU", A, "Hemostasia", "B", "CAMP", "",
  "PAT FA1", "GIN CIR", "A", "M", "A", "AP", "",
  "Hemostasia normal y patológica; manejo de anticoagulantes y su reversión.",
  "CV-10 HE-03 OB-12", "hemofilia|willebrand|cid|sobreanticoag")
e("HE-05", "Linfomas y mieloma", "GRU", A, "Hemato-oncología", "B", "DENTRO", "ON-08",
  "PAT", "", "M", "M", "M", "AP", "PAT", "Adenopatías y síndrome B; mieloma con hipercalcemia y falla renal.", "ON-08 TX-08", "linfoma|mieloma|gammapat")
e("HE-06", "Neoplasias mieloproliferativas y mielodisplasia", "GRU", A, "Hemato-oncología", "D", "DENTRO", "ON-08",
  "PAT", "", "B", "B", "B", "AU", "", "Especializado.", "ON-08", "policitemia|mieloide-cron|mielodisplas")
e("HE-07", "Transfusión de hemoderivados y reacciones transfusionales", "SIT", A, "Procedimientos", "C", "MIST", "",
  "", "CIR GIN", "A", "M", "M", "AU", "", "Faltaba: indicación racional y reacciones adversas.", "HE-01 OB-12", "")

# ---------------------------------------------------------------------------
# ONCOLOGÍA (campaña paraguas y entidades)
# ---------------------------------------------------------------------------
A = "Oncología"
e("ON-01", "Bases de oncología, tamizajes y cáncer del adulto (campaña paraguas)", "GRU", A, "Paraguas", "A", "CAMP", "",
  "PAT SC2", "CIR GIN FA1", "B", "A", "A", "MI", "PAT SC2",
  "La matriz tenía 'neoplasias' y una lista de cánceres sueltos; se propone una campaña de bases (carcinogénesis, estadificación, tamizaje) con cada cáncer como misión.",
  "RE-09 ON-02 ON-03 ON-04 ON-05 SC-02", "cancer")
e("ON-02", "Cánceres de la mujer: cervicouterino (VPH) y de mama", "GRU", A, "Ginecológicos", "A", "CAMP", "",
  "GIN PAT SC2", "INF CIR", "B", "A", "A", "MI", "GIN SC2",
  "Prevención secundaria con tamizaje y vacuna VPH: ejemplo central de salud comunitaria y ginecología.",
  "IN-05 SC-02 CI-10", "cancer-cuello|vph|cancer-mama")
e("ON-03", "Cáncer colorrectal", "ENF", A, "Digestivos", "A", "DENTRO", "ON-01",
  "CIR PAT SC2", "", "M", "A", "A", "AP", "CIR PAT",
  "Tamizaje, anemia ferropénica en varones y obstrucción.", "HE-01 CI-03", "cancer-colorrect")
e("ON-04", "Cáncer gástrico y de esófago", "GRU", A, "Digestivos", "B", "DENTRO", "ON-01",
  "CIR PAT", "", "M", "M", "M", "AP", "CIR PAT", "Lesiones preneoplásicas y H. pylori.", "GA-02", "cancer-gastric|cancer-esofag")
e("ON-05", "Cáncer de próstata", "ENF", A, "Urológicos", "A", "DENTRO", "ON-01",
  "PAT", "SC2", "M", "A", "M", "AP", "PAT", "Controversia del tamizaje con PSA: excelente para epidemiología clínica.", "NU-07 SC-02", "cancer-prostat")
e("ON-06", "Cáncer de páncreas, hígado y vía biliar", "GRU", A, "Digestivos", "C", "DENTRO", "ON-01",
  "CIR PAT", "", "B", "M", "M", "AP", "CIR", "Ictericia indolora y hepatocarcinoma sobre cirrosis.", "GA-07 TX-09", "cancer-pancre|colangiocarc|hepatocarc")
e("ON-07", "Cáncer renal, vesical y testicular", "GRU", A, "Urológicos", "C", "DENTRO", "ON-01",
  "PAT", "", "B", "M", "B", "AP", "PAT", "Hematuria como signo de alarma.", "ON-05", "cancer-renal|cancer-vejiga|cancer-testic")
e("ON-08", "Hemato-oncología: leucemias, linfomas y mieloma", "GRU", A, "Hemato-oncología", "B", "CAMP", "",
  "PAT PED", "", "A", "M", "M", "PI", "PAT", "Agrupa HE-02, HE-05 y HE-06.", "HE-02 HE-05 HE-06", "")
e("ON-09", "Cáncer de endometrio y de ovario", "GRU", A, "Ginecológicos", "B", "DENTRO", "ON-02",
  "GIN PAT", "", "B", "M", "M", "AP", "GIN", "Sangrado posmenopáusico y masa anexial.", "GI-05", "cancer-endometr|cancer-ovario")
e("ON-10", "Cáncer de piel (basocelular, espinocelular, melanoma)", "GRU", "Dermatología", "Oncodermatología", "A", "CAMP", "",
  "DER PAT", "SC2", "B", "A", "M", "MI", "DER PAT",
  "La matriz decía 'cáncer de piel / melanoma': se subdivide en los tres tipos y lesiones precursoras.",
  "DE-09", "melanoma|basocel|espinocel|queratosis")
e("ON-11", "Tumores del sistema nervioso, óseos y pediátricos (Wilms, neuroblastoma, osteosarcoma)", "GRU", A, "Otros", "D", "DENTRO", "ON-01",
  "PAT TRA PED", "", "M", "B", "B", "AU", "TRA", "Especializados; tumores óseos figuran en Traumatología.", "ON-01", "glioblast|osteosarc|wilms|neuroblast")
e("ON-12", "Urgencias oncológicas (neutropenia febril, compresión medular, hipercalcemia, lisis tumoral, vena cava superior)", "URG", A, "Urgencias", "B", "MODI", "",
  "INF", "PAT", "A", "M", "A", "PI", "INF",
  "Faltaban: la neutropenia febril está en el programa de Infectología y en el eje de neoplasias.",
  "HE-02 NE-11 TX-06", "neutropenia|lisis-tumoral|vena-cava|compresion-medular|hipercalcemia")
e("ON-13", "Cáncer de laringe y de cabeza y cuello", "GRU", "Otorrinolaringología", "Oncología ORL", "D", "DENTRO", "ON-01",
  "PAT", "CIR", "B", "B", "B", "AU", "PAT", "Especializado; vinculado a tabaco y alcohol.", "SC-05", "cancer-laringe")

# ---------------------------------------------------------------------------
# INFECTOLOGÍA
# ---------------------------------------------------------------------------
A = "Infectología"
e("IN-01", "Sepsis y shock séptico", "SIN", A, "Sistémicas", "A", "CAMP", "",
  "INF PAT FA2", "CIR PED GIN", "A", "A", "A", "MI", "INF",
  "Síndrome tiempo-dependiente con unidad propia de Infectología; vía final de casi todas las infecciones graves.",
  "TX-04 RE-01 NU-03 CI-04 NN-03", "sepsis|shock-septico|meningococcemia")
e("IN-02", "Síndrome febril y fiebre de origen desconocido", "MOD", A, "Sistémicas", "A", "MODI", "",
  "INF", "PED", "M", "A", "A", "AP", "INF",
  "Módulo integrador: fiebre con foco, sin foco, con exantema, en el viajero y prolongada.",
  "IN-01 IN-07 PE-04 IN-13", "fiebre")
e("IN-03", "Tuberculosis", "ENF", A, "Micobacterias", "A", "CAMP", "",
  "INF SC3 PAT", "PED FA2 SC2", "M", "A", "A", "MI", "SC3",
  "Enfermedad de alta carga en Argentina (verificar en el Boletín Epidemiológico); determinantes sociales, adherencia y estudio de contactos.",
  "IN-04 RE-07 SC-03 SC-08", "^tbc|tuberc")
e("IN-04", "Infección por VIH y sida", "ENF", A, "Retrovirus", "A", "CAMP", "",
  "INF SC3 PAT", "GIN PED DER FA2", "M", "A", "A", "MI", "INF",
  "Diagnóstico tardío frecuente; oportunistas, prevención combinada y transmisión vertical.",
  "IN-05 IN-03 OB-08 SC-03", "vih|pneumocystis|criptococ|toxoplasmosis-cerebral|histoplasmosis")
e("IN-05", "Infecciones de transmisión sexual (sífilis, gonococo, clamidia, herpes genital, VPH, tricomonas)", "GRU", A, "ITS", "A", "CAMP", "",
  "INF DER GIN SC2", "PED SC3", "B", "A", "A", "MI", "INF DER GIN SC2",
  "La matriz tenía 'ITS', 'sífilis congénita' y 'VPH' por separado: se ordenan como una campaña de ITS, con la sífilis como eje (adquirida, del embarazo y congénita) y el VPH conectado con el cáncer cervicouterino.",
  "ON-02 OB-08 NN-05 GI-03", "sifilis|uretritis|cervicitis|herpes-genital|condiloma|tricomon|vph|gonococ")
e("IN-06", "Dengue y otras arbovirosis (zika, chikungunya, fiebre amarilla)", "GRU", A, "Vectoriales", "A", "CAMP", "",
  "INF SC3", "PED GIN SC1", "A", "A", "A", "MI", "INF",
  "Epidemias recientes en Argentina (verificar temporadas en el Boletín Epidemiológico); vigilancia, signos de alarma y control vectorial.",
  "IN-02 SC-08 OB-08", "dengue|zika|chikungun")
e("IN-07", "Enfermedad de Chagas (aguda, crónica y congénita)", "ENF", A, "Parasitosis regionales", "A", "CAMP", "",
  "INF SC3 GIN PED", "PAT FA2", "M", "A", "A", "PI", "INF",
  "Endemia argentina por excelencia: transmisión vectorial, congénita y transfusional; miocardiopatía.",
  "CV-05 OB-08 NN-05 SC-08", "chagas")
e("IN-08", "Zoonosis y enfermedades regionales (hantavirus, leptospirosis, brucelosis, triquinosis, psitacosis)", "GRU", A, "Zoonosis", "B", "CAMP", "",
  "INF SC3", "SC1", "A", "R", "A", "PI", "INF SC3",
  "Faltaban: figuran en el programa de Infectología (patología regional) y de Salud Comunitaria III (zoonosis).",
  "CI-09 SC-08", "hantavirus|leptospir|brucel|triquin|psitac|carbunco")
e("IN-09", "Infecciones de piel y partes blandas (impétigo, erisipela, celulitis, abscesos, fascitis necrotizante)", "GRU", A, "Piel", "A", "DENTRO", "DE-01",
  "INF DER CIR", "PED", "A", "A", "A", "AP", "INF DER",
  "Se fusionan 'celulitis y erisipela' y 'abscesos cutáneos'; la fascitis necrotizante como urgencia.",
  "DE-01 IN-01 EN-01", "celulitis|erisipela|impetigo|fascitis|absceso")
e("IN-10", "Infecciones osteoarticulares (osteomielitis y artritis séptica)", "GRU", A, "Osteoarticulares", "B", "DENTRO", "TR-01",
  "INF TRA PAT", "PED", "A", "M", "M", "MI", "INF TRA PAT",
  "Se fusionan 'osteomielitis', 'artritis séptica' e 'infecciones osteoarticulares', que estaban triplicadas.",
  "TR-01 EN-01 RH-04", "osteomiel|artritis-septica|espondilodisc")
e("IN-11", "Tétanos, rabia y heridas por mordedura", "GRU", A, "Prevenibles por profilaxis", "A", "DENTRO", "IN-13",
  "INF SC3 CIR", "", "A", "M", "A", "MI", "SC3",
  "Tétanos estaba en la matriz inicial; se suma la profilaxis antirrábica y las mordeduras, que comparten lógica de profilaxis posexposición.",
  "CI-07 SC-03", "tetanos|rabia|mordedura")
e("IN-12", "Infecciones asociadas al cuidado de la salud y uso racional de antimicrobianos", "GRU", A, "Hospitalarias", "B", "MIST", "",
  "INF FA2", "CIR", "M", "A", "A", "AP", "INF FA2",
  "Neumonía intrahospitalaria, catéteres, sonda, sitio quirúrgico y C. difficile; resistencia antimicrobiana.",
  "CI-07 IN-01", "intrahospital|itu-sonda|c-difficile")
e("IN-13", "Exantemas infecciosos de la infancia y enfermedades inmunoprevenibles (sarampión, rubéola, varicela, escarlatina, parotiditis, coqueluche)", "GRU", A, "Inmunoprevenibles", "A", "CAMP", "",
  "INF PED DER SC3", "GIN", "M", "A", "A", "AU", "DER PED SC3",
  "Faltaban como grupo; sarampión y coqueluche reaparecen en brotes (verificar). Integra vacunas, notificación y embarazo (rubéola, varicela).",
  "SC-03 OB-08 IN-02", "sarampion|rubeol|varicela|escarlatina|parotid|coqueluche|eritema-infecc|exantema-subito|mano-pie")
e("IN-14", "Toxoplasmosis y otras infecciones de transmisión vertical (TORCH, estreptococo B, CMV)", "GRU", A, "Vertical", "B", "DENTRO", "OB-01",
  "INF GIN PED", "OFT", "M", "M", "A", "AU", "GIN",
  "Se reubica 'toxoplasmosis' dentro de infecciones del embarazo, donde tiene su valor curricular mayor.",
  "OB-08 NN-05", "toxoplasm|citomegal")
e("IN-15", "Parasitosis y micosis regionales (leishmaniasis, paludismo importado, paracoccidioidomicosis)", "GRU", A, "Regionales", "D", "DENTRO", "IN-08",
  "INF DER", "SC3", "M", "R", "M", "AP", "INF DER",
  "Importancia regional (NEA y NOA) o importada; prioridad inicial menor.", "IN-08", "leishman|malaria|paracocc|lepra")
e("IN-16", "Fiebre tifoidea", "ENF", A, "Entéricas", "D", "DENTRO", "IN-02",
  "INF", "SC3", "M", "B", "B", "AP", "",
  "Baja frecuencia en Argentina (verificar): se mantiene como diferencial de fiebre en el viajero.", "IN-02", "tifoid")
e("IN-17", "Mononucleosis y síndrome mononucleósico", "SIN", A, "Sistémicas", "C", "DENTRO", "IN-02",
  "INF", "PED", "B", "M", "M", "AU", "INF", "Unidad de Infectología (síndromes infecciosos sistémicos).", "IN-02", "mononucleo")
e("IN-18", "Herpes simple y herpes zóster", "GRU", A, "Virales", "B", "DENTRO", "DE-01",
  "DER INF", "OFT FA2", "B", "A", "M", "AP", "DER", "Dermatovirosis del programa; zóster oftálmico y neuralgia posherpética.", "DE-01 OF-02", "zoster|herpes|estomatitis-herp")
e("IN-19", "Infecciones emergentes y viajero (mpox, malaria, fiebres hemorrágicas)", "GRU", A, "Emergentes", "D", "MIST", "",
  "INF SC3", "", "M", "B", "B", "AU", "INF", "Vigilancia y bioseguridad.", "SC-08", "mpox")

# ---------------------------------------------------------------------------
# REUMATOLOGÍA Y ALERGIA
# ---------------------------------------------------------------------------
A = "Reumatología"
e("RH-01", "Artritis reumatoidea", "ENF", A, "Artritis inflamatorias", "A", "CAMP", "",
  "PAT TRA", "FA2", "B", "A", "A", "AP", "PAT TRA",
  "La matriz decía 'artritis inflamatoria': se subdivide. AR es el modelo de artritis autoinmune y de fármacos modificadores.",
  "RH-02 RH-03 HE-01", "artritis-reumat")
e("RH-02", "Lupus eritematoso sistémico y conectivopatías (esclerodermia, Sjögren, dermatomiositis)", "GRU", A, "Autoinmunes sistémicas", "B", "DENTRO", "RH-01",
  "DER PAT", "GIN", "M", "M", "A", "AP", "DER",
  "Unidad de Dermatología (tejido conectivo); lupus y embarazo, nefritis lúpica.", "RH-01 NU-05 OB-08", "lupus|esclerodermia|sjogren|dermatomios|antifosfol|raynaud")
e("RH-03", "Gota y artropatía por cristales", "ENF", A, "Cristales", "B", "DENTRO", "RH-04",
  "FA2", "", "M", "A", "M", "AP", "FA2", "Unidad de Farmacología II (hiperuricemia y gota).", "RH-04 NU-02", "gota|pseudogota")
e("RH-04", "Monoartritis y poliartritis (módulo de dolor articular)", "MOD", A, "Abordaje", "A", "MODI", "",
  "TRA", "INF PAT", "A", "A", "A", "AU", "TRA",
  "Módulo de diagnóstico diferencial: séptica, cristales, reactiva, autoinmune, artrosis.",
  "IN-10 RH-03 RH-01 RH-05", "")
e("RH-05", "Espondiloartritis (espondilitis anquilosante, artritis psoriásica, reactiva)", "GRU", A, "Artritis inflamatorias", "C", "DENTRO", "RH-01",
  "TRA", "DER OFT", "B", "M", "M", "PI", "", "Lumbalgia inflamatoria y uveítis.", "TR-06 OF-06 DE-02", "espondilit|artritis-psori")
e("RH-06", "Artrosis", "ENF", A, "Degenerativa", "A", "DENTRO", "TR-01",
  "TRA", "FA1", "B", "A", "M", "PI", "TRA", "Enfermedad articular más frecuente; dolor y AINE.", "TR-01", "artrosis")
e("RH-07", "Polimialgia reumática, arteritis temporal y vasculitis", "GRU", A, "Vasculitis", "C", "DENTRO", "RH-01",
  "OFT", "PAT DER", "A", "B", "M", "AU", "", "La arteritis temporal es urgencia oftalmológica.", "OF-05 RH-02", "polimialgia|arteritis|vasculitis|kawasaki|schonlein")
e("RH-08", "Fibromialgia", "SIN", A, "Dolor crónico", "D", "DENTRO", "RH-04", "", "FA2", "B", "M", "B", "AU", "", "Diagnóstico de exclusión.", "", "fibromialg")
e("RH-09", "Fiebre reumática", "ENF", A, "Posinfecciosas", "C", "DENTRO", "IN-13",
  "PED INF", "PAT", "M", "B", "M", "AU", "", "Prevención con tratamiento de la faringitis estreptocócica.", "OR-02 CV-07", "fiebre-reumat")
e("AL-01", "Anafilaxia, urticaria y angioedema", "URG", "Alergia e inmunología", "Hipersensibilidad", "A", "CAMP", "",
  "DER PAT", "PED FA2", "A", "A", "A", "PI", "DER PAT",
  "Faltaba en la matriz: la anafilaxia es una urgencia de minutos; inmunopatología (Patología) y dermatosis alérgicas (Dermatología).",
  "RE-03 DE-04 UR-01", "anafilax|urticaria|angioedema")
e("AL-02", "Reacciones adversas graves a fármacos (Stevens-Johnson, NET, DRESS)", "URG", "Alergia e inmunología", "Farmacodermias", "B", "DENTRO", "AL-01",
  "DER FA1", "", "A", "M", "M", "AU", "FA1", "Farmacovigilancia (Farmacología I) y urgencia dermatológica.", "AL-01", "stevens")

# ---------------------------------------------------------------------------
# TRAUMATOLOGÍA Y ORTOPEDIA
# ---------------------------------------------------------------------------
A = "Traumatología y ortopedia"
e("TR-01", "Fracturas y luxaciones: principios y lesiones frecuentes", "GRU", A, "Generalidades", "A", "CAMP", "",
  "TRA ANA", "PED CIR", "A", "A", "A", "MI", "TRA",
  "La matriz decía 'fracturas': se convierte en campaña de principios (consolidación, complicaciones) con lesiones frecuentes como misiones (radio distal, escafoides, clavícula, tobillo, hombro).",
  "TR-03 TR-04 TR-05 IN-10", "fractura|luxacion|esguince")
e("TR-02", "Politraumatismo (ABCDE), trauma de tórax y abdomen", "URG", A, "Trauma", "A", "CAMP", "",
  "CIR TRA ANA", "PED", "A", "A", "A", "AP", "CIR TRA",
  "Se fusionan 'politraumatismo', 'trauma torácico' y 'trauma abdominal' de la ampliación en una campaña de atención inicial.",
  "TR-07 RE-06 CI-08 TX-04", "politrauma|trauma-abdom|neumotorax-tension|taponamiento")
e("TR-03", "Fractura de cadera en el adulto mayor", "ENF", A, "Fracturas", "A", "DENTRO", "TR-01",
  "TRA", "FA2 SC2", "A", "A", "A", "MI", "",
  "Une osteoporosis, caídas, delirium y tromboprofilaxis.", "EN-09 GE-01 CV-10", "fractura-cadera")
e("TR-04", "Fracturas expuestas y síndrome compartimental", "URG", A, "Complicaciones", "A", "DENTRO", "TR-01",
  "TRA INF", "CIR", "A", "M", "M", "PI", "TRA", "Unidad explícita de Traumatología.", "TR-01 IN-10", "fractura-expuesta|compartimental")
e("TR-05", "Ortopedia infantil (displasia de cadera, epifisiólisis, Perthes, fracturas en niños, pronación dolorosa)", "GRU", A, "Pediátrica", "B", "DENTRO", "TR-01",
  "TRA PED", "", "M", "M", "M", "AU", "TRA PED", "Unidad de Ortopedia infantil; pesquisa de displasia en el recién nacido.", "NN-04 PE-11", "displasia-cadera|epifisiol|perthes|supracond|pronacion|sinovitis-transit|fractura-radio-nino")
e("TR-06", "Lumbalgia, ciática y patología de columna", "SIN", A, "Columna", "A", "MODI", "",
  "TRA", "FA1", "M", "A", "A", "AP", "TRA",
  "Motivo de consulta muy frecuente; banderas rojas (cola de caballo, cáncer, infección).",
  "NE-11 RH-05 ON-12", "lumbalg|ciatica|canal-lumbar|cervical")
e("TR-07", "Traumatismo craneoencefálico (incluye hematomas epidural y subdural)", "URG", "Neurología", "Trauma", "A", "DENTRO", "TR-02",
  "CIR ANA", "PED TRA", "A", "A", "A", "AP", "",
  "Causa principal de muerte en jóvenes por trauma (verificar); anatomía meníngea y vascular.", "TR-02 NE-01", "^tec|hematoma")
e("TR-08", "Lesiones deportivas de rodilla y hombro (LCA, menisco, manguito rotador)", "GRU", A, "Deporte", "C", "DENTRO", "TR-01",
  "TRA ANA", "", "B", "M", "B", "AU", "TRA", "Unidad de Medicina del deporte.", "TR-01", "lca|menisco|manguito|aquiles|epicondil")
e("TR-09", "Síndromes de atrapamiento (túnel carpiano)", "ENF", A, "Nervio periférico", "C", "DENTRO", "TR-01",
  "ANA TRA", "", "B", "M", "M", "AU", "", "Anatomía aplicada del nervio mediano.", "", "tunel-carp")

# ---------------------------------------------------------------------------
# DERMATOLOGÍA
# ---------------------------------------------------------------------------
A = "Dermatología"
e("DE-01", "Lesiones elementales y dermatosis frecuentes (campaña de piel)", "GRU", A, "Paraguas", "A", "CAMP", "",
  "DER", "PAT PED", "B", "A", "A", "AU", "DER",
  "La matriz tenía tres ítems sueltos de piel. Se propone una campaña de dermatología básica con las lesiones elementales como lenguaje y las dermatosis frecuentes como misiones.",
  "DE-02 DE-03 DE-04 DE-05 IN-09 IN-18", "")
e("DE-02", "Psoriasis", "ENF", A, "Eritematoescamosas", "B", "DENTRO", "DE-01",
  "DER", "PAT", "B", "A", "M", "MI", "DER", "Unidad propia de Dermatología; comorbilidad metabólica y articular.", "RH-05", "psoriasis")
e("DE-03", "Dermatitis (atópica, de contacto, seborreica, del pañal)", "GRU", A, "Eccemas", "A", "DENTRO", "DE-01",
  "DER PED", "", "B", "A", "M", "MI", "DER", "La matriz decía 'dermatitis': se subdivide en sus tipos.", "AL-01 RE-03", "dermatitis")
e("DE-04", "Urticaria crónica y prurito", "SIN", A, "Alérgicas", "C", "DENTRO", "AL-01",
  "DER", "", "B", "A", "M", "AU", "DER", "Dermatosis alérgicas del programa.", "AL-01", "urticaria-cron")
e("DE-05", "Micosis superficiales, escabiosis y pediculosis", "GRU", A, "Infecciones y ectoparasitosis", "A", "DENTRO", "DE-01",
  "DER", "PED SC1", "B", "A", "M", "AU", "DER", "Faltaban: muy frecuentes en atención primaria y ligadas a hacinamiento.", "SC-07", "tina|pitiriasis-versic|candidiasis|escabiosis|sarna|pediculosis")
e("DE-06", "Acné y rosácea", "GRU", A, "Anexos", "B", "DENTRO", "DE-01", "DER", "PED", "B", "A", "B", "PI", "", "Motivo de consulta adolescente frecuente.", "", "acne|rosacea|hidradenit")
e("DE-07", "Dermatosis ampollares (pénfigo y penfigoide)", "GRU", A, "Ampollares", "D", "DENTRO", "DE-01", "DER", "PAT", "M", "B", "B", "AU", "DER", "Unidad del programa; prioridad inicial menor.", "", "penfigo")
e("DE-08", "Lepra", "ENF", A, "Infecciones crónicas", "C", "DENTRO", "DE-01", "DER INF", "SC3", "B", "R", "M", "AU", "DER", "Unidad del programa de Dermatología; endemia regional (verificar).", "", "lepra")
e("DE-09", "Hidroarsenicismo crónico regional endémico (HACRE) y dermatosis precancerosas", "GRU", A, "Regional", "C", "DENTRO", "ON-10",
  "DER SC1", "PAT", "B", "R", "A", "AU", "DER SC1",
  "Patología regional argentina incluida en el programa de Dermatología; integra salud ambiental (agua) de Salud Comunitaria I.", "ON-10 SC-07", "")
e("DE-10", "Pitiriasis rosada, vitiligo, alopecias y otras dermatosis", "GRU", A, "Otras", "D", "DENTRO", "DE-01", "DER", "", "B", "M", "B", "AU", "DER", "Complementarias.", "", "pitiriasis-rosada|alopecia|vitiligo|eritema-nudoso|liquen")

# ---------------------------------------------------------------------------
# OFTALMOLOGÍA
# ---------------------------------------------------------------------------
A = "Oftalmología"
e("OF-01", "Ojo rojo (conjuntivitis, queratitis, uveítis, glaucoma agudo, trauma)", "MOD", A, "Abordaje", "A", "MODI", "",
  "OFT", "INF PED", "A", "A", "A", "AU", "OFT",
  "Faltaba: el programa de Oftalmología tiene una unidad de ojo rojo y signos de alarma. Módulo integrador.",
  "OF-02 OF-03 OF-06 OF-08", "conjuntiv|erosion-corneal|queratit|uveit|glaucoma-agudo")
e("OF-02", "Conjuntivitis y queratitis", "GRU", A, "Superficie ocular", "B", "DENTRO", "OF-01", "OFT", "INF PED", "M", "A", "M", "AU", "OFT", "Unidad de conjuntiva y córnea.", "OF-01 NN-03", "conjuntiv|queratit|erosion-corneal")
e("OF-03", "Glaucoma (crónico de ángulo abierto y agudo de ángulo cerrado)", "GRU", A, "Presión ocular", "A", "CAMP", "",
  "OFT", "FA1 SC2", "A", "A", "M", "MI", "OFT",
  "Causa de ceguera evitable; el agudo es urgencia y el crónico, tamizaje.", "OF-01 OF-09", "glaucoma")
e("OF-04", "Retinopatías (diabética, hipertensiva, desprendimiento, oclusiones vasculares, DMAE)", "GRU", A, "Retina", "A", "DENTRO", "OF-03",
  "OFT", "PAT", "A", "A", "A", "MI", "OFT",
  "La matriz decía 'retinopatías': se subdivide. La diabética vive en la campaña de diabetes y la hipertensiva en la de HTA.",
  "EN-01 CV-01 OF-09", "retinopat|desprendimiento-retina|oclusion-arteria|degeneracion-macul")
e("OF-05", "Pérdida aguda de la visión (módulo)", "MOD", A, "Abordaje", "B", "MODI", "", "OFT", "", "A", "M", "A", "AU", "OFT", "Unidad del programa; integra retina, nervio óptico y vascular.", "OF-04 NE-10 RH-07", "amaurosis")
e("OF-06", "Cataratas", "ENF", A, "Cristalino", "B", "DENTRO", "OF-03", "OFT", "SC2", "B", "A", "B", "MI", "OFT", "Primera causa de ceguera reversible (verificar fuente).", "GE-01", "catarata")
e("OF-07", "Neuroftalmología (neuritis óptica, edema de papila, diplopía)", "GRU", A, "Nervio óptico", "C", "DENTRO", "OF-05", "OFT", "", "M", "B", "M", "AU", "OFT", "Unidad del programa; conecta con HTA intracraneal y esclerosis múltiple.", "NE-10", "neuritis-optica|hipertension-intracran")
e("OF-08", "Traumatismos oculares y quemaduras químicas", "URG", A, "Trauma", "B", "DENTRO", "OF-01", "OFT", "CIR", "A", "M", "M", "AU", "OFT", "Unidad del programa.", "OF-01", "quemadura-quimica-ocular")
e("OF-09", "Estrabismo, ambliopía y defectos de refracción", "GRU", A, "Visión funcional", "B", "DENTRO", "PE-01", "OFT PED", "SC2", "B", "A", "M", "AU", "OFT", "Pesquisa visual infantil (unidades de refracción y oftalmopediatría).", "PE-01", "")
e("OF-10", "Celulitis orbitaria y patología de anexos", "URG", A, "Órbita", "C", "DENTRO", "OF-01", "OFT INF", "PED", "A", "B", "M", "AU", "OFT", "Unidad de órbita y anexos.", "", "celulitis-orbit|dacrio")

# ---------------------------------------------------------------------------
# OTORRINOLARINGOLOGÍA (área ausente en la matriz inicial)
# ---------------------------------------------------------------------------
A = "Otorrinolaringología"
e("OR-01", "Otitis media aguda, otitis externa y mastoiditis", "GRU", A, "Oído", "B", "DENTRO", "PE-03", "PED INF", "FA2", "M", "A", "M", "AP", "", "La otitis media figuraba en pediatría; se agrupan con externa y mastoiditis.", "PE-03", "otitis|mastoid")
e("OR-02", "Faringoamigdalitis y absceso periamigdalino", "GRU", A, "Faringe", "A", "DENTRO", "PE-03", "INF PED FA2", "", "M", "A", "A", "AU", "", "Faltaba: uso racional de antibióticos y prevención de fiebre reumática.", "RH-09 IN-17", "faringit|periamigd|epiglot")
e("OR-03", "Rinosinusitis y rinitis alérgica", "GRU", A, "Nariz", "C", "DENTRO", "PE-03", "INF", "FA2", "B", "A", "M", "AU", "", "Uso racional de antibióticos y diferencial alérgico.", "RE-03", "rinosinus|rinitis")
e("OR-04", "Epistaxis", "URG", A, "Nariz", "C", "DENTRO", "CV-01", "ANA", "", "A", "M", "B", "AU", "", "Anatomía del área de Kiesselbach; relación con HTA y anticoagulación.", "CV-01 HE-04", "epistaxis")
e("OR-05", "Hipoacusia (súbita, del adulto mayor y pesquisa neonatal)", "GRU", A, "Audición", "C", "DENTRO", "PE-01", "PED", "SC2", "M", "M", "M", "AU", "", "Pesquisa auditiva neonatal y presbiacusia.", "NN-04", "hipoacusia")
e("OR-06", "Cuerpo extraño en vía aérea y laringitis (crup, epiglotitis)", "URG", A, "Vía aérea", "A", "DENTRO", "PE-03", "PED", "ANA", "A", "A", "M", "PI", "PED", "Dificultad respiratoria del niño: urgencia pediátrica del programa.", "PE-03", "cuerpo-extrano|crup|epiglot|pila-boton|laringomalac")

# ---------------------------------------------------------------------------
# GINECOLOGÍA
# ---------------------------------------------------------------------------
A = "Ginecología"
e("GI-01", "Anticoncepción y planificación familiar", "PRE", A, "Salud sexual", "A", "CAMP", "",
  "GIN FA1 SC2", "PED", "B", "A", "A", "PI", "GIN FA1 SC2",
  "Faltaba en la matriz inicial: tiene unidad en Ginecología, Farmacología I y Salud Comunitaria II.",
  "GI-02 SC-04 OB-01", "anticoncep")
e("GI-02", "Vulvovaginitis y enfermedad inflamatoria pélvica", "GRU", A, "Infecciones", "A", "DENTRO", "IN-05", "GIN INF", "FA2", "M", "A", "M", "AP", "GIN INF", "Infecciones ginecológicas del programa.", "IN-05", "vaginosis|candidiasis-vulvo|epi-|^epi$|vulvovag|bartholin")
e("GI-03", "Sangrado uterino anormal", "SIN", A, "Endocrinopatías ginecológicas", "A", "MODI", "", "GIN", "PAT", "M", "A", "A", "AP", "GIN", "Síndrome con causas estructurales y no estructurales (PALM-COEIN).", "GI-04 ON-09 HE-01", "sangrado-uterino|miomatos|dismenorrea")
e("GI-04", "Miomatosis, endometriosis y quistes de ovario", "GRU", A, "Patología benigna", "B", "DENTRO", "GI-03", "GIN", "PAT", "M", "A", "M", "AP", "GIN", "Patología benigna pelviana del programa.", "GI-03 GI-05", "mioma|endometrios|cuerpo-luteo")
e("GI-05", "Abdomen agudo ginecológico (torsión anexial, quiste roto, embarazo ectópico)", "URG", A, "Urgencias", "A", "DENTRO", "TX-03", "GIN ANA", "CIR", "A", "A", "A", "AU", "GIN", "Unidad de urgencias ginecológicas; diferencial del abdomen agudo en la mujer.", "TX-03 OB-02", "torsion-ovar|ectopico")
e("GI-06", "Amenorrea y síndrome de ovario poliquístico", "GRU", A, "Endocrinopatías ginecológicas", "B", "DENTRO", "GI-03", "GIN", "", "B", "A", "A", "AP", "GIN", "Endocrinopatías del programa; SOP conecta con insulinorresistencia.", "EN-03 EN-07", "amenorrea|sop|hiperprolact")
e("GI-07", "Climaterio y menopausia", "SIT", A, "Etapas de la vida", "A", "DENTRO", "EN-09", "GIN", "FA2 SC2", "B", "A", "A", "AP", "GIN", "Unidad de climaterio: osteoporosis, riesgo cardiovascular y terapia hormonal.", "EN-09 CV-01", "menopaus")
e("GI-08", "Prolapso genital e incontinencia", "GRU", A, "Estática pelviana", "C", "DENTRO", "GI-03", "GIN ANA", "", "B", "M", "B", "AU", "GIN", "Unidad de estática pelviana.", "NU-09", "prolapso")
e("GI-09", "Infertilidad: estudio inicial de la pareja", "SIT", A, "Reproductiva", "C", "MIST", "", "GIN", "", "B", "M", "M", "AU", "GIN", "Unidad de medicina reproductiva.", "GI-06", "")
e("GI-10", "Ginecología infantojuvenil (vulvovaginitis prepuberal, liquen escleroso)", "GRU", A, "Infantojuvenil", "D", "DENTRO", "GI-03", "GIN PED", "", "B", "M", "B", "AU", "GIN", "Complementaria.", "", "prepuberal|liquen")

# ---------------------------------------------------------------------------
# OBSTETRICIA
# ---------------------------------------------------------------------------
A = "Obstetricia"
e("OB-01", "Embarazo normal y control prenatal", "SIT", A, "Fisiología del embarazo", "A", "CAMP", "",
  "GIN SC2", "PED FA2 INF", "B", "A", "A", "PI", "GIN SC2",
  "Faltaba en la matriz inicial como situación: es el marco para enseñar toda la obstetricia y la prevención (tamizajes, vacunas, ITS).",
  "OB-03 OB-04 OB-06 OB-08 SC-04", "control-prenatal")
e("OB-02", "Hemorragias de la primera mitad (aborto, embarazo ectópico, mola)", "GRU", A, "Hemorragias", "A", "DENTRO", "OB-11",
  "GIN", "ANA", "A", "A", "A", "MI", "GIN", "Se subdivide la 'hemorragia obstétrica' por momento del embarazo.", "GI-05 ML-02", "aborto|ectopico|mola|amenaza-aborto")
e("OB-03", "Parto normal, puerperio y lactancia", "SIT", A, "Parto", "A", "DENTRO", "OB-01", "GIN PED", "SC2", "M", "A", "A", "AP", "GIN", "Unidad del programa; base para entender las distocias y el puerperio patológico.", "OB-12 PE-08", "distocia|retencion-urinaria-posparto")
e("OB-04", "Estados hipertensivos del embarazo (preeclampsia, eclampsia, HELLP)", "SIN", A, "Patologías propias", "A", "CAMP", "",
  "GIN", "FA1 PAT", "A", "A", "A", "MI", "GIN",
  "Primeras causas de muerte materna (verificar con DEIS); integra HTA, riñón, hígado y coagulación.",
  "CV-01 OB-01 NE-03", "preeclamp|eclamp|hellp")
e("OB-05", "Amenaza de parto pretérmino y rotura prematura de membranas", "SIN", A, "Patologías propias", "A", "DENTRO", "OB-01", "GIN", "PED", "A", "A", "A", "PI", "GIN", "Prematurez: principal causa de morbimortalidad neonatal.", "NN-02", "parto-pretermino|^rpm|incompetencia")
e("OB-06", "Diabetes gestacional y pregestacional", "ENF", A, "Patologías asociadas", "A", "DENTRO", "EN-01", "GIN", "PED", "M", "A", "A", "AP", "GIN", "Dentro de la campaña de diabetes, con misión obstétrica propia.", "EN-01 NN-04", "diabetes-gestac")
e("OB-07", "Restricción del crecimiento fetal, oligoamnios y bienestar fetal", "GRU", A, "Bienestar fetal", "B", "DENTRO", "OB-01", "GIN", "PED", "M", "M", "M", "AP", "GIN", "Unidad de bienestar fetal.", "OB-04", "rciu|oligoamn|muerte-fetal|postermino|gemelar")
e("OB-08", "Infecciones en el embarazo y transmisión vertical (sífilis, VIH, Chagas, hepatitis B, toxoplasmosis, estreptococo B, ITU)", "GRU", A, "Patologías asociadas", "A", "DENTRO", "OB-01",
  "GIN INF SC2", "PED", "M", "A", "A", "PI", "GIN SC2", "Eje de prevención de transmisión vertical del programa.", "IN-05 IN-04 IN-07 IN-14", "embaraz|vertical")
e("OB-09", "Isoinmunización Rh", "ENF", A, "Patologías propias", "C", "DENTRO", "OB-01", "GIN", "PED", "M", "M", "M", "AP", "", "Prevención con inmunoglobulina anti-D.", "NN-06", "isoinmun")
e("OB-10", "Hiperémesis gravídica", "SIN", A, "Patologías propias", "C", "DENTRO", "OB-01", "GIN", "", "M", "M", "B", "AU", "GIN", "Unidad de patologías propias.", "", "hiperemesis")
e("OB-11", "Hemorragias obstétricas (módulo): primera mitad, segunda mitad y posparto", "MOD", A, "Hemorragias", "A", "CAMP", "",
  "GIN", "ANA", "A", "A", "A", "MI", "GIN",
  "La 'hemorragia obstétrica' de la matriz inicial se convierte en campaña con tres arcos.", "OB-02 OB-12 OB-13 HE-04", "hemorragia-posparto|hpp|placenta|desprendimiento-plac")
e("OB-12", "Hemorragia posparto", "URG", A, "Hemorragias", "A", "DENTRO", "OB-11", "GIN", "FA1", "A", "A", "A", "AP", "", "Primera causa de muerte materna en el mundo (OMS, a verificar).", "OB-11 HE-04", "hemorragia-posparto|hpp")
e("OB-13", "Placenta previa, desprendimiento y acretismo", "GRU", A, "Hemorragias", "A", "DENTRO", "OB-11", "GIN", "", "A", "M", "M", "AP", "", "Hemorragias de la segunda mitad.", "OB-11", "placenta|desprendimiento-plac|desprendimiento-trauma")
e("OB-14", "Infección puerperal y mastitis", "GRU", A, "Puerperio", "B", "DENTRO", "OB-01", "GIN INF", "", "A", "M", "M", "AP", "INF", "Infecciones ginecoobstétricas del programa.", "IN-01", "sepsis-puerperal|mastitis|absceso-mamario")
e("OB-15", "Salud mental perinatal (depresión posparto, psicosis puerperal)", "GRU", A, "Puerperio", "C", "DENTRO", "SM-01", "GIN", "FA2", "A", "M", "M", "AU", "", "Faltaba: pesquisa en el puerperio.", "SM-01", "posparto|puerperal")

# ---------------------------------------------------------------------------
# PEDIATRÍA
# ---------------------------------------------------------------------------
A = "Pediatría"
e("PE-01", "Control de salud, crecimiento y desarrollo del niño y el adolescente", "SIT", A, "Niño sano", "A", "CAMP", "",
  "PED SC2", "OFT SC1", "B", "A", "A", "PI", "PED SC2",
  "Faltaba: es el núcleo de la Pediatría del programa (crecimiento, pautas madurativas, vacunas, pesquisas, prevención de accidentes).",
  "PE-08 SC-03 OF-09 OR-05 PE-11", "talla-baja|pubertad|ginecomastia")
e("PE-02", "Diarrea aguda y deshidratación en el niño", "SIN", A, "Enfermedades prevalentes", "A", "CAMP", "",
  "PED SC3 INF", "SC1", "A", "A", "A", "MI", "PED",
  "Se fusionan 'gastroenteritis aguda' y 'deshidratación pediátrica'; con SUH, parasitosis y agua segura.",
  "NU-06 GA-04 SC-07", "diarrea|deshidrat")
e("PE-03", "Infecciones respiratorias agudas bajas y altas en pediatría (bronquiolitis, neumonía, crup, otitis, faringitis)", "GRU", A, "Enfermedades prevalentes", "A", "CAMP", "",
  "PED INF FA2", "SC2 SC3", "A", "A", "A", "AP", "PED",
  "La ampliación tenía 'bronquiolitis', 'infecciones respiratorias pediátricas' y 'otitis' por separado: se ordenan en una campaña de IRA pediátrica (estrategia del invierno).",
  "RE-01 OR-01 OR-02 OR-06", "bronquiol|nac-pediat|crup|otitis|coqueluche")
e("PE-04", "Fiebre sin foco en el lactante y niño pequeño", "SIN", A, "Fiebre", "B", "DENTRO", "IN-02", "PED INF", "", "A", "A", "A", "AU", "PED", "Diferencial de infección bacteriana grave por edad.", "IN-02 NU-03", "fiebre-sin-foco|itu-lactante")
e("PE-05", "Desnutrición, obesidad infantil y alimentación", "GRU", A, "Nutrición", "A", "DENTRO", "PE-01", "PED SC2", "", "M", "A", "A", "AP", "PED", "Doble carga de malnutrición; lactancia y alimentación complementaria.", "EN-03 PE-08", "desnutric|obesidad-infantil")
e("PE-06", "Maltrato infantil y abuso sexual", "SIT", A, "Vulnerabilidad", "A", "DENTRO", "ML-01", "PED", "SC1 GIN", "A", "A", "A", "AP", "PED", "Unidad de vulnerabilidad infantil; obligación legal de denunciar.", "ML-01", "maltrato")
e("PE-07", "Urgencias pediátricas: dificultad respiratoria, shock y convulsiones", "MOD", A, "Urgencias", "A", "MODI", "", "PED", "", "A", "A", "A", "AU", "PED", "Unidad de urgencias pediátricas del programa.", "PE-03 NE-03 TX-04", "")
e("PE-08", "Lactancia materna y alimentación del lactante", "PRE", A, "Nutrición", "A", "DENTRO", "PE-01", "PED SC2 GIN", "", "B", "A", "A", "AU", "PED SC2", "Faltaba: prevención primaria de mayor impacto en la infancia.", "PE-05 OB-03", "colico-lactante|aplv|alergia-proteina")
e("PE-09", "Diabetes tipo 1 en la infancia", "ENF", A, "Endocrinología pediátrica", "A", "DENTRO", "EN-01", "PED", "", "A", "M", "A", "AP", "", "Dentro de la campaña de diabetes (misión 3.1).", "EN-01", "cad-debut|hipoglucemia-dm1")
e("PE-10", "Kawasaki y vasculitis de la infancia (Schönlein-Henoch)", "GRU", A, "Inmunológicas", "C", "DENTRO", "RH-01", "PED", "", "A", "B", "M", "AP", "", "Causa de enfermedad coronaria adquirida en niños.", "RH-07", "kawasaki|schonlein")
e("PE-11", "Patología quirúrgica pediátrica (estenosis pilórica, invaginación, criptorquidia, hernia inguinal)", "GRU", A, "Cirugía pediátrica", "B", "DENTRO", "TX-03", "PED CIR", "ANA", "A", "M", "M", "AU", "CIR", "Faltaba; invaginación figura en Cirugía.", "TX-03", "estenosis-pilor|invaginac|criptorq|hernia-inguinal-lact|hirschsprung")
e("PE-12", "Salud del adolescente (consumos, sexualidad, salud mental)", "SIT", A, "Adolescencia", "B", "DENTRO", "PE-01", "PED", "SC2 GIN", "M", "A", "A", "AU", "PED", "Unidad de adolescencia del programa.", "SM-03 SM-05 GI-01", "adolescen")
e("PE-13", "Muerte súbita del lactante, BRUE y sueño seguro", "PRE", A, "Prevención", "C", "DENTRO", "PE-01", "PED", "", "A", "M", "M", "AU", "", "Prevención anticipatoria.", "", "brue")
e("PE-14", "Enuresis, ITU recurrente y reflujo vesicoureteral", "GRU", A, "Urinario", "C", "DENTRO", "NU-03", "PED", "", "B", "M", "B", "AU", "", "Síndromes urinarios pediátricos del programa.", "NU-03", "enuresis|reflujo-vesic")

# ---------------------------------------------------------------------------
# NEONATOLOGÍA
# ---------------------------------------------------------------------------
A = "Neonatología"
e("NN-01", "Recién nacido normal y adaptación neonatal (incluye reanimación)", "SIT", A, "RN", "A", "CAMP", "",
  "PED GIN", "SC2", "A", "A", "A", "PI", "PED GIN", "Faltaba como situación base; unidad de recién nacido.", "NN-02 NN-03 NN-04 NN-06", "sindrome-down")
e("NN-02", "Prematurez y síndrome de dificultad respiratoria", "SIN", A, "Prematurez", "A", "DENTRO", "NN-01", "PED GIN", "", "A", "A", "A", "AP", "GIN", "Complicaciones fetales y neonatales del programa.", "OB-05", "prematur|membrana-hialina|enterocolitis")
e("NN-03", "Sepsis neonatal y conjuntivitis neonatal", "URG", A, "Infecciones", "A", "DENTRO", "NN-01", "PED INF", "OFT", "A", "A", "A", "AP", "", "Se mantiene separada de la sepsis del adulto por su microbiología y abordaje.", "IN-01 OB-08", "sepsis-neonatal|conjuntivitis-neonatal|meningitis-neonatal")
e("NN-04", "Pesquisa neonatal (hipotiroidismo congénito, fenilcetonuria, fibrosis quística, audición, displasia de cadera)", "PRE", A, "Pesquisa", "A", "DENTRO", "NN-01", "PED SC2", "TRA", "B", "A", "A", "PI", "PED", "Prevención secundaria de alto impacto.", "EN-04 OR-05 TR-05", "hipotiroidismo-congen")
e("NN-05", "Sífilis y Chagas congénitos", "ENF", A, "Vertical", "A", "DENTRO", "NN-01", "PED INF SC3", "GIN", "M", "A", "A", "MI", "INF", "Sífilis congénita estaba en la matriz inicial; se suma Chagas congénito, ambos prevenibles.", "IN-05 IN-07 OB-08", "sifilis-congen|chagas-congen")
e("NN-06", "Ictericia neonatal", "SIN", A, "Metabolismo neonatal", "A", "DENTRO", "NN-01", "PED", "", "A", "A", "A", "AP", "PED", "Fisiológica frente a patológica; kernicterus.", "OB-09 TX-09", "ictericia-neonat|ictericia-incomp")
e("NN-07", "Hipoglucemia neonatal y asfixia perinatal", "URG", A, "Metabolismo neonatal", "B", "DENTRO", "NN-01", "PED", "GIN", "A", "M", "M", "AU", "", "Hijo de madre diabética: conecta con diabetes.", "OB-06", "hipoglucemia-recien")

# ---------------------------------------------------------------------------
# URGENCIAS Y TOXICOLOGÍA
# ---------------------------------------------------------------------------
A = "Urgencias y toxicología"
e("UR-01", "Abordaje inicial del paciente crítico (ABCDE)", "SIT", A, "Abordaje", "A", "MIST", "", "CIR PED", "", "A", "A", "A", "AU", "CIR", "Competencia transversal que usan todas las urgencias.", "TX-04 TR-02", "")
e("UR-02", "Intoxicaciones medicamentosas (paracetamol, benzodiacepinas, tricíclicos, digoxina, litio, opioides)", "GRU", A, "Toxicología", "A", "CAMP", "", "FA1 FA2", "PED", "A", "A", "A", "PI", "FA1", "Faltaba en la matriz inicial; reacciones adversas y antídotos.", "SM-03 UR-04", "intoxicacion|paracetamol|benzodiac|triciclic|digoxin|litio|opioides|serotonin|neurolep")
e("UR-03", "Intoxicaciones ambientales (monóxido de carbono, organofosforados, cáusticos, plantas)", "GRU", A, "Toxicología", "A", "DENTRO", "UR-02", "SC1 PED", "SC3", "A", "A", "A", "PI", "SC1", "Monóxido de carbono: muertes evitables cada invierno en Argentina (verificar); salud ambiental.", "SC-07", "monoxido|co-adulto|organofosf|caustic|chamico")
e("UR-04", "Intoxicación alcohólica aguda y abstinencia", "URG", A, "Toxicología", "A", "DENTRO", "SM-05", "SC2", "FA2", "A", "A", "A", "PI", "", "Dentro de la campaña de consumos.", "SM-05", "intoxicacion-alcoh|abstinencia")
e("UR-05", "Envenenamiento por animales ponzoñosos (ofidismo, escorpionismo, latrodectismo, loxoscelismo)", "GRU", A, "Toxinología", "B", "CAMP", "", "SC3", "PED INF", "A", "R", "M", "PI", "", "Faltaba: problema regional con antivenenos de producción nacional (verificar).", "SC-08", "ofidismo|escorpion|latrodect|loxoscel")
e("UR-06", "Trastornos por calor, frío y ahogamiento", "GRU", A, "Ambientales", "C", "MIST", "", "SC1", "PED", "A", "M", "M", "AU", "", "Golpe de calor, hipotermia y ahogamiento.", "SC-07", "golpe-de-calor|hipotermia|ahogamiento")
e("UR-07", "Electrocución y trauma por electricidad", "URG", A, "Ambientales", "D", "DENTRO", "TR-02", "CIR", "", "A", "B", "B", "AU", "", "Complementaria.", "CI-08", "quemadura-electr")
e("UR-08", "Reacciones extrapiramidales y síndromes por psicofármacos", "URG", A, "Farmacológicas", "C", "DENTRO", "UR-02", "FA2", "", "A", "M", "M", "AU", "FA2", "Distonía, síndrome neuroléptico maligno y serotoninérgico.", "UR-02", "distonia|neurolep|serotonin")

# ---------------------------------------------------------------------------
# GERIATRÍA
# ---------------------------------------------------------------------------
e("GE-01", "Síndromes geriátricos (caídas, polifarmacia, fragilidad, deterioro cognitivo, incontinencia)", "SIT", "Geriatría", "Adulto mayor", "A", "MODI", "",
  "FA1 SC2", "PAT TRA", "M", "A", "A", "AU", "PAT SC2",
  "Faltaba: transición demográfica, prescripción en adultos mayores (Beers) y valoración geriátrica integral.",
  "NE-06 NE-07 TR-03 NU-09", "adulto-mayor")

# ---------------------------------------------------------------------------
# SALUD COMUNITARIA, PREVENCIÓN Y EPIDEMIOLOGÍA
# ---------------------------------------------------------------------------
A = "Salud comunitaria y prevención"
e("SC-01", "Determinantes de la salud, APS y sistema de salud argentino", "PRE", A, "Sistema de salud", "A", "MIST", "", "SC1 SC3", "", "B", "A", "A", "AU", "SC1 SC3", "Marco conceptual de las tres Salud Comunitaria; se recupera en todas las campañas.", "", "")
e("SC-02", "Tamizajes en el adulto (cáncer de cuello, mama, colon; HTA, diabetes, dislipemia)", "PRE", A, "Prevención secundaria", "A", "MIST", "", "SC2 SC3", "GIN", "B", "A", "A", "PI", "SC2 SC3", "Epidemiología clínica aplicada: sensibilidad, especificidad, valores predictivos y prevención cuaternaria.", "ON-02 ON-03 ON-05 CV-01 EN-01", "")
e("SC-03", "Calendario nacional de vacunación e inmunoprevenibles", "PRE", A, "Prevención primaria", "A", "MIST", "", "SC2 SC3 PED", "INF GIN", "B", "A", "A", "PI", "SC2 SC3 PED", "Se recupera en neumonía, hepatitis, VPH, sarampión, tétanos y embarazo.", "IN-13 IN-11 ON-02 RE-01", "")
e("SC-04", "Salud sexual y reproductiva, embarazo adolescente", "PRE", A, "Salud sexual", "A", "DENTRO", "GI-01", "SC2 GIN", "PED", "B", "A", "A", "PI", "SC2", "Programa de salud sexual (verificar nombre vigente).", "GI-01 PE-12", "")
e("SC-05", "Tabaquismo", "PRE", A, "Factores de riesgo", "A", "CAMP", "", "SC2 FA1", "PAT", "B", "A", "A", "PI", "", "Faltaba en la matriz inicial: principal causa evitable de muerte; une EPOC, cáncer, cardiovascular y embarazo.", "RE-04 RE-09 CV-04", "tabaquismo")
e("SC-06", "Alimentación saludable, sedentarismo y enfermedades crónicas no transmisibles", "PRE", A, "Factores de riesgo", "A", "MIST", "", "SC2", "SC1", "B", "A", "A", "AU", "SC2", "Encuesta Nacional de Factores de Riesgo como fuente (verificar edición).", "EN-03 CV-01 EN-01", "")
e("SC-07", "Salud ambiental (agua segura, HACRE, residuos, monóxido)", "PRE", A, "Ambiente", "B", "MIST", "", "SC1", "DER PED", "B", "R", "A", "AU", "SC1", "Unidad de Salud Comunitaria I; conecta diarrea, arsénico e intoxicaciones.", "PE-02 DE-09 UR-03", "")
e("SC-08", "Vigilancia epidemiológica, notificación obligatoria y brotes", "PRE", A, "Epidemiología", "A", "MIST", "", "SC3 INF", "SC2", "M", "A", "A", "PI", "SC3", "Se recupera en dengue, TBC, zoonosis, sarampión y SUH.", "IN-06 IN-03 IN-08 NU-06", "")
e("SC-09", "Epidemiología clínica y lectura crítica (sensibilidad, especificidad, NNT, sesgos)", "PRE", A, "Epidemiología", "A", "MIST", "", "SC2 SC3 FA1", "", "B", "A", "A", "AU", "SC3 FA1", "Competencia transversal para interpretar estudios y guías.", "SC-02", "")
e("SC-10", "Lesiones por siniestros viales y prevención de lesiones", "PRE", A, "Lesiones", "B", "DENTRO", "TR-02", "SC2 PED", "TRA", "A", "A", "M", "AU", "PED", "Faltaba: causa principal de muerte en jóvenes (verificar).", "TR-02 TR-07", "")
e("SC-11", "Uso racional de medicamentos y farmacovigilancia", "PRE", A, "Medicamentos", "A", "MIST", "", "FA1 FA2", "", "B", "A", "A", "AU", "FA1 FA2", "Unidades de Farmacología I y II; se aplica en cada prescripción de las campañas.", "", "")

# ---------------------------------------------------------------------------
# MEDICINA LEGAL Y ÉTICA (problemas clínicos con marco legal)
# ---------------------------------------------------------------------------
A = "Medicina legal"
e("ML-01", "Violencia de género, violencia sexual y maltrato (abordaje y obligaciones legales)", "SIT", A, "Violencias", "A", "CAMP", "", "GIN PED SC2", "INF", "A", "A", "A", "PI", "", "Figura en el problema de prevención del plan; profilaxis posexposición, anticoncepción de emergencia y denuncia.", "PE-06 IN-04 GI-01", "violencia|maltrato")
e("ML-02", "Interrupción voluntaria y legal del embarazo", "SIT", A, "Salud reproductiva", "B", "DENTRO", "OB-11", "GIN SC2", "FA1", "M", "A", "M", "AU", "", "Marco legal vigente (Ley 27.610, a verificar); técnica con misoprostol y aspiración.", "OB-02", "")
e("ML-03", "Consentimiento informado, secreto profesional y certificado de defunción", "SIT", A, "Ética y legal", "C", "MIST", "", "SC1", "", "B", "A", "M", "AU", "SC1", "Derechos del paciente (Salud Comunitaria I).", "", "")

# ---------------------------------------------------------------------------
# MÓDULOS INTEGRADORES Y TRASTORNOS FISIOPATOLÓGICOS TRANSVERSALES
# ---------------------------------------------------------------------------
A = "Transversal"
e("TX-01", "Dolor torácico", "MOD", A, "Síntomas cardinales", "A", "MODI", "", "ANA", "FA1", "A", "A", "A", "AU", "", "Integra SCA, TEP, disección, neumotórax, pericarditis, ERGE y pánico.", "CV-04 RE-05 CV-11 RE-06 CV-09 SM-02", "")
e("TX-02", "Disnea", "MOD", A, "Síntomas cardinales", "A", "MODI", "", "", "PED", "A", "A", "A", "AU", "", "Integra IC, asma, EPOC, neumonía, TEP, anemia y ansiedad.", "CV-05 RE-03 RE-04 RE-01 RE-05 HE-01", "")
e("TX-03", "Abdomen agudo", "MOD", A, "Síntomas cardinales", "A", "CAMP", "", "CIR ANA GIN", "PED", "A", "A", "A", "MI", "CIR",
  "Estaba en la matriz inicial y en el núcleo; se convierte en campaña-módulo que contiene apendicitis, biliar, pancreatitis, obstrucción, perforación, isquemia y causas ginecológicas y urológicas.",
  "CI-01 CI-02 CI-03 CI-04 GA-08 GI-05 NU-04", "")
e("TX-04", "Shock (séptico, hipovolémico, cardiogénico, obstructivo, anafiláctico)", "TFP", A, "Fisiopatología", "A", "MODI", "", "PAT", "CIR PED", "A", "A", "A", "AP", "PAT", "Síndrome fisiopatológico: Patología lo enseña en trastornos hemodinámicos.", "IN-01 AL-01 TR-02 CV-04 RE-05", "shock")
e("TX-05", "Alteración del sensorio y coma", "MOD", A, "Síntomas cardinales", "A", "MODI", "", "", "PED", "A", "A", "A", "AU", "", "Integra hipoglucemia, intoxicaciones, ACV, meningitis, encefalopatías y delirium.", "NE-06 EN-02 UR-02 NE-01", "")
e("TX-06", "Trastornos hidroelectrolíticos y ácido-base (sodio, potasio, calcio, gases)", "TFP", A, "Medio interno", "A", "MODI", "", "PED", "PAT", "A", "A", "A", "AP", "",
  "Se fusionan 'hiponatremia/hipernatremia' e 'hiperkalemia/hipokalemia': no son campañas sino un módulo de medio interno que se recupera en muchas campañas.",
  "NU-01 NU-02 EN-02 PE-02 EN-07", "hiponatremia|hipernatremia|hiperpotasemia|hipopotasemia|hipocalcemia|acidosis|alcalosis")
e("TX-07", "Hemorragias (abordaje y transfusión)", "MOD", A, "Fisiopatología", "B", "MODI", "", "PAT CIR", "GIN", "A", "A", "A", "AU", "PAT", "Integra hemorragia digestiva, obstétrica, traumática y trastornos de hemostasia.", "GA-03 OB-11 TR-02 HE-04", "")
e("TX-08", "Edema (cardíaco, renal, hepático, venoso, linfático)", "MOD", A, "Síntomas cardinales", "B", "MODI", "", "PAT", "", "M", "A", "A", "AU", "PAT", "Patología lo enseña en trastornos hemodinámicos; integra IC, nefrótico, cirrosis e insuficiencia venosa.", "CV-05 NU-05 GA-07 CI-11", "")
e("TX-09", "Síndrome ictérico", "MOD", A, "Síntomas cardinales", "B", "MODI", "", "CIR PED", "PAT", "M", "A", "A", "AU", "CIR", "Prehepática, hepática y posthepática; integra hemólisis, hepatitis, cirrosis, biliar, cáncer de páncreas y neonatal.", "HE-01 GA-06 GA-07 CI-02 ON-06 NN-06", "")
e("TX-10", "Adenopatías y síndrome mononucleósico", "MOD", A, "Síntomas cardinales", "C", "MODI", "", "INF PAT", "", "B", "M", "A", "AU", "INF", "Unidad de Infectología (adenopatía febril); linfomas, TBC, VIH.", "HE-05 IN-03 IN-04 IN-17", "bartonella")
e("TX-11", "Pérdida de peso involuntaria", "MOD", A, "Síntomas cardinales", "C", "MODI", "", "", "", "B", "M", "A", "AU", "", "Integra diabetes, hipertiroidismo, cáncer, TBC, VIH, depresión y malabsorción.", "EN-01 EN-04 ON-01 IN-03 SM-01", "")
e("TX-12", "Interpretación de laboratorio, ECG e imágenes básicas", "SIT", A, "Competencias", "A", "MIST", "", "", "", "M", "A", "A", "AU", "", "Misiones cortas transversales: hemograma, función renal, hepatograma, gases, orina, ECG y radiografía de tórax.", "", "")
e("TX-13", "Farmacología por grupos (mecanismos, efectos adversos, interacciones)", "SIT", A, "Competencias", "A", "MIST", "", "FA1 FA2", "", "B", "A", "A", "AU", "FA1 FA2", "Misiones de farmacología que recuperan los fármacos vistos en cada campaña.", "SC-11", "")
e("TX-14", "Anatomía aplicada", "SIT", A, "Competencias", "A", "MIST", "", "ANA", "", "B", "A", "A", "AU", "ANA", "Misiones que recuperan la anatomía de cada caso (topografía, irrigación, inervación).", "", "")
