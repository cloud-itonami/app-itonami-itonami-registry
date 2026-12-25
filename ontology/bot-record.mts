/**
 * Canonical model of catalogs/bot-records.json (codex:AWAI-4687, AWAI-2864): one record per bot,
 * answering "how mature is this bot" from evidence, and holding its goal.
 *
 * It extends the registry, it is not a second catalogue: `registry-profile` records are keyed by
 * the entries in profiles/, `manimani-dot` records by the dots the itonami app runs, and
 * `retired-profile` records keep the goal of a profile the registry has removed.
 *
 * Honesty rules (as app-maturity.mts and pillar-gap.mts in network-awai/network-awai-apex):
 *   - a dimension nobody measured is "unmeasured"; it lowers the coverage and is never 0 or "pass";
 *   - pass, partial and fail carry evidence;
 *   - every dimension counts the same: there are no weights to choose;
 *   - a saved proposal is a proposal: `businessGoal` stays "unmeasured" until its outcome is measured.
 *
 * Records describe software. They grant no authority, start nothing and lift no hold (Data != Authority).
 */
import { PURPOSES, REASONS, type Purpose, type PurposeRecord } from "./bot-purpose.mts";

export const BOT_RECORDS_SCHEMA = "itonami.bot-records.v1" as const;
export const DIMENSIONS = [
  "typedProfile", "sourceFiles", "authority", "scheduler", "lastRun", "evaluation", "boundApp", "disclosure",
] as const;
export type Dimension = (typeof DIMENSIONS)[number];
export const STATUSES = ["pass", "partial", "fail", "unmeasured", "not-applicable"] as const;
export type Status = (typeof STATUSES)[number];
/**
 * Profiles taken out of the registry because their files are not for readers. The reason stays public, the files do
 * not: each has one `retired-profile` record and no entry in profiles/, so it is not counted as registered.
 */
export const WITHDRAWN: Readonly<Record<string, { readonly reason: string; readonly decision: string }>> = {
  "zap-scanner": {
    reason: "withdrawn: its pinned files hold personal data and names of internal credential stores, and its source repository is private",
    decision: "docs/evidence/awai-4687-zap-scanner-files-decision.json",
  },
};
export const KINDS = ["registry-profile", "retired-profile", "manimani-dot"] as const;
export type Kind = (typeof KINDS)[number];
/** A run counts as current when it is at most this old at the time of observation. */
export const FRESH_DAYS = 7;

export interface Measurement {
  readonly status: Status;
  /** Short machine-readable reason. */
  readonly detail: string;
  /** Public URL, content id or repository path the status was read from. */
  readonly evidence?: string;
}

export interface GoalRecord {
  readonly goal: string;
  readonly goalKey: string;
  readonly circle: string;
  readonly role: string;
  readonly acceptanceUnit: string;
  readonly sourceSchedule: string;
  readonly profileRevision: string;
  /** The Linear issue the goal was carried over from. */
  readonly issue: string;
  readonly unit: {
    /** `reached`: at least one run has the artifact, peer input CIDs and actual usage. */
    readonly status: "reached" | "no-peer-input" | "no-run";
    readonly completedRuns: number;
    readonly first?: string;
    readonly last?: string;
    /** The latest run that meets the unit, or the latest run when none does. */
    readonly run?: { readonly id: string; readonly at: string; readonly artifactCid: string; readonly peerInputCids: readonly string[]; readonly inputTokens: number; readonly outputTokens: number };
  };
  readonly businessGoal: "unmeasured";
}

export interface BotRecord {
  readonly id: string;
  readonly kind: Kind;
  readonly source: string;
  /** What the profile is for (ADR 0022); registered profiles have one, and dots that are switched off. */
  readonly purpose?: PurposeRecord;
  readonly dimensions: Readonly<Record<Dimension, Measurement>>;
  readonly score: number | "unmeasured";
  readonly coveragePct: number;
  readonly goal?: GoalRecord;
}

export interface BotRecords {
  readonly schemaVersion: typeof BOT_RECORDS_SCHEMA;
  readonly observedAt: string;
  readonly note: string;
  readonly decision: string;
  readonly summary: Summary;
  readonly records: readonly BotRecord[];
}

export interface Summary {
  readonly bots: Readonly<Record<Kind, number>>;
  readonly byDimension: Readonly<Record<Exclude<Kind, "retired-profile">, Readonly<Record<Dimension, Readonly<Record<Status, number>>>>>>;
  /** `run` is the denominator of "every registered bot that should run". */
  readonly purposes: Readonly<Record<Purpose, number>>;
  readonly goals: { readonly total: number; readonly unitReached: number; readonly noPeerInput: number; readonly noRun: number; readonly businessGoalMeasured: 0 };
}

const VALUE: Partial<Record<Status, number>> = { pass: 1, partial: 0.5, fail: 0 };

