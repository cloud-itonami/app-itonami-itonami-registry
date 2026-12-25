import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import type { PurposeRecord } from "../ontology/bot-purpose.mts";
import { ownText, roleFile, roleFiles, type RoleManifest } from "../ontology/bot-role.mts";
import { manifests } from "../scripts/bot-purpose.mts";
import { problems } from "../scripts/bot-role.mts";

const records = () => JSON.parse(readFileSync(join(import.meta.dirname, "../catalogs/bot-records.json"), "utf8"));
const purpose: PurposeRecord = { kind: "definition-only", reason: "no-job", evidence: "cron/jobs.json: no job" };
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const role = (files: Record<string, string>) => {
  const m: RoleManifest = { id: "x-bot", profile: { checksum: "sha256-tree:0", files: Object.entries(files).map(([path, t]) => ({ path, sha256: sha(t) })) } };
  return roleFile(m, purpose, files);
};
const SOUL = "# x-bot\n\nx-bot は請求書の数を毎日\n数える担当 bot。続きの文。\n\n- main へ push しない。承認は人が行う。\n";

test("the published role files agree with the pins, the records and the kept sources", () => assert.deepEqual(problems(records()), []));
test("an edited role file, an old pin and a changed purpose are found", () => {
  const list = manifests() as never as RoleManifest[];
  const i = list.findIndex((m) => m.id === "itonami-isco-1");
  const old = list.map((m, n) => (n === i ? { ...m, profile: { ...m.profile, checksum: "sha256-tree:other" } } : m));
  assert.match(problems(records(), old as never).join("\n"), /itonami-isco-1: role files come from an older pin/);
  const doc = records();
  doc.records.find((r: { id: string }) => r.id === "itonami-isco-1").purpose.kind = "run";
  assert.match(problems(doc).join("\n"), /itonami-isco-1: role files and purpose disagree/);
});
test("both files are written from whole sentences of the source, and nothing is granted", () => {
  const r = role({ "SOUL.md": SOUL });
  assert.equal(r.objective!.quote, "x-bot は請求書の数を毎日 数える担当 bot。");
  assert.equal(r.objective!.sha256, sha(SOUL));
  const files = roleFiles(r);
  assert.deepEqual(Object.keys(files), ["role.json", "itonami.edn", "yakuwari.edn"]);
  assert.doesNotMatch(files["yakuwari.edn"]!, /:autonomous|:approval-required/);
  assert.match(files["itonami.edn"]!, /:invocation :none/);
});
test("text that every host adds is not a fact about the bot", () => {
  const soul = "<!-- itonami:world:v1 sha=1 -->\nThe agent must not push.\n<!-- /itonami:world -->\nYou are Hermes Agent, built by Nous Research. Never push.\n";
  assert.equal(ownText(soul), "");
  const r = role({ "SOUL.md": soul });
  assert.deepEqual(r.missing, ["objective", "limits"]);
  assert.deepEqual(Object.keys(roleFiles(r)), ["role.json"]);
});
test("the text of another bot does not say what this one is for", () => {
  assert.deepEqual(role({ "SOUL.md": SOUL.replaceAll("x-bot", "other-bot") }).missing, ["objective"]);
  assert.deepEqual(role({ "SOUL.md": SOUL.replaceAll("x-bot", "other-bot"), "profile.yaml": "description: 'counts the invoices of one shop'\n" }).missing, []);
});
test("a name, a list heading and private data are no objective", () => {
  for (const line of ["あなたは **x-bot** bot。", "x-bot の担当は次の 1 つだけです、よく読むこと:", "x-bot is the agent that writes to someone@example.com every day."]) assert.ok(role({ "SOUL.md": line }).missing.includes("objective"), line);
});
test("a typed file the owner pins is not written a second time", () => {
  assert.deepEqual(Object.keys(roleFiles(role({ "SOUL.md": SOUL, "itonami.edn": "{}" }))), ["role.json", "yakuwari.edn"]);
});
