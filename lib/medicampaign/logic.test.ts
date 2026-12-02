import { describe, expect, it } from "vitest";
import { advanceWeek, applyBoss, applyChallenge, challengePassed, completeBriefing, ejeConquered, facetsMastered, grimorio, pickChallenge } from "./challenge";
import { dayPlan, isRevealed, nextAdvanceable, today } from "./calendar";
import { attributes, buildGraph, cycleBreakers, masteryOf, openNode, unlockedBy, viewOf } from "./graph";
import { grant, levelOf, rankOf, recompute, suggestOral, touchStreak, xpForAnswer, xpForLevel } from "./progression";
import { SEED } from "./seed";
import { INTERVAL_DAYS, isDue, onMastered, onReview } from "./srs";
import { loadTestWeek } from "./load-test";
import { emptyCampaign, type McNodeProgress, type MedicampaignState } from "./types";

/** 2 de diciembre de 2026, miércoles de la Semana 4. */
const NOW = new Date(2026, 11, 2, 10, 0);
const at = (y: number, m: number, d: number, h = 10) => new Date(y, m - 1, d, h);

function withWeek4(): MedicampaignState {
  const s = emptyCampaign();
  loadTestWeek(s, NOW);
  return s;
}

function master(s: MedicampaignState, slug: string) {
  const p: McNodeProgress = { node_slug: slug, state: "abierto", metal: null, facets_done: [], mastery: 0, opened_with: "punto", step: 0, due_at: null, last_review_at: null, read_at: null, opened_at: NOW.toISOString() };
  s.node_progress.push(p);
  onMastered(p, NOW);
  return p;
}

describe("calendario y niebla", () => {
  it("hoy es la Semana 4 y se ven de la 1 a la 4", () => {
    const t = today(NOW);
    expect(t.week?.num).toBe(4);
    expect(t.paused).toBe(false);
    expect(t.next).toEqual({ num: 5, date: "2026-12-07" });
    const s = emptyCampaign();
    expect(isRevealed(4, s, NOW)).toBe(true);
    expect(isRevealed(5, s, NOW)).toBe(false);
  });

  it("el sábado y el domingo siguen siendo de la semana; la pausa de fin de año no tiene semana activa", () => {
    expect(today(at(2026, 12, 6)).week?.num).toBe(4);
    const pausa = today(at(2026, 12, 28));
    expect(pausa).toMatchObject({ week: null, lastStarted: 6, paused: true, next: { num: 7, date: "2027-01-04" } });
    expect(today(at(2026, 11, 1))).toMatchObject({ week: null, lastStarted: 0, paused: false });
  });

  it("adelantar semana cuesta 3 puntos, revela la siguiente y no deja ir dos por delante sin pagar", () => {
    const s = emptyCampaign();
    s.player.skill_points = 7;
    expect(nextAdvanceable(s, NOW)).toBe(5);
    expect(advanceWeek(s, NOW)).toBe(5);
    expect(s.player.skill_points).toBe(4);
    expect(isRevealed(5, s, NOW)).toBe(true);
    expect(nextAdvanceable(s, NOW)).toBe(6);
    expect(advanceWeek(s, NOW)).toBe(6);
    expect(advanceWeek(s, NOW)).toBeNull(); // sin puntos
    expect(s.player.skill_points).toBe(1);
  });

  it("distribución del día según el plan (miércoles: farmacología)", () => {
    expect(dayPlan(NOW)).toMatchObject({ day: "Mié", manana: "Farmacología aplicada al eje" });
    expect(dayPlan(at(2026, 12, 6)).day).toBe("Dom");
  });
});

