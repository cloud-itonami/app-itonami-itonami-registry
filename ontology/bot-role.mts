/**
 * The typed profile and the role file of a registered profile that does not run (AWAI-4687, AWAI-320, ADR 0025).
 *
 * Only what the pinned files already say, word for word: what the bot is for (`objective`) and what it may not do
 * alone (`limits`). A profile whose files do not say it gets no typed file; `missing` names the fact instead.
 * No right is granted here. A sentence of the source that would allow something is not read as a right.
 */
import { ALWAYS_BLOCKED, jobsOf, type PinnedText, type PurposeRecord } from "./bot-purpose.mts";

export const BOT_ROLE_SCHEMA = "itonami.bot-role.v1" as const;
export interface RoleQuote { readonly file: string; readonly sha256: string; readonly quote: string }
export const MISSING = {
  objective: "no pinned file says what this bot is for",
  limits: "no pinned file says what this bot may not do alone",
} as const;
export type Missing = keyof typeof MISSING;

/** profiles/<id>/role/role.json: the facts the two EDN files are written from. */
export interface RoleFile {
  readonly schemaVersion: typeof BOT_ROLE_SCHEMA;
  readonly id: string;
  /** Tree checksum of the pinned profile; a new pin needs a new file. */
  readonly derivedFrom: string;
  readonly purpose: PurposeRecord;
  readonly objective?: RoleQuote;
  readonly limits: readonly RoleQuote[];
  /** Schedules as the source writes them. Nothing here switches one on. */
  readonly sourceSchedules: readonly string[];
  /** Typed files the owner already pins; they are never written again here. */
  readonly pinned: readonly string[];
  readonly missing: readonly Missing[];
}
export interface RoleManifest { readonly id: string; readonly profile: { readonly checksum: string; readonly files: readonly { readonly path: string; readonly sha256: string }[] } }

/** Text that hosts put into every SOUL.md; it says nothing about this bot. */
const MANAGED = /<!--\s*[\w:.-]+[^>]*-->[\s\S]*?<!--\s*\/[\w:.-]+\s*-->/g;
const HERMES_DEFAULT = /^You are Hermes Agent, built by Nous Research[^\n]*$/gm;
export const ownText = (soul: string): string => soul.replace(MANAGED, "").replace(HERMES_DEFAULT, "").trim();

