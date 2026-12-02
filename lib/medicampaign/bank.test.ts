import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/data/types";
import { applyImport, parseImport } from "./briefing";
import { bankToOral, keywords, suggestBankMatches } from "./bank";
import { emptyCampaign } from "./types";

const q = (id: string, text: string, extra: Partial<ExamQuestion> = {}): ExamQuestion => ({ id, text, subject_id: "s", source: "Mesa 2024", asked_on: null, times_asked: 2, priority: 1, model_answer: null, follow_up: null, created_at: "", updated_at: "", ...extra });

describe("preguntas reales del banco", () => {
  it("palabras clave: largas y siglas, sin genéricas", () => {
    expect(keywords("Infarto agudo de miocardio (SCACEST/SCASEST)")).toEqual(["infarto", "miocardio", "scacest", "scasest"]);
  });

  it("sugiere por coincidencia de 2+ palabras clave y no repite las ya vinculadas", () => {
    const bank = [q("a", "¿Cómo diagnosticás un infarto de miocardio?"), q("b", "Hablame del miocardio"), q("c", "Infarto agudo de miocardio: tratamiento")];
    const m = suggestBankMatches(bank, [{ slug: "e2-iam", title: "Infarto agudo de miocardio (SCACEST/SCASEST)" }]);
    expect(m.map((x) => x.bankId).sort()).toEqual(["a", "c"]);
    expect(suggestBankMatches(bank, [{ slug: "e2-iam", title: "Infarto agudo de miocardio" }], new Set(["a"])).map((x) => x.bankId)).toEqual(["c"]);
  });

  it("se convierte en oral con puntos de la respuesta modelo, repregunta y XP doble al importarla", () => {
    const bq = q("a", "Explicame el IAM", { model_answer: "Necrosis por isquemia. Troponina elevada; ECG con supradesnivel.", follow_up: "¿Y el SCASEST?", priority: 2 });
    const o = bankToOral(bq, "e2-iam", null);
    expect(o).toMatchObject({ ext_id: "banco-a", source: "banco", bank_question_id: "a", priority: "amarilla", payload: { type: "oral", repregunta: "¿Y el SCASEST?" } });
    expect(o.payload.type === "oral" && o.payload.puntos_clave).toEqual(["Necrosis por isquemia.", "Troponina elevada;", "ECG con supradesnivel."]);
    const s = emptyCampaign();
    const r = parseImport(JSON.stringify({ version: 2, semana: { numero: 4, eje: "E2" }, nodos: [{ slug: "e2-iam", tipo: "patologia" }] }));
    if (!r.ok) throw new Error();
    applyImport(s, r.data, r.raw, { bank: [{ question: bq, node: "e2-iam" }] });
    applyImport(s, r.data, r.raw, { bank: [{ question: bq, node: "e2-iam" }] });
    expect(s.questions.filter((x) => x.bank_question_id === "a")).toHaveLength(1);
  });
});