describe("XP, niveles y puntos", () => {
  it("curva 120·n^1.5 y niveles", () => {
    expect(xpForLevel(1)).toBe(120);
    expect(xpForLevel(4)).toBe(960);
    expect(levelOf(0)).toEqual({ level: 1, into: 0, need: 120 });
    expect(levelOf(119).level).toBe(1);
    expect(levelOf(120).level).toBe(2);
    expect(levelOf(120 + 338)).toEqual({ level: 2, into: 338, need: 339 });
    expect(levelOf(120 + 339).level).toBe(3);
  });

  it("rangos cada 5 niveles", () => {
    expect(rankOf(1)).toBe("Estudiante");
    expect(rankOf(6)).toBe("Interno");
    expect(rankOf(26)).toBe("Profesor");
    expect(rankOf(99)).toBe("Profesor");
  });

  it("XP por respuesta: el esfuerzo siempre suma y el banco vale doble", () => {
    expect(xpForAnswer("vf", "ok")).toBe(3);
    expect(xpForAnswer("vf", "fail")).toBe(2);
    expect(xpForAnswer("ordenar", "ok")).toBe(8);
    expect(xpForAnswer("oral", "flojo")).toBe(8);
    expect(xpForAnswer("oral", "aceptable")).toBe(15);
    expect(xpForAnswer("oral", "solido", true)).toBe(40);
    expect(xpForAnswer("diferenciales", "ok")).toBe(10);
  });

  it("autoevaluación sugerida de la oral (<50 / 50–80 / >80)", () => {
    expect(suggestOral(2, 5)).toBe("flojo");
    expect(suggestOral(3, 5)).toBe("aceptable");
    expect(suggestOral(4, 5)).toBe("aceptable");
    expect(suggestOral(5, 5)).toBe("solido");
  });

  it("subir de nivel da 1 punto y el libro permite recalcular todo", () => {
    const s = emptyCampaign();
    const r = grant(s, "pregunta", "x", 500, 0, NOW);
    expect(r.levelsUp).toBe(2);
    expect(s.player).toMatchObject({ xp: 500, level: 3, skill_points: 5 });
    completeBriefing(s, 4, NOW);
    expect(s.player.skill_points).toBe(8);
    expect(completeBriefing(s, 4, NOW)).toBe(false); // una vez por semana
    expect(recompute(s)).toEqual({ xp: 500, level: 3, skill_points: 8 });
  });
});

describe("racha", () => {
  it("días seguidos suman; el domingo es comodín automático", () => {
    const s = emptyCampaign();
    touchStreak(s.player, at(2026, 12, 4)); // vie
    touchStreak(s.player, at(2026, 12, 5)); // sáb
    touchStreak(s.player, at(2026, 12, 7)); // lun (saltea domingo)
    expect(s.player.streak).toBe(3);
    expect(s.player.freezes_left).toBe(1);
  });

  it("un día salteado usa el comodín de la semana; dos días la reinician a 1 sin castigo", () => {
    const s = emptyCampaign();
    touchStreak(s.player, at(2026, 12, 7)); // lun
    touchStreak(s.player, at(2026, 12, 9)); // mié: usa comodín por el martes
    expect(s.player).toMatchObject({ streak: 2, freezes_left: 0 });
    touchStreak(s.player, at(2026, 12, 11)); // vie: jueves sin comodín
    expect(s.player.streak).toBe(1);
    touchStreak(s.player, at(2026, 12, 11));
    expect(s.player.streak).toBe(1); // mismo día no suma
  });
});

