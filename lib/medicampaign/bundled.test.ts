import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyContentFile, pendingFiles, type ContentIndex } from "./bundled";
import { importedParts } from "./briefing";
import { emptyCampaign } from "./types";

const PUBLIC = new URL("../../public", import.meta.url).pathname;
const index = JSON.parse(readFileSync(`${PUBLIC}/contenido/campaign/index.json`, "utf8")) as ContentIndex;
const text = (path: string) => readFileSync(PUBLIC + path, "utf8");

describe("contenido incluido en la app", () => {
  it("se aplica todo sin errores y después no queda nada pendiente", () => {
    const c = emptyCampaign();
    expect(pendingFiles(c, index)).toHaveLength(index.files.length);
    for (const f of index.files) expect(applyContentFile(c, f, text(f.path)).ok, f.path).toBe(true);
    expect(pendingFiles(c, index)).toEqual([]);
    expect(c.questions.length).toBeGreaterThan(0);
    expect(c.imports.every((i) => i.raw === "" && i.bundle)).toBe(true);
    expect(importedParts(c, 1).map((p) => p.part)).toEqual([1, 2, 3]);
  });

  it("si un archivo cambia se vuelve a aplicar sin duplicar registros ni preguntas", () => {
    const c = emptyCampaign();
    const f = index.files[0];
    applyContentFile(c, f, text(f.path));
    const q = c.questions.length;
    const changed = { ...f, hash: "otro" };
    expect(pendingFiles(c, { version: 1, files: [changed] })).toEqual([changed]);
    applyContentFile(c, changed, text(f.path));
    expect(c.imports.filter((i) => i.bundle === f.path)).toHaveLength(1);
    expect(c.questions.length).toBe(q);
  });

  it("un archivo roto no rompe nada y devuelve el error", () => {
    const c = emptyCampaign();
    const r = applyContentFile(c, { path: "/x.json", week: 1, hash: "h" }, "{ no es json");
    expect(r.ok).toBe(false);
    expect(c.imports).toEqual([]);
  });
});
