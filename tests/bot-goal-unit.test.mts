import assert from "node:assert/strict";
import { test } from "node:test";
import { artifactText, checkProposal, choosePeer, peerProblem, rawCid, type GoalOfBot, type StoredRun } from "../ontology/bot-goal-unit.mts";

const g: GoalOfBot = { bot: "a", goal: "goal", circle: "circle:x", role: "role" };
const run = (over: Partial<StoredRun["receipt"]> = {}, text = "the other bot wrote this sentence"): StoredRun => ({
  result: { text, artifactCid: rawCid(text) },
  receipt: { runId: "r", botId: "profile:b", circleId: "circle:x", state: "completed", completedAt: "2026-11-13T00:00:00Z", artifactCid: rawCid(text), storeReadback: true, ...over },
});

test("the CID is the one of the fixed vector", () => {
  assert.equal(rawCid("hello world"), "bafkreifzjut3te2nhyekklss27nh3k72ysco7y32koao5eei66wof36n5e");
});
test("without a sound receipt of another bot of the Circle there is no input", () => {
  assert.match(peerProblem(g, undefined)!, /no receipt/);
  assert.match(peerProblem(g, run({ botId: "profile:a" }))!, /own/);
  assert.match(peerProblem(g, run({ circleId: "circle:y" }))!, /another Circle/);
  assert.match(peerProblem(g, run({ state: "failed" }))!, /completed/);
  assert.match(peerProblem(g, run({ storeReadback: false }))!, /completed/);
  assert.match(peerProblem(g, { ...run(), result: { text: "changed", artifactCid: run().result.artifactCid } })!, /CID/);
  assert.equal(peerProblem(g, run()), null);
  assert.equal(choosePeer(g, [run({ botId: "profile:a" }), run({ state: "failed" })]), undefined);
});
test("the newest usable peer is taken", () => {
  const newer = run({ runId: "new", completedAt: "2026-11-14T00:00:00Z" });
  assert.equal(choosePeer(g, [run(), newer, run({ runId: "bad", completedAt: "2026-11-15T00:00:00Z", state: "failed" })]), newer);
});
test("a proposal must quote the other bot and carry a check", () => {
  const p = { peerQuote: "wrote this sentence", proposal: "x".repeat(80), acceptanceCheck: "one testable sentence" };
  const ok = (o: object) => checkProposal(JSON.stringify({ ...p, ...o }), run());
  assert.match(artifactText(g, run(), ok({})), /wrote this sentence/);
  assert.throws(() => ok({ peerQuote: "never written anywhere" }), /quote/);
  assert.throws(() => ok({ proposal: "short" }), /no proposal/);
  assert.throws(() => ok({ acceptanceCheck: "" }), /acceptance check/);
});
