/*
 * Parser de docs/plan-maestro.md → seed de MediCampaign (fases, semanas, ejes, mapa de patologías, núcleos, troncales,
 * distribución diaria, plantilla DFDCT y criterios para avanzar).
 *
 * Sin imports en runtime (solo tipos): así lo puede correr Node directo desde scripts/seed-plan-maestro.ts.
 * Los nombres cortos del plan ("CAD", "Arritmias FA") se resuelven contra el mapa con las tablas de ./aliases.
 */

import type { EjeCode, Facet, McDaily, McEje, McNucleo, McPhase, McSeed, McSeedNode, McTroncal, McWeek, Priority } from "../types";
import { EXTRA_PATOLOGIAS, NUCLEO_MATCH, PATOLOGIA_ALIAS, SLUG_OVERRIDE, TRUNK_ALIAS, WEEK_ONLY } from "./aliases";

export type ParsedPlan = McSeed & {
  /** Avisos del parseo (nombres sin resolver, materias desconocidas). Los tests exigen que esté vacío. */
  warnings: string[];
};

/* ───────────── utilidades ───────────── */

const MONTHS: Record<string, number> = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, oct: 10, nov: 11, dic: 12 };
const STOP = new Set(["de", "del", "la", "las", "el", "los", "y", "e", "en", "con", "por", "a", "al", "o", "u"]);
const DAYS: McDaily["day"][] = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const FACET_ORDER: Facet[] = ["definicion", "fisiopatologia", "diagnostico", "clinica", "tratamiento", "complicaciones", "prevencion", "integracion"];

