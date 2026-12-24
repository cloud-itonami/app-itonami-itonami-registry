/**
 * Builds or checks catalogs/bot-run-observation.json and the records that follow from it (ontology/bot-run-observation.mts).
 *
 *   node scripts/bot-run-observation.mts --check
 *   node scripts/bot-run-observation.mts --receipts FILE --timers FILE --evaluation FILE --observed-at ISO --runner URL [--outcomes FILE]
 *
 * --receipts   JSON lines: one run receipt (itonami.bot-run/v1) per line, as the runner wrote it
 * --timers     `systemctl --user list-timers --all --output=json` of the bot host
 * --evaluation output of itonami scripts/bot-eval.mts; it is copied to docs/evidence and linked from the records
 * --outcomes   {botId: outcome}
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { RUN_OBSERVATION_SCHEMA, observationErrors, runSummary, withRuns, type BotRunObservation, type RunObservations } from "../ontology/bot-run-observation.mts";
import { summarize, type BotRecords } from "../ontology/bot-record.mts";

const ROOT = join(import.meta.dirname, "..");
const OUT = join(ROOT, "catalogs/bot-run-observation.json");
const RECORDS = join(ROOT, "catalogs/bot-records.json");
const EVALUATION = "docs/evidence/bot-evaluation.json";
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));

interface Receipt { botId: string; jobId: string; trigger: string; outcome: string; reason: string | null; startedAt: string; finishedAt: string; receiptCid: string; externalWrites: number }

const { values: v } = parseArgs({ options: { check: { type: "boolean" }, receipts: { type: "string" }, timers: { type: "string" }, evaluation: { type: "string" }, outcomes: { type: "string" }, "observed-at": { type: "string" }, runner: { type: "string" } } });
if (!v.check) {
  for (const k of ["receipts", "timers", "evaluation", "observed-at", "runner"] as const) if (!v[k]) throw new Error(`--${k} is required`);
  const receipts = readFileSync(v.receipts!, "utf8").trim().split("\n").map((l) => JSON.parse(l) as Receipt).sort((a, b) => a.startedAt.localeCompare(b.startedAt));
  if (receipts.some((r) => r.externalWrites !== 0)) throw new Error("a receipt reports an external write");
  const active = new Set((read(v.timers!) as { unit: string; next: number | null }[]).filter((t) => t.next).map((t) => t.unit));
  const evaluation = read(v.evaluation!) as { at: string; model: string; bots: { botId: string; passed: number; of: number }[] };
  const outcomes = v.outcomes ? read(v.outcomes) as Record<string, BotRunObservation["outcome"]> : {};
  const bots: Record<string, BotRunObservation> = {};
  for (const id of [...new Set(receipts.map((r) => r.botId))].sort()) {
    const mine = receipts.filter((r) => r.botId === id);
    const e = evaluation.bots.find((b) => b.botId === id);
    bots[id] = {
      jobs: [...new Set(mine.map((r) => r.jobId))].sort().map((jobId) => {
        const runs = mine.filter((r) => r.jobId === jobId);
        const last = runs.filter((r) => r.outcome === "completed").at(-1);
        const stop = runs.filter((r) => r.trigger === "timer" && r.outcome === "refused" && r.reason === "paused").at(-1);
        return {
          jobId, timerActive: active.has(`itonami-bot-run-${id}.${jobId}.timer`),
          timerRuns: runs.filter((r) => r.trigger === "timer" && r.outcome === "completed").length, failedRuns: runs.filter((r) => r.outcome === "failed").length,
          ...(last ? { lastCompletedAt: last.finishedAt, lastReceiptCid: last.receiptCid } : {}),
          ...(stop ? { stop: { at: stop.startedAt, receiptCid: stop.receiptCid } } : {}),
        };
      }),
      ...(e ? { evaluation: { at: evaluation.at, model: evaluation.model, passed: e.passed, of: e.of, evidence: EVALUATION } } : {}),
      ...(outcomes[id] ? { outcome: outcomes[id] } : {}),
    };
  }
  writeFileSync(OUT, `${JSON.stringify({ schemaVersion: RUN_OBSERVATION_SCHEMA, observedAt: v["observed-at"]!, runner: v.runner!, bots } satisfies RunObservations, null, 1)}\n`);
  writeFileSync(join(ROOT, EVALUATION), `${JSON.stringify(evaluation, null, 1)}\n`);
  const doc = read(RECORDS) as BotRecords;
  const records = doc.records.map((r) => withRuns(r, read(OUT)));
  writeFileSync(RECORDS, `${JSON.stringify({ ...doc, summary: summarize(records), records }, null, 1)}\n`);
}
const o = read(OUT) as RunObservations;
const { records } = read(RECORDS) as BotRecords;
const evaluated = read(join(ROOT, EVALUATION)) as { at: string; bots: { botId: string; passed: number; of: number }[] };
const found = observationErrors(o, records);
for (const r of records) if (JSON.stringify(withRuns(r, o)) !== JSON.stringify(r)) found.push(`${r.id}: the record does not follow from the observation`);
for (const [id, b] of Object.entries(o.bots)) {
  const e = evaluated.bots.find((x) => x.botId === id);
  if (b.evaluation && !(e?.passed === b.evaluation.passed && e.of === b.evaluation.of && evaluated.at === b.evaluation.at)) found.push(`${id}: the evaluation differs from ${EVALUATION}`);
}
if (found.length) throw new Error(found.join("\n"));
console.log(JSON.stringify({ observedAt: o.observedAt, ...runSummary(o) }));
