import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CHEQUEOS, EXPEDIENTE, EXPEDIENTES } from "../expedientes";
import { EMPTY, responder } from "../progreso";
import { armarGuardia, progresoRotacion, ROTACION, ROTACIONES } from "./index";

describe("Residencia", () => {
  it("cada expediente está en exactamente una rotación", () => {
    const todos = ROTACIONES.flatMap((r) => r.expedientes);
    expect(new Set(todos).size).toBe(todos.length);
    expect([...todos].sort()).toEqual(EXPEDIENTES.map((e) => e.id).sort());
  });

  it("clínica médica se abre con diabetes; las que no tienen expedientes completos, no", () => {
    expect(progresoRotacion(ROTACION["clinica-medica"], EMPTY).abierta).toBe(true);
    for (const r of ROTACIONES) {
      const pr = progresoRotacion(r, EMPTY);
      expect(pr.abierta, r.id).toBe(r.expedientes.some((e) => EXPEDIENTE[e].estado === "completo"));
      expect(pr.aprobada).toBe(false);
    }
  });

  it("pase de guardia: 8 de la rotación, intercaladas, y lo fallado o vencido primero", () => {
    const r = ROTACION["clinica-medica"];
    const g = armarGuardia(r, EMPTY);
    expect(g).toHaveLength(8);
    expect(new Set(g).size).toBe(8);
    for (const id of g) expect(r.expedientes).toContain(CHEQUEOS[id].expediente);
    expect(new Set(g.slice(0, 4).map((id) => CHEQUEOS[id].competencia)).size).toBeGreaterThan(1);

    const t0 = new Date("2026-01-01T10:00:00Z");
    const ultima = Object.values(CHEQUEOS).filter((c) => c.expediente === "diabetes").at(-1)!;
    const otra = Object.values(CHEQUEOS).filter((c) => c.expediente === "diabetes").at(-2)!;
    let s = responder(EMPTY, ultima, false, "seguro", t0).state;
    s = responder(s, otra, true, "seguro", t0).state;
    const despues = new Date("2026-03-01T10:00:00Z");
    const g2 = armarGuardia(r, s, 8, despues);
    expect(g2.slice(0, 2).sort()).toEqual([ultima.id, otra.id].sort());
    expect(g2[0]).toBe(otra.id);
  });

  it("sw: páginas de la residencia", () => {
    const sw = readFileSync("public/sw.js", "utf8");
    expect(sw).toContain('"/rpg/residencia"');
    for (const r of ROTACIONES) expect(sw, r.id).toContain(`"/rpg/residencia/${r.id}"`);
  });
});

it("comprobaciones: la opción correcta no queda siempre en el mismo lugar", () => {
  const pos = [0, 0, 0, 0, 0, 0];
  const todas = Object.values(CHEQUEOS);
  for (const c of todas) pos[c.opciones.findIndex((o) => o.ok)]++;
  for (const n of pos) expect(n).toBeLessThan(todas.length * 0.4);
  expect(pos.filter((n) => n > 0).length).toBeGreaterThanOrEqual(3);
});

it("los expedientes escritos a mano están completos, con comprobaciones en las ocho competencias", () => {
  for (const id of ["hta", "sepsis", "nac", "preeclampsia", "ira", "biliar", "ic", "urinaria", "acv", "diarrea", "depresion", "coronaria", "asma", "tev", "meningitis", "embarazo", "epoc", "erc", "anemia", "anafilaxia", "epilepsia", "tbc", "vih", "chagas", "dengue", "exantemas", "abdomen", "its", "trauma", "cirrosis", "tiroides", "hemorragias", "ulcera", "hepatitis", "lesion-renal-aguda", "delirium", "anticoncepcion", "artritis", "cancer-colorrectal", "consumo-alcohol", "fracturas", "ictericia-neonatal", "mujer", "ojo-rojo", "quemaduras", "traumatismo-craneo"]) {
    const e = EXPEDIENTE[id];
    expect(e.estado, id).toBe("completo");
    for (const [c, ids] of Object.entries(e.chequeos)) expect(ids.length, `${id} ${c}`).toBeGreaterThan(0);
  }
});
