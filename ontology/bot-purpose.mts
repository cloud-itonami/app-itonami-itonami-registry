/**
 * What each registered bot profile is for (codex:AWAI-4687, ADR 0022).
 *
 *   run              someone needs the result, the profile pins a repeated job, and the inputs of that job
 *                    can be read from the owned bot host without a credential, a checkout or an extra tool
 *   merged           a bot that runs already does the same job
 *   definition-only  a role description; the first missing condition is recorded as the reason
 *
 * One rule decides all profiles. What a person had to read is in three tables below: the watches (inputs of
 * a job as public reads), the bots that do the same job, and the profiles without a recipient. Everything
 * else is read from the pinned files by `reasonNotToRun`.
 *
 * Data != Authority: a purpose starts nothing. A right in the generated yakuwari.edn needs a sentence of the
 * pinned source that names it; every other right is written down as blocked.
 */
export const PURPOSES = ["run", "merged", "definition-only"] as const;
export type Purpose = (typeof PURPOSES)[number];
export const REASONS = {
  "needed-and-reachable": "a named recipient, a pinned repeated job, and inputs the bot host can read",
  "same-job": "another bot that runs does this job",
  "no-job": "the profile pins no repeated job; it only answers when someone asks",
  "job-off": "every pinned job is switched off in the source",
  "no-recipient": "nothing exists yet that takes the result",
  "needs-checkout": "its job works in a local checkout, or runs a build or script tool the runner does not offer",
  "needs-credential": "its job needs a key, a mailbox or a private store",
  "publishes": "its job is to publish or deploy, which stays a step of its own",
  "needs-old-host": "its job reads files or private addresses of the retired bot host",
  "no-public-input": "its real input would be what people say, and no public source gives that without personal data",
} as const;
export type Reason = keyof typeof REASONS;

export interface PurposeRecord {
  readonly kind: Purpose;
  readonly reason: Reason;
  /** What the reason was read from: a quote of the pinned files, or the bot that does the same job. */
  readonly evidence: string;
  readonly into?: string;
}

/** `trend`: a value that moves at every check. The runner records it, but it never asks for a finding. */
export type Take = { readonly trend?: true } & (
  | { readonly as: "count" | "value"; readonly path: string; readonly name?: string }
  | { readonly as: "lines"; readonly name?: string }
  /** Whether, or how often, the page contains this text. */
  | { readonly as: "has" | "hits"; readonly text: string; readonly name?: string });

/** One public GET. `named` is the text of the pinned files that names this source. */
export interface Read { readonly id: string; readonly url: string; readonly named: string; readonly take: readonly Take[] }

export interface Watch {
  readonly neededBy: string;
  readonly ask: string;
  readonly reads: readonly Read[];
  /** The sentences of the pinned files that name the two rights a watch needs. */
  readonly rights: { readonly read_public_source: string; readonly save_finding: string };
  /** Another bot whose newest receipt this bot uses for a shared goal; `named` is the sentence that names that bot. */
  readonly peer?: { readonly botId: string; readonly jobId: string; readonly goal: string; readonly named: string };
  /** Schedule as the pinned job states it, and as a systemd calendar expression. */
  readonly start: { readonly source: string; readonly onCalendar: string; readonly everyHours: number };
}

/** Written as blocked in every generated yakuwari.edn, also when the source claims the right. */
export const ALWAYS_BLOCKED = ["publish", "external_write", "send_message", "git_write", "merge", "deploy", "approve", "spend_or_trade", "use_credential", "use_paid_inference"] as const;

export const WATCH_CONTRACT_DEFAULTS = {
  owner: "itonami-bot-runtime",
  timeoutSec: 300,
  maxConsecutiveFailures: 3,
  tokensPerRun: 6000,
  extraRunsPerDay: 6,
} as const;

export interface StartContractJob {
  readonly jobId: string;
  readonly owner: string;
  readonly kind: "public-watch" | "joint-finding" | "profile-script" | "ledger-finding";
  readonly needs: readonly string[];
  readonly start: { readonly source: string; readonly onCalendar: string; readonly everyHours: number };
  readonly stop: { readonly timeoutSec: number; readonly maxConsecutiveFailures: number };
  readonly budget: { readonly runsPerDay: number; readonly tokensPerRun: number; readonly tokensPerDay: number };
  readonly script?: string;
  readonly peer?: { readonly botId: string; readonly jobId: string };
}

export function watchStartContracts(w: Pick<Watch, "start" | "peer">): StartContractJob[] {
  const runsPerDay = Math.ceil(24 / w.start.everyHours) + WATCH_CONTRACT_DEFAULTS.extraRunsPerDay;
  const budget = {
    runsPerDay,
    tokensPerRun: WATCH_CONTRACT_DEFAULTS.tokensPerRun,
    tokensPerDay: WATCH_CONTRACT_DEFAULTS.tokensPerRun * runsPerDay,
  };
  const stop = {
    timeoutSec: WATCH_CONTRACT_DEFAULTS.timeoutSec,
    maxConsecutiveFailures: WATCH_CONTRACT_DEFAULTS.maxConsecutiveFailures,
  };
  const jobs: StartContractJob[] = [
    {
      jobId: "watch",
      owner: WATCH_CONTRACT_DEFAULTS.owner,
      kind: "public-watch",
      needs: ["read_public_source", "save_finding"],
      start: { source: w.start.source, onCalendar: w.start.onCalendar, everyHours: w.start.everyHours },
      stop,
      budget,
    },
  ];
  if (w.peer) {
    jobs.push({
      jobId: "goal",
      owner: WATCH_CONTRACT_DEFAULTS.owner,
      kind: "joint-finding",
      needs: ["read_peer_receipt", "save_finding"],
      start: { source: w.start.source, onCalendar: "*-*-* 08:50:00 Asia/Tokyo", everyHours: w.start.everyHours },
      stop,
      budget,
      peer: { botId: w.peer.botId, jobId: w.peer.jobId },
    });
  }
  return jobs;
}

