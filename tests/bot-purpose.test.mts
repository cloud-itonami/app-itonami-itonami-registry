import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { OWN_SCRIPT_CONTRACTS, SAME_JOB, WATCHES, decidePurpose, runFiles, startContractErrors, watchErrors, watchStartContracts, type StartContractJob, type WatchFile } from "../ontology/bot-purpose.mts";
import { manifests, problems } from "../scripts/bot-purpose.mts";
import { validateBotRecords, type BotRecords } from "../ontology/bot-record.mts";

const ROOT = join(import.meta.dirname, "..");
const published = (): BotRecords => JSON.parse(readFileSync(join(ROOT, "catalogs/bot-records.json"), "utf8"));
const all = manifests();
const job = (over: object = {}) => ({ "cron/jobs.json": JSON.stringify({ jobs: [{ enabled: true, prompt: "GET https://example.org/feed and report", schedule: "0 1 * * *", ...over }] }) });
const reason = (files: Record<string, string>) => decidePurpose("x", files).reason;

test("every registered profile has one purpose and the published files agree with the rule", () => {
  assert.deepEqual(problems(published(), all), []);
  const p = published().summary.purposes;
  assert.equal(p.run + p.merged + p["definition-only"], all.length);
});
test("the first unmet condition decides, and it is quoted", () => {
  assert.equal(reason({ "SOUL.md": "a role" }), "no-job");
  assert.equal(reason(job({ enabled: false })), "job-off");
  assert.equal(reason(job({ prompt: "open a worktree and fix one test" })), "needs-checkout");
  assert.equal(reason(job({ prompt: "read the API_KEY and ask" })), "needs-credential");
  assert.equal(reason(job({ prompt: "publish the page" })), "publishes");
  assert.equal(reason(job({ script: "state.sh" })), "needs-old-host");
  assert.match(decidePurpose("x", job({ prompt: "open a worktree and fix one test" })).evidence, /open a worktree/);
});
test("a job with reachable inputs is never put aside in silence", () => {
  assert.throws(() => decidePurpose("x", job()), /needs a watch/);
});
test("evidence carries no home path, mail address or network address", () => {
  const e = decidePurpose("x", job({ prompt: "/Users/someone/a worktree a@b.org http://100.1.2.3:80/" })).evidence;
  assert.doesNotMatch(e, /someone|a@b|100\.1/);
});
test("a right or a source that no pinned file names is refused", () => {
  const w = WATCHES.samu!;
  assert.match(watchErrors("samu", w, job()).join("\n"), /no pinned file names the right read_public_source[\s\S]*no pinned file names/);
});
test("a peer that the source does not name is refused", () => {
  const w = WATCHES["public-bots-registrar"]!;
  const files = { "SOUL.md": Object.values(w.rights).concat(w.start.source, w.peer!.named, ...w.reads.map((r) => r.named)).join("\n") };
  assert.deepEqual(watchErrors("public-bots-registrar", w, files), []);
  assert.match(watchErrors("public-bots-registrar", { ...w, peer: { ...w.peer!, botId: "samu" } }, files).join(), /does not name another bot/);
  assert.match(watchErrors("public-bots-registrar", { ...w, peer: { ...w.peer!, named: "awai-arb says so" } }, files).join(), /no pinned file names the peer/);
});
test("a dot that is switched off says why", () => {
  const doc = published() as any;
  delete doc.records.find((r: any) => r.id === "dot-honne-shushu").purpose;
  assert.match(problems(doc, all).join("\n"), /dot-honne-shushu: the record does not say why/);
});
test("a profile is merged only into a bot that runs", () => {
  const doc = published() as any;
  const [id, [into]] = Object.entries(SAME_JOB).find(([, [t]]) => t in WATCHES)!;
  doc.records.find((r: any) => r.id === into).purpose.kind = "definition-only";
  assert.match(problems(doc, all).join("\n"), new RegExp(`${id}: merged into ${into}, which does not run`));
});
test("a new pin makes the generated files stale", () => {
  const moved = all.map((m) => (m.id === "samu" ? { ...m, profile: { ...m.profile, checksum: "sha256-tree:0" } } : m));
  assert.match(problems(published(), moved).join("\n"), /samu: run files come from an older pin/);
});
test("run files grant two rights, a third only for a named peer, and block the rest", () => {
  for (const id of Object.keys(WATCHES)) {
    const files = runFiles(JSON.parse(readFileSync(join(ROOT, "profiles", id, "run/watch.json"), "utf8")) as WatchFile);
    assert.equal(files["yakuwari.edn"]!.match(/:decision :autonomous/g)!.length, WATCHES[id]!.peer ? 3 : 2, id);
    for (const c of ["publish", "send_message", "spend_or_trade", "use_credential", "use_paid_inference", "external_write"]) assert.ok(files["yakuwari.edn"]!.includes(`{:capability :${c} :decision :blocked}`), `${id} ${c}`);
  }
});
test("a record without a purpose is refused", () => {
  const doc = published() as any;
  delete doc.records.find((r: any) => r.id === "samu").purpose;
  assert.throws(() => validateBotRecords(doc, all), /samu: purpose/);
});
test("all 19 runnable profiles satisfy the start contract and watch itonami.edn declares owner, stop, budget", () => {
  for (const id of Object.keys(WATCHES)) {
    const w = JSON.parse(readFileSync(join(ROOT, "profiles", id, "run/watch.json"), "utf8")) as WatchFile;
    const files = runFiles(w);
    const ie = readFileSync(join(ROOT, "profiles", id, "run/itonami.edn"), "utf8");
    const ye = readFileSync(join(ROOT, "profiles", id, "run/yakuwari.edn"), "utf8");
    assert.equal(ie, files["itonami.edn"], id);
    assert.match(ie, /:profile\/owner "itonami-bot-runtime"/, id);
    assert.match(ie, /:stop \{:timeout-sec 300 :max-consecutive-failures 3\}/, id);
    assert.match(ie, /:budget \{:runs-per-day \d+ :tokens-per-run 6000 :tokens-per-day \d+\}/, id);
    if (WATCHES[id]!.peer) assert.match(ie, /:peer-job \{:job-id "goal" :bot-id "awai-arb" :peer-job-id "watch"/, id);
    assert.deepEqual(startContractErrors(id, watchStartContracts(w), ye), [], id);
  }
  const gic = all.find((m) => m.id === "global-infra-capacity")!;
  const gicYe = readFileSync(join(ROOT, "profiles/global-infra-capacity/substance/yakuwari.edn"), "utf8");
  const gicCron = readFileSync(join(ROOT, "profiles/global-infra-capacity/substance/cron/jobs.json"), "utf8");
  assert.deepEqual(
    startContractErrors("global-infra-capacity", OWN_SCRIPT_CONTRACTS["global-infra-capacity"]!, gicYe, gic.profile.files.map((f) => f.path), gicCron),
    [],
  );
  assert.equal(Object.keys(WATCHES).length + Object.keys(OWN_SCRIPT_CONTRACTS).length, 19);
});
test("startContractErrors rejects missing owner, bad schedule, excessive timeout, nonzero script budget, missing or forbidden capabilities", () => {
  const base: StartContractJob = {
    jobId: "watch",
    owner: "itonami-bot-runtime",
    kind: "public-watch",
    needs: ["read_public_source", "save_finding"],
    start: { source: "0 1 * * *", onCalendar: "*-*-* 01:00:00 Asia/Tokyo", everyHours: 24 },
    stop: { timeoutSec: 300, maxConsecutiveFailures: 3 },
    budget: { runsPerDay: 7, tokensPerRun: 6000, tokensPerDay: 42000 },
  };
  const okYak = "[{:capability :read_public_source :decision :autonomous}\n {:capability :save_finding :decision :autonomous}\n {:capability :publish :decision :blocked}]";
  assert.deepEqual(startContractErrors("x", [base], okYak), []);
  assert.match(startContractErrors("x", [{ ...base, owner: "" }], okYak).join("\n"), /owner is missing/);
  assert.match(startContractErrors("x", [{ ...base, start: { ...base.start, onCalendar: "daily" } }], okYak).join("\n"), /invalid start\.onCalendar/);
  assert.match(startContractErrors("x", [{ ...base, start: { ...base.start, everyHours: 0 } }], okYak).join("\n"), /everyHours must be > 0/);
  assert.match(startContractErrors("x", [{ ...base, stop: { ...base.stop, timeoutSec: 1801 } }], okYak).join("\n"), /timeoutSec must be integer 1\.\.1800/);
  assert.match(startContractErrors("x", [{ ...base, kind: "profile-script", script: "scripts/a.py", budget: { runsPerDay: 7, tokensPerRun: 100, tokensPerDay: 100 } }], okYak).join("\n"), /0 token budget/);
  assert.match(startContractErrors("x", [base], "[{:capability :read_public_source :decision :autonomous}]").join("\n"), /save_finding is not :autonomous/);
  assert.match(startContractErrors("x", [base], "[{:capability :read_public_source :decision :autonomous}\n {:capability :save_finding :decision :autonomous}\n {:capability :publish :decision :autonomous}]").join("\n"), /forbidden capability publish is :autonomous/);
});
