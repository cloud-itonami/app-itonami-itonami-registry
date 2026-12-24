import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { markersOf, problemsOf, roleOf, type Catalog, type Files } from "../ontology/repository-role.mts";
import { build, print, type Node } from "../scripts/repository-roles.mts";

const text = readFileSync(join(import.meta.dirname, "../catalogs/repository-roles.json"), "utf8");
const published = (): Catalog => JSON.parse(text);
const role = (files: Partial<Files>, over: object = {}) => {
  const { role, term, rule } = roleOf({ archived: false, fork: false, markers: markersOf({ root: [], tauri: null, botProfiles: null, ...files }), ...over });
  return [role, term, rule];
};
const TAURI = "src-tauri/tauri.conf.json";

test("the published catalogue follows its own rules", () => {
  assert.deepEqual(problemsOf(published()), []);
  assert.equal(print(published()), text);
});
test("a bot profile makes an app an Itonami dapp, a Tauri app without one is an Awai app", () => {
  assert.deepEqual(role({ tauri: TAURI, botProfiles: "hermes/profiles" }), ["itonami-dapp", "itonami-dapp", "app-with-bot"]);
  assert.deepEqual(role({ tauri: TAURI, root: ["blueprint.edn"] }), ["awai-app", "awai-app", "tauri-without-bot"]);
  assert.deepEqual(role({ root: ["kotoba.app.edn"] }), ["web-app", "neither", "web-app"]);
  assert.deepEqual(role({ botProfiles: "profiles" }), ["bot", "neither", "bot-only"]);
});
test("archive and fork come before what the files say", () => {
  assert.equal(role({ tauri: TAURI }, { archived: true })[0], "archive");
  assert.equal(role({ tauri: TAURI }, { fork: true })[0], "upstream-copy");
});
test("a folder name alone is no evidence, and nothing recognised stays unresolved", () => {
  assert.equal(role({ root: ["README.md", "LICENSE"] })[0], "unresolved");
  assert.equal(role({ root: ["src"] })[0], "unresolved");
  assert.equal(role({ root: ["src", "deps.edn"] })[0], "library");
  assert.equal(role({ root: ["lex"] })[0], "unresolved");
});
test("gaps, duplicates, changed roles, wrong counts and vanished repositories are refused", () => {
  const good = published(), names = good.entries.map((e) => e.repository.split("/")[1]!), live = { names, privateCount: good.counts.privateOmitted };
  assert.deepEqual(problemsOf(good, live), []);
  assert.match(problemsOf(good, { ...live, names: [...names, "brand-new"] }).join(), /brand-new: missing/);
  assert.match(problemsOf(good, { ...live, names: names.slice(1) }).join(), /no longer a public repository/);
  assert.match(problemsOf(good, { ...live, privateCount: 0 }).join(), /private repositories/);
  const twice = published(); twice.entries.splice(1, 0, twice.entries[0]!);
  assert.match(problemsOf(twice).join(), /more than once/);
  const changed = published(); changed.entries.find((e) => e.role === "web-app")!.role = "itonami-dapp";
  assert.match(problemsOf(changed).join(), /the rules say web-app/);
  const silent = published(); delete silent.entries.find((e) => e.role === "unresolved")!.issue;
  assert.match(problemsOf(silent).join(), /names its issue/);
});
test("a private repository is counted and its name is not written", () => {
  const node = (name: string, visibility: string): Node => ({ name, visibility, isArchived: false, isFork: false, licenseInfo: null, defaultBranchRef: null, root: null });
  const c = build([node("open", "PUBLIC"), node("hidden-name", "PRIVATE")], "2026-12-25T00:00:00Z");
  assert.equal(c.counts.privateOmitted, 1);
  assert.doesNotMatch(print(c), /hidden-name/);
});
