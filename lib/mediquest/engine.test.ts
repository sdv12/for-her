import { describe, expect, it } from "vitest";
import { pen, pt, rubric, say } from "./build";
import { categorize, grade, normalize, premark } from "./grade";
import { aiGrader, assistedGrader } from "./grader";
import { DEBATES, ITEMS, LADDERS, MISSIONS } from "./index";
import { applyAttempt, conceptLevel, conceptStatus, counts, isMastered, meets, pickReviewItem, reviewQueue, type MasteryState } from "./mastery";
import { advance, ask, blockers, calibration, currentScene, debateTurn, flatScenes, jumpTo, ladderView, normalizeState, nudges, recordDebate, recordResult, setHypotheses, startMission, takeHint, visibleFacts, type MissionState } from "./player";
import type { ChainItem, ChoiceItem, ClassifyItem, ConnectItem, DebateNode, DecisionItem, DetectItem, FreeItem, MarkItem, OrderItem, Scene, TrueFalseItem } from "./types";

const base = { assesses: [{ concept: "x", level: 2 as const }], prompt: "p", hints: ["1", "2", "3", "4", "5"] as [string, string, string, string, string], explanation: "e", difficulty: 1 as const, citations: [] };

const r = rubric(
  [pt("a", "punto a", "volumen"), pt("b", "punto b", "frecuen")],
  [pt("c", "deseable", "noche")],
  [pen("mal", "error", { keywords: ["muchas veces"], misconception: "m1" }), pen("peligro", "riesgo", { keywords: ["bicarbonato"], risk: true })],
);

describe("corrección asistida", () => {
  it("normaliza tildes y mayúsculas", () => {
    expect(normalize("Polaquiúria FRECUENCIA")).toBe("polaquiuria frecuencia");
  });
  it("premarca por palabras clave", () => {
    expect(premark("Es más VOLUMEN, y la otra es frecuencia; de noche también", r)).toEqual({ a: true, b: true, c: true, mal: false, peligro: false });
  });
  it("categoriza según los puntos marcados", () => {
    expect(categorize(r, { a: true, b: true }).category).toBe("correcta-fundamentada");
    expect(categorize(r, { a: true }).category).toBe("parcial");
    expect(categorize(r, {}).category).toBe("incompleta");
    const err = categorize(r, { a: true, b: true, mal: true });
    expect(err.category).toBe("error-conceptual");
    expect(err.misconceptions).toEqual(["m1"]);
    expect(categorize(r, { a: true, b: true, peligro: true }).category).toBe("riesgo-clinico");
  });
  it("informa lo que falta", () => {
    expect(categorize(r, { a: true }).missing).toEqual(["b"]);
  });
  it("respeta las marcas del jugador por encima de la sugerencia", () => {
    const item: FreeItem = { ...base, id: "f", primitive: "libre-corta", model: "m", rubric: r };
    expect(grade(item, { primitive: "libre-corta", text: "nada que ver", marks: { a: true, b: true } }).category).toBe("correcta-fundamentada");
    expect(grade(item, { primitive: "libre-corta", text: "volumen y frecuencia" }).category).toBe("correcta-fundamentada");
  });
  it("rechaza una respuesta de otro tipo", () => {
    const item: FreeItem = { ...base, id: "f", primitive: "libre-corta", model: "m", rubric: r };
    expect(() => grade(item, { primitive: "ordenar", order: [] })).toThrow();
  });
});