describe("grafo y desbloqueos", () => {
  it("antes de importar, las patologías de la semana están disponibles y las futuras en niebla", () => {
    const s = emptyCampaign();
    const g = buildGraph(s);
    expect(viewOf(g, s, "e2-iam", NOW).state).toBe("disponible");
    expect(viewOf(g, s, "e3-sepsis", NOW).state).toBe("niebla");
  });

  it("con la Semana 4: Bases sin requisitos disponibles, el resto bloqueado por requiere y por patología", () => {
    const s = withWeek4();
    const g = buildGraph(s);
    expect(viewOf(g, s, "anatomia-irrigacion-coronaria", NOW).state).toBe("disponible");
    expect(viewOf(g, s, "patologia-placa-vulnerable", NOW)).toMatchObject({ state: "bloqueado", missing: ["anatomia-irrigacion-coronaria"] });
    // IAM espera sus habilidades de Bases.
    expect(viewOf(g, s, "e2-iam", NOW).state).toBe("bloqueado");
    // Farmacología pide su requiere de Bases y alguna patología abierta.
    expect(viewOf(g, s, "farmaco2-antiagregacion-sca", NOW).missing).toEqual(expect.arrayContaining(["patologia-placa-vulnerable", "e2-iam", "e2-angina"]));
  });

  it("abrir cuesta 1 punto (2 por atajo) y dominar enciende a los hijos", () => {
    const s = withWeek4();
    s.player.skill_points = 3;
    expect(openNode(s, "anatomia-irrigacion-coronaria", NOW)).toEqual({ ok: true, cost: 1, with: "punto" });
    expect(openNode(s, "anatomia-irrigacion-coronaria", NOW)).toEqual({ ok: false, reason: "ya-abierto" });
    expect(openNode(s, "patologia-necrosis-miocardica", NOW)).toEqual({ ok: true, cost: 2, with: "atajo" });
    expect(openNode(s, "anatomia-sistema-conduccion", NOW)).toEqual({ ok: false, reason: "sin-puntos" });
    expect(openNode(s, "s4-troncal-1", NOW)).toEqual({ ok: false, reason: "no-se-abre" });
    expect(openNode(s, "e3-sepsis", NOW)).toEqual({ ok: false, reason: "niebla" });

    const before = buildGraph(s);
    const p = s.node_progress.find((x) => x.node_slug === "anatomia-irrigacion-coronaria")!;
    onMastered(p, NOW);
    const after = buildGraph(s);
    expect(unlockedBy(before, after, s, NOW)).toEqual(expect.arrayContaining(["patologia-placa-vulnerable", "fisiologia-consumo-o2-miocardico"]));
  });

  it("IAM se desbloquea al dominar todas sus habilidades de Bases", () => {
    const s = withWeek4();
    for (const slug of ["anatomia-irrigacion-coronaria", "anatomia-sistema-conduccion", "fisiologia-potencial-accion-cardiaco", "fisiologia-consumo-o2-miocardico", "patologia-placa-vulnerable"]) master(s, slug);
    expect(viewOf(buildGraph(s), s, "e2-iam", NOW).missing).toEqual(["patologia-necrosis-miocardica"]);
    master(s, "patologia-necrosis-miocardica");
    expect(viewOf(buildGraph(s), s, "e2-iam", NOW).state).toBe("disponible");
  });

  it("un nodo para repasar sigue dominado y no bloquea a sus hijos", () => {
    const s = withWeek4();
    master(s, "anatomia-irrigacion-coronaria");
    const later = new Date(NOW.getTime() + 3 * 86_400_000);
    const g = buildGraph(s);
    expect(viewOf(g, s, "anatomia-irrigacion-coronaria", later)).toMatchObject({ state: "dominado", review: true, metal: "bronce" });
    expect(viewOf(g, s, "patologia-placa-vulnerable", later).state).toBe("disponible");
  });

  it("detecta ciclos en requiere", () => {
    const e = (a: string, b: string) => ({ from_slug: a, to_slug: b, kind: "requiere" as const, pending: false });
    expect(cycleBreakers([e("a", "b"), e("b", "c"), e("c", "a"), e("x", "a")])).toEqual([e("c", "a")]);
    expect(cycleBreakers([e("a", "b"), e("b", "c")])).toEqual([]);
  });

  it("atributos por tronco: promedio sobre las habilidades reveladas", () => {
    const s = withWeek4();
    master(s, "anatomia-irrigacion-coronaria");
    const a = attributes(s, NOW);
    expect(a["Anatomía"]).toBe(30); // (60 + 0) / 2
    expect(a["Farmacología II"]).toBe(0);
    expect(masteryOf(s, "anatomia-irrigacion-coronaria")).toBe(60);
  });
});