/** Start contracts for profiles that run their own pinned script (matched to cloud-itonami/itonami bot-run-declarations.mts). */
export const OWN_SCRIPT_CONTRACTS: Readonly<Record<string, readonly StartContractJob[]>> = {
  "global-infra-capacity": [
    {
      jobId: "infra-capacity-measure",
      owner: "itonami-bot-runtime",
      kind: "profile-script",
      script: "scripts/infra_capacity_evidence.py",
      needs: ["measure_public_data", "append_own_ledger"],
      start: { source: "20 7 * * 1", onCalendar: "Mon *-*-* 07:20:00 Asia/Tokyo", everyHours: 168 },
      stop: { timeoutSec: 600, maxConsecutiveFailures: 3 },
      budget: { runsPerDay: 6, tokensPerRun: 0, tokensPerDay: 0 },
    },
    {
      jobId: "self-org-tick",
      owner: "itonami-bot-runtime",
      kind: "ledger-finding",
      needs: ["write_workspace_files"],
      start: { source: "50 8 1 * *", onCalendar: "*-*-01 08:50:00 Asia/Tokyo", everyHours: 744 },
      stop: { timeoutSec: 300, maxConsecutiveFailures: 2 },
      budget: { runsPerDay: 6, tokensPerRun: 6000, tokensPerDay: 36000 },
    },
  ],
};

const CONTRACT_FORBIDDEN_AUTONOMOUS = ["publish", "external_write", "git_write", "merge", "approve"] as const;
const ON_CALENDAR_RE = /^[A-Za-z0-9*:,. /-]+$/;
const TZ_TOKEN_RE = /\b(?:UTC|Asia\/Tokyo|[A-Z][a-z]+\/[A-Za-z_]+)\b/;

/** Extracts {:capability :<name> :decision :<decision> ...} pairs from yakuwari.edn, ignoring ;; comments and string literals. */
export function parseYakuwariCapabilities(ednText: string): ReadonlyMap<string, string> {
  const scrubbed = ednText.replace(/;;.*$/gm, "").replace(/"(?:\\.|[^"\\])*"/g, '""');
  const out = new Map<string, string>();
  const re = /\{[^{}]*:capability\s+:([a-z0-9_-]+)[^{}]*:decision\s+:([a-z0-9_-]+)[^{}]*\}/gi;
  for (const m of scrubbed.matchAll(re)) out.set(m[1]!, m[2]!);
  return out;
}

export function startContractErrors(
  id: string,
  jobs: readonly StartContractJob[],
  yakuwariText: string,
  pinnedFiles?: readonly string[],
  cronText?: string,
): string[] {
  const e: string[] = [];
  if (jobs.length === 0) return [`${id}: start contract has no jobs`];
  const seen = new Set<string>();
  const caps = parseYakuwariCapabilities(yakuwariText);
  const pinnedSet = pinnedFiles ? new Set(pinnedFiles) : null;
  const cronJobs = cronText ? jobsOf({ "cron/jobs.json": cronText }) : null;
  for (const c of CONTRACT_FORBIDDEN_AUTONOMOUS) {
    const decision = caps.get(c);
    if (decision === "autonomous") e.push(`${id}: forbidden capability ${c} is :autonomous`);
    else if (decision !== undefined && decision !== "blocked") e.push(`${id}: forbidden capability ${c} must be :blocked, got :${decision}`);
  }
  for (const j of jobs) {
    if (!j.jobId.trim()) e.push(`${id}: jobId is missing`);
    if (seen.has(j.jobId)) e.push(`${id}.${j.jobId}: duplicate jobId`);
    seen.add(j.jobId);
    if (!j.owner.trim()) e.push(`${id}.${j.jobId}: owner is missing`);
    if (j.needs.length === 0) e.push(`${id}.${j.jobId}: needs must not be empty`);
    if (!j.start.source.trim()) e.push(`${id}.${j.jobId}: start.source is missing`);
    if (!ON_CALENDAR_RE.test(j.start.onCalendar) || !TZ_TOKEN_RE.test(j.start.onCalendar)) {
      e.push(`${id}.${j.jobId}: invalid start.onCalendar (${j.start.onCalendar})`);
    }
    if (!(Number.isFinite(j.start.everyHours) && j.start.everyHours > 0)) {
      e.push(`${id}.${j.jobId}: start.everyHours must be > 0`);
    }
    if (!(Number.isInteger(j.stop.timeoutSec) && j.stop.timeoutSec >= 1 && j.stop.timeoutSec <= 1800)) {
      e.push(`${id}.${j.jobId}: stop.timeoutSec must be integer 1..1800`);
    }
    if (!(Number.isInteger(j.stop.maxConsecutiveFailures) && j.stop.maxConsecutiveFailures >= 1)) {
      e.push(`${id}.${j.jobId}: stop.maxConsecutiveFailures must be integer >= 1`);
    }
    const minRuns = Number.isFinite(j.start.everyHours) && j.start.everyHours > 0 ? Math.ceil(24 / j.start.everyHours) : 1;
    if (!(Number.isInteger(j.budget.runsPerDay) && j.budget.runsPerDay >= minRuns)) {
      e.push(`${id}.${j.jobId}: budget.runsPerDay must be integer >= ${minRuns}`);
    }
    if (j.kind === "profile-script") {
      if (j.budget.tokensPerRun !== 0 || j.budget.tokensPerDay !== 0) {
        e.push(`${id}.${j.jobId}: profile-script job must declare 0 token budget`);
      }
      if (!j.script) e.push(`${id}.${j.jobId}: profile-script job missing script`);
      else if (pinnedSet && !pinnedSet.has(j.script)) e.push(`${id}.${j.jobId}: script ${j.script} is not pinned`);
    } else if (!(Number.isInteger(j.budget.tokensPerRun) && j.budget.tokensPerRun > 0 && Number.isInteger(j.budget.tokensPerDay) && j.budget.tokensPerDay >= j.budget.tokensPerRun)) {
      e.push(`${id}.${j.jobId}: model job needs positive tokensPerRun and tokensPerDay >= tokensPerRun`);
    }
    for (const need of j.needs) {
      if (caps.get(need) !== "autonomous") e.push(`${id}.${j.jobId}: required capability ${need} is not :autonomous in yakuwari.edn`);
    }
    if (cronJobs) {
      const matched = cronJobs.some((cj) => {
        if (cj.enabled === false) return false;
        const s = cj.schedule as { display?: string; expr?: string } | string | undefined;
        const sched = typeof s === "string" ? s : s?.display ?? s?.expr ?? "";
        if (sched !== j.start.source) return false;
        if (j.kind === "profile-script" && j.script) {
          const base = j.script.split("/").at(-1);
          const cjBase = cj.script ? cj.script.split("/").at(-1) : undefined;
          return cjBase === base;
        }
        return true;
      });
      if (!matched) e.push(`${id}.${j.jobId}: no enabled cron/jobs.json entry matches start.source "${j.start.source}"`);
    }
  }
  return e;
}

