/**
 * Deterministic missing-input manifest for profiles whose typed role files remain partial
 * under ADR 0025 (AWAI-359, AWAI-4687, AWAI-320, AWAI-2831, AWAI-2864).
 *
 * Classifies each remaining partial profile without fabricating objectives, quotes, or limits.
 * Data != Authority: this manifest is a proposal for owner decisions only.
 */
import type { BotRecords, PinnedManifest } from "./bot-record.mts";
import type { Missing, RoleFile } from "./bot-role.mts";

export const BOT_ROLE_GAPS_SCHEMA = "itonami.bot-role-gaps.v1" as const;
export const DISPOSITIONS = ["retire-proposal", "owner-input-needed", "merged-retire-or-pin-limits"] as const;
export type GapDisposition = (typeof DISPOSITIONS)[number];

export interface GapClassification {
  readonly disposition: GapDisposition;
  readonly reason: string;
  readonly ownerAction: string;
}

export const GAP_DISPOSITIONS: Readonly<Record<string, GapClassification>> = {
  // 9 blank profiles (missing both objective and limits)
  "bridgetestclone": {
    disposition: "retire-proposal",
    reason: "Hermes bridge test scaffold with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Approve withdrawal/retirement of test scaffold or supply objective and limits in source repo",
  },
  "bridgetestfresh": {
    disposition: "retire-proposal",
    reason: "Hermes bridge test scaffold with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Approve withdrawal/retirement of test scaffold or supply objective and limits in source repo",
  },
  "default": {
    disposition: "retire-proposal",
    reason: "Generic default Hermes scaffold with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Approve withdrawal/retirement of generic default scaffold or supply objective and limits in source repo",
  },
  "mithril-coder-openrouter": {
    disposition: "retire-proposal",
    reason: "0 chars of own SOUL.md, no profile.yaml description, no cron/jobs.json; names external mithril org (JUN-1836) and denied openrouter rail",
    ownerAction: "Approve withdrawal/retirement due to external org and denied rail boundary",
  },
  "90-docs": {
    disposition: "owner-input-needed",
    reason: "Owned-org profile shell (46 skill files kept) with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Author objective and authority limits (itonami.edn/yakuwari.edn or SOUL.md) in owning repo, or approve retirement",
  },
  "branch-drain": {
    disposition: "owner-input-needed",
    reason: "Owned-org profile shell with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Author objective and authority limits in owning repo, or approve retirement",
  },
  "itonami-carrier": {
    disposition: "owner-input-needed",
    reason: "Owned-org profile shell with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Author objective and authority limits in owning repo, or approve retirement",
  },
  "itonami-souji": {
    disposition: "owner-input-needed",
    reason: "Owned-org profile shell with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Author objective and authority limits in owning repo, or approve retirement",
  },
  "pr-drain": {
    disposition: "owner-input-needed",
    reason: "Owned-org profile shell with 0 chars of own SOUL.md, no profile.yaml description, and no cron/jobs.json",
    ownerAction: "Author objective and authority limits in owning repo, or approve retirement",
  },

  // 16 profiles missing stated authority/action limits only (itonami.edn already passes)
  "gftd-support": {
    disposition: "retire-proposal",
    reason: "GFTD development scope boundary (JUN-1836); 0 chars of own SOUL.md, profile.yaml only describes agentmail.to inbox polling with no stated limits",
    ownerAction: "Approve withdrawal/retirement under JUN-1836 scope boundary",
  },
  "codinator": {
    disposition: "merged-retire-or-pin-limits",
    reason: "Merged into service:itonami-bot-supervisor; pinned files state an objective but no authority/action limits",
    ownerAction: "Retire duplicate profile definition or pin yakuwari.edn in owning repo",
  },
  "fleet-model-watch": {
    disposition: "merged-retire-or-pin-limits",
    reason: "Merged into fleet-capability-watch; pinned files state an objective (0 chars own SOUL.md) but no authority/action limits",
    ownerAction: "Retire duplicate profile definition or pin yakuwari.edn in owning repo",
  },
  "manager": {
    disposition: "merged-retire-or-pin-limits",
    reason: "Merged into service:itonami-bot-supervisor; pinned files state an objective but no authority/action limits",
    ownerAction: "Retire duplicate profile definition or pin yakuwari.edn in owning repo",
  },
  "adsk": {
    disposition: "owner-input-needed",
    reason: "Pinned files state an objective (ad creative generation) but zero explicit authority/action limits on external posting or publishing",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "adska": {
    disposition: "owner-input-needed",
    reason: "Pinned files state an objective (ad operations) but zero explicit authority/action limits on spend, campaigns, or external writes",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "itonami-darkweb-intel": {
    disposition: "owner-input-needed",
    reason: "0 chars of own SOUL.md; profile.yaml states Tor .onion ingest objective but zero explicit authority/action limits",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "itonami-winfix": {
    disposition: "owner-input-needed",
    reason: "Pinned files state Windows startup error watch/fix objective but zero explicit authority/action limits on git push/merge/deploy",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "itonami-winfix-qa": {
    disposition: "owner-input-needed",
    reason: "Pinned files state Windows smoke QA objective but zero explicit authority/action limits",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "kbb-migrator": {
    disposition: "owner-input-needed",
    reason: "Pinned files state nbb-to-kbb migration objective (note: mentions :blocked candidates and gh api merges) with zero explicit refusal/approval limits",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "kotoba-engineer": {
    disposition: "owner-input-needed",
    reason: "Pinned files state minimal role/mission ('jv') with zero explicit authority/action limits",
    ownerAction: "State explicit objective refinement and authority limits in SOUL.md or pin yakuwari.edn (or retire)",
  },
  "kotoba-lang-support": {
    disposition: "owner-input-needed",
    reason: "0 chars of own SOUL.md; profile.yaml only describes agentmail.to inbox polling with zero explicit authority/action limits",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "kotoba-pure-s": {
    disposition: "owner-input-needed",
    reason: "Pinned files state pure-S/cljk parity verification objective (managed reward block excluded per ADR 0025) with zero own authority/action limits",
    ownerAction: "State explicit authority limits outside managed blocks in SOUL.md or pin yakuwari.edn (or retire)",
  },
  "mishima-fast": {
    disposition: "owner-input-needed",
    reason: "0 chars of own SOUL.md; profile.yaml states low-overhead interactive profile objective with zero explicit authority/action limits",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "sahai": {
    disposition: "owner-input-needed",
    reason: "Pinned files state sahai B2/store/tender maintenance objective (coding convention only, no authority/action refusal limits)",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
  "theme-designer": {
    disposition: "owner-input-needed",
    reason: "Pinned files state dark/light mode design and lib dev objective with zero explicit authority/action limits",
    ownerAction: "State explicit authority limits in SOUL.md or pin yakuwari.edn in owning repo (or retire)",
  },
};

export interface RoleGapEntry {
  readonly id: string;
  readonly repository: string;
  readonly commit: string;
  readonly storage: "registry" | "external";
  readonly derivedFrom: string;
  readonly purpose: { readonly kind: string; readonly reason: string; readonly into?: string };
  readonly missing: readonly Missing[];
  readonly disposition: GapDisposition;
  readonly reason: string;
  readonly ownerAction: string;
}

export interface BotRoleGapsManifest {
  readonly schemaVersion: typeof BOT_ROLE_GAPS_SCHEMA;
  readonly basis: string;
  readonly linearIssues: readonly string[];
  readonly authority: { readonly grants: false; readonly default: "blocked" };
  readonly proposalOnly: true;
  readonly grantsAuthority: false;
  readonly requiresOwner: true;
  readonly counts: {
    readonly total: number;
    readonly missingBoth: number;
    readonly missingLimitsOnly: number;
    readonly byDisposition: Readonly<Record<GapDisposition, number>>;
  };
  readonly entries: readonly RoleGapEntry[];
}

const PRIVATE = [/\/(Users|home)\//, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, /\b(127|10)\.\d+\.\d+\.\d+\b/, /\b192\.168\./, /-----BEGIN /];

export function buildRoleGapsManifest(
  doc: BotRecords,
  manifests: readonly (PinnedManifest & { readonly profile: { readonly checksum: string } })[],
  roles: ReadonlyMap<string, RoleFile>,
): BotRoleGapsManifest {
  const byId = new Map(manifests.map((m) => [m.id, m]));
  const partial = doc.records
    .filter((r) => r.kind === "registry-profile" && (r.dimensions.typedProfile.status !== "pass" || r.dimensions.authority.status !== "pass"))
    .sort((a, b) => (a.id < b.id ? -1 : 1));
  const entries: RoleGapEntry[] = partial.map((r) => {
    const m = byId.get(r.id);
    const role = roles.get(r.id);
    const cls = GAP_DISPOSITIONS[r.id];
    if (!m || !role || !cls) throw new Error(`${r.id}: missing manifest, role.json, or GAP_DISPOSITIONS classification`);
    return {
      id: r.id,
      repository: m.profile.repository,
      commit: m.profile.commit,
      storage: m.profile.storage === "registry" ? "registry" : "external",
      derivedFrom: role.derivedFrom,
      purpose: {
        kind: r.purpose!.kind,
        reason: r.purpose!.reason,
        ...(r.purpose!.into ? { into: r.purpose!.into } : {}),
      },
      missing: [...role.missing],
      disposition: cls.disposition,
      reason: cls.reason,
      ownerAction: cls.ownerAction,
    };
  });
  const byDisposition = Object.fromEntries(DISPOSITIONS.map((d) => [d, entries.filter((e) => e.disposition === d).length])) as Record<GapDisposition, number>;
  return {
    schemaVersion: BOT_ROLE_GAPS_SCHEMA,
    basis: "catalogs/bot-records.json and profiles/*/role/role.json (ADR 0025; no fabricated quotes or limits)",
    linearIssues: ["AWAI-359", "AWAI-4687", "AWAI-320", "AWAI-2831", "AWAI-2864"],
    authority: { grants: false, default: "blocked" },
    proposalOnly: true,
    grantsAuthority: false,
    requiresOwner: true,
    counts: {
      total: entries.length,
      missingBoth: entries.filter((e) => e.missing.includes("objective") && e.missing.includes("limits")).length,
      missingLimitsOnly: entries.filter((e) => !e.missing.includes("objective") && e.missing.includes("limits")).length,
      byDisposition,
    },
    entries,
  };
}

export function roleGapsErrors(
  manifest: BotRoleGapsManifest,
  doc: BotRecords,
  manifests: readonly (PinnedManifest & { readonly profile: { readonly checksum: string } })[],
  roles: ReadonlyMap<string, RoleFile>,
): string[] {
  const e: string[] = [];
  if (manifest.schemaVersion !== BOT_ROLE_GAPS_SCHEMA) e.push("schemaVersion mismatch");
  if (manifest.authority?.grants !== false || manifest.authority?.default !== "blocked") e.push("authority must be grants:false default:blocked");
  if (manifest.proposalOnly !== true || manifest.grantsAuthority !== false || manifest.requiresOwner !== true) e.push("must stay proposalOnly:true grantsAuthority:false requiresOwner:true");
  for (const p of PRIVATE) if (p.test(JSON.stringify(manifest))) e.push(`private data matched (${p.source})`);

  const partial = doc.records
    .filter((r) => r.kind === "registry-profile" && (r.dimensions.typedProfile.status !== "pass" || r.dimensions.authority.status !== "pass"))
    .sort((a, b) => (a.id < b.id ? -1 : 1));
  const expectedIds = partial.map((r) => r.id);
  const actualIds = manifest.entries.map((x) => x.id);
  if (new Set(actualIds).size !== actualIds.length) e.push("duplicate entry id");
  for (const id of expectedIds) if (!actualIds.includes(id)) e.push(`${id}: partial profile missing from manifest`);
  for (const id of actualIds) if (!expectedIds.includes(id)) e.push(`${id}: entry is not a partial profile`);

  const byId = new Map(manifests.map((m) => [m.id, m]));
  for (const entry of manifest.entries) {
    const m = byId.get(entry.id);
    const role = roles.get(entry.id);
    if (!DISPOSITIONS.includes(entry.disposition)) e.push(`${entry.id}: invalid disposition ${entry.disposition}`);
    if (!entry.reason.trim() || !entry.ownerAction.trim()) e.push(`${entry.id}: empty reason or ownerAction`);
    if (!role) { e.push(`${entry.id}: role.json missing`); continue; }
    if (entry.derivedFrom !== role.derivedFrom) e.push(`${entry.id}: derivedFrom does not match role.json`);
    if (JSON.stringify(entry.missing) !== JSON.stringify(role.missing)) e.push(`${entry.id}: missing array differs from role.json`);
    if (m && (entry.repository !== m.profile.repository || entry.commit !== m.profile.commit)) e.push(`${entry.id}: pin differs from manifest.json`);
  }

  const expectedBoth = manifest.entries.filter((x) => x.missing.includes("objective") && x.missing.includes("limits")).length;
  const expectedLim = manifest.entries.filter((x) => !x.missing.includes("objective") && x.missing.includes("limits")).length;
  const expectedByDisp = Object.fromEntries(DISPOSITIONS.map((d) => [d, manifest.entries.filter((x) => x.disposition === d).length]));
  if (
    manifest.counts.total !== manifest.entries.length ||
    manifest.counts.missingBoth !== expectedBoth ||
    manifest.counts.missingLimitsOnly !== expectedLim ||
    JSON.stringify(manifest.counts.byDisposition) !== JSON.stringify(expectedByDisp)
  ) {
    e.push("counts do not match entries");
  }
  return e;
}