describe("repaso espaciado 24 h → 7 → 21 → 30 días", () => {
  const day = 86_400_000;
  it("a tiempo y aprobado sube metal; flojo repite el intervalo anterior sin bajar el metal", () => {
    const s = emptyCampaign();
    const p = master(s, "e2-iam");
    expect(p.metal).toBe("bronce");
    expect(new Date(p.due_at!).getTime() - NOW.getTime()).toBe(INTERVAL_DAYS[0] * day);
    let t = new Date(NOW.getTime() + day);
    expect(isDue(p, t)).toBe(true);
    onReview(p, true, t);
    expect(p).toMatchObject({ metal: "plata", step: 1 });
    t = new Date(t.getTime() + 7 * day);
    onReview(p, true, t);
    expect(p).toMatchObject({ metal: "oro", step: 2 });
    t = new Date(t.getTime() + 21 * day);
    onReview(p, false, t);
    expect(p).toMatchObject({ metal: "oro", step: 1 });
    expect(new Date(p.due_at!).getTime() - t.getTime()).toBe(7 * day);
  });

  it("aprobado tarde mantiene metal e intervalo; diamante es el techo", () => {
    const s = emptyCampaign();
    const p = master(s, "e2-iam");
    onReview(p, true, new Date(NOW.getTime() + 10 * day));
    expect(p).toMatchObject({ metal: "bronce", step: 0 });
    p.metal = "diamante";
    p.step = 3;
    p.due_at = NOW.toISOString();
    onReview(p, true, NOW);
    expect(p).toMatchObject({ metal: "diamante", step: 3 });
  });
});

