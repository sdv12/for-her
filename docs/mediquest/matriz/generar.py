"""
Genera la matriz maestra a partir de datos.py:
  - matriz-maestra.csv  (una fila por elemento, lista para importar a una base de datos o planilla)
  - vistas.md           (vistas por prioridad, especialidad, tipo, mapeo curricular, cobertura y arquitectura)
Valida ids, campañas madre y relaciones. Cuenta los casos rápidos que ya existen en For her.

Uso, desde la raíz del repo: python3 docs/mediquest/matriz/generar.py
"""
import csv
import os
import re
import sys
from collections import Counter, defaultdict

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from datos import ARQ, E, MATERIAS, TIPOS  # noqa: E402

RAIZ = os.path.abspath(os.path.join(AQUI, "..", "..", ".."))
CASOS = sorted(f[:-3] for f in os.listdir(os.path.join(RAIZ, "lib", "cases", "data")) if f.endswith(".ts"))

PRIO = {"A": "A — Indispensable", "B": "B — Alta relevancia", "C": "C — Complementaria", "D": "D — Especializada"}
NIV = {"A": "Alta", "M": "Media", "B": "Baja", "R": "Regional"}
ORIG = {"MI": "Matriz inicial", "AP": "Ampliación propuesta", "PI": "Plan integrado", "AU": "Agregado en la auditoría"}

# --- Validación -------------------------------------------------------------
ids = [x["id"] for x in E]
dup = [i for i, n in Counter(ids).items() if n > 1]
errores = []
if dup:
    errores.append(f"ids duplicados: {dup}")
por_id = {x["id"]: x for x in E}
for x in E:
    for campo in ("dir", "ind", "prog"):
        for m in x[campo]:
            if m not in MATERIAS:
                errores.append(f"{x['id']}: materia desconocida {m} en {campo}")
    if x["tipo"] not in TIPOS:
        errores.append(f"{x['id']}: tipo {x['tipo']}")
    if x["arq"] not in ARQ:
        errores.append(f"{x['id']}: arquitectura {x['arq']}")
    if x["arq"] == "DENTRO":
        if x["madre"] not in por_id:
            errores.append(f"{x['id']}: madre inexistente {x['madre']}")
        elif por_id[x["madre"]]["arq"] not in ("CAMP", "MODI"):
            errores.append(f"{x['id']}: la madre {x['madre']} no es campaña ni módulo")
    for r in x["rel"]:
        if r not in por_id:
            errores.append(f"{x['id']}: relación inexistente {r}")
    if x["prio"] not in PRIO:
        errores.append(f"{x['id']}: prioridad {x['prio']}")
if errores:
    print("\n".join(errores))
    sys.exit(1)

# --- Casos existentes -------------------------------------------------------
for x in E:
    x["casos"] = [c for c in CASOS if x["kw"] and re.search(x["kw"], c)] if x["kw"] else []

# --- CSV ----------------------------------------------------------------------
cols = ["id", "nombre", "tipo", "area", "subcategoria", "prioridad", "arquitectura", "campana_madre",
        "materias_directas", "materias_indirectas", "en_programa_oficial", "urgencias", "epidemiologia_ar",
        "potencial_integrador", "origen", "estado_validacion", "justificacion", "relaciones", "casos_rapidos_existentes"]


def estado(x):
    if x["prog"]:
        return "Verificado en programa FCM 2024: " + ", ".join(MATERIAS[m] for m in x["prog"])
    if x["origen"] in ("MI", "PI"):
        return "En la matriz del usuario; materias por inferencia curricular"
    return "Inferencia curricular / propuesta MediQuest"