export function score(d: Readonly<Record<Dimension, Measurement>>): { score: number | "unmeasured"; coveragePct: number } {
  const applicable = DIMENSIONS.filter((k) => d[k].status !== "not-applicable");
  const measured = applicable.filter((k) => d[k].status !== "unmeasured");
  const sum = measured.reduce((a, k) => a + VALUE[d[k].status]!, 0);
  return {
    score: measured.length === 0 ? "unmeasured" : Math.floor((100 * sum) / measured.length),
    coveragePct: applicable.length === 0 ? 0 : Math.floor((100 * measured.length) / applicable.length),
  };
}

export interface PinnedManifest { readonly id: string; /** The entry has a generated run/ folder (ADR 0022). */ readonly generatedRun?: boolean; /** profiles/<id>/role/ of a profile that does not run (ADR 0025): its files, and the facts its source lacks. */ readonly role?: { readonly files: readonly string[]; readonly missing: readonly string[] }; readonly profile: { readonly repository: string; readonly commit: string; readonly storage?: "registry"; readonly files: readonly { readonly path: string }[] } }

/** What the registry itself can prove about a profile, from its pinned file list. */
export function fromManifest(m: PinnedManifest): Pick<Record<Dimension, Measurement>, "typedProfile" | "authority"> {
  const files = new Set(m.profile.files.map((f) => f.path));
  const evidence = `profiles/${m.id}/manifest.json`;
  if (m.generatedRun) return {
    typedProfile: files.has("itonami.edn") ? { status: "pass", detail: "itonami.edn pinned", evidence } : { status: "pass", detail: "itonami.edn generated from the pinned files", evidence: `profiles/${m.id}/run/itonami.edn` },
    authority: { status: "pass", detail: "role authority generated, each right quoted from the source", evidence: `profiles/${m.id}/run/yakuwari.edn` },
  };
  const written = (f: string) => m.role?.files.includes(f) ?? false;
  const lacking = m.role?.missing.length ? `; ${m.role.missing.join(" and ")}` : "";
  return {
    typedProfile: files.has("itonami.edn")
      ? { status: "pass", detail: "itonami.edn pinned", evidence }
      : written("itonami.edn") ? { status: "pass", detail: "itonami.edn generated from the pinned files, starts nothing", evidence: `profiles/${m.id}/role/itonami.edn` }
      : { status: "partial", detail: `hermes layout only, no itonami.edn${lacking}`, evidence },
    authority: files.has("yakuwari.edn")
      ? { status: "pass", detail: "role authority in yakuwari.edn", evidence }
      : written("yakuwari.edn") ? { status: "pass", detail: "everything blocked, limits quoted from the source", evidence: `profiles/${m.id}/role/yakuwari.edn` }
      : { status: "partial", detail: `registry default blocked, no yakuwari.edn${lacking}`, evidence: `profiles/${m.id}/itonami.json` },
  };
}

export type Reach = "readable" | "private" | "gone" | "without the pinned commit";

/** Can a reader still get the pinned files: from the registry's own copy (ADR 0016) or from the public source repository? */
export function sourceFiles(m: PinnedManifest, reach: Reach | undefined): Measurement {
  if (m.profile.storage === "registry") return { status: "pass", detail: "kept in the registry, digests checked by validate.py", evidence: `profiles/${m.id}/substance` };
  const evidence = `https://github.com/${m.profile.repository}`;
  if (reach === undefined) return { status: "unmeasured", detail: "source repository not read" };
  return reach === "readable"
    ? { status: "pass", detail: "pinned commit readable in the public source repository", evidence }
    : { status: "fail", detail: `source repository ${reach}, and the registry holds no copy`, evidence };
}

/** The record of a profile that was withdrawn: nothing about it is measured, and the reason is on every line. */
export function withdrawnRecord(id: string): BotRecord {
  const { reason, decision } = WITHDRAWN[id]!;
  const dimensions = Object.fromEntries(DIMENSIONS.map((d) => [d, { status: "not-applicable", detail: reason }])) as Record<Dimension, Measurement>;
  return { id, kind: "retired-profile", source: decision, dimensions, ...score(dimensions) };
}

export function lastRun(at: string | undefined, observedAt: string, evidence: string): Measurement {
  if (!at) return { status: "unmeasured", detail: "no receipt read" };
  const days = (Date.parse(observedAt) - Date.parse(at)) / 86_400_000;
  return days <= FRESH_DAYS
    ? { status: "pass", detail: `completed ${at}`, evidence }
    : { status: "partial", detail: `last completed ${at}, older than ${FRESH_DAYS} days`, evidence };
}

