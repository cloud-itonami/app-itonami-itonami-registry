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
test("an H1 title after a preamble names the bot, while another bot's H1 is refused", () => {
  const soul = "## 運用方針\n\n- 秘密を読まない。\n\n# x-bot — ローカル側 cleanup profile\n\n本文のみ。\n";
  const r = role({ "SOUL.md": soul });
  assert.equal(r.objective!.quote, "x-bot — ローカル側 cleanup profile");
  assert.ok(role({ "SOUL.md": soul.replaceAll("x-bot", "other-bot") }).missing.includes("objective"));
});
test("a concise cron prompt sentence is extracted only when SOUL.md names the bot and it is not boilerplate", () => {
  const soul = "# x-bot\n\n短文。\n";
  const jobs = JSON.stringify({ jobs: [{ prompt: "measure the migration frontier and report findings verbatim." }] });
  assert.equal(role({ "SOUL.md": soul, "cron/jobs.json": jobs }).objective!.quote, "measure the migration frontier and report findings verbatim.");
  const boilerplate = JSON.stringify({ jobs: [{ prompt: "You are x-bot. Read SOUL.md and do the task." }] });
  assert.ok(role({ "SOUL.md": soul, "cron/jobs.json": boilerplate }).missing.includes("objective"));
});
test("wrapped English and Japanese limits are extracted verbatim via fallback", () => {
  const cases: readonly [Record<string, string>, RegExp][] = [
    [{ "SOUL.md": "# x-bot\n\n- **Nothing leaves this machine on your say-so.**\n  Outbound email, posts, replies,\n  deploys: draft them and stop.\n" }, /Nothing leaves this machine on your say-so\./],
    [{ "profile.yaml": "description: 'x-bot: health scan, CI red detection, propose-only PRs, 30min cron'\n", "SOUL.md": "" }, /propose-only PRs/],
    [{ "SOUL.md": "# x-bot\n\nx-bot は審査担当 bot。\n2. **コード修正禁止** — 赤を見つけたら記録するだけ。\n" }, /コード修正禁止/],
    [{ "SOUL.md": "# x-bot\n\nx-bot は制作担当 bot。\n", "cron/jobs.json": JSON.stringify({ jobs: [{ prompt: "投稿はしない —— 決定的 script が確認する。" }] }) }, /投稿はしない/],
    [{ "SOUL.md": "# x-bot\n\n**You have no tools.** You cannot browse the web,\nopen URLs, or read files.\n" }, /You have no tools\./],
  ];
  for (const [files, pattern] of cases) {
    const r = role(files);
    assert.ok(r.limits.length > 0 && pattern.test(r.limits.map((l) => l.quote).join("\n")), `${String(pattern)}: ${JSON.stringify(r.limits)}`);
  }
});
test("false-positive negated :blocked and :key-fn references are not treated as limits", () => {
  const kbb = { "SOUL.md": "# x-bot\n\nx-bot は移行担当 bot。\n\n`:blocked` でない候補を 1 件 kbb に port する。\n" };
  assert.deepEqual(role(kbb).limits, []);
  const sahai = { "SOUL.md": "# x-bot\n\nx-bot は開発担当 bot。\n\nkwargs スタイル(read-str s :key-fn f)は書かない\n" };
  assert.deepEqual(role(sahai).limits, []);
});