with open(os.path.join(AQUI, "matriz-maestra.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(cols)
    for x in E:
        w.writerow([x["id"], x["nombre"], TIPOS[x["tipo"]], x["area"], x["sub"], x["prio"], ARQ[x["arq"]], x["madre"],
                    " ".join(x["dir"]), " ".join(x["ind"]), " ".join(x["prog"]), NIV[x["urg"]], NIV[x["epi"]],
                    NIV[x["integ"]], ORIG[x["origen"]], estado(x), x["just"], " ".join(x["rel"]), len(x["casos"])])

# --- Vistas -------------------------------------------------------------------
L = []
p = L.append
p("# MediQuest — Matriz maestra: vistas generadas\n")
p("Generado por `generar.py` a partir de `datos.py`. No editar a mano: editar `datos.py` y regenerar.\n")
p(f"Total de elementos: **{len(E)}**.\n")

# Resumen
p("## Resumen\n")
p("| Prioridad | Elementos |\n|---|---|")
for k, v in PRIO.items():
    p(f"| {v} | {sum(1 for x in E if x['prio'] == k)} |")
p("")
p("| Tipo de contenido | Elementos |\n|---|---|")
for k, v in TIPOS.items():
    p(f"| {v} | {sum(1 for x in E if x['tipo'] == k)} |")
p("")
p("| Arquitectura | Elementos |\n|---|---|")
for k, v in ARQ.items():
    p(f"| {v} | {sum(1 for x in E if x['arq'] == k)} |")
p("")
p("| Origen | Elementos |\n|---|---|")
for k, v in ORIG.items():
    p(f"| {v} | {sum(1 for x in E if x['origen'] == k)} |")
p("")

# Por prioridad
p("## 1. Por prioridad\n")
for k, v in PRIO.items():
    xs = [x for x in E if x["prio"] == k]
    p(f"### {v} ({len(xs)})\n")
    p("| ID | Elemento | Tipo | Área | Arquitectura |\n|---|---|---|---|---|")
    for x in xs:
        arq = ARQ[x["arq"]] + (f" ({x['madre']})" if x["madre"] else "")
        p(f"| {x['id']} | {x['nombre']} | {TIPOS[x['tipo']]} | {x['area']} | {arq} |")
    p("")

# Por especialidad
p("## 2. Por especialidad\n")
areas = defaultdict(list)
for x in E:
    areas[x["area"]].append(x)
for a, xs in areas.items():
    p(f"### {a} ({len(xs)})\n")
    p("| ID | Elemento | Prioridad | Tipo | Urgencias | Epidemiología AR | Integrador |\n|---|---|---|---|---|---|---|")
    for x in xs:
        p(f"| {x['id']} | {x['nombre']} | {x['prio']} | {TIPOS[x['tipo']]} | {NIV[x['urg']]} | {NIV[x['epi']]} | {NIV[x['integ']]} |")
    p("")

# Por tipo
p("## 3. Por tipo de contenido\n")
for k, v in TIPOS.items():
    xs = [x for x in E if x["tipo"] == k]
    p(f"### {v} ({len(xs)})\n")
    p(", ".join(f"{x['id']} {x['nombre']}" for x in xs) + "\n")

# Mapeo curricular
p("## 4. Mapeo curricular contra las 14 materias\n")
p("● relación directa · ○ relación indirecta o complementaria · ✓ el programa oficial FCM 2024 nombra el tema (evidencia verificada).\n")
cab = " | ".join(MATERIAS)
p(f"| ID | Elemento | {cab} |")
p("|---|---|" + "---|" * len(MATERIAS))
for x in E:
    celdas = []
    for m in MATERIAS:
        s = "●" if m in x["dir"] else ("○" if m in x["ind"] else "")
        if m in x["prog"]:
            s += "✓"
        celdas.append(s)
    p(f"| {x['id']} | {x['nombre']} | " + " | ".join(celdas) + " |")
p("")

# Cobertura por materia
p("## 5. Cobertura por materia\n")
p("| Materia | Directa | Indirecta | Verificado en programa | Directa en prioridad A |\n|---|---|---|---|---|")
for m, nombre in MATERIAS.items():
    d = sum(1 for x in E if m in x["dir"])
    i = sum(1 for x in E if m in x["ind"])
    v = sum(1 for x in E if m in x["prog"])
    a = sum(1 for x in E if m in x["dir"] and x["prio"] == "A")
    p(f"| {nombre} | {d} | {i} | {v} | {a} |")
p("")

# Nodos integradores
p("## 6. Nodos integradores\n")
grado = Counter()
for x in E:
    for r in x["rel"]:
        grado[x["id"]] += 1
        grado[r] += 1
p("Elementos con más conexiones (salientes más entrantes) y cantidad de materias directas:\n")
p("| ID | Elemento | Conexiones | Materias directas |\n|---|---|---|---|")
for i, n in grado.most_common(30):
    x = por_id[i]
    p(f"| {i} | {x['nombre']} | {n} | {len(x['dir'])} |")
p("")

# Arquitectura
p("## 7. Arquitectura: campañas, módulos y su contenido\n")
hijos = defaultdict(list)
for x in E:
    if x["arq"] == "DENTRO":
        hijos[x["madre"]].append(x)
for tipo in ("CAMP", "MODI"):
    xs = [x for x in E if x["arq"] == tipo]
    p(f"### {ARQ[tipo]} ({len(xs)})\n")
    for x in xs:
        dentro = hijos.get(x["id"], [])
        casos = sum(len(h["casos"]) for h in dentro) + len(x["casos"])
        p(f"- **{x['id']} {x['nombre']}** (prioridad {x['prio']}; casos rápidos relacionados: {casos})")
        for h in dentro:
            p(f"  - {h['id']} {h['nombre']} ({h['prio']})")
    p("")
xs = [x for x in E if x["arq"] == "MIST"]
p(f"### {ARQ['MIST']} ({len(xs)})\n")
for x in xs:
    p(f"- {x['id']} {x['nombre']} ({x['prio']})")
p("")

# Casos existentes
p("## 8. Contenido ya existente en For her\n")
cubiertos = {c for x in E for c in x["casos"]}
p(f"De los {len(CASOS)} casos rápidos actuales, {len(cubiertos)} quedan vinculados a algún elemento de la matriz por coincidencia de nombre (aproximado).\n")
sin_casos = [x for x in E if not x["casos"] and x["kw"]]
p(f"Elementos con palabra clave y sin ningún caso rápido todavía: {len(sin_casos)}.\n")
huerfanos = [c for c in CASOS if c not in cubiertos]
p(f"Casos rápidos que no quedaron vinculados ({len(huerfanos)}): " + ", ".join(huerfanos) + "\n")

with open(os.path.join(AQUI, "vistas.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(L))

print(f"OK: {len(E)} elementos; CSV y vistas generados.")
print("Prioridades:", dict(Counter(x["prio"] for x in E)))
print("Tipos:", dict(Counter(x["tipo"] for x in E)))
print("Arquitectura:", dict(Counter(x["arq"] for x in E)))
print("Cobertura directa por materia:", {m: sum(1 for x in E if m in x["dir"]) for m in MATERIAS})
print("Verificado en programa por materia:", {m: sum(1 for x in E if m in x["prog"]) for m in MATERIAS})
print("Casos vinculados:", len(cubiertos), "de", len(CASOS), "| sin vincular:", len(huerfanos))
print("Top nodos:", grado.most_common(12))