/** This bot has a script of its own and pins itonami.edn and yakuwari.edn; it needs no watch. */
export const RUNS_ITS_OWN_SCRIPT = { "global-infra-capacity": "scripts/infra_capacity_evidence.py" } as const;

const status = (id: string, url: string, named: string, ...take: Take[]): Read => ({ id, url, named, take });
const law = (iso: string, url: string, markers: string[]): Read =>
  ({ id: iso, url, named: url, take: markers.map((text, i) => ({ as: "has", text, name: `marker${i + 1}` })) });
const repoRuns = (repo: string): Read => ({
  id: `${repo.split("/")[1]}-ci`, url: `https://api.github.com/repos/${repo}/actions/runs?per_page=1&status=completed`, named: repo.split("/")[1]!,
  take: [{ as: "value", path: "workflow_runs.0.conclusion", name: "latest" }, { as: "value", path: "workflow_runs.0.created_at", name: "at", trend: true }],
});
const repoOpen = (repo: string): Read => ({
  id: `${repo.split("/")[1]}-repo`, url: `https://api.github.com/repos/${repo}`, named: repo.split("/")[1]!,
  take: [{ as: "value", path: "open_issues_count", name: "open" }, { as: "value", path: "pushed_at", name: "pushedAt", trend: true }],
});
const activity = (bot: string): Read => ({
  id: "activity", url: `https://itonami.cloud/api/v1/grok-bots/bots/${bot}/activity`, named: `/api/v1/grok-bots/bots/${bot}/activity`,
  take: [{ as: "value", path: "data.0.activity_id", name: "latest" }, { as: "value", path: "data.0.type", name: "type" }, { as: "value", path: "data.0.occurred_at", name: "at", trend: true }],
});
const model = (id: string, repo: string): Read =>
  ({ id, url: `https://huggingface.co/api/models/${repo}`, named: repo, take: [{ as: "value", path: "downloads", name: "downloads", trend: true }] });

