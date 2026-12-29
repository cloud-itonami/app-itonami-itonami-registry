/**
 * Deterministic reviewed PDS disclosure draft JSONs for AWAI-4024 (AWAI-359, AWAI-4687).
 *
 * Mirrors BOT_DISCLOSURE and BOT_ABOUT from network-awai/app-itonami-yataverse/scripts/pds-bot-post.mts (#508).
 * Live writes to pds.yataverse.com require the owner-only signing broker (requiresOwner: true).
 * Zero credentials, zero live writes, Data != Authority.
 */
import { createHash } from "node:crypto";

export const BOT_DISCLOSURE_DRAFTS_SCHEMA = "itonami.bot-disclosure-drafts.v1" as const;
export const PDS_ORIGIN = "https://pds.yataverse.com" as const;
export const OBSERVED_AT = "2026-12-29T12:26:44Z" as const;
export const CORRECTION_URL = "https://github.com/cloud-itonami/app-itonami-itonami-registry/issues" as const;
export const BOT_DISCLOSURE = `awai.network が運営する bot です（自動投稿を含みます）。訂正・苦情の窓口: ${CORRECTION_URL}` as const;

export interface PdsAccountDisclosure {
  readonly botLabel: string;
  readonly did: string;
  readonly handle: string;
  readonly displayName: string;
  readonly about: string;
  readonly observedLive: {
    readonly observedAt: string;
    readonly cid: string;
    readonly liveStatus: "live-compliant" | "pending-owner-broker";
    readonly liveErrors: readonly string[];
  };
  readonly draftPath?: string;
}

export const PDS_ACCOUNTS: readonly PdsAccountDisclosure[] = [
  {
    botLabel: "gishi",
    did: "did:web:gishi.pds.yataverse.com",
    handle: "gishi.pds.yataverse.com",
    displayName: "技師 (Itonami Software Engineer)",
    about: "マージされた変更などの開発の節目を報告します。",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreiaeprrx37tkzawuqkoldl7f4246yv27fhxpy3enf4w3dsfwknq7ge",
      liveStatus: "pending-owner-broker",
      liveErrors: ["missing self-label bot", "names no operator", "has no place to ask for a correction"],
    },
    draftPath: "catalogs/proposals/bot-disclosure-drafts/gishi.profile.json",
  },
  {
    botLabel: "honne",
    did: "did:web:honne.pds.yataverse.com",
    handle: "honne.pds.yataverse.com",
    displayName: "本音 (Honne)",
    about: "公開された音声・映像の観測指標と、仮説としての感情・不一致シグナルを分けて案内します。根拠は Yataverse に保存します。",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreibeh547df6353ldyx5uzjynb3cmnd2mazd64dqmvgd6aluhv4sbb4",
      liveStatus: "pending-owner-broker",
      liveErrors: ["does not say that it is a bot", "missing self-label bot", "names no operator", "has no place to ask for a correction"],
    },
    draftPath: "catalogs/proposals/bot-disclosure-drafts/honne.profile.json",
  },
  {
    botLabel: "dokushinjutsu",
    did: "did:web:dokushinjutsu.pds.yataverse.com",
    handle: "dokushinjutsu.pds.yataverse.com",
    displayName: "読唇術 (Dokushinjutsu)",
    about: "音声のない映像から口の動きを読む評価の指標（CER/WER）を案内します。結果は仮説で、法科学的な判定ではありません。",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreiada76sxbhhscuhpooqe4p7m7nutznfrtesmqsawp7wjoimmky3im",
      liveStatus: "pending-owner-broker",
      liveErrors: ["does not say that it is a bot", "missing self-label bot", "names no operator", "has no place to ask for a correction"],
    },
    draftPath: "catalogs/proposals/bot-disclosure-drafts/dokushinjutsu.profile.json",
  },
  {
    botLabel: "hyoka",
    did: "did:web:hyoka.pds.yataverse.com",
    handle: "hyoka.pds.yataverse.com",
    displayName: "評価 (Hyoka)",
    about: "設計判断の根拠とスコアを公開し、再現できる記録だけを案内します。",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreifpxbqbs7myqp46y4kntavpt3dcatglbtse5j6at67jjglx75lwr4",
      liveStatus: "pending-owner-broker",
      liveErrors: ["does not say that it is a bot", "missing self-label bot", "names no operator", "has no place to ask for a correction"],
    },
    draftPath: "catalogs/proposals/bot-disclosure-drafts/hyoka.profile.json",
  },
  {
    botLabel: "chikyukukan",
    did: "did:web:chikyukukan.pds.yataverse.com",
    handle: "chikyukukan.pds.yataverse.com",
    displayName: "地球空間 (Chikyu-Kukan)",
    about: "公開された地球空間・気象・航行メタデータの観測要約と根拠（B2/IPFS）を案内します。個人情報は扱いません。",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreideu7sl44kyzu6gmh2wfhtcm5o6rjo22ujzfi6r7cacoenbcbkhhy",
      liveStatus: "live-compliant",
      liveErrors: [],
    },
  },
  {
    botLabel: "angoshisan",
    did: "did:web:angoshisan.pds.yataverse.com",
    handle: "angoshisan.pds.yataverse.com",
    displayName: "暗号資産 (Angoshisan)",
    about: "公開されたオンチェーン・カタログ観測の要約と根拠（B2/IPFS）を案内します。投資助言や取引実行は行いません。",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreid2pougoz47mzy32xf7ozhztcwpj3owahl6dhjqovx6yu2gjfqzb4",
      liveStatus: "live-compliant",
      liveErrors: [],
    },
  },
  {
    botLabel: "mangaka",
    did: "did:web:mangaka.pds.yataverse.com",
    handle: "mangaka.pds.yataverse.com",
    displayName: "漫画家 (Mangaka)",
    about: "オリジナル漫画「三分おくれの灯台」を連載しています。物語・絵・写植はすべて AI が生成したものです。\n読む: https://mangaka.itonami.app/",
    observedLive: {
      observedAt: OBSERVED_AT,
      cid: "bafyreidh6s6e4cufjbwoodcq6x44ufuhhmy2gwjbl5yhuvnwfqcuaqet4i",
      liveStatus: "live-compliant",
      liveErrors: [],
    },
  },
];

