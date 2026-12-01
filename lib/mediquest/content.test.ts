import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MATERIAS } from "@/lib/programa/materias";
import { premark } from "./grade";
import { CAMPAIGNS, CONCEPTS, DEBATES, ITEMS, LADDERS, MISSIONS, PACKS, SOURCES, missionConcepts } from "./index";
import type { Citation, Rubric } from "./types";

/* Integridad del contenido de MediQuest: lo que un error de carga rompería en silencio. */

const ID = /^[a-z0-9-]+$/;
const MATERIA_IDS = new Set(MATERIAS.map((m) => m.id));
const MISCONCEPTIONS = new Set(Object.values(CONCEPTS).flatMap((c) => c.misconceptions.map((m) => m.id)));
const MATRIZ_IDS = new Set(
  readFileSync(join(process.cwd(), "docs/mediquest/matriz/matriz-maestra.csv"), "utf8")
    .split("\n")
    .slice(1)
    .map((l) => l.split(",")[0])
    .filter(Boolean),
);

function checkCitations(cs: Citation[], where: string) {
  expect(cs.length, `${where}: sin citas`).toBeGreaterThan(0);
  for (const c of cs) expect(SOURCES[c.source], `${where}: fuente ${c.source}`).toBeTruthy();
}

function checkRubric(r: Rubric, where: string) {
  expect(r.must.length, `${where}: rúbrica sin puntos obligatorios`).toBeGreaterThan(0);
  for (const p of [...r.must, ...r.nice]) {
    expect(ID.test(p.id), `${where}: id ${p.id}`).toBe(true);
    expect(p.keywords.length, `${where}: ${p.id} sin palabras clave`).toBeGreaterThan(0);
    for (const k of p.keywords) expect(() => new RegExp(k), `${where}: regex ${k}`).not.toThrow();
  }
  for (const p of r.penalize) {
    if (p.misconception) expect(MISCONCEPTIONS.has(p.misconception), `${where}: error conceptual ${p.misconception}`).toBe(true);
  }
  const ids = [...r.must, ...r.nice, ...r.penalize].map((p) => p.id);
  expect(new Set(ids).size, `${where}: ids de rúbrica repetidos`).toBe(ids.length);
}

describe("registro", () => {
  it("ids únicos entre campañas", () => {
    for (const key of ["missions", "concepts", "items", "debates", "ladders", "sources"] as const) {
      const ids = PACKS.flatMap((p) => p[key].map((x) => x.id));
      expect(new Set(ids).size, key).toBe(ids.length);
    }
  });
  it("cada campaña apunta a la matriz maestra y a sus misiones", () => {
    for (const c of CAMPAIGNS) {
      expect(MATRIZ_IDS.has(c.matriz), c.id).toBe(true);
      for (const m of c.missions) expect(MISSIONS[m], m).toBeTruthy();
    }
  });
});

describe("conceptos", () => {
  for (const c of Object.values(CONCEPTS)) {
    it(c.id, () => {
      expect(ID.test(c.id)).toBe(true);
      expect(c.micro.length).toBeGreaterThan(40);
      expect(c.materias.length).toBeGreaterThan(0);
      for (const m of c.materias) expect(MATERIA_IDS.has(m), m).toBe(true);
      expect(MATRIZ_IDS.has(c.matriz), c.matriz).toBe(true);
      for (const p of c.prereqs) expect(CONCEPTS[p], `prerrequisito ${p}`).toBeTruthy();
      for (const r of c.related) expect(CONCEPTS[r.id], `relación ${r.id}`).toBeTruthy();
      for (const m of c.misconceptions) expect(ID.test(m.id)).toBe(true);
      checkCitations(c.citations, c.id);
    });
  }
});

describe("desafíos", () => {
  const used = new Set<string>();
  for (const l of Object.values(LADDERS)) l.rungs.forEach((r) => used.add(r.item));
  for (const m of Object.values(MISSIONS)) for (const a of m.acts) for (const s of a.scenes) if (s.kind === "desafio" || s.kind === "ronda") s.items.forEach((i) => used.add(i));

  for (const it_ of Object.values(ITEMS)) {
    it(it_.id, () => {
      expect(ID.test(it_.id)).toBe(true);
      expect(it_.hints).toHaveLength(5);
      for (const h of it_.hints) expect(h.length).toBeGreaterThan(5);
      expect(it_.explanation.length).toBeGreaterThan(20);
      expect(it_.assesses.length).toBeGreaterThan(0);
      for (const a of it_.assesses) expect(CONCEPTS[a.concept], `concepto ${a.concept}`).toBeTruthy();
      checkCitations(it_.citations, it_.id);
      expect(used.has(it_.id), "el desafío no está en ninguna escena ni escalera").toBe(true);

      switch (it_.primitive) {
        case "libre-corta":
        case "desarrollo":
        case "interpretar":
        case "vf": {
          checkRubric(it_.rubric, it_.id);
          // La respuesta modelo tiene que cubrir sus propios puntos obligatorios: si no, la corrección asistida está mal calibrada.
          const marks = premark(it_.model, it_.rubric);
          for (const p of it_.rubric.must) expect(marks[p.id], `la respuesta modelo no cubre "${p.text}"`).toBe(true);
          for (const p of it_.rubric.penalize) expect(marks[p.id], `la respuesta modelo dispara "${p.text}"`).toBe(false);
          break;
        }
        case "eleccion":
          expect(it_.options.some((o) => o.correct)).toBe(true);
          break;
        case "cadena":
          expect(it_.links.length).toBeGreaterThanOrEqual(3);
          expect(it_.traps.length).toBeGreaterThan(0);
          for (const t of it_.traps) if (t.misconception) expect(MISCONCEPTIONS.has(t.misconception), t.misconception).toBe(true);
          expect(new Set([...it_.links, ...it_.traps].map((x) => x.id)).size).toBe(it_.links.length + it_.traps.length);
          break;
        case "clasificar":
          for (const c of it_.cards) expect(it_.categories.some((k) => k.id === c.category)).toBe(true);
          break;
        case "conectar":
          for (const [a, b] of it_.pairs) {
            expect(it_.left.some((x) => x.id === a)).toBe(true);
            expect(it_.right.some((x) => x.id === b)).toBe(true);
          }
          break;
        case "decision":
          expect(it_.options.some((o) => o.relevance === "clave")).toBe(true);
          expect(it_.options.some((o) => o.relevance === "innecesario" || o.relevance === "riesgoso")).toBe(true);
          if (it_.justify) checkRubric(it_.justify.rubric, it_.id);
          break;
        case "marcar":
          for (const t of it_.targets) expect(it_.regions.some((r) => r.id === t)).toBe(true);
          break;
        case "detectar-error":
          expect(it_.sentences.some((s) => s.wrong)).toBe(true);
          break;
        case "ordenar":
          expect(it_.steps.length).toBeGreaterThanOrEqual(3);
          break;
      }
    });
  }
});