export const WATCHES: Readonly<Record<string, Watch>> = {
  "kumiai-sources": {
    neededBy: "the condominium-association rules of app-itonami-cloud-itonami-isic-6820, which quote these laws",
    ask: "Can each law still be read? A page that answers 200 without its marker text is not readable.",
    reads: [
      law("JPN", "https://laws.e-gov.go.jp/api/1/lawdata/337AC0000000069", ["出席した区分所有者", "第三十九条"]),
      law("DEU", "https://www.gesetze-im-internet.de/woeigg/__25.html", ["Mehrheit der abgegebenen Stimmen"]),
      law("ESP", "https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906", ["tres quintas partes", "unanimidad del total de los propietarios"]),
      law("SGP", "https://sso.agc.gov.sg/Act/BSMA2004", ["ordinary resolution", "special resolution", "90% resolution"]),
      law("CHN", "https://www.court.gov.cn/zixun/xiangqing/233181.html", ["业主共同决定", "第二百七十八条"]),
    ],
    rights: { read_public_source: "各法域の一次資料が実際に読めるかどうかを測り続ける。", save_finding: "あなたは propose-only。" },
    start: { source: "0 */6 * * *", onCalendar: "*-*-* 00/6:00:00 Asia/Tokyo", everyHours: 6 },
  },
  "awai-arb": {
    neededBy: "the Torihiki devnet and the x402 catalogue, whose prices nobody else compares with outside prices",
    ask: "Which gap between our prices and the outside reference is worth a person's look? Measurement only, never a trade advice.",
    reads: [
      status("btc-usd", "https://api.coinbase.com/v2/prices/BTC-USD/spot", "Coinbase BTC-USD", { as: "value", path: "data.amount" }),
      status("torihiki-book", "https://torihiki-node.04-feasts-minded.workers.dev/book", "https://torihiki-node.04-feasts-minded.workers.dev/head|/book",
        { as: "value", path: "bids.0.level", name: "bid" }, { as: "value", path: "asks.0.level", name: "ask" }, { as: "value", path: "resting", name: "resting" }),
      status("torihiki-head", "https://torihiki-node.04-feasts-minded.workers.dev/head", "https://torihiki-node.04-feasts-minded.workers.dev/head|/book", { as: "value", path: "height", name: "height", trend: true }),
      status("x402", "https://x402.nexus/catalog", "x402.nexus", { as: "value", path: "count", name: "items" }),
      status("models", "https://api.murakumo.cloud/v1/models", "https://api.murakumo.cloud/v1/models", { as: "count", path: "data", name: "offered" }),
    ],
    rights: { read_public_source: "自律: read_public_surfaces", save_finding: "report_finding" },
    start: { source: "every 360m", onCalendar: "*-*-* 00/6:10:00 Asia/Tokyo", everyHours: 6 },
  },
  "fleet-capability-watch": {
    neededBy: "the operators of api.murakumo.cloud, who choose which models the fleet serves",
    ask: "Did a model appear, vanish or change its state on our gateway (pages gateway and catalog)? Or is a candidate gone from Hugging Face (the other pages)? A candidate is not on our gateway. Downloads are a trend, not a finding.",
    reads: [
      status("gateway", "https://api.murakumo.cloud/v1/models", "/v1/models", { as: "count", path: "data", name: "models" }, { as: "hits", text: "\"is_ready\":false", name: "notReady" }),
      status("catalog", "https://api.murakumo.cloud/infer/models", "/infer/models", { as: "hits", text: "\"id\":", name: "entries" }),
      model("holo", "Hcompany/Holo-3.1-35B-A3B-GGUF"), model("ui-mate", "bartowski/tencent_UI-Mate-27B-GGUF"),
      model("z-image", "Tongyi-MAI/Z-Image-Turbo"), model("wan22", "QuantStack/Wan2.2-TI2V-5B-GGUF"),
    ],
    rights: { read_public_source: "A serving-state change on the murakumo gateway faces", save_finding: "report at most 2 findings" },
    start: { source: "13 */6 * * *", onCalendar: "*-*-* 00/6:13:00 Asia/Tokyo", everyHours: 6 },
  },
  "murakumo-adnetwork": {
    neededBy: "the free inference lane of murakumo.cloud, which is meant to be paid by advertisers",
    ask: "Is the free lane paid by an advertiser yet, and what is the next step towards the first one?",
    reads: [
      status("free", "https://murakumo.cloud/api/v1/free/status", "/api/v1/free/status",
        { as: "value", path: "advertiserFunded", name: "advertiserFunded" }, { as: "value", path: "fundingSource", name: "fundingSource" }, { as: "value", path: "available", name: "available" }),
      status("placement", "https://murakumo.cloud/api/v1/ads/placement?id=go-sidebar", "/api/v1/ads/placement?id=go-sidebar", { as: "hits", text: "\"kind\":\"house\"", name: "house" }),
      status("advertise", "https://murakumo.cloud/advertise", "`/advertise` live"),
    ],
    rights: { read_public_source: "evidence script を実行して MEASURE 行を読む", save_finding: "次の 1 手を提案" },
    start: { source: "50 21 * * *", onCalendar: "*-*-* 21:50:00 Asia/Tokyo", everyHours: 24 },
  },
  "public-bots-registrar": {
    neededBy: "the public bot registry of itonami.cloud, where awai-arb is still missing",
    ask: "Is awai-arb in the live catalogue, and does the catalogue answer? The job is finished when it is.",
    reads: [
      status("registry", "https://itonami.cloud/api/marketplace/public-bots/metrics", "/api/marketplace/public-bots/metrics",
        { as: "value", path: "tenants.registryEntries", name: "entries" }, { as: "value", path: "version", name: "appVersion" }),
      status("catalog", "https://itonami.cloud/api/marketplace/public-bots/catalog", "`GET /catalog`", { as: "has", text: "awai-arb", name: "hasAwaiArb" }),
    ],
    peer: { botId: "awai-arb", jobId: "watch", goal: "Whoever finds awai-arb in the catalogue should get a bot that works. Is it listed, and did it really read its sources in its last run?", named: "`awai-arb` を itonami.cloud の public bots live registry に登録するまで担当する。" },
    rights: { read_public_source: "`GET /api/marketplace/public-bots/metrics`", save_finding: "Report the live public-bots registry state" },
    start: { source: "every 1440m", onCalendar: "*-*-* 08:20:00 Asia/Tokyo", everyHours: 24 },
  },
  "machi-hub": {
    neededBy: "the real-estate business bot 6810 on itonami.cloud, which this bot watches for a stop",
    ask: "Did the business bot move since the last check, or does it stand still or repeat corrections?",
    reads: [activity("business-6810-assignmentisic68")],
    rights: { read_public_source: "data[0].activity_id", save_finding: "その状態を報告" },
    start: { source: "53 2 * * *", onCalendar: "*-*-* 02:53:00 Asia/Tokyo", everyHours: 24 },
  },
  "samu": {
    neededBy: "the cleaning-robot business 8121 in the open-business registry of itonami.cloud",
    ask: "Is the business still registered, and is its bot alive? A paused bot stays paused; its budget is the owner's decision.",
    reads: [
      status("registry", "https://itonami.cloud/api/open-business", "https://itonami.cloud/api/open-business",
        { as: "value", path: "registry.count", name: "count" }, { as: "has", text: "\"isicRev5\":\"8121\"", name: "has8121" }),
      activity("business-8121-assignmentisic81-samu"),
    ],
    rights: { read_public_source: "GET https://itonami.cloud/api/v1/grok-bots/bots/business-8121-assignmentisic81-samu/activity", save_finding: "「次の一手」1 行" },
    start: { source: "29 */6 * * *", onCalendar: "*-*-* 00/6:29:00 Asia/Tokyo", everyHours: 6 },
  },
  "kotoba-cloud-maint": {
    neededBy: "the visitors and the maintainers of kotoba.cloud",
    ask: "Is the site up, does an unknown page answer as not found, and did the page change?",
    reads: [
      status("home", "https://kotoba.cloud", "https://kotoba.cloud", { as: "hits", text: "<a ", name: "links" }, { as: "has", text: "</html>", name: "complete" }),
      status("missing-page", "https://kotoba.cloud/404-page", "/404-page"),
      status("graph", "https://graph.kotoba.cloud", "https://kotoba.cloud"),
    ],
    rights: { read_public_source: "https://kotoba.cloud の健全性確認", save_finding: "deploy/rollback は実行せず報告まで" },
    start: { source: "38 */6 * * *", onCalendar: "*-*-* 00/6:38:00 Asia/Tokyo", everyHours: 6 },
  },
  "kotobalang-org-maint": {
    neededBy: "the readers and the maintainers of kotoba-lang.org",
    ask: "Is the site up and complete, and is the latest run of its repository red?",
    reads: [
      status("home", "https://kotoba-lang.org", "https://kotoba-lang.org", { as: "hits", text: "<a ", name: "links" }, { as: "has", text: "</html>", name: "complete" }),
      repoRuns("kotoba-lang/kotoba-lang"), repoOpen("kotoba-lang/kotoba-lang"),
    ],
    rights: { read_public_source: "Pages/CI の赤を検知", save_finding: "報告: 赤の有無 / 乖離と修正 / deploy" },
    start: { source: "17 5-23/12 * * *", onCalendar: "*-*-* 05,17:17:00 Asia/Tokyo", everyHours: 12 },
  },
  "zeta": {
    neededBy: "the delivery and bandwidth reward design of the network, which needs to know what others have proven",
    ask: "Did one of the three proof documents change, move or vanish? Observation only, no implementation and no investment advice.",
    reads: [
      status("nkn", "https://docs.nkn.org/docs/proof-of-relay", "https://docs.nkn.org/docs/proof-of-relay", { as: "hits", text: "Proof of Relay", name: "mentions" }),
      status("aioz", "https://aioz.network/blog/aioz-network-vision-paper-v2-building-a-unified-depin-layer-powered-by-people",
        "https://aioz.network/blog/aioz-network-vision-paper-v2-building-a-unified-depin-layer-powered-by-people", { as: "hits", text: "Proof of Delivery", name: "mentions" }),
      status("filecoin", "https://www.filecoin.io/blog/introducing-proof-of-data-possession-pdp-verifiable-hot-storage-on-filecoin",
        "https://www.filecoin.io/blog/introducing-proof-of-data-possession-pdp-verifiable-hot-storage-on-filecoin", { as: "hits", text: "Proof of Data Possession", name: "mentions" }),
    ],
    rights: { read_public_source: "各URLから headline・日付・proof 名の変化を拾い state に記録", save_finding: "観測・記録のみ。" },
    start: { source: "2 */6 * * *", onCalendar: "*-*-* 00/6:02:00 Asia/Tokyo", everyHours: 6 },
  },
  "oriru": {
    neededBy: "the provider application of awai-network, which depends on a serving model list and a finished privacy page",
    ask: "Is the offered model listed, and is the privacy page still a draft?",
    reads: [
      status("models", "https://api.murakumo.cloud/v1/models", "https://api.murakumo.cloud/v1/models", { as: "count", path: "data", name: "count" }, { as: "has", text: "awai-network/basho", name: "hasBasho" }),
      status("privacy", "https://murakumo.cloud/legal-privacy", "https://murakumo.cloud/legal-privacy", { as: "hits", text: "[CONFIRM", name: "confirmMarkers" }, { as: "hits", text: "DRAFT", name: "draftMarkers" }),
      status("terms", "https://murakumo.cloud/legal-terms", "https://murakumo.cloud/legal-terms", { as: "hits", text: "[CONFIRM", name: "confirmMarkers" }),
    ],
    rights: { read_public_source: "Probe https://api.murakumo.cloud/v1/models", save_finding: "Owner-facing reports: Japanese, concise, lead with what changed." },
    start: { source: "17 19 * * *", onCalendar: "*-*-* 19:17:00 Asia/Tokyo", everyHours: 24 },
  },
  "hiraku-michishirube": {
    neededBy: "the catalogue of free help for children and families in absorbed/hiraku, whose links must work",
    ask: "Which entry of the catalogue does not answer any more? A refused or timed-out request is unmeasured, not dead.",
    reads: [],
    rights: { read_public_source: "`PROBE` で dead / error が出たエントリ", save_finding: "1 反復 = 1 finding + 1 proposal" },
    start: { source: "15 7 * * *", onCalendar: "*-*-* 07:15:00 Asia/Tokyo", everyHours: 24 },
  },
  "kotobalang-maint": {
    neededBy: "the maintainers of the kotoba-lang repositories",
    ask: "Which repository has a red latest run, and which one collects open issues without a push?",
    reads: ["kotoba-lang/kotoba", "kotoba-lang/amu", "kotoba-lang/artifact"].flatMap((r) => [repoRuns(r), repoOpen(r)]),
    rights: { read_public_source: "`gh run list --repo kotoba-lang/<repo> --limit 1` を主要 repo", save_finding: "報告: 赤リスト / 健全性サマリ" },
    start: { source: "35 */6 * * *", onCalendar: "*-*-* 00/6:35:00 Asia/Tokyo", everyHours: 6 },
  },
  "torihiki-maint": {
    neededBy: "the maintainers of the Torihiki exchange core, whose maturity ledger must not go stale",
    ask: "Did the maturity ledger or the repository change since the last check, and is the latest run red?",
    reads: [
      repoRuns("kotoba-lang/torihiki"), repoOpen("kotoba-lang/torihiki"),
      { id: "maturity", url: "https://api.github.com/repos/kotoba-lang/torihiki/commits?path=status/maturity.md&per_page=1", named: "maturity-ledger drift", take: [{ as: "value", path: "0.commit.committer.date", name: "changedAt" }] },
    ],
    rights: { read_public_source: "Inspect evidence freshness, maturity-ledger drift", save_finding: "Report exact timestamps and evidence" },
    start: { source: "23 0-23/6 * * *", onCalendar: "*-*-* 00/6:23:00 Asia/Tokyo", everyHours: 6 },
  },
  "tobari": {
    neededBy: "the mail relay of itonami.cloud (cloud-itonami/app-itonami-mail-relay) and the design of the network relay",
    ask: "Do the relay and the two mail entrances answer, and did one of them change since the last check?",
    reads: [
      status("relay", "https://relay.itonami.cloud/health", "https://relay.itonami.cloud/health"),
      status("mail-ingest", "https://mail-ingest.kotobase.net/health", "https://mail-ingest.kotobase.net/health"),
      status("smtp", "https://smtp.kotobase.net/", "https://smtp.kotobase.net/"),
    ],
    rights: { read_public_source: "curl -sS -o /dev/null -w '%{http_code}' --max-time 8 https://relay.itonami.cloud/health", save_finding: "結果を 3 行以内で" },
    start: { source: "19 6 * * *", onCalendar: "*-*-* 06:19:00 Asia/Tokyo", everyHours: 24 },
  },
  "kaikei": {
    neededBy: "the users of the bookkeeping app Kaikei, which runs in the browser from itonami.cloud/sites/app/kaikei/",
    ask: "Is the bookkeeping app served complete, with its trial balance and balance sheet, and did its repository change?",
    reads: [
      status("app", "https://itonami.cloud/sites/app/kaikei/", "kaikei", { as: "has", text: "app.cljs", name: "loadsTheApp" }),
      status("core", "https://itonami.cloud/sites/app/kaikei/kaikei/core.cljs", "kaikei", { as: "has", text: "trial-balance", name: "trialBalance" }, { as: "has", text: "balance-sheet", name: "balanceSheet" }),
      { ...repoOpen("cloud-itonami/app-itonami-kaikei"), id: "repo", named: "cloud-itonami/kaikei" },
    ],
    rights: { read_public_source: "kaikei repo evidence. read-only.", save_finding: "最も重大な差分 1 件を findings に落とす" },
    start: { source: "40 2 * * *", onCalendar: "*-*-* 02:40:00 Asia/Tokyo", everyHours: 24 },
  },
  "kaisya": {
    neededBy: "the visitors of the company portal kaisya.itonami.cloud",
    ask: "Does the company portal answer, and is its public entry page still in the repository?",
    reads: [
      status("portal", "https://kaisya.itonami.cloud/", "kaisya.itonami.cloud", { as: "has", text: "</html>", name: "complete" }),
      status("entry", "https://raw.githubusercontent.com/cloud-itonami/app-itonami-kaisya/main/public/index.html", "cloud-itonami/kaisya", { as: "has", text: "</html>", name: "complete" }),
      // The question is about the two pages; the repository's numbers are kept as a trend and never asked about.
      { ...repoOpen("cloud-itonami/app-itonami-kaisya"), id: "repo", named: "cloud-itonami/kaisya", take: repoOpen("").take.map((t) => ({ ...t, trend: true })) },
    ],
    rights: { read_public_source: "kaisya repo evidence. read-only.", save_finding: "最も重大な差分 1 件を findings に落とす" },
    start: { source: "0 3 * * *", onCalendar: "*-*-* 03:00:00 Asia/Tokyo", everyHours: 24 },
  },
  "yabai-intel": {
    neededBy: "the abuse-infrastructure pages of the Hyakka wiki, which need live public feeds",
    ask: "Which feed grew, shrank or stopped answering? Counts only, never a single address or person.",
    reads: [
      status("openphish", "https://openphish.com/feed.txt", "https://openphish.com/feed.txt", { as: "lines", name: "entries" }),
      status("spamhaus-drop", "https://www.spamhaus.org/drop/drop_v4.json", "https://www.spamhaus.org/drop/drop_v4.json", { as: "lines", name: "entries" }),
      status("urlhaus", "https://urlhaus.abuse.ch/downloads/text_recent", "https://urlhaus.abuse.ch/downloads/text_recent", { as: "lines", name: "entries" }),
    ],
    rights: { read_public_source: "feed は公開配布物の取得のみ", save_finding: "既定は approval-required（提案まで）" },
    start: { source: "55 18 * * *", onCalendar: "*-*-* 18:55:00 Asia/Tokyo", everyHours: 24 },
  },
};

