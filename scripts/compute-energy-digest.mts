/**
 * One digest of the profile compute-energy-watch, by hand (AWAI-414). Format and rules:
 * absorbed/compute-energy-watch/docs/{digest-format,metrics,data-sources}.md.
 *
 *   node scripts/compute-energy-digest.mts --approval TEXT --out FILE   two GETs of public files, nothing is sent
 *   node scripts/compute-energy-digest.mts --approval TEXT --verify FILE   reads the sources again and compares every value
 *
 * The profile may fetch only with an approval that names the service (its yakuwari.edn), so --approval is required and
 * is written into the digest. Only the sources marked `verified` are read: Ember and Epoch AI, both CC BY 4.0.
 * No model is used. Costs and prices in the sources are left out: the profile gives no investment advice.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

export type ValueKind = "measured" | "published-estimate" | "own-estimate" | "unknown";
export interface Entry {
  readonly id: string; readonly kind: ValueKind; readonly value?: number; readonly unit?: string; readonly period?: string;
  readonly source?: keyof typeof SOURCES; readonly range?: readonly [number, number]; readonly formula?: string; readonly assumptions?: readonly string[]; readonly note?: string;
}
export const SOURCES = {
  ember: { name: "Ember: Yearly electricity data", url: "https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_yearly_global.csv", page: "https://ember-energy.org/data/yearly-electricity-data/", license: "CC BY 4.0" },
  epoch: { name: "Epoch AI: AI chip sales", url: "https://epoch.ai/data/ai_chip_sales_timelines_by_chip.csv", page: "https://epoch.ai/data/ai-chip-sales", license: "CC BY 4.0" },
} as const;

/** RFC 4180 rows as objects. */
export function csv(text: string): Record<string, string>[] {
  const rows: string[][] = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i]!, row = rows.at(-1)!;
    if (quoted) { if (c !== '"') row[row.length - 1] += c; else if (text[i + 1] === '"') { row[row.length - 1] += '"'; i += 1; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  const [head, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head!.map((h, i) => [h, r[i] ?? ""])));
}
const number = (row: Record<string, string>, column: string): number => {
  const cell = row[column];
  if (cell === undefined || cell === "" || !Number.isFinite(Number(cell))) throw new Error(`no number in ${column}`);
  return Number(cell);
};
const round = (n: number, digits = 3): number => Number(n.toFixed(digits));

/** World values of the latest year. Ember compiles them from national sources and estimates, so they are no measurement. */
export function power(text: string): Entry[] {
  const world = csv(text).filter((r) => r.Area === "World");
  const year = world.map((r) => r.Year!).sort().at(-1)!;
  const row = (what: string) => { const r = world.find((x) => x.Year === year && x["Electricity source"] === what); if (!r) throw new Error(`Ember has no World ${what} for ${year}`); return r; };
  const base = { kind: "published-estimate", period: year, source: "ember" } as const;
  const total = row("Total generation");
  return [
    { id: "power.generation", ...base, value: round(number(total, "Generation (TWh)")), unit: "TWh", note: `change from the year before, as published: ${round(number(total, "Generation YoY change (TWh)"))} TWh` },
    { id: "power.capacity", ...base, value: round(number(total, "Capacity (GW)")), unit: "GW" },
    { id: "power.demand", ...base, value: round(number(row("Demand"), "Generation (TWh)")), unit: "TWh", note: "for the world Ember sets demand equal to generation" },
  ];
}

/** The last quarter the source calls complete: the largest single row as published, and our own sum over all chips. */
export function chips(text: string): Entry[] {
  const rows = csv(text), H100E = "Compute estimate in H100e (median)";
  const open = new Set(rows.filter((r) => r.Incomplete === "True").map((r) => r["Start date"]));
  const start = [...new Set(rows.map((r) => r["Start date"]!))].filter((d) => !open.has(d)).sort().at(-1);
  if (!start) throw new Error("no complete quarter");
  const quarter = rows.filter((r) => r["Start date"] === start && r[H100E] !== "");
  const top = quarter.toSorted((a, b) => number(b, H100E) - number(a, H100E))[0]!;
  const period = `${start}/${top["End date"]}`;
  return [
    { id: "gpu.supply.sales", kind: "published-estimate", value: Math.round(number(top, H100E)), unit: "H100e", period, source: "epoch", range: [Math.round(number(top, "H100e (5th percentile)")), Math.round(number(top, "H100e (95th percentile)"))], note: `${top["Chip manufacturer"]} ${top["Chip type"]}, the largest single row of the quarter; range: 5th to 95th percentile` },
    { id: "gpu.supply.sales.all-chips", kind: "own-estimate", value: Math.round(quarter.reduce((a, r) => a + number(r, H100E), 0)), unit: "H100e", period, source: "epoch", formula: `sum of "${H100E}" over the ${quarter.length} rows of the quarter`, assumptions: ["the medians of single chips are added; the median of the sum can differ", "chips that Epoch AI does not list are missing"] },
  ];
}

