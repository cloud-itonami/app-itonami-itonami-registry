/**
 * Builds or checks catalogs/bot-records.json (model: ontology/bot-record.mts).
 *
 *   node scripts/bot-records.mts --check
 *   node scripts/bot-records.mts --goals FILE --runs DIR --dots DIR --timers FILE --sources FILE --observed-at ISO
 *
 * --goals   JSON list of the carried-over goals (issue, profile, goal, circle, role, …)
 * --runs    run store of the retired Circle Goal controller (runs/<id>/{result,receipt}.json)
 * --dots    directory with the itonami `*-dots-receipt.json` files
 * --timers  `systemctl --user list-timers --all --output=json` of the host that runs the dots; the
 *           collectors (atsume) and reporters (tayori, toko) without a timer run by hand on purpose
 * --sources {observedAt, repositories: {"owner/repo@commit": "readable" | "private" | "gone" | "without the pinned commit"}} as the GitHub API answered
 *
 * An artifact counts only when the CID recomputed from its text equals the recorded one.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import {
  BOT_RECORDS_SCHEMA, DIMENSIONS, fromManifest, lastRun, score, sourceFiles, summarize, validateBotRecords, withdrawnRecord, WITHDRAWN,
  type BotRecord, type BotRecords, type Dimension, type GoalRecord, type Measurement, type PinnedManifest, type Reach,
} from "../ontology/bot-record.mts";

const ROOT = join(import.meta.dirname, "..");
const OUT = join(ROOT, "catalogs/bot-records.json");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));

function rawCid(text: string): string {
  const bytes = Buffer.concat([Buffer.from([1, 0x55, 0x12, 0x20]), createHash("sha256").update(text).digest()]);
  const alphabet = "abcdefghijklmnopqrstuvwxyz234567";
  let out = "b", bits = 0, value = 0;
  for (const b of bytes) {
    value = (value << 8) | b; bits += 8;
    while (bits >= 5) { bits -= 5; out += alphabet[(value >> bits) & 31]; value &= (1 << bits) - 1; }
  }
  return bits > 0 ? out + alphabet[(value << (5 - bits)) & 31] : out;
}

interface Run { id: string; botId: string; at: string; artifactCid: string; peerInputCids: string[]; inputTokens: number; outputTokens: number }
interface CarriedGoal { issue: string; profile: string; goal: string; goalKey: string; circle: string; role: string; cron: string; profileRevision: string }

function loadRuns(dir: string): Run[] {
  return readdirSync(dir).flatMap((id) => {
    const [result, receipt] = ["result.json", "receipt.json"].map((f) => join(dir, id, f));
    if (!existsSync(result!) || !existsSync(receipt!)) return [];
    const r = read(result!), c = read(receipt!);
    if (c.state !== "completed" || c.storeReadback !== true || c.artifactCid !== r.artifactCid) return [];
    if (rawCid(r.text) !== r.artifactCid) throw new Error(`artifact bytes do not match their CID: run ${id}`);
    const usage = c.usage.models[0];
    return [{
      id, botId: c.botId, at: c.completedAt, artifactCid: c.artifactCid,
      peerInputCids: c.peerInputs.map((p: { cid: string | null }) => p.cid).filter(Boolean),
      inputTokens: usage.inputTokens, outputTokens: usage.outputTokens,
    }];
  }).sort((a, b) => (a.at < b.at ? -1 : 1));
}

const UNIT = "source-bound tool-free proposal saved in Agent-owned AwaiFS/Kotobase, with peer input CIDs and actual usage recorded";

function goalRecord(g: CarriedGoal, runs: readonly Run[]): GoalRecord {
  const meets = runs.filter((r) => r.peerInputCids.length > 0 && r.inputTokens > 0 && r.outputTokens > 0);
  const best = meets.at(-1) ?? runs.at(-1);
  return {
    goal: g.goal, goalKey: g.goalKey, circle: g.circle, role: g.role, acceptanceUnit: UNIT,
    sourceSchedule: g.cron, profileRevision: g.profileRevision, issue: g.issue,
    unit: {
      status: meets.length > 0 ? "reached" : best ? "no-peer-input" : "no-run",
      completedRuns: runs.length,
      ...(best ? { first: runs[0]!.at, last: runs.at(-1)!.at, run: { id: best.id, at: best.at, artifactCid: best.artifactCid, peerInputCids: best.peerInputCids, inputTokens: best.inputTokens, outputTokens: best.outputTokens } } : {}),
    },
    businessGoal: "unmeasured",
  };
}

function record(id: string, kind: BotRecord["kind"], source: string, dims: Record<Dimension, Measurement>, goal?: GoalRecord): BotRecord {
  const dimensions = Object.fromEntries(DIMENSIONS.map((d) => [d, dims[d]])) as Record<Dimension, Measurement>;
  return { id, kind, source, dimensions, ...score(dimensions), ...(goal ? { goal } : {}) };
}

const unmeasured = (detail: string): Measurement => ({ status: "unmeasured", detail });
const RETIRED_CONTROLLER = "https://linear.app/kotobalabs/issue/JUN-1525";

function build(manifests: readonly PinnedManifest[], opt: Record<"goals" | "runs" | "dots" | "timers" | "sources" | "observed-at", string>): BotRecords {
  const observedAt = opt["observed-at"];
  const runs = loadRuns(opt.runs);
  const sources: { observedAt: string; repositories: Record<string, Reach> } = read(opt.sources);
  const runsOf = (profile: string) => runs.filter((r) => r.botId === profile);
  const goals = new Map((read(opt.goals) as CarriedGoal[]).map((g) => [g.profile.replace(/^profile:/, ""), g]));
  const runMeasure = (id: string) => { const r = runsOf(`profile:${id}`).at(-1); return lastRun(r?.at, observedAt, r?.artifactCid ?? ""); };
  const records: BotRecord[] = manifests.map((m) => {
    const goal = goals.get(m.id);
    return record(m.id, "registry-profile", `profiles/${m.id}`, {
      ...fromManifest(m),
      sourceFiles: sourceFiles(m, sources.repositories[`${m.profile.repository}@${m.profile.commit}`]),
      scheduler: goal
        ? { status: "fail", detail: "its controller is retired and the bot host has no timer for it", evidence: RETIRED_CONTROLLER }
        : unmeasured("publication enables no schedule; no host read"),
      lastRun: runMeasure(m.id),
      evaluation: unmeasured("no evaluation result read"),
      boundApp: unmeasured("no app binding declared"),
      disclosure: unmeasured("no public account known"),
    }, goal && goalRecord(goal, runsOf(goal.profile)));
  });
  for (const [id, goal] of goals) {
    if (manifests.some((m) => m.id === id)) continue;
    const na: Measurement = { status: "not-applicable", detail: "profile retired with its archived repository (AWAI-3561)" };
    records.push(record(id, "retired-profile", "https://linear.app/kotobalabs/issue/AWAI-3561",
      { typedProfile: na, sourceFiles: na, authority: na, scheduler: na, lastRun: runMeasure(id), evaluation: na, boundApp: na, disclosure: na },
      goalRecord(goal, runsOf(goal.profile))));
  }
  records.push(...Object.keys(WITHDRAWN).map(withdrawnRecord));
  const active = new Set((read(opt.timers) as { activates: string }[]).map((t) => t.activates.replace(/\.service$/, "")));
  for (const file of readdirSync(opt.dots, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith("-dots-receipt.json")).sort()) {
    const doc = read(join(opt.dots, file));
    for (const dot of doc.dots) {
      const [, family, role] = /^dot-(.+)-([^-]+)$/.exec(dot.dotId)!;
      const unit = `itonami-${family}-dot@${role}`;
      const runEvidence = dot.lastRun?.provenanceCid ?? dot.lastRunId;
      records.push(record(dot.dotId, "manimani-dot", "https://github.com/cloud-itonami/itonami", {
        typedProfile: { status: "pass", detail: `typed dot in ${doc.schema}`, evidence: "https://github.com/cloud-itonami/itonami" },
        sourceFiles: { status: "not-applicable", detail: "its code is part of the itonami app" },
        authority: unmeasured("the receipt does not state the dot's authority"),
        scheduler: active.has(unit)
          ? { status: "pass", detail: `timer active: ${unit}`, evidence: `systemctl --user list-timers (${observedAt})` }
          : !["atsume", "tayori", "toko"].includes(role!) ? { status: "fail", detail: "its timer is missing", evidence: `systemctl --user list-timers (${observedAt})` }
          : { status: "not-applicable", detail: "has no timer by design: runs by hand" },
        lastRun: dot.lastRunJotai === "seijo" ? lastRun(dot.lastRunAt, observedAt, runEvidence)
          : dot.lastRunJotai === "shippai" ? { status: "fail", detail: `last run failed ${dot.lastRunAt}`, evidence: runEvidence }
          : unmeasured("the receipt records no run"),
        evaluation: unmeasured("no evaluation result read"),
        boundApp: doc.dappId
          ? { status: "pass", detail: doc.dappId, evidence: "https://github.com/cloud-itonami/itonami" }
          : unmeasured("the receipt names no app"),
        disclosure: unmeasured("no public account known"),
      }));
    }
  }
  // Purposes come from scripts/bot-purpose.mts; run it after this when a pin changed.
  const purposes = new Map((read(OUT) as BotRecords).records.map((r) => [r.id, r.purpose]));
  for (const [i, r] of records.entries()) { const purpose = purposes.get(r.id); if (purpose) records[i] = { ...r, purpose }; }
  records.sort((a, b) => (a.id < b.id ? -1 : 1));
  return {
    schemaVersion: BOT_RECORDS_SCHEMA, observedAt,
    note: `Measured state per bot; grants no authority and starts nothing. Source repositories read at ${sources.observedAt}. Model and rules: ontology/bot-record.mts. How goals are tracked: docs/adr/0021-bot-records.md.`,
    decision: "docs/evidence/awai-4687-bot-goal-tracking-decision.json", summary: summarize(records), records,
  };
}

const { values } = parseArgs({ options: {
  check: { type: "boolean" }, goals: { type: "string" }, runs: { type: "string" }, dots: { type: "string" },
  timers: { type: "string" }, sources: { type: "string" }, "observed-at": { type: "string" },
} });
const manifests: PinnedManifest[] = readdirSync(join(ROOT, "profiles")).sort()
  .filter((id) => existsSync(join(ROOT, "profiles", id, "manifest.json"))).map((id) => ({ ...read(join(ROOT, "profiles", id, "manifest.json")), generatedRun: existsSync(join(ROOT, "profiles", id, "run")) }));
if (!values.check) {
  for (const k of ["goals", "runs", "dots", "timers", "sources", "observed-at"] as const) if (!values[k]) throw new Error(`--${k} is required`);
  writeFileSync(OUT, JSON.stringify(build(manifests, values as never), null, 1) + "\n");
}
const doc: BotRecords = read(OUT);
validateBotRecords(doc, manifests);
console.log(JSON.stringify({ observedAt: doc.observedAt, bots: doc.summary.bots, purposes: doc.summary.purposes, goals: doc.summary.goals }));