const SUPERVISOR = "service:itonami-bot-supervisor";
/** [bot that runs, why it is the same job]. The target must itself run. */
export const SAME_JOB: Readonly<Record<string, readonly [string, string]>> = {
  "compute-energy-watch": ["global-infra-capacity", "both follow power, CPU, network, storage and GPU from public sources"],
  "aiueos-maint": ["kotobalang-maint", "red runs and open issues of one kotoba-lang repository; the other watches the whole organisation"],
  "amu-maint": ["kotobalang-maint", "red runs and open issues of one kotoba-lang repository; the other watches the whole organisation"],
  "kotoba-maint": ["kotobalang-maint", "red runs and open issues of one kotoba-lang repository; the other watches the whole organisation"],
  "webest": ["kotobalang-org-maint", "both measure the live page of kotoba-lang.org"],
  "yabai-staging": ["yabai-intel", "both fetch the same three abuse feeds"],
  "fleet-model-watch": ["fleet-capability-watch", "both watch which models api.murakumo.cloud serves"],
  "cron-health": [SUPERVISOR, "finds bots whose scheduled runs fail"],
  "fleet-watchdog": [SUPERVISOR, "finds bots whose scheduled runs fail"],
  "fleet-kaizen": [SUPERVISOR, "finds bots whose scheduled runs fail"],
  "codinator": [SUPERVISOR, "checks that the other bots work"],
  "manager": [SUPERVISOR, "checks that the other bots work"],
  "yabai-ops": [SUPERVISOR, "finds bots whose scheduled runs fail"],
  "data-source-gleif": ["dot-hojin-chishiki-mokuroku", "keeps the coverage of the GLEIF legal-entity data"],
  "data-source-market-intel": ["dot-shijo-chishiki-mokuroku", "keeps the coverage of the SEC filing data"],
};