export interface ProfileRecord {
  readonly $type: "app.bsky.actor.profile";
  readonly displayName: string;
  readonly description: string;
  readonly labels: { readonly $type: "com.atproto.label.defs#selfLabels"; readonly values: readonly [{ readonly val: "bot" }] };
}

export function profileRecord(account: Pick<PdsAccountDisclosure, "displayName" | "about">): ProfileRecord {
  return {
    $type: "app.bsky.actor.profile",
    displayName: account.displayName,
    description: `${account.about}\n${BOT_DISCLOSURE}`,
    labels: {
      $type: "com.atproto.label.defs#selfLabels",
      values: [{ val: "bot" }],
    },
  };
}

const PRIVATE = [/\/(Users|home)\//, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, /\b(127|10)\.\d+\.\d+\.\d+\b/, /\b192\.168\./, /-----BEGIN /];

export function disclosureErrors(record: Partial<ProfileRecord> | { description?: unknown; displayName?: unknown; $type?: unknown; labels?: unknown } | undefined): string[] {
  const e: string[] = [];
  if (record?.$type !== "app.bsky.actor.profile") e.push("$type must be app.bsky.actor.profile");
  if (typeof record?.displayName !== "string" || !record.displayName.trim()) e.push("displayName is missing");
  const labels = record?.labels as { $type?: unknown; values?: readonly { val?: unknown }[] } | undefined;
  if (labels?.$type !== "com.atproto.label.defs#selfLabels" || !labels.values?.some((v) => v.val === "bot")) {
    e.push("missing self-label bot");
  }
  const d = typeof record?.description === "string" ? record.description : "";
  if (!/\bbot\b|ボット/i.test(d)) e.push("does not say that it is a bot");
  if (!d.includes("awai.network")) e.push("names no operator");
  if (!d.includes(CORRECTION_URL)) e.push("has no place to ask for a correction");
  if (/[\w.+-]+@[\w-]+\.\w+/.test(d)) e.push("contains an e-mail address");
  if ([...new Intl.Segmenter("ja").segment(d)].length > 256) e.push("is longer than 256 characters");
  for (const p of PRIVATE) if (p.test(JSON.stringify(record ?? {}))) e.push(`private data matched (${p.source})`);
  return e;
}

export interface DraftDigest {
  readonly botLabel: string;
  readonly did: string;
  readonly path: string;
  readonly bytes: number;
  readonly sha256: string;
}

export interface BotDisclosureDraftsManifest {
  readonly schemaVersion: typeof BOT_DISCLOSURE_DRAFTS_SCHEMA;
  readonly observedAt: string;
  readonly pdsOrigin: typeof PDS_ORIGIN;
  readonly sourceTool: string;
  readonly linearIssues: readonly string[];
  readonly authority: { readonly grants: false; readonly default: "blocked" };
  readonly proposalOnly: true;
  readonly grantsAuthority: false;
  readonly liveWritePerformed: false;
  readonly requiresOwner: true;
  readonly ownerPrerequisite: {
    readonly reason: string;
    readonly brokerScript: string;
    readonly applyScript: string;
    readonly verifyCommand: string;
    readonly rollbackEvidenceDir: string;
    readonly pendingDids: readonly string[];
  };
  readonly counts: {
    readonly totalAccounts: number;
    readonly liveCompliant: number;
    readonly pendingOwnerBroker: number;
    readonly draftsPrepared: number;
  };
  readonly accounts: readonly PdsAccountDisclosure[];
  readonly drafts: readonly DraftDigest[];
}

export const formatDraft = (account: PdsAccountDisclosure): string => `${JSON.stringify(profileRecord(account), null, 2)}\n`;
export const sha256Hex = (text: string): string => createHash("sha256").update(text, "utf8").digest("hex");

export function buildDisclosureManifest(): BotDisclosureDraftsManifest {
  const pending = PDS_ACCOUNTS.filter((a) => a.observedLive.liveStatus === "pending-owner-broker");
  const drafts: DraftDigest[] = pending.map((a) => {
    const body = formatDraft(a);
    return {
      botLabel: a.botLabel,
      did: a.did,
      path: a.draftPath!,
      bytes: Buffer.byteLength(body, "utf8"),
      sha256: sha256Hex(body),
    };
  });
  return {
    schemaVersion: BOT_DISCLOSURE_DRAFTS_SCHEMA,
    observedAt: OBSERVED_AT,
    pdsOrigin: PDS_ORIGIN,
    sourceTool: "https://github.com/network-awai/app-itonami-yataverse/pull/508",
    linearIssues: ["AWAI-4024", "AWAI-359", "AWAI-4687"],
    authority: { grants: false, default: "blocked" },
    proposalOnly: true,
    grantsAuthority: false,
    liveWritePerformed: false,
    requiresOwner: true,
    ownerPrerequisite: {
      reason: "Production PDS writes require the owner-only signing broker for yataverse-pds-prod",
      brokerScript: "scripts/pds-signing-broker.mts run --pds https://pds.yataverse.com --key-ref yataverse-pds-prod --approve prompt --dids " + pending.map((a) => a.did).join(","),
      applyScript: "scripts/pds-bot-post.mts profile --bot <" + pending.map((a) => a.botLabel).join("|") + ">",
      verifyCommand: "node scripts/pds-bot-post.mts check-profiles",
      rollbackEvidenceDir: "network-awai/app-itonami-yataverse/docs/evidence/awai-4024-bot-disclosure-20261224",
      pendingDids: pending.map((a) => a.did),
    },
    counts: {
      totalAccounts: PDS_ACCOUNTS.length,
      liveCompliant: PDS_ACCOUNTS.filter((a) => a.observedLive.liveStatus === "live-compliant").length,
      pendingOwnerBroker: pending.length,
      draftsPrepared: drafts.length,
    },
    accounts: PDS_ACCOUNTS,
    drafts,
  };
}

export function disclosureDraftsErrors(manifest: BotDisclosureDraftsManifest, draftFiles: ReadonlyMap<string, string>): string[] {
  const e: string[] = [];
  if (manifest.schemaVersion !== BOT_DISCLOSURE_DRAFTS_SCHEMA) e.push("schemaVersion mismatch");
  if (manifest.authority?.grants !== false || manifest.authority?.default !== "blocked") e.push("authority must be grants:false default:blocked");
  if (manifest.proposalOnly !== true || manifest.grantsAuthority !== false || manifest.liveWritePerformed !== false || manifest.requiresOwner !== true) {
    e.push("must stay proposalOnly:true grantsAuthority:false liveWritePerformed:false requiresOwner:true");
  }
  for (const p of PRIVATE) if (p.test(JSON.stringify(manifest))) e.push(`private data matched (${p.source})`);

  const pending = manifest.accounts.filter((a) => a.observedLive.liveStatus === "pending-owner-broker");
  const compliant = manifest.accounts.filter((a) => a.observedLive.liveStatus === "live-compliant");
  if (
    manifest.counts.totalAccounts !== manifest.accounts.length ||
    manifest.counts.liveCompliant !== compliant.length ||
    manifest.counts.pendingOwnerBroker !== pending.length ||
    manifest.counts.draftsPrepared !== manifest.drafts.length
  ) {
    e.push("counts do not match accounts/drafts");
  }
  if (manifest.drafts.length !== pending.length) e.push("drafts count must equal pendingOwnerBroker count");
  for (const d of manifest.drafts) {
    const account = manifest.accounts.find((a) => a.botLabel === d.botLabel && a.did === d.did);
    if (!account) { e.push(`${d.botLabel}: draft has no matching account`); continue; }
    if (account.draftPath !== d.path) e.push(`${d.botLabel}: draftPath mismatch`);
    const raw = draftFiles.get(d.path);
    if (raw === undefined) { e.push(`${d.path}: missing draft file`); continue; }
    const expectedRaw = formatDraft(account);
    if (raw !== expectedRaw) e.push(`${d.path}: draft file differs from canonical profileRecord`);
    if (Buffer.byteLength(raw, "utf8") !== d.bytes) e.push(`${d.path}: byte count mismatch`);
    if (sha256Hex(raw) !== d.sha256) e.push(`${d.path}: sha256 mismatch`);
    const parsed = JSON.parse(raw) as ProfileRecord;
    for (const err of disclosureErrors(parsed)) e.push(`${d.path}: ${err}`);
  }
  return e;
}