export function summarize(records: readonly BotRecord[]): Summary {
  const goals = records.flatMap((r) => (r.goal ? [r.goal.unit.status] : []));
  const count = (kind: Kind) => Object.fromEntries(DIMENSIONS.map((d) => [d, Object.fromEntries(STATUSES.map((s) =>
    [s, records.filter((r) => r.kind === kind && r.dimensions[d].status === s).length]))])) as Record<Dimension, Record<Status, number>>;
  return {
    bots: Object.fromEntries(KINDS.map((k) => [k, records.filter((r) => r.kind === k).length])) as Record<Kind, number>,
    byDimension: { "registry-profile": count("registry-profile"), "manimani-dot": count("manimani-dot") },
    purposes: Object.fromEntries(PURPOSES.map((p) => [p, records.filter((r) => r.kind === "registry-profile" && r.purpose?.kind === p).length])) as Record<Purpose, number>,
    goals: {
      total: goals.length, unitReached: goals.filter((g) => g === "reached").length,
      noPeerInput: goals.filter((g) => g === "no-peer-input").length, noRun: goals.filter((g) => g === "no-run").length,
      businessGoalMeasured: 0,
    },
  };
}

const CID = /^baf[a-z2-7]{50,}$/;
const PRIVATE = [/\/(Users|home)\//, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, /\b(127|10)\.\d+\.\d+\.\d+\b/, /\b192\.168\./, /-----BEGIN /];

/** Throws on the first violation. `manifests` are the registry's own profile entries. */
export function validateBotRecords(doc: BotRecords, manifests: readonly PinnedManifest[]): void {
  const fail = (m: string): never => { throw new Error(m); };
  if (doc.schemaVersion !== BOT_RECORDS_SCHEMA) fail("schemaVersion");
  const byId = new Map<string, BotRecord>();
  for (const r of doc.records) {
    if (byId.has(r.id)) fail(`duplicate record ${r.id}`);
    byId.set(r.id, r);
    if (!KINDS.includes(r.kind)) fail(`${r.id}: kind`);
    if (Object.keys(r.dimensions).join() !== DIMENSIONS.join()) fail(`${r.id}: dimensions`);
    for (const d of DIMENSIONS) {
      const m = r.dimensions[d];
      if (!STATUSES.includes(m.status) || !m.detail) fail(`${r.id}.${d}: status or detail`);
      if (m.status in VALUE && !m.evidence) fail(`${r.id}.${d}: ${m.status} without evidence`);
    }
    // A dot has a purpose only when its timer is switched off for good; it can never say that it runs.
    const switchedOff = r.id.startsWith("dot-") && r.purpose !== undefined && r.purpose.kind !== "run" && r.dimensions.scheduler.status === "not-applicable";
    if ((r.kind === "registry-profile" || switchedOff) !== (r.purpose !== undefined)) fail(`${r.id}: purpose`);
    if (r.purpose && !(PURPOSES.includes(r.purpose.kind) && r.purpose.reason in REASONS && r.purpose.evidence && (r.purpose.kind === "merged") === (r.purpose.into !== undefined))) fail(`${r.id}: purpose without its reason`);
    const s = score(r.dimensions);
    if (s.score !== r.score || s.coveragePct !== r.coveragePct) fail(`${r.id}: score is not derived from its dimensions`);
    if (r.goal) {
      const { unit } = r.goal;
      if ((r.goal.businessGoal as string) !== "unmeasured") fail(`${r.id}: a proposal does not reach the business goal`);
      if ((unit.status === "no-run") !== (unit.run === undefined)) fail(`${r.id}: unit without its run`);
      if (unit.run && !CID.test(unit.run.artifactCid)) fail(`${r.id}: artifact cid`);
      if (unit.status === "reached" && !(unit.run!.peerInputCids.length > 0 && unit.run!.peerInputCids.every((c) => CID.test(c))
        && unit.run!.inputTokens > 0 && unit.run!.outputTokens > 0)) fail(`${r.id}: unit reached without peer inputs or usage`);
    }
    for (const p of PRIVATE) if (p.test(JSON.stringify(r))) fail(`${r.id}: private data (${p.source})`);
  }
  for (const m of manifests) {
    const r = byId.get(m.id);
    if (r?.kind !== "registry-profile") return fail(`registry profile without a record: ${m.id}`);
    const own = fromManifest(m);
    for (const d of ["typedProfile", "authority"] as const) {
      if (r.dimensions[d].status !== own[d].status) fail(`${m.id}.${d}: record says ${r.dimensions[d].status}, the manifest ${own[d].status}`);
    }
    if ((m.profile.storage === "registry") !== r.dimensions.sourceFiles.detail.startsWith("kept in the registry")) fail(`${m.id}.sourceFiles: record and manifest disagree on the kept copy`);
  }
  const known = new Set(manifests.map((m) => m.id));
  for (const r of doc.records) {
    if (r.kind === "registry-profile" && !known.has(r.id)) fail(`record of a profile the registry does not hold: ${r.id}`);
    if (r.kind === "retired-profile" && known.has(r.id)) fail(`retired record of a registered profile: ${r.id}`);
  }
  for (const id of Object.keys(WITHDRAWN)) {
    if (known.has(id)) fail(`withdrawn profile is registered again: ${id}`);
    if (JSON.stringify(byId.get(id)) !== JSON.stringify(withdrawnRecord(id))) fail(`withdrawn profile without its record: ${id}`);
  }
  if (JSON.stringify(summarize(doc.records)) !== JSON.stringify(doc.summary)) fail("summary is not derived from the records");
}
