import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MISSIONS } from "./index";

// Cada misión tiene que estar en el precache del service worker para poder abrirla sin internet
// aunque nunca se haya abierto antes. Si agregás una campaña, sumala a PAGES y su retrato a AVATARS en public/sw.js.
describe("service worker", () => {
  const sw = readFileSync("public/sw.js", "utf8");
  it.each(Object.keys(MISSIONS))("guarda /casos/mision/%s para usar sin conexión", (id) => {
    expect(sw).toContain(`"/casos/mision/${id}"`);
    const avatar = MISSIONS[id].patient.avatar;
    if (avatar) expect(sw).toContain(`"${avatar}"`);
  });
});