const UNKNOWN: readonly Entry[] = ["gpu.demand", "cpu.supply", "cpu.demand", "cpu.consumption", "network.supply", "network.demand", "network.consumption", "storage.supply", "storage.demand", "storage.consumption"]
  .map((id) => ({ id, kind: "unknown", note: "no source with verified terms (data-sources.md)" }));
export const digestEntries = (ember: string, epoch: string): Entry[] => [...power(ember), ...chips(epoch), ...UNKNOWN];

export interface Read { readonly retrievedAt: string; readonly sha256: string; readonly updated: string | null }
const q = (s: string): string => JSON.stringify(s);
export function digestEdn(entries: readonly Entry[], reads: Readonly<Record<keyof typeof SOURCES, Read>>, at: string, approval: string): string {
  const one = (e: Entry): string => {
    const s = e.source && { ...SOURCES[e.source], ...reads[e.source] };
    return `{:id :${e.id}\n   :value-kind :${e.kind}\n   :value ${e.value ?? "nil"}\n   :unit ${e.unit ? q(e.unit) : "nil"}\n   :period ${e.period ? q(e.period) : "nil"}${e.range ? `\n   :range [${e.range.join(" ")}]` : ""}\n   :source ${s ? `{:name ${q(s.name)} :url ${q(s.url)} :page ${q(s.page)} :license ${q(s.license)} :retrieved-at ${q(s.retrievedAt)} :source-updated ${s.updated ? q(s.updated) : "nil"} :sha256 ${q(s.sha256)}}` : "nil"}\n   :estimate ${e.formula ? `{:formula ${q(e.formula)} :assumptions [${e.assumptions!.map(q).join(" ")}]}` : "nil"}\n   :delta nil\n   :note ${e.note ? q(e.note) : "nil"}}`;
  };
  return `;; compute-energy-watch, written by scripts/compute-energy-digest.mts. Facts with their sources, no investment advice.\n{:schema "compute-energy-watch.digest.v1"\n :generated-at ${q(at)}\n :previous-digest-ref nil\n :approval ${q(approval)}\n :entries\n [${entries.map(one).join("\n  ")}]}\n`;
}

async function get(url: string): Promise<{ text: string; read: Read }> {
  const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  const modified = res.headers.get("last-modified");
  return { text: bytes.toString("utf8"), read: { retrievedAt: new Date().toISOString(), sha256: createHash("sha256").update(bytes).digest("hex"), updated: modified ? new Date(modified).toISOString().slice(0, 10) : null } };
}

if (import.meta.main) {
  const { values: v } = parseArgs({ options: { approval: { type: "string" }, out: { type: "string" }, verify: { type: "string" } } });
  if (!v.approval) { console.error("refused: fetch_public_source needs an approval that names the service (yakuwari.edn)"); process.exit(3); }
  const [ember, epoch] = await Promise.all([get(SOURCES.ember.url), get(SOURCES.epoch.url)]);
  const entries = digestEntries(ember.text, epoch.text);
  if (v.out) writeFileSync(v.out, digestEdn(entries, { ember: ember.read, epoch: epoch.read }, new Date().toISOString(), v.approval), { flag: "wx" });
  if (v.verify) {
    const text = readFileSync(v.verify, "utf8");
    const wrong = entries.filter((e) => !text.includes(`{:id :${e.id}\n   :value-kind :${e.kind}\n   :value ${e.value ?? "nil"}\n   :unit ${e.unit ? q(e.unit) : "nil"}\n   :period ${e.period ? q(e.period) : "nil"}`));
    if (wrong.length) throw new Error(`differs from the source: ${wrong.map((e) => e.id).join(", ")}`);
  }
  console.log(JSON.stringify({ entries: entries.length, withValue: entries.filter((e) => e.value !== undefined).map((e) => [e.id, e.kind, e.value, e.unit, e.period]) }));
}