describe("primitivas estructuradas", () => {
  const chain: ChainItem = {
    ...base,
    id: "c",
    primitive: "cadena",
    start: "A",
    end: "Z",
    links: [{ id: "1", label: "uno" }, { id: "2", label: "dos" }, { id: "3", label: "tres" }],
    traps: [{ id: "t", label: "trampa", why: "porque", misconception: "mt" }],
  };
  it("cadena completa en orden", () => {
    expect(grade(chain, { primitive: "cadena", chain: ["1", "2", "3"] }).category).toBe("correcta-fundamentada");
  });
  it("cadena con trampa registra el error conceptual", () => {
    const g = grade(chain, { primitive: "cadena", chain: ["1", "t", "3"] });
    expect(g.category).toBe("error-conceptual");
    expect(g.misconceptions).toEqual(["mt"]);
  });
  it("cadena incompleta o desordenada", () => {
    expect(grade(chain, { primitive: "cadena", chain: ["1", "2"] }).category).toBe("parcial");
    expect(grade(chain, { primitive: "cadena", chain: ["3", "2", "1"] }).category).toBe("incorrecta");
  });

  it("verdadero o falso exige justificación", () => {
    const vf: TrueFalseItem = { ...base, id: "v", primitive: "vf", statement: "s", answer: false, model: "m", rubric: rubric([pt("j", "just", "porque")]) };
    expect(grade(vf, { primitive: "vf", value: false, text: "falso porque sí" }).category).toBe("correcta-fundamentada");
    expect(grade(vf, { primitive: "vf", value: false, text: "falso" }).category).toBe("correcta-sin-fundamento");
    expect(grade(vf, { primitive: "vf", value: true, text: "verdadero" }).category).toBe("incorrecta");
    expect(grade(vf, { primitive: "vf", value: true, text: "verdadero porque" }).category).toBe("incorrecta-razonada");
  });

  it("elección: reconocer no es explicar, y elegir sin escribir vale menos", () => {
    const ch: ChoiceItem = {
      ...base,
      id: "e",
      primitive: "eleccion",
      multiple: false,
      generateFirst: true,
      options: [
        { id: "ok", label: "ok", correct: true, why: "" },
        { id: "no", label: "no", correct: false, why: "", misconception: "mx" },
      ],
    };
    expect(grade(ch, { primitive: "eleccion", selected: ["ok"], wroteFirst: true }).category).toBe("correcta-sin-fundamento");
    expect(grade(ch, { primitive: "eleccion", selected: ["ok"] }).score).toBeCloseTo(0.6);
    expect(grade(ch, { primitive: "eleccion", selected: ["no"], wroteFirst: true }).misconceptions).toEqual(["mx"]);
  });

  it("decisión riesgosa es riesgo clínico", () => {
    const d: DecisionItem = {
      ...base,
      id: "d",
      primitive: "decision",
      options: [
        { id: "k", label: "clave", relevance: "clave", why: "" },
        { id: "r", label: "riesgo", relevance: "riesgoso", why: "" },
        { id: "i", label: "innecesario", relevance: "innecesario", why: "" },
      ],
    };
    expect(grade(d, { primitive: "decision", selected: ["k"] }).category).toBe("correcta-fundamentada");
    expect(grade(d, { primitive: "decision", selected: ["k", "r"] }).category).toBe("riesgo-clinico");
    expect(grade(d, { primitive: "decision", selected: ["k", "i"] }).category).toBe("parcial");
  });

  it("decisión con justificación: acertar sin fundamentar no alcanza", () => {
    const d: DecisionItem = {
      ...base,
      id: "d",
      primitive: "decision",
      options: [{ id: "k", label: "clave", relevance: "clave", why: "" }],
      justify: { model: "m", rubric: rubric([pt("j", "just", "porque")]) },
    };
    expect(grade(d, { primitive: "decision", selected: ["k"], text: "así" }).category).toBe("correcta-sin-fundamento");
    expect(grade(d, { primitive: "decision", selected: ["k"], text: "porque sí" }).category).toBe("correcta-fundamentada");
  });

  it("clasificar, ordenar, conectar, detectar y marcar", () => {
    const cl: ClassifyItem = { ...base, id: "cl", primitive: "clasificar", categories: [{ id: "a", label: "A" }, { id: "b", label: "B" }], cards: [{ id: "1", label: "1", category: "a" }, { id: "2", label: "2", category: "b", misconception: "mc" }] };
    expect(grade(cl, { primitive: "clasificar", placement: { "1": "a", "2": "b" } }).category).toBe("correcta-fundamentada");
    expect(grade(cl, { primitive: "clasificar", placement: { "1": "a", "2": "a" } }).misconceptions).toEqual(["mc"]);

    const or: OrderItem = { ...base, id: "or", primitive: "ordenar", steps: [{ id: "1", label: "1" }, { id: "2", label: "2" }] };
    expect(grade(or, { primitive: "ordenar", order: ["1", "2"] }).category).toBe("correcta-fundamentada");
    expect(grade(or, { primitive: "ordenar", order: ["2", "1"] }).category).toBe("incorrecta");

    const co: ConnectItem = { ...base, id: "co", primitive: "conectar", left: [{ id: "a", label: "a" }, { id: "b", label: "b" }], right: [{ id: "x", label: "x" }, { id: "y", label: "y" }], pairs: [["a", "x"], ["b", "y"]] };
    expect(grade(co, { primitive: "conectar", pairs: [["a", "x"], ["b", "y"]] }).category).toBe("correcta-fundamentada");
    expect(grade(co, { primitive: "conectar", pairs: [["a", "y"], ["b", "x"]] }).category).toBe("incorrecta");

    const de: DetectItem = { ...base, id: "de", primitive: "detectar-error", sentences: [{ id: "1", text: "bien", wrong: false }, { id: "2", text: "mal", wrong: true }] };
    expect(grade(de, { primitive: "detectar-error", flagged: ["2"] }).category).toBe("correcta-fundamentada");
    expect(grade(de, { primitive: "detectar-error", flagged: ["1", "2"] }).category).toBe("parcial");

    const ma: MarkItem = { ...base, id: "ma", primitive: "marcar", image: "x.svg", regions: [{ id: "a", label: "a" }, { id: "b", label: "b" }], targets: ["a"] };
    expect(grade(ma, { primitive: "marcar", marked: ["a"] }).category).toBe("correcta-fundamentada");
  });
});