export const NO_RECIPIENT: Readonly<Record<string, string>> = {
  "hiraku-kyozai": "公開はしない。`ready/` に入った教材を公開するかは operator が決める。",
};

const EXAMPLE_ONLY: PurposeRecord = { kind: "definition-only", reason: "no-public-input", evidence: "cloud-itonami/itonami ontology/bot-jobs.mts NO_SOURCE: it could only read a bundled example" };
/** Dots whose timer is switched off for good, by the same rule. No owner step holds one of them. */
export const STOPPED_DOTS: Readonly<Record<string, PurposeRecord>> = {
  "dot-otaku-mokuroku": { kind: "merged", reason: "same-job", evidence: "it measured the same catalogue that the market, medical, company and payment dots measure together", into: "dot-shijo-chishiki-mokuroku" },
  "dot-honne-shushu": EXAMPLE_ONLY, "dot-honne-bunseki": EXAMPLE_ONLY, "dot-dokushinjutsu-shushu": EXAMPLE_ONLY, "dot-dokushinjutsu-bunseki": EXAMPLE_ONLY,
};

export interface Job { readonly enabled?: boolean; readonly script?: string | null; readonly prompt?: string | null; readonly schedule?: unknown }
export type PinnedText = Readonly<Record<string, string>>;

export function jobsOf(files: PinnedText): Job[] {
  if (!files["cron/jobs.json"]) return [];
  const doc = JSON.parse(files["cron/jobs.json"]) as { jobs?: Job[] } | Job[];
  return Array.isArray(doc) ? doc : doc.jobs ?? [];
}