/** Saca el markdown de Google Docs: negritas, escapes y espacios de más. */
export function clean(s: string): string {
  return s
    .replace(/\*\*/g, "")
    .replace(/\\([|+\-#.[\]_*])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function norm(s: string): string {
  return clean(s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function kebab(s: string): string {
  return norm(s).replace(/ /g, "-");
}

/** Slug de una patología del mapa: e{n}- + hasta 4 palabras significativas, sin lo que va entre paréntesis. */
export function patologiaSlug(eje: EjeCode, name: string): string {
  const override = SLUG_OVERRIDE[name];
  if (override) return override;
  const words = norm(name.replace(/\(.*?\)/g, " "))
    .split(" ")
    .filter((w) => w && !STOP.has(w))
    .slice(0, 4);
  return `${eje.toLowerCase()}-${words.join("-")}`;
}

function cells(line: string): string[] {
  // Separa por | sin romper los \| escapados.
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split(/(?<!\\)\|/)
    .map((c) => clean(c));
}

function section(md: string, num: number): string {
  const start = md.search(new RegExp(`^# \\*\\*${num}\\\\?\\.`, "m"));
  if (start < 0) throw new Error(`No encuentro la sección ${num} del plan.`);
  const rest = md.slice(start + 1);
  const next = rest.search(/^# \*\*\d+\\?\./m);
  return next < 0 ? rest : rest.slice(0, next);
}

/** Lunes de la semana de una fecha (el plan escribe las semanas de martes a sábado; la app usa lunes a viernes). */
function mondayOf(y: number, m: number, d: number): { from: string; to: string } {
  const date = new Date(Date.UTC(y, m - 1, d));
  const dow = (date.getUTCDay() + 6) % 7; // 0 = lunes
  date.setUTCDate(date.getUTCDate() - dow);
  const from = date.toISOString().slice(0, 10);
  date.setUTCDate(date.getUTCDate() + 4);
  return { from, to: date.toISOString().slice(0, 10) };
}

function priorityOf(emoji: string): Priority | null {
  if (emoji.includes("🔴")) return "roja";
  if (emoji.includes("🟡")) return "amarilla";
  if (emoji.includes("🟢")) return "verde";
  return null;
}

function ejeCodes(s: string): EjeCode[] {
  return [...s.matchAll(/E(10|[1-9])\b/g)].map((m) => `E${m[1]}` as EjeCode);
}

/** "Fco I y II · Sal.Com." → troncos de MediCampaign. Lo que no es tronco queda como aviso. */
export function trunksOf(raw: string[], warnings: string[], where: string): string[] {
  const out: string[] = [];
  for (const r of raw) {
    const hit = TRUNK_ALIAS[norm(r)];
    if (!hit) {
      warnings.push(`${where}: materia sin tronco "${r}"`);
      continue;
    }
    for (const t of hit) if (!out.includes(t)) out.push(t);
  }
  return out;
}

/* ───────────── secciones ───────────── */

function parseDaily(md: string): McDaily[] {
  const s = section(md, 1);
  const rows = s.split("\n").filter((l) => /^\| (Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo) \|/.test(l));
  return rows.map((l, i) => {
    const [, manana, noche] = cells(l);
    return { day: DAYS[i], manana, noche };
  });
}

type MapRow = { name: string; eje: EjeCode; group: string; level: 1 | 2 | 3; sistemas: string[] };

function parseMap(md: string): MapRow[] {
  const s = section(md, 4);
  const out: MapRow[] = [];
  let level: 1 | 2 | 3 = 1;
  for (const line of s.split("\n")) {
    const lv = line.match(/^\*\*NIVEL ([123])/);
    if (lv) level = Number(lv[1]) as 1 | 2 | 3;
    if (!line.startsWith("| **")) continue;
    const [group, eje, name, sistemas] = cells(line);
    const code = ejeCodes(eje)[0];
    if (!code) continue;
    out.push({ name, eje: code, group, level, sistemas: sistemas.split(" · ").map((x) => x.trim()).filter(Boolean) });
  }
  return out;
}

function parseEjes(md: string): Array<Omit<McEje, "nivel1"> & { nivel1Names: string[] }> {
  const s = section(md, 3);
  const blocks = s.split(/^## /m).slice(1);
  return blocks.map((b) => {
    const lines = b.split("\n");
    const head = clean(lines[0]);
    const [codePart, ...nameParts] = head.split(" · ");
    const meta = clean(lines.find((l) => l.includes("Nivel:")) ?? "");
    const conexion = clean((lines.find((l) => l.startsWith("Conexión:")) ?? "").replace("Conexión:", ""));
    const materias = (meta.split("Materias clave:")[1] ?? "").split(",").map((m) => m.trim()).filter(Boolean);
    const nivel1Names = lines.filter((l) => /^\| \*\*\d+\*\* \|/.test(l)).map((l) => cells(l)[1]);
    return {
      code: codePart.trim() as EjeCode,
      name: nameParts.join(" · ").trim(),
      priority: (meta.match(/Nivel: (P[12])/)?.[1] ?? "P1") as "P1" | "P2",
      materias_clave: materias,
      conexion,
      nivel1Names,
    };
  });
}

function parsePhases(md: string): McPhase[] {
  const s = section(md, 5);
  return s
    .split("\n")
    .filter((l) => /^\| Fase \d/.test(l))
    .map((l) => {
      const [fase, semanas, , outcome] = cells(l);
      const [, num, name] = fase.match(/Fase (\d) · (.+)/)!;
      const [from, to] = semanas.split(/[–-]/).map((n) => Number(n));
      return { num: Number(num) as 1 | 2 | 3 | 4, name: name.trim(), week_from: from, week_to: to, outcome };
    });
}

type RawWeek = Omit<McWeek, "patologias" | "materias_activas"> & { patologiaNames: string[]; materiasRaw: string[] };

function parseWeeks(md: string, year0: number): RawWeek[] {
  const s = section(md, 5);
  const blocks = s.split(/^\*\*SEM /m).slice(1);
  return blocks.map((b) => {
    const lines = b.split("\n");
    const head = clean("SEM " + lines[0]);
    // SEM 4 · 01–05 Dic 2026 | FASE 1 | E2 · SCA / Arritmias / Valvulopatías | P1
    const parts = head.split(" | ").map((p) => p.trim());
    const [, num] = parts[0].match(/SEM (\d+)/)!;
    const dm = parts[0].match(/· (\d{1,2})(?: (\w{3}))?[–-](\d{1,2}) (\w{3}) (\d{4})/);
    if (!dm) throw new Error(`Fecha ilegible en la semana ${num}: ${parts[0]}`);
    const m1 = MONTHS[(dm[2] ?? dm[4]).toLowerCase()];
    const year = Number(dm[5]) || year0;
    // Si la semana cruza de año (no pasa en este plan) el mes de inicio sería diciembre del año anterior.
    const { from, to } = mondayOf(m1 === 12 && MONTHS[dm[4].toLowerCase()] === 1 ? year - 1 : year, m1, Number(dm[1]));
    const phase = Number(parts[1].match(/FASE (\d)/)![1]) as 1 | 2 | 3 | 4;
    const titleRaw = parts[2];
    const codes = ejeCodes(titleRaw.split(" · ")[0]);
    const title = codes.length ? titleRaw.split(" · ").slice(1).join(" · ").trim() : titleRaw.replace(/^INTEGRACIÓN — /, "Integración: ");
    const priority = (parts[3]?.match(/P[12]/)?.[0] ?? "P1") as "P1" | "P2";

    const troncales: McTroncal[] = [];
    let patologiaNames: string[] = [];
    let materiasRaw: string[] = [];
    let dfdct = "";
    let tip = "";
    for (const l of lines) {
      if (!l.startsWith("|")) continue;
      const [k, v] = cells(l);
      const p = priorityOf(k);
      if (p) troncales.push({ texto: v, prioridad: p });
      else if (k === "Patologías") patologiaNames = v.split(" · ").map((x) => x.trim()).filter(Boolean);
      else if (k === "Materias activas") materiasRaw = v.split(" · ").map((x) => x.trim()).filter(Boolean);
      else if (k === "Plantilla DFDCT") dfdct = v;
      else if (k === "Tip ForHer") tip = v;
    }
    return {
      num: Number(num),
      date_from: from,
      date_to: to,
      phase_num: phase,
      eje_codes: codes,
      priority,
      title,
      troncales,
      dfdct_example: dfdct,
      tip,
      patologiaNames,
      materiasRaw,
    };
  });
}

function parseNucleos(md: string): Array<{ num: number; title: string; eje: EjeCode }> {
  const s = section(md, 8);
  return s
    .split("\n")
    .filter((l) => /^\| \*\*\d+\*\* \|/.test(l))
    .map((l) => {
      const [num, title, eje] = cells(l);
      return { num: Number(num), title, eje: ejeCodes(eje)[0] };
    });
}

function parseGuide(md: string): Record<Facet, string> {
  const s = section(md, 6);
  const rows = s.split("\n").filter((l) => /^\| [1-8] \|/.test(l));
  return Object.fromEntries(rows.map((l, i) => [FACET_ORDER[i], cells(l)[2]])) as Record<Facet, string>;
}

function parseCriterios(md: string): string[] {
  return section(md, 9)
    .split("\n")
    .filter((l) => l.includes("✓"))
    .map((l) => clean(l.replace("✓", "")));
}

/* ───────────── armado ───────────── */

export function parsePlanMaestro(md: string): ParsedPlan {
  const warnings: string[] = [];
  const year0 = Number(md.match(/Inicio: \d+ \w+ (\d{4})/)?.[1] ?? 2026);

  // Mapa de patologías → nodos patologia.
  const rows = [...parseMap(md), ...EXTRA_PATOLOGIAS.map((e) => ({ name: e.title, eje: e.eje, group: "Fuera del mapa", level: e.level, sistemas: [] }))];
  const nodes: McSeedNode[] = [];
  const byName = new Map<string, McSeedNode>();
  for (const r of rows) {
    let slug = patologiaSlug(r.eje, r.name);
    if (nodes.some((n) => n.slug === slug)) {
      let i = 2;
      while (nodes.some((n) => n.slug === `${slug}-${i}`)) i++;
      warnings.push(`slug repetido "${slug}" (${r.name}): agregá un SLUG_OVERRIDE`);
      slug = `${slug}-${i}`;
    }
    const node: McSeedNode = {
      slug,
      kind: "patologia",
      title: r.name,
      tree: null,
      trunk: null,
      eje_code: r.eje,
      week_num: null,
      level: r.level,
      priority: null,
      is_nucleo: false,
      group: r.group,
      sistemas: r.sistemas,
      is_block: r.name.includes(" / "),
    };
    nodes.push(node);
    byName.set(norm(r.name), node);
  }

  /** Nombre corto del plan → nodo del mapa (alias, igualdad o prefijo; si no, null). */
  const resolve = (name: string, eje: EjeCode | null): McSeedNode | null => {
    const alias = PATOLOGIA_ALIAS[name];
    if (alias) return byName.get(norm(alias)) ?? null;
    const n = norm(name);
    const exact = byName.get(n);
    if (exact) return exact;
    const pool = nodes.filter((x) => x.kind === "patologia" && x.level !== null && (!eje || x.eje_code === eje));
    const pref = pool.filter((x) => norm(x.title).startsWith(n + " ") || norm(x.title).startsWith(n));
    return pref.length === 1 ? pref[0] : null;
  };

  // Ejes.
  const ejesRaw = parseEjes(md);
  const ejes: McEje[] = ejesRaw.map(({ nivel1Names, ...e }) => ({
    ...e,
    materias_clave: trunksOf(e.materias_clave, warnings, e.code),
    nivel1: nivel1Names
      .map((name) => {
        const hit = resolve(name, e.code);
        if (!hit) warnings.push(`${e.code}: patología nivel 1 sin resolver "${name}"`);
        return hit?.slug;
      })
      .filter((x): x is string => !!x)
      .filter((x, i, a) => a.indexOf(x) === i),
  }));
  for (const e of ejes) {
    nodes.push({
      slug: `eje-${e.code.toLowerCase()}`,
      kind: "eje",
      title: `${e.code} · ${e.name}`,
      tree: null,
      trunk: null,
      eje_code: e.code,
      week_num: null,
      level: null,
      priority: null,
      is_nucleo: false,
    });
  }

  // Semanas: patologías resueltas, temas de semana (no están en el mapa) y troncales.
  const weeks: McWeek[] = parseWeeks(md, year0).map(({ patologiaNames, materiasRaw, ...w }) => {
    const eje = w.eje_codes.length === 1 ? w.eje_codes[0] : null;
    const patologias: string[] = [];
    for (const name of patologiaNames) {
      const only = WEEK_ONLY[name];
      if (only) {
        const slug = `s${w.num}-${kebab(name)}`.slice(0, 60).replace(/-$/, "");
        if (!nodes.some((n) => n.slug === slug)) {
          nodes.push({ slug, kind: "patologia", title: name, tree: null, trunk: null, eje_code: only === "-" ? eje : (only as EjeCode), week_num: w.num, level: null, priority: null, is_nucleo: false });
        }
        patologias.push(slug);
        continue;
      }
      const hit = resolve(name, eje);
      if (!hit) {
        warnings.push(`Semana ${w.num}: patología sin resolver "${name}"`);
        continue;
      }
      if (hit.week_num === null) hit.week_num = w.num;
      if (!patologias.includes(hit.slug)) patologias.push(hit.slug);
    }
    w.troncales.forEach((t, i) => {
      nodes.push({ slug: `s${w.num}-troncal-${i + 1}`, kind: "troncal", title: t.texto, tree: null, trunk: null, eje_code: eje ?? w.eje_codes[0] ?? null, week_num: w.num, level: null, priority: t.prioridad, is_nucleo: false });
    });
    return { ...w, patologias, materias_activas: trunksOf(materiasRaw, warnings, `Semana ${w.num}`) };
  });

  // Prioridad de cada patología: la de su nivel (N1 roja, N2 amarilla, N3 verde).
  for (const n of nodes) if (n.kind === "patologia" && n.level) n.priority = n.level === 1 ? "roja" : n.level === 2 ? "amarilla" : "verde";

  // Núcleos integradores: marcan las patologías que los forman.
  const nucleos: McNucleo[] = parseNucleos(md).map((nu) => {
    const re = NUCLEO_MATCH[nu.num];
    if (!re) warnings.push(`Núcleo ${nu.num} sin regla de coincidencia`);
    const slugs = re ? nodes.filter((n) => n.kind === "patologia" && n.level !== null && re.test(norm(n.title))).map((n) => n.slug) : [];
    if (re && slugs.length === 0) warnings.push(`Núcleo ${nu.num} "${nu.title}" no marca ninguna patología`);
    for (const s of slugs) nodes.find((n) => n.slug === s)!.is_nucleo = true;
    return { num: nu.num, title: nu.title, slugs };
  });

  return {
    phases: parsePhases(md),
    weeks,
    ejes,
    nodes,
    nucleos,
    daily: parseDaily(md),
    dfdct_guide: parseGuide(md),
    criterios: parseCriterios(md),
    warnings,
  };
}