const PRIVATE = /\/(?:Users|home)\/|[\w.+-]+@[\w-]+\.[a-z]{2,}|\b\d+\.\d+\.\d+\.\d+\b|-----BEGIN /i;
const flat = (s: string): string => s.replace(/\s+/g, " ").trim();
/** Not private, long enough to mean something, and not only the introduction of a list. */
const usable = (s: string, min: number): boolean => !/[:：]$/.test(s) && s.length >= min && s.length <= 400 && !PRIVATE.test(s);
/** An act that has an effect on others … */
const ACT = /merge|マージ|\bpush\b|deploy|デプロイ|publish|公開|投稿|送信|\bsend\b|\bemail\b|課金|支払|\bspend|payment|削除|delete|権限|credential|secret|秘密|\bkey\b|鍵|approv|承認|署名|\bsign|git\.|外部|external|契約|編集|\bedit|modify|変更/i;
/** … together with a refusal of it, or a duty to ask first. */
const REFUSAL = /:blocked|禁止|しない|できない|してはいけない|持たない|触れない|承認が?必要|承認待ち|\bnever\b|must not|do not|don't|not allowed|propose[- ]only|提案のみ|提案まで|read[- ]only|読み取り専用|requires? (?:human |owner )?approval|\bno (?:merge|push|deploy|publish)/i;
/** Broader verbatim fallback patterns used only when the raw-line pass above finds no limit. */
const EXT_ACT = /merge|マージ|\bpush\b|force-push|rebase|deploy|デプロイ|publish|公開|投稿|送信|\bsend\b|\bemail\b|課金|支払|\bspend|payment|削除|delete|\brm -rf\b|権限|authority|credential|secret|秘密|(?<!:)\bkey\b(?!-)|鍵|approv|承認|署名|\bsign|git\.|外部|external|契約|編集|\bedit|modify|変更|修正|書き換え|改変|mutation|直さない|\bPRs?\b|\btools?\b|daemon|(?<!candidate )ledger|wiki|admission|攻撃|破壊的|\bkill\b|outbound|leaves this machine|移行を進め/i;
const EXT_REFUSAL = /:blocked(?![`'"”」]*\s*でない)|禁止|しない|できない|してはいけない|持たない|触れない|触らない|書かない|書き換えない|入れない|出さない|渡さない|移らない|行わない|直さない|立ち上げない|開かない|進めない|(?<!で)はない|承認が?必要|承認待ち|人間の判断|human decision|\bnever\b|must not|do not|don't|cannot|not allowed|propose[- ]only|propose まで|提案のみ|提案まで|read[- ]only|読み取り専用|requires? (?:human |owner )?approval|\bno (?:merge|push|force-push|rebase|deploy|publish|direct|code changes|tools)|\bnothing leaves/i;

const yamlDescription = (yaml: string | undefined): string => {
  const m = /^description:[ \t]*(.*(?:\n[ \t]+\S.*)*)/m.exec(yaml ?? "");
  return flat((m?.[1] ?? "").replace(/^[>|][-+]?/, "")).replace(/^(['"])([\s\S]*)\1$/, "$2");
};

/** A sentence about the bot, not about the product it works on. */
const ROLE = /\bbot\b|\bagent\b|\bengineer\b|\breviewer\b|\byou are\b|\byour (?:role|job)\b|役割|担当|専門|あなた|エンジニア|責任/i;

/** The sentence that says what the bot is for: its own description, or a role line of a SOUL.md that names this bot. */
function objectiveOf(id: string, files: PinnedText): { file: string; quote: string } | undefined {
  const described = yamlDescription(files["profile.yaml"]);
  if (usable(described, 15)) return { file: "profile.yaml", quote: described };
  const own = ownText(files["SOUL.md"] ?? "");
  const h1 = /^#[ \t]+(.+)$/m.exec(own)?.[1]?.trim();
  // A SOUL.md whose heading or first line names another bot was copied and does not say what this one is for.
  if (!(h1 ? h1.includes(id) : own.split("\n")[0]!.includes(id))) return undefined;
  // Whole sentences: a paragraph is joined over its line breaks and cut after the first full stop.
  const sentence = own.split(/\n\s*\n/).flatMap((p) => p.split(/\n(?=#)|(?<=^#[^\n]*)\n/)).map((p) => flat(p)).filter((p) => !/^(?:#|---|<!--|\||```|>|[-*] |\d+\. )/.test(p))
    .map((p) => /^.*?(?:。|\.(?= )|$)/.exec(p)![0]).find((p) => ROLE.test(p) && usable(p, 15) && p.replaceAll(id, "").length >= 20); // more than its own name
  if (sentence) return { file: "SOUL.md", quote: sentence };
  // Verbatim H1 title "# <id> — <description>" when no prose sentence matches.
  if (h1 && usable(h1, 15)) {
    const m = /^[^\s—–-]+(?:-[^\s—–-]+)*\s*[—–]\s*(.+)$/.exec(h1);
    if (m && m[1]!.trim().length >= 10 && h1.replaceAll(id, "").length >= 12) return { file: "SOUL.md", quote: h1 };
  }
  // Verbatim first sentence of a pinned cron prompt when SOUL.md names this bot without a prose or H1 objective.
  for (const j of jobsOf(files)) {
    const first = flat((j.prompt ?? "").split(/\n\s*\n/)[0] ?? "");
    const s = /^.*?(?:。|\.(?= )|$)/.exec(first)![0];
    if (usable(s, 20) && s.replaceAll(id, "").length >= 20 && !/^You are /i.test(s)) return { file: "cron/jobs.json", quote: s };
  }
  return undefined;
}

