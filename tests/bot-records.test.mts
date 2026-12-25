import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fromManifest, lastRun, score, sourceFiles, summarize, validateBotRecords, WITHDRAWN, type BotRecord, type BotRecords, type PinnedManifest } from "../ontology/bot-record.mts";

const ROOT = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const manifests: PinnedManifest[] = readdirSync(join(ROOT, "profiles")).filter((id) => existsSync(join(ROOT, "profiles", id, "manifest.json")))
  .map((id) => ({ ...read(`profiles/${id}/manifest.json`), generatedRun: existsSync(join(ROOT, "profiles", id, "run")) }));
const published = (): BotRecords => read("catalogs/bot-records.json");
/** Changes one record and rebuilds what is derived, so only the rule under test can refuse it. */
function edit(id: string, change: (r: any) => void): BotRecords {
  const doc = published() as any;
  const r = doc.records.find((x: BotRecord) => x.id === id);
  change(r);
  Object.assign(r, score(r.dimensions));
  doc.summary = summarize(doc.records);
  return doc;
}
const reached = published().records.find((r) => r.kind === "registry-profile" && r.goal?.unit.status === "reached")!.id;

test("the published file is valid and covers every registered profile", () => {
  validateBotRecords(published(), manifests);
  assert.equal(published().summary.bots["registry-profile"], manifests.length);
});
test("a profile without a record is refused", () => {
  const doc = published() as any;
  doc.records = doc.records.filter((r: BotRecord) => r.id !== reached);
  doc.summary = summarize(doc.records);
  assert.throws(() => validateBotRecords(doc, manifests), /without a record/);
});
test("a record cannot claim more than the manifest pins", () => {
  const hermesOnly = manifests.find((m) => fromManifest(m).typedProfile.status === "partial")!.id;
  assert.throws(() => validateBotRecords(edit(hermesOnly, (r) => { r.dimensions.typedProfile.status = "pass"; }), manifests), /the manifest partial/);
});
test("a saved proposal never counts as the business goal", () => {
  assert.throws(() => validateBotRecords(edit(reached, (r) => { r.goal.businessGoal = "reached"; }), manifests), /business goal/);
});
test("a unit is not reached without peer inputs", () => {
  assert.throws(() => validateBotRecords(edit(reached, (r) => { r.goal.unit.run.peerInputCids = []; }), manifests), /without peer inputs/);
});
test("a measured status needs evidence", () => {
  assert.throws(() => validateBotRecords(edit(reached, (r) => { r.dimensions.disclosure = { status: "pass", detail: "x" }; }), manifests), /without evidence/);
});
test("private data is refused", () => {
  assert.throws(() => validateBotRecords(edit(reached, (r) => { r.dimensions.disclosure.detail = "/Users/someone/x"; }), manifests), /private data/);
});
test("unmeasured lowers the coverage, not the score", () => {
  const m = (status: any) => ({ status, detail: "x", evidence: "y" });
  const d = { typedProfile: m("pass"), sourceFiles: m("not-applicable"), authority: m("unmeasured"), scheduler: m("fail"), lastRun: m("partial"), evaluation: m("unmeasured"), boundApp: m("not-applicable"), disclosure: m("unmeasured") };
  assert.deepEqual(score(d), { score: 50, coveragePct: 50 });
});
test("a profile whose repository is gone fails unless the registry keeps its files", () => {
  const m = (storage?: "registry"): PinnedManifest => ({ id: "x", profile: { repository: "o/r", commit: "c", files: [], ...(storage ? { storage } : {}) } });
  assert.deepEqual((["readable", "private", "without the pinned commit", undefined] as const).map((r) => sourceFiles(m(), r).status), ["pass", "fail", "fail", "unmeasured"]);
  assert.equal(sourceFiles(m("registry"), "gone").status, "pass");
  const kept = manifests.find((x) => x.profile.storage === "registry")!;
  assert.throws(() => validateBotRecords(edit(kept.id, (r) => { r.dimensions.sourceFiles = sourceFiles(m(), "gone"); }), manifests), /disagree on the kept copy/);
});
test("a run older than seven days is only partial", () => {
  assert.equal(lastRun("2026-12-24T00:00:00Z", "2026-12-24T12:00:00Z", "x").status, "pass");
  assert.equal(lastRun("2026-11-20T00:00:00Z", "2026-12-24T12:00:00Z", "x").status, "partial");
  assert.equal(lastRun(undefined, "2026-12-24T12:00:00Z", "x").status, "unmeasured");
});
test("a withdrawn profile keeps its reason and cannot come back unseen", () => {
  const id = Object.keys(WITHDRAWN)[0]!;
  const without = published() as any;
  without.records = without.records.filter((r: BotRecord) => r.id !== id);
  without.summary = summarize(without.records);
  assert.throws(() => validateBotRecords(without, manifests), /withdrawn profile without its record/);
  assert.throws(() => validateBotRecords(published(), [...manifests, { ...manifests[0]!, id }]), /withdrawn|without a record/);
});
test("every registered profile has files a reader can get", () => {
  const unreadable = published().records.filter((r) => r.kind === "registry-profile" && r.dimensions.sourceFiles.status !== "pass");
  assert.deepEqual(unreadable.map((r) => r.id), []);
});
