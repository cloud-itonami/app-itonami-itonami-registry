import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { measured, observationErrors, runSummary, withRuns, type BotRunObservation, type RunObservations } from "../ontology/bot-run-observation.mts";
import type { BotRecords } from "../ontology/bot-record.mts";

const read = (p: string) => JSON.parse(readFileSync(join(import.meta.dirname, "..", p), "utf8"));
const { records } = read("catalogs/bot-records.json") as BotRecords;
const cid = (c: string) => `bafkrei${c.repeat(52)}`;
const job = { jobId: "watch", timerActive: true, timerRuns: 3, failedRuns: 0, lastCompletedAt: "2026-12-24T18:00:00Z", lastReceiptCid: cid("a") };
const obs = (b: Partial<BotRunObservation> = {}, id = "kumiai-sources"): RunObservations =>
  ({ schemaVersion: "itonami.bot-run-observation.v1", observedAt: "2026-12-24T19:00:00Z", runner: "https://github.com/cloud-itonami/itonami", bots: { [id]: { jobs: [job], ...b } } });
const status = (b: BotRunObservation) => { const m = measured("x", b, obs()); return [m.scheduler!.status, m.lastRun!.status, m.evaluation?.status]; };

test("the published observation is sound and the records follow from it", () => {
  const o = read("catalogs/bot-run-observation.json") as RunObservations;
  assert.deepEqual(observationErrors(o, records), []);
  for (const r of records) assert.deepEqual(withRuns(r, o), r);
});
test("fewer than three timer runs, or a timer that is off, is no pass", () => {
  assert.deepEqual(status({ jobs: [job] }), ["pass", "pass", undefined]);
  assert.deepEqual(status({ jobs: [job, { ...job, jobId: "b", timerRuns: 2 }] })[0], "partial");
  assert.deepEqual(status({ jobs: [{ ...job, timerActive: false }] })[0], "fail");
  assert.deepEqual(status({ jobs: [job], evaluation: { at: "x", model: "m", passed: 3, of: 4, evidence: "e" } })[2], "partial");
});
test("a run without its receipt, and a bot that should not run, are refused", () => {
  assert.deepEqual(observationErrors(obs(), records), []);
  assert.match(observationErrors(obs({ jobs: [{ ...job, lastReceiptCid: undefined }] }), records).join(), /needs its receipt/);
  assert.match(observationErrors(obs({}, "webest"), records).join(), /purpose is not "run"/);
});
test("an outcome needs two different receipts and the change between them", () => {
  const outcome = { measure: "m", before: { at: "2026-12-24T17:00:00Z", value: 3, receiptCid: cid("a") }, change: "https://github.com/x", after: { at: "2026-12-24T18:00:00Z", value: 4, receiptCid: cid("b") }, target: 5, note: "n" };
  assert.deepEqual(observationErrors(obs({ outcome }), records), []);
  assert.equal(runSummary(obs({ outcome })).outcomeMeasured, 1);
  assert.match(observationErrors(obs({ outcome: { ...outcome, note: "" } }), records).join(), /a note/);
  assert.match(observationErrors(obs({ outcome: { ...outcome, after: { ...outcome.after, receiptCid: cid("a") } } }), records).join(), /two receipts/);
});