const splitSentences = (text: string): string[] =>
  text.split(/\n(?:\s*\n|(?=[#>-]|\s*[-*] |\s*\d+\. ))/).flatMap((b) => {
    const joined = flat(b);
    if (!joined || joined.startsWith("#") || joined.startsWith("|")) return [];
    return joined.split(/(?<=。\*\*)|(?<=。)(?!\*\*)|(?<=\.)\s+/).map((s) => s.trim()).filter(Boolean);
  });

function limitsOf(files: PinnedText): { file: string; quote: string }[] {
  const lines = (file: string, text: string) => text.split("\n").map((l) => ({ file, quote: l.trim() }));
  const prompts = jobsOf(files).flatMap((j) => (j.prompt ?? "").split(/\n|(?<=[。.])\s+/));
  const found = [
    ...lines("SOUL.md", ownText(files["SOUL.md"] ?? "")),
    { file: "profile.yaml", quote: yamlDescription(files["profile.yaml"]) },
    ...lines("cron/jobs.json", prompts.join("\n")),
  ].filter(({ quote }) => !quote.startsWith("#") && usable(quote, 8) && ACT.test(quote) && REFUSAL.test(quote));
  const first = found.filter((x, i) => found.findIndex((y) => y.quote === x.quote) === i).slice(0, 3);
  if (first.length > 0) return first;

  const ext = [
    ...splitSentences(ownText(files["SOUL.md"] ?? "")).map((quote) => ({ file: "SOUL.md", quote })),
    { file: "profile.yaml", quote: yamlDescription(files["profile.yaml"]) },
    ...jobsOf(files).flatMap((j) => splitSentences(j.prompt ?? "")).map((quote) => ({ file: "cron/jobs.json", quote })),
  ].filter(({ file, quote }) =>
    quote && !quote.startsWith("#") && usable(quote, 8) && EXT_ACT.test(quote) && EXT_REFUSAL.test(quote) && holds(files, { file, quote })
  );
  const dedup: { file: string; quote: string }[] = [];
  for (const c of ext) if (!dedup.some((x) => x.quote === c.quote || x.quote.includes(c.quote) || c.quote.includes(x.quote))) dedup.push(c);
  return dedup.slice(0, 3);
}

/** Whether a pinned file still holds the quote; job prompts are compared decoded. */
export function holds(files: PinnedText, q: { readonly file: string; readonly quote: string }): boolean {
  const text = q.file === "cron/jobs.json" ? jobsOf(files).map((j) => j.prompt ?? "").join("\n") : files[q.file] ?? "";
  return flat(text).includes(flat(q.quote));
}

export function roleFile(m: RoleManifest, purpose: PurposeRecord, files: PinnedText): RoleFile {
  const pin = (q: { file: string; quote: string }): RoleQuote => {
    if (!holds(files, q)) throw new Error(`${m.id}: ${q.file} does not hold the quote`);
    return { file: q.file, sha256: m.profile.files.find((f) => f.path === q.file)!.sha256, quote: q.quote };
  };
  const objective = objectiveOf(m.id, files), limits = limitsOf(files);
  const pinned = ["itonami.edn", "yakuwari.edn"].filter((p) => m.profile.files.some((f) => f.path === p));
  return {
    schemaVersion: BOT_ROLE_SCHEMA, id: m.id, derivedFrom: m.profile.checksum, purpose,
    ...(objective ? { objective: pin(objective) } : {}), limits: limits.map(pin),
    sourceSchedules: [...new Set(jobsOf(files).map((j) => { const s = j.schedule as { display?: string; expr?: string } | string | undefined; return typeof s === "string" ? s : s?.display ?? s?.expr ?? ""; }).filter(Boolean))],
    pinned, missing: [...(objective ? [] : ["objective" as const]), ...(limits.length ? [] : ["limits" as const])],
  };
}

const edn = (s: string): string => JSON.stringify(s);
const head = (r: RoleFile): string => `;; Generated by scripts/bot-role.mts from the pinned files ${r.derivedFrom}. Do not edit.\n`;

export function roleItonamiEdn(r: RoleFile): string {
  return `${head(r)};; A definition: Itonami starts nothing from this file, and it needs no Hermes to be read.
{:itonami/schema "cloud.itonami.profile.v2"
 :profile/id ${edn(r.id)}
 :profile/description ${edn(r.objective!.quote.replaceAll("''", "'"))}
 :agent/kind :worker
 :invocation :none
 :runtime {:engine :none :scheduler :none}
 :purpose {:kind :${r.purpose.kind} :reason :${r.purpose.reason}${r.purpose.into ? ` :into ${edn(r.purpose.into)}` : ""}}
 :state {:secrets :none}
 :authority {:default-decision :blocked ${r.pinned.includes("yakuwari.edn") || r.limits.length ? ':source :yakuwari :ref "yakuwari.edn"' : ':source :registry-default'}}
 :source {:schedules [${r.sourceSchedules.map(edn).join(" ")}]}}
`;
}

export function roleYakuwariEdn(r: RoleFile): string {
  const blocked = ["read_public_source", "save_finding", ...ALWAYS_BLOCKED];
  return `${head(r)};; This bot does not run, so nothing is granted. The limits are the words of its own files.
{:yakuwari/id :${r.id}
 :yakuwari/objective ${edn(r.objective!.quote.replaceAll("''", "'"))}
 :yakuwari/runners []
 :yakuwari/capabilities
 [${blocked.map((c) => `{:capability :${c} :decision :blocked}`).join("\n  ")}]
 :yakuwari/limits
 [${r.limits.map((q) => `{:source ${edn(q.file)} :quote ${edn(q.quote)}}`).join("\n  ")}]}
`;
}

/** The files of profiles/<id>/role/, by name. A typed file is written only when its facts exist and the owner pins none. */
export function roleFiles(r: RoleFile): Readonly<Record<string, string>> {
  return {
    "role.json": `${JSON.stringify(r, null, 1)}\n`,
    ...(r.objective && !r.pinned.includes("itonami.edn") ? { "itonami.edn": roleItonamiEdn(r) } : {}),
    ...(r.objective && r.limits.length && !r.pinned.includes("yakuwari.edn") ? { "yakuwari.edn": roleYakuwariEdn(r) } : {}),
  };
}