describe("dominio y repasos", () => {
  const t0 = new Date("2026-12-01T10:00:00Z");
  const later = (days: number) => new Date(t0.getTime() + days * 86_400_000);

  it("logra un nivel una sola vez: repetir no da experiencia", () => {
    const a1 = applyAttempt({}, { item: "i", assesses: [{ concept: "k", level: 3 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: t0 });
    expect(a1.outcome.newlyAchieved).toEqual([{ concept: "k", level: 3 }]);
    expect(a1.outcome.xp).toBe(30);
    expect(conceptLevel(a1.state.k)).toBe(3);
    const a2 = applyAttempt(a1.state, { item: "i2", assesses: [{ concept: "k", level: 3 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: t0 });
    expect(a2.outcome.xp).toBe(0);
  });

  it("desde el nivel 3 hace falta fundamentar; en el 1 y 2 alcanza con acertar", () => {
    expect(counts(2, "correcta-sin-fundamento", undefined, 0)).toBe(true);
    expect(counts(3, "correcta-sin-fundamento", undefined, 0)).toBe(false);
  });

  it("acertar adivinando o con 4 pistas no logra el nivel", () => {
    expect(counts(2, "correcta-fundamentada", "adivino", 0)).toBe(false);
    expect(counts(2, "correcta-fundamentada", "seguro", 4)).toBe(false);
  });

  it("registra errores conceptuales y el exceso de seguridad", () => {
    const a = applyAttempt({}, { item: "i", assesses: [{ concept: "k", level: 2 }], category: "error-conceptual", misconceptions: ["m"], confidence: "seguro", hints: 0, at: t0 });
    expect(a.state.k.misconceptions).toEqual({ m: 1 });
    expect(a.state.k.overconfident).toBe(1);
  });

  it("un repaso a tiempo suma y consolida el dominio", () => {
    let s: MasteryState = applyAttempt({}, { item: "i", assesses: [{ concept: "k", level: 4 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: t0 }).state;
    expect(isMastered(s.k)).toBe(false);
    const due = new Date(s.k.levels[4]!.due_at!);
    const res = applyAttempt(s, { item: "j", assesses: [{ concept: "k", level: 4 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: due });
    s = res.state;
    expect(res.outcome.xp).toBe(2);
    expect(isMastered(s.k)).toBe(true);
    expect(conceptStatus(s.k, due)).toBe("consolidado");
  });

  it("estados: nuevo, aprendiendo, nivel y olvidado", () => {
    expect(conceptStatus(undefined)).toBe("nuevo");
    const fail = applyAttempt({}, { item: "i", assesses: [{ concept: "k", level: 2 }], category: "incorrecta", misconceptions: [], hints: 0, at: t0 }).state;
    expect(conceptStatus(fail.k, t0)).toBe("en-aprendizaje");
    const ok = applyAttempt({}, { item: "i", assesses: [{ concept: "k", level: 2 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: t0 }).state;
    expect(conceptStatus(ok.k, t0)).toBe("recuerda");
    const forgot = applyAttempt(ok, { item: "j", assesses: [{ concept: "k", level: 2 }], category: "incorrecta", misconceptions: [], hints: 0, at: later(30) }).state;
    expect(conceptStatus(forgot.k, later(31))).toBe("olvidado");
  });

  it("la cola prioriza errores, respeta el tope y elige otro desafío", () => {
    let s: MasteryState = {};
    s = applyAttempt(s, { item: "a1", assesses: [{ concept: "a", level: 2 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: t0 }).state;
    s = applyAttempt(s, { item: "b1", assesses: [{ concept: "b", level: 2 }], category: "error-conceptual", misconceptions: ["m"], hints: 0, at: t0 }).state;
    const q = reviewQueue(s, later(60), 10);
    expect(q[0]).toMatchObject({ concept: "b", reason: "error" });
    expect(q[1]).toMatchObject({ concept: "a", reason: "vencido" });
    expect(reviewQueue(s, later(60), 1)).toHaveLength(1);
    const items = [
      { id: "b1", assesses: [{ concept: "b", level: 2 as const }] },
      { id: "b2", assesses: [{ concept: "b", level: 2 as const }] },
    ];
    expect(pickReviewItem(items, q[0])?.id).toBe("b2");
  });

  it("prerrequisitos", () => {
    const s = applyAttempt({}, { item: "i", assesses: [{ concept: "k", level: 3 }], category: "correcta-fundamentada", misconceptions: [], hints: 0, at: t0 }).state;
    expect(meets(s, [{ concept: "k", level: 3 }]).ok).toBe(true);
    expect(meets(s, [{ concept: "k", level: 4 }]).missing).toEqual([{ concept: "k", level: 4 }]);
  });
});

describe("reproductor de la misión 1.1", () => {
  const m = MISSIONS["m11-maria"];

  it("empieza con el motivo de consulta visible", () => {
    const st = startMission(m);
    expect(visibleFacts(m, st).map((f) => f.id)).toEqual(["f-motivo"]);
    expect(currentScene(m, st).id).toBe("e1-llegada");
  });

  it("no avanza sin hipótesis ni con desafíos obligatorios pendientes", () => {
    let st = advance(m, startMission(m), LADDERS);
    expect(currentScene(m, st).kind).toBe("hipotesis");
    expect(blockers(m, st, LADDERS)).toEqual(["hipotesis"]);
    st = setHypotheses(st, [{ text: "Diabetes mellitus", confidence: "seguro" }]);
    st = advance(m, st, LADDERS);
    expect(currentScene(m, st).id).toBe("e1-palabras");
    expect(advance(m, st, LADDERS)).toBe(st);
    st = recordResult(st, "m11-poliuria-def", grade(ITEMS["m11-poliuria-def"], { primitive: "libre-corta", text: ITEMS["m11-poliuria-def"].explanation }));
    st = recordResult(st, "m11-poliuria-diferencial", grade(ITEMS["m11-poliuria-diferencial"], { primitive: "desarrollo", text: "x" }));
    st = advance(m, st, LADDERS);
    expect(currentScene(m, st).kind).toBe("historia");
  });

  it("el interrogatorio suma datos y Sofía insiste si falta la medicación", () => {
    const scene = m.acts[0].scenes.find((s) => s.kind === "historia") as Extract<Scene, { kind: "historia" }>;
    let st = startMission(m);
    for (const id of ["tiempo", "cuanto", "noche", "peso", "cansancio", "vista"]) st = ask(st, scene.actions.find((a) => a.id === id)!);
    expect(visibleFacts(m, st)).toHaveLength(7);
    expect(nudges(scene, st).map((l) => l.speaker)).toEqual(["sofia"]);
    st = ask(st, scene.actions.find((a) => a.id === "meds")!);
    expect(nudges(scene, st)).toEqual([]);
    expect(ask(st, scene.actions[0])).toBe(st);
  });

  it("la escalera se abre escalón por escalón", () => {
    const st = startMission(m);
    const view = ladderView(LADDERS["m11-p1-poliuria"], st);
    expect(view.map((v) => v.status)).toEqual(["actual", "bloqueado", "bloqueado", "bloqueado", "bloqueado"]);
    const st2 = recordResult(st, "m11-cadena-poliuria", grade(ITEMS["m11-cadena-poliuria"], { primitive: "cadena", chain: ["umbral", "carga", "glucosuria", "agua", "osmotica"] }));
    expect(ladderView(LADDERS["m11-p1-poliuria"], st2).map((v) => v.status).slice(0, 2)).toEqual(["resuelto", "actual"]);
  });

  it("no deja saltear escenas hacia adelante", () => {
    const st = startMission(m);
    expect(jumpTo(m, st, "e4-debate")).toBe(st);
    expect(jumpTo(m, st, "e1-llegada").scene).toBe(0);
  });

  it("pistas: cada pedido sube un escalón, hasta 5", () => {
    let st = startMission(m);
    for (let i = 0; i < 7; i++) st = takeHint(st, "x").state;
    expect(st.hints.x).toBe(5);
  });

  it("calibración de las hipótesis iniciales", () => {
    const st = setHypotheses(startMission(m), [{ text: "Diabetes tipo 2", confidence: "adivino" }, { text: "Diabetes insípida", confidence: "dudo" }]);
    expect(calibration(st, /diabetes (tipo 2|mellitus)/i)).toEqual({ hit: true, confidence: "adivino", count: 2 });
  });
});

describe("debates", () => {
  const node = DEBATES["m11-d1-triada"];
  const st = startMission(MISSIONS["m11-maria"]);

  it("concede si la postura es correcta y cubre los puntos clave", () => {
    const t = debateTurn(node, st, "desacuerdo", "Hay que confirmar con criterios de laboratorio y además clasificar el tipo y descartar cetoacidosis.");
    expect(t.record.resolved).toBe(true);
    expect(t.lines[0].speaker).toBe("nico");
    expect(t.record.result.category).toBe("correcta-fundamentada");
  });

  it("pide el argumento si la postura es correcta pero sin fundamento", () => {
    const t = debateTurn(node, st, "desacuerdo", "No estoy de acuerdo.");
    expect(t.record.resolved).toBe(false);
    expect(t.lines).toEqual(node.replies.askWhy);
  });

  it("desafía una postura incorrecta y explica en la segunda ronda", () => {
    const t1 = debateTurn(node, st, "acuerdo", "Sí, es obvio.");
    expect(t1.lines).toEqual(node.replies.challenge);
    const st2 = recordDebate(st, node.id, t1.record);
    const t2 = debateTurn(node, st2, "acuerdo", "Sigo pensando lo mismo.");
    expect(t2.record.resolved).toBe(true);
    expect(t2.lines).toEqual(node.replies.explain);
  });

  it("acepta posturas según el estado de verdad", () => {
    const d: DebateNode = { ...node, truth: "discutible" };
    expect(debateTurn(d, st, "desacuerdo", "x").lines).toEqual(node.replies.challenge);
    expect(say("vega", "hola")).toEqual({ speaker: "vega", text: "hola" });
  });
});

describe("corrector intercambiable", () => {
  it("la IA no disponible cae a la corrección asistida", async () => {
    const item = ITEMS["m11-poliuria-def"];
    const a = { primitive: "libre-corta" as const, text: "volumen de más de 3 litros en 24 horas; la polaquiuria es frecuencia" };
    expect(await aiGrader.grade(item, a)).toEqual(await assistedGrader.grade(item, a));
  });
});

describe("charlas, giros y estados guardados", () => {
  const m = MISSIONS["m11-maria"];
  const ok = { category: "correcta-fundamentada" as const, score: 1, misconceptions: [], feedback: "" };
  /** Estado parado en una escena, con todo lo anterior hecho. */
  function at(sceneId: string): MissionState {
    const all = flatScenes(m);
    const i = all.findIndex((s) => s.data.id === sceneId);
    return { ...startMission(m), act: all[i].act, scene: all[i].scene, done: all.slice(0, i).map((s) => s.data.id) };
  }

  it("una charla bloquea hasta responder todas sus preguntas", () => {
    let st = at("e4-ronda-nico");
    const scene = currentScene(m, st);
    if (scene.kind !== "ronda") throw new Error("se esperaba una charla");
    expect(blockers(m, st, LADDERS)).toEqual(scene.items);
    for (const i of scene.items) st = recordResult(st, i, ok);
    expect(blockers(m, st, LADDERS)).toEqual([]);
  });

  it("al llegar a un giro se suman sus resultados a la historia clínica", () => {
    let st = at("e9-estudios");
    expect(st.facts).not.toContain("f-lab-glucemia");
    st = advance(m, recordResult(st, "m11-pedir-estudios", ok), LADDERS);
    expect(currentScene(m, st).id).toBe("e9-resultados");
    expect(st.facts).toEqual(expect.arrayContaining(["f-lab-glucemia", "f-lab-orina", "f-lab-rac"]));
  });

  it("del cierre de un acto se pasa al primer escenario del siguiente", () => {
    const st = advance(m, at("e4-cierre"), LADDERS);
    expect(st.act).toBe(1);
    expect(currentScene(m, st).id).toBe("e5-relato");
  });

  it("si se agrega un acto antes, la posición se recupera por el id de la escena", () => {
    const enElPlan = at("e19-relato");
    // Un estado guardado cuando el plan era el quinto acto (índice 4) apunta ahora al acto V.
    const viejo = { ...enElPlan, act: 4, scene: 0, sceneId: "e19-relato" };
    expect(currentScene(m, viejo).id).not.toBe("e19-relato");
    expect(currentScene(m, normalizeState(m, viejo)).id).toBe("e19-relato");
  });

  it("un estado guardado con una posición que ya no existe se repara", () => {
    const viejo = { ...at("e4-cierre"), act: 0, scene: 99 };
    const st = normalizeState(m, viejo);
    expect(currentScene(m, st).id).toBe("e4-cierre");
    const bien = at("e5-relato");
    expect(normalizeState(m, bien)).toBe(bien);
  });
});