const BLOCKERS: readonly (readonly [Reason, RegExp])[] = [
  ["needs-checkout", /\b(?:kbb|nbb|clojure|amu check|west)\b|worktree|orgs\/|superproject|~\/github|git -C|\/github\/|checkout|\brepo(?:sitory|s)?\b|\bdocs\/[\w-]+\.md|ADR-|propose\/PR/i],
  ["needs-credential", /\b(?:kagi|wrangler|gh (?:api|pr|run|search)|API_KEY|Keychain|inbox_key)\b|\.env\b/],
  ["publishes", /publish|投稿|公開|deploy/],
  ["needs-old-host", /\.hermes\b|\.itonami\b|HERMES_HOME|subprocess|http:\/\/100\./],
];

/** The first condition of `run` a profile without a watch does not meet, with the text it was read from. */
export function reasonNotToRun(files: PinnedText): { reason: Reason; evidence: string } {
  const jobs = jobsOf(files);
  if (jobs.length === 0) return { reason: "no-job", evidence: "cron/jobs.json: no job" };
  const on = jobs.filter((j) => j.enabled !== false);
  if (on.length === 0) return { reason: "job-off", evidence: `cron/jobs.json: ${jobs.length} of ${jobs.length} jobs disabled` };
  const scripts = Object.entries(files).filter(([path]) => path.startsWith("scripts/"));
  const texts = [["cron/jobs.json", on.map((j) => j.prompt ?? "").join("\n")] as const, ...scripts];
  for (const [reason, pattern] of BLOCKERS) for (const [file, text] of texts) {
    const hit = pattern.exec(text);
    if (hit) return { reason, evidence: `${file}: ${text.slice(Math.max(0, hit.index - 30), hit.index + hit[0].length + 30).replace(/\s+/g, " ").replace(/\/(Users|home)\/[^/ ]+/g, "~").replace(/[\w.+-]+@[\w-]+\.\w+/g, "[mail]").replace(/\d+\.\d+\.\d+\.\d+(?::\d+)?/g, "[address]").trim()}` };
  }
  const missing = on.find((j) => j.script && !files[`scripts/${j.script.split("/").at(-1)}`]);
  if (missing) return { reason: "needs-old-host", evidence: `cron/jobs.json: script ${missing.script} is not pinned` };
  throw new Error("a repeated job with reachable inputs needs a watch, a same-job entry or a recipient decision");
}

export function decidePurpose(id: string, files: PinnedText): PurposeRecord {
  if (id in RUNS_ITS_OWN_SCRIPT) return { kind: "run", reason: "needed-and-reachable", evidence: RUNS_ITS_OWN_SCRIPT[id as keyof typeof RUNS_ITS_OWN_SCRIPT] };
  if (WATCHES[id]) return { kind: "run", reason: "needed-and-reachable", evidence: `needed by ${WATCHES[id].neededBy}` };
  if (SAME_JOB[id]) return { kind: "merged", reason: "same-job", evidence: SAME_JOB[id][1], into: SAME_JOB[id][0] };
  if (NO_RECIPIENT[id]) return { kind: "definition-only", reason: "no-recipient", evidence: `SOUL.md: ${NO_RECIPIENT[id]}` };
  return { kind: "definition-only", ...reasonNotToRun(files) };
}

/** Pinned files plus the decoded job prompts, so a quote matches what a reader sees. */
const readable = (files: PinnedText): [string, string][] =>
  [...Object.entries(files), ["cron/jobs.json", jobsOf(files).map((j) => `${j.prompt ?? ""} ${JSON.stringify(j.schedule ?? "")}`).join("\n")]];

/** Which pinned file contains the quote. */
export const quotedIn = (files: PinnedText, quote: string): string | undefined => readable(files).find(([, text]) => text.includes(quote))?.[0];