describe("desafío, facetas, jefe y conquistas", () => {
  it("el desafío trae 5, con 2 orales y una roja, de menor a mayor dificultad", () => {
    const s = withWeek4();
    const qs = s.questions.filter((q) => q.node_slug === "e2-iam" || q.node_slug.startsWith("fisiologia"));
    let seed = 1;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const picked = pickChallenge(qs, { rand });
    expect(picked).toHaveLength(5);
    expect(picked.filter((q) => q.payload.type === "oral").length).toBeGreaterThanOrEqual(2);
    expect(picked.some((q) => q.priority === "roja")).toBe(true);
    expect(picked.map((q) => q.difficulty)).toEqual([...picked.map((q) => q.difficulty)].sort());
    const byFacet = pickChallenge(qs, { facet: "tratamiento", rand });
    expect(byFacet.every((q) => q.facet === "tratamiento")).toBe(true);
  });

  it("4 de 5 aprueba; con menos preguntas se puede errar una", () => {
    expect(challengePassed([true, true, true, true, false])).toBe(true);
    expect(challengePassed([true, true, true, false, false])).toBe(false);
    expect(challengePassed([true, true, false])).toBe(true);
    expect(challengePassed([])).toBe(false);
  });

  it("patología: 6 de 8 facetas con Fisiopatología y Tratamiento", () => {
    expect(facetsMastered(["definicion", "fisiopatologia", "diagnostico", "clinica", "tratamiento", "prevencion"])).toBe(true);
    expect(facetsMastered(["definicion", "fisiopatologia", "diagnostico", "clinica", "complicaciones", "prevencion", "integracion"])).toBe(false);
  });

  it("aplicar desafíos: domina, da +50 XP una vez y agenda el repaso", () => {
    const s = withWeek4();
    s.player.skill_points = 5;
    openNode(s, "anatomia-irrigacion-coronaria", NOW);
    expect(applyChallenge(s, "anatomia-irrigacion-coronaria", false, null, NOW)).toEqual({ mastered: false, xp: 0 });
    expect(applyChallenge(s, "anatomia-irrigacion-coronaria", true, null, NOW)).toEqual({ mastered: true, xp: 50 });
    expect(applyChallenge(s, "anatomia-irrigacion-coronaria", true, null, NOW).mastered).toBe(false);
    expect(s.player.xp).toBe(50);
    expect(s.node_progress[0]).toMatchObject({ state: "dominado", metal: "bronce", step: 0 });
    expect(grimorio(s).map((g) => g.slug)).toEqual(["anatomia-irrigacion-coronaria"]);

    const e = emptyCampaign();
    e.player.skill_points = 2;
    openNode(e, "e2-iam", NOW);
    for (const f of ["definicion", "fisiopatologia", "diagnostico", "clinica", "complicaciones"] as const) expect(applyChallenge(e, "e2-iam", true, f, NOW).mastered).toBe(false);
    expect(applyChallenge(e, "e2-iam", true, "tratamiento", NOW).mastered).toBe(true);
    expect(e.node_progress[0].facets_done).toHaveLength(6);
  });

  it("Jefe: 4 de 5 conquista (+250 XP y +2 puntos, una sola vez); no aprobar no cuesta nada", () => {
    const s = emptyCampaign();
    const r1 = applyBoss(s, 4, ["solido", "flojo", "flojo", "aceptable", "solido"], NOW);
    expect(r1).toEqual({ conquered: false, weak: [1, 2] });
    expect(s.player).toMatchObject({ xp: 0, skill_points: 3 });
    expect(applyBoss(s, 4, ["solido", "aceptable", "flojo", "aceptable", "solido"], NOW).conquered).toBe(true);
    expect(s.player.xp).toBe(250);
    expect(s.player.skill_points).toBe(3 + 2 + 1); // conquista + subió a nivel 2
    applyBoss(s, 4, ["solido", "solido", "solido", "solido", "solido"], NOW);
    expect(s.player.xp).toBe(250);
    expect(s.week_progress[0].boss_attempts).toBe(3);
  });

  it("eje conquistado: semanas conquistadas y patologías nivel 1 dominadas", () => {
    const s = emptyCampaign();
    for (const w of SEED.weeks.filter((w) => w.eje_codes.includes("E1"))) applyBoss(s, w.num, ["solido", "solido", "solido", "solido", "solido"], NOW);
    expect(ejeConquered(s, "E1")).toBe(false);
    for (const slug of SEED.ejes[0].nivel1) master(s, slug);
    expect(ejeConquered(s, "E1")).toBe(true);
  });
});

describe("sesión de repaso", () => {
  it("vencidos en orden y 3 preguntas con las flojas primero", async () => {
    const { dueNodes, reviewQuestions, reviewPassed } = await import("./srs");
    const s = withWeek4();
    const a = master(s, "anatomia-irrigacion-coronaria");
    const b = master(s, "anatomia-sistema-conduccion");
    b.due_at = new Date(NOW.getTime() - 86_400_000).toISOString();
    a.due_at = new Date(NOW.getTime() - 3600_000).toISOString();
    expect(dueNodes(s, NOW).map((p) => p.node_slug)).toEqual(["anatomia-sistema-conduccion", "anatomia-irrigacion-coronaria"]);
    const qs = s.questions.filter((q) => q.node_slug === "anatomia-irrigacion-coronaria");
    const att = [{ id: "1", question_id: "anatomia-irrigacion-coronaria-q4", result: "fail" as const, checked_points: null, context: "encuentro" as const, xp: 3, created_at: NOW.toISOString() }];
    const r = reviewQuestions(qs, att, () => 0.5);
    expect(r).toHaveLength(3);
    expect(r[0].ext_id).toBe("anatomia-irrigacion-coronaria-q4");
    expect([reviewPassed([true, true, false]), reviewPassed([true, false, false])]).toEqual([true, false]);
  });
});
