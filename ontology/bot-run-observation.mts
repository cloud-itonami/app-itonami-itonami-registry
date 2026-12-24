/**
 * What was read about the registry bots that run on a timer (ADR 0024), and how a bot record follows from it.
 * The runner and its receipts belong to cloud-itonami/itonami (ontology/bot-run.mts). Only times, counts and content
 * ids are kept here: no finding, no ledger line and no log. Data != Authority.
 */
import { DIMENSIONS, lastRun, score, type BotRecord, type Dimension, type Measurement } from "./bot-record.mts";

export const RUN_OBSERVATION_SCHEMA = "itonami.bot-run-observation.v1" as const;
/** So many completed runs, started by the bot's own timer, prove that a bot works. */
export const PROVEN_RUNS = 3;

export interface JobObservation {
  readonly jobId: string;
  readonly timerActive: boolean;
  /** Completed runs that the timer started. Manual runs and retries do not count. */
  readonly timerRuns: number;
  readonly failedRuns: number;
  readonly lastCompletedAt?: string;
  /** Content id of the receipt of the last completed run. */
  readonly lastReceiptCid?: string;
  /** A start by the timer that the pause refused. */
  readonly stop?: { readonly at: string; readonly receiptCid: string };
}
export interface EvaluationObservation { readonly at: string; readonly model: string; readonly passed: number; readonly of: number; readonly evidence: string }
/** The goal of a bot in the world, not its output: the same measure before and after someone used its finding. */
export interface OutcomeObservation {
  readonly measure: string;
  readonly before: { readonly at: string; readonly value: number; readonly receiptCid: string };
  readonly change: string;
  readonly after: { readonly at: string; readonly value: number; readonly receiptCid: string };
  readonly target: number;
  /** What a reader must know before trusting the number: who made the change, how the runs started. */
  readonly note: string;
}
export interface BotRunObservation { readonly jobs: readonly JobObservation[]; readonly evaluation?: EvaluationObservation; readonly outcome?: OutcomeObservation }
export interface RunObservations {
  readonly schemaVersion: typeof RUN_OBSERVATION_SCHEMA;
  readonly observedAt: string;
  readonly runner: string;
  readonly bots: Readonly<Record<string, BotRunObservation>>;
}

const CID = /^baf[a-z2-7]{50,}$/;

export function observationErrors(o: RunObservations, records: readonly BotRecord[]): string[] {
  const e: string[] = [];
  if (o.schemaVersion !== RUN_OBSERVATION_SCHEMA || !Number.isFinite(Date.parse(o.observedAt)) || !o.runner.startsWith("https://")) e.push("schemaVersion, observedAt or runner");
  const byId = new Map(records.map((r) => [r.id, r]));
  for (const [id, b] of Object.entries(o.bots)) {
    if (byId.get(id)?.purpose?.kind !== "run") e.push(`${id}: runs, but its purpose is not "run"`);
    if (!b.jobs.length) e.push(`${id}: no job`);
    for (const j of b.jobs) {
      if ((j.lastCompletedAt === undefined) !== (j.lastReceiptCid === undefined) || (j.lastReceiptCid && !CID.test(j.lastReceiptCid))) e.push(`${id}.${j.jobId}: a completed run needs its receipt`);
      if (j.timerRuns > 0 && !j.lastCompletedAt) e.push(`${id}.${j.jobId}: runs without a last run`);
      if (j.stop && !CID.test(j.stop.receiptCid)) e.push(`${id}.${j.jobId}: a stop needs its receipt`);
    }
    const v = b.evaluation;
    if (v && !(v.of > 0 && v.passed >= 0 && v.passed <= v.of && v.evidence)) e.push(`${id}: evaluation`);
    const w = b.outcome;
    if (w && !(CID.test(w.before.receiptCid) && CID.test(w.after.receiptCid) && w.before.receiptCid !== w.after.receiptCid && w.before.at < w.after.at && w.note.length > 0 && w.change.startsWith("https://"))) e.push(`${id}: an outcome needs two receipts, the change between them and a note`);
  }
  return e;
}

export const proven = (b: BotRunObservation): boolean => b.jobs.every((j) => j.timerRuns >= PROVEN_RUNS);

/** Scheduler, last run, evaluation and disclosure of one bot, as far as the observation says anything about them. */
export function measured(id: string, b: BotRunObservation, o: Pick<RunObservations, "observedAt">): Partial<Record<Dimension, Measurement>> {
  const evidence = `catalogs/bot-run-observation.json#${id}`;
  const off = b.jobs.filter((j) => !j.timerActive).map((j) => j.jobId);
  const least = Math.min(...b.jobs.map((j) => j.timerRuns));
  const oldest = [...b.jobs].sort((x, y) => (x.lastCompletedAt ?? "").localeCompare(y.lastCompletedAt ?? ""))[0]!;
  return {
    scheduler: off.length ? { status: "fail", detail: `timer off: ${off.join(", ")}`, evidence }
      : proven(b) ? { status: "pass", detail: `timer active, at least ${least} completed runs per job started by it`, evidence }
      : { status: "partial", detail: `timer active, ${least} of ${PROVEN_RUNS} runs started by it`, evidence },
    lastRun: lastRun(oldest.lastCompletedAt, o.observedAt, oldest.lastReceiptCid ?? evidence),
    ...(b.evaluation ? { evaluation: { status: b.evaluation.passed === b.evaluation.of ? "pass" : "partial", detail: `${b.evaluation.passed} of ${b.evaluation.of} recorded cases on ${b.evaluation.model}`, evidence: b.evaluation.evidence } as const } : {}),
    disclosure: { status: "not-applicable", detail: "speaks to nobody: it saves proposals on its host" },
  };
}

export function withRuns(r: BotRecord, o: RunObservations): BotRecord {
  const b = o.bots[r.id];
  if (!b) return r;
  const all = { ...r.dimensions, ...measured(r.id, b, o) };
  const dimensions = Object.fromEntries(DIMENSIONS.map((d) => [d, all[d]])) as Record<Dimension, Measurement>;
  return { ...r, dimensions, ...score(dimensions) };
}

export function runSummary(o: RunObservations): { bots: number; provenByOwnTimer: number; stopProven: number; evaluated: number; outcomeMeasured: number } {
  const all = Object.values(o.bots);
  return {
    bots: all.length, provenByOwnTimer: all.filter(proven).length, stopProven: all.filter((b) => b.jobs.some((j) => j.stop)).length,
    evaluated: all.filter((b) => b.evaluation).length, outcomeMeasured: all.filter((b) => b.outcome).length,
  };
}