export function watchErrors(id: string, w: Watch, files: PinnedText): string[] {
  const e: string[] = [];
  if (!w.neededBy.trim()) e.push(`${id}: neededBy is missing`);
  if (!w.ask.trim()) e.push(`${id}: ask is missing`);
  if (!ON_CALENDAR_RE.test(w.start.onCalendar) || !TZ_TOKEN_RE.test(w.start.onCalendar)) e.push(`${id}: invalid start.onCalendar (${w.start.onCalendar})`);
  if (!(Number.isFinite(w.start.everyHours) && w.start.everyHours > 0)) e.push(`${id}: start.everyHours must be > 0`);
  for (const [right, quote] of Object.entries(w.rights)) if (!quotedIn(files, quote)) e.push(`${id}: no pinned file names the right ${right}`);
  if (!quotedIn(files, w.start.source)) e.push(`${id}: no pinned job has the schedule ${w.start.source}`);
  if (w.reads.length === 0 || w.reads.length > 40) e.push(`${id}: a watch needs 1 to 40 reads`);
  if (new Set(w.reads.map((r) => r.id)).size !== w.reads.length) e.push(`${id}: duplicate read id`);
  if (w.peer && !quotedIn(files, w.peer.named)) e.push(`${id}: no pinned file names the peer ${w.peer.botId}`);
  if (w.peer && (w.peer.botId === id || !w.peer.named.includes(w.peer.botId))) e.push(`${id}: the quote does not name another bot`);
  for (const r of w.reads) {
    if (!/^[A-Za-z0-9-]+$/.test(r.id)) e.push(`${id}.${r.id}: id`);
    if (!r.url.startsWith("https://")) e.push(`${id}.${r.id}: only https`);
    if (!quotedIn(files, r.named)) e.push(`${id}.${r.id}: no pinned file names ${r.named}`);
  }
  return e;
}

/** The catalogue of help offers is registry data (absorbed/hiraku), so its links are read from there. */
export function withCatalogue(w: Watch, entries: readonly { id: string; url?: string }[]): Watch {
  return w.reads.length > 0 ? w : { ...w, reads: entries.filter((x) => x.url?.startsWith("https://")).map((x) => ({ id: x.id.replaceAll("_", "-"), url: x.url!, named: "data/catalog.json", take: [] })) };
}

export interface Quote { readonly file: string; readonly sha256: string; readonly quote: string }
/** profiles/<id>/run/watch.json: what the runner reads, with the sentence of the source behind each right. */
export interface WatchFile extends Omit<Watch, "rights"> {
  readonly schemaVersion: "itonami.bot-watch.v1";
  readonly id: string;
  /** Tree checksum of the pinned profile this was generated from; a new pin needs a new file. */
  readonly derivedFrom: string;
  readonly rights: Readonly<Record<keyof Watch["rights"], Quote> & { read_peer_receipt?: Quote }>;
}

export function watchFile(id: string, w: Watch, files: PinnedText, manifest: { readonly checksum: string; readonly files: readonly { path: string; sha256: string }[] }): WatchFile {
  const right = (quote: string): Quote => {
    const file = quotedIn(files, quote)!;
    return { file, sha256: manifest.files.find((f) => f.path === file)!.sha256, quote };
  };
  return {
    schemaVersion: "itonami.bot-watch.v1", id, derivedFrom: manifest.checksum, neededBy: w.neededBy, ask: w.ask, start: w.start, ...(w.peer ? { peer: w.peer } : {}),
    rights: { read_public_source: right(w.rights.read_public_source), save_finding: right(w.rights.save_finding), ...(w.peer ? { read_peer_receipt: right(w.peer.named) } : {}) }, reads: w.reads,
  };
}

const edn = (s: string): string => JSON.stringify(s);
const head = (w: WatchFile): string => `;; Generated by scripts/bot-purpose.mts from the pinned files ${w.derivedFrom}. Do not edit.\n`;

export function yakuwariEdn(w: WatchFile): string {
  const granted = Object.entries(w.rights).map(([right, q]) => `{:capability :${right} :decision :autonomous :source ${edn(q.file)} :quote ${edn(q.quote)}}`);
  return `${head(w)};; A right is granted only where the source names it; everything unlisted is blocked.
{:yakuwari/id :${w.id}
 :yakuwari/objective ${edn(w.ask)}
 :yakuwari/runners [{:runner :itonami-bot-run :weight 1}]
 :yakuwari/capabilities
 [${[...granted, ...ALWAYS_BLOCKED.map((c) => `{:capability :${c} :decision :blocked}`)].join("\n  ")}]}
`;
}

export function itonamiEdn(w: WatchFile): string {
  const jobs = watchStartContracts(w);
  const primary = jobs[0]!;
  const peerJob = jobs[1];
  const peerLine = peerJob && peerJob.peer
    ? `\n :peer-job {:job-id ${edn(peerJob.jobId)} :bot-id ${edn(peerJob.peer.botId)} :peer-job-id ${edn(peerJob.peer.jobId)} :on-calendar ${edn(peerJob.start.onCalendar)} :every-hours ${peerJob.start.everyHours} :needs [${peerJob.needs.map((n) => `:${n}`).join(" ")}]}`
    : "";
  return `${head(w)}{:itonami/schema "cloud.itonami.profile.v2"
 :profile/id ${edn(w.id)}
 :profile/owner ${edn(primary.owner)}
 :profile/needed-by ${edn(w.neededBy)}
 :agent/kind :worker
 :invocation :resident
 :runtime {:engine :itonami-bot-run :scheduler :systemd}
 :inference {:rails [:murakumo] :deny-hosts ["openrouter.ai"]}
 :state {:workspace :host-local :results :cid-receipts :secrets :none}
 :authority {:default-decision :blocked :source :yakuwari :ref "yakuwari.edn"}
 :start {:on-calendar ${edn(w.start.onCalendar)} :every-hours ${w.start.everyHours} :source-schedule ${edn(w.start.source)}}
 :stop {:timeout-sec ${primary.stop.timeoutSec} :max-consecutive-failures ${primary.stop.maxConsecutiveFailures}}
 :budget {:runs-per-day ${primary.budget.runsPerDay} :tokens-per-run ${primary.budget.tokensPerRun} :tokens-per-day ${primary.budget.tokensPerDay}}${peerLine}
 :watch "watch.json"}
`;
}

/** The generated files of one profile entry, by name. */
export const runFiles = (w: WatchFile): Readonly<Record<string, string>> =>
  ({ "watch.json": `${JSON.stringify(w, null, 1)}\n`, "itonami.edn": itonamiEdn(w), "yakuwari.edn": yakuwariEdn(w) });