describe("debates", () => {
  for (const d of Object.values(DEBATES)) {
    it(d.id, () => {
      expect(ID.test(d.id)).toBe(true);
      checkRubric(d.rubric, d.id);
      for (const k of ["concede", "askWhy", "challenge", "explain"] as const) expect(d.replies[k].length, k).toBeGreaterThan(0);
      for (const a of d.assesses) expect(CONCEPTS[a.concept]).toBeTruthy();
      checkCitations(d.citations, d.id);
    });
  }
});

describe("misiones", () => {
  for (const m of Object.values(MISSIONS)) {
    describe(m.id, () => {
      const factIds = new Set(m.facts.map((f) => f.id));
      const scenes = m.acts.flatMap((a) => a.scenes);

      it("ids válidos y únicos", () => {
        for (const x of [m.id, ...m.acts.map((a) => a.id), ...scenes.map((s) => s.id), ...m.facts.map((f) => f.id)]) expect(ID.test(x), x).toBe(true);
        const ids = scenes.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
      });

      it("todo lo que las escenas nombran existe", () => {
        for (const s of scenes) {
          if (s.kind === "desafio") {
            for (const i of s.items) expect(ITEMS[i], i).toBeTruthy();
            for (const i of s.mandatory) expect(s.items).toContain(i);
          }
          if (s.kind === "ronda") {
            expect(s.items.length).toBeGreaterThan(1);
            for (const i of s.items) expect(ITEMS[i], i).toBeTruthy();
          }
          if (s.kind === "giro") for (const f of s.reveals ?? []) expect(factIds.has(f), f).toBe(true);
          if (s.kind === "porque") for (const l of s.ladders) expect(LADDERS[l], l).toBeTruthy();
          if (s.kind === "debate") expect(DEBATES[s.debate]).toBeTruthy();
          if (s.kind === "concepto") expect(CONCEPTS[s.concept]).toBeTruthy();
          if (s.kind === "historia") {
            const ids = s.actions.map((a) => a.id);
            expect(new Set(ids).size).toBe(ids.length);
            expect(s.actions.some((a) => a.relevance === "neutro"), "faltan preguntas que no aportan").toBe(true);
            for (const a of s.actions) if (a.reveals) expect(factIds.has(a.reveals), a.reveals).toBe(true);
            for (const n of s.nudges ?? []) expect(ids).toContain(n.ifMissing);
          }
        }
      });

      it("escalera del porqué: cada una sale de un dato, y cada dato con escalera se puede descubrir", () => {
        const revealed = new Set([...m.facts.filter((f) => f.section === "motivo").map((f) => f.id), ...scenes.flatMap((s) => (s.kind === "historia" ? s.actions.flatMap((a) => (a.reveals ? [a.reveals] : [])) : s.kind === "giro" ? (s.reveals ?? []) : []))]);
        const laddersInScenes = new Set(scenes.flatMap((s) => (s.kind === "porque" ? s.ladders : [])));
        for (const l of laddersInScenes) {
          const ladder = LADDERS[l];
          expect(factIds.has(ladder.fact), ladder.fact).toBe(true);
          expect(revealed.has(ladder.fact), `el dato ${ladder.fact} no se puede descubrir`).toBe(true);
          expect(ladder.rungs.some((r) => r.mandatory)).toBe(true);
          for (const r of ladder.rungs) expect(ITEMS[r.item], r.item).toBeTruthy();
        }
        for (const f of m.facts) if (f.ladder) expect(laddersInScenes.has(f.ladder), f.ladder).toBe(true);
      });

      it("trabaja conceptos y tiene cierre", () => {
        expect(missionConcepts(m.id).length).toBeGreaterThan(5);
        expect(scenes.at(-1)?.kind).toBe("cierre");
        if (m.status === "completa") expect(m.pendingActs).toEqual([]);
      });
    });
  }
});
