// EDN <-> OSDK (.osdk.mts) parity gate for dual-maintenance mode.
//
// The .edn files stay canonical. For every git-tracked EDN data file this
// script parses the .edn, loads its generated osdk/data/*.osdk.mts module and
// checks, losslessly:
//   1. canonical EDN of the source == CANONICAL_EDN_FORMS in the module
//   2. SOURCE_METADATA.sourceSha256 == sha256 of the current .edn bytes
//   3. every EDN key appears in EDN_KEY_MAPPING
//   4. tagged-literal count matches EDN_TAGGED_VALUES
//   5. OSDK_SEED_RECORDS are well-formed
// It also fails when a tracked EDN data file has no module (coverage) or a
// module points at an .edn that no longer exists (orphan).
//
// Deferred files: DEFERRAL (below) lists, explicitly, which tracked EDN data
// files have no module on purpose: those above a size ceiling and those under
// listed path globs. A deferred file is still parsed, so it counts as
// parseable, and is reported as DEFER with its reason, not PASS. A data file
// that matches no deferral rule and has no module is a coverage FAIL, and a
// deferred file that does have a module is a FAIL too.
//
// Run: pnpm osdk:parity   (Node >= 22.18, no install needed)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  canonicalEdnHash,
  diffCanonicalEdn,
  inspectEdnStructure,
  parseEdnAll,
  type EdnValue,
} from "./tools/edn-parser.mts";

const OSDK_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(OSDK_DIR, "..");
const DATA_DIR = join(OSDK_DIR, "data");

// Same exclusion contract as the generator (Kanji #655 exclusions.mts):
// Clojure toolchain configs are not data; sensitive and GFTD/MITHRIL paths are never read.
const TOOLCHAIN_EDN = new Set([
  "deps.edn", "nbb.edn", "bb.edn", "shadow-cljs.edn", "shadow-tests.edn", "shadow-release.edn",
  "squint.edn", "cljk-origin.edn", "deps-lock.edn", "amu-deps-lock.edn", "kotoba.lock.edn",
  "sources.lock.edn", "compiler-pin.edn", "kotoba-harness.pin.edn", "kotoba-lang.pin.edn",
]);
const SENSITIVE_RE =
  /(^|[._-])(secrets?|credentials?|apikey|api-key|private-key|keystore|passwd|tokens?)\.edn$|^secrets?\.edn$/i;
const SENSITIVE_DIR_RE = /^(secrets|\.secrets|credentials|private-keys)$/i;
const FORBIDDEN_RE = /gftd|mithril/i;
const EXCLUDED_DIRS = new Set([
  ".git", "node_modules", ".worktrees", "target", "dist", "build", ".nbb", ".cpcache", ".shadow-cljs",
  ".clj-kondo", ".lsp", ".calva",
]);
const isExcludedDir = (part: string) =>
  FORBIDDEN_RE.test(part) || EXCLUDED_DIRS.has(part) || part.endsWith("-archive") ||
  part.endsWith("-worktrees") || part === "wt" || part.startsWith("wt-");

function excludedReason(rel: string): string | undefined {
  if (FORBIDDEN_RE.test(rel)) return "forbidden-org";
  if (rel.split("/").slice(0, -1).some(isExcludedDir)) return "excluded-dir";
  if (SENSITIVE_RE.test(basename(rel)) || rel.split("/").some((p) => SENSITIVE_DIR_RE.test(p))) return "sensitive-file";
  if (TOOLCHAIN_EDN.has(basename(rel))) return "toolchain-config";
  return undefined;
}

interface OsdkDataModule {
  SOURCE_METADATA?: { relativePath?: string; sourceSha256?: string; dualMaintenanceMode?: string };
  EDN_KEY_MAPPING?: ReadonlyArray<{ ednKey: string }>;
  EDN_TAGGED_VALUES?: readonly unknown[];
  OSDK_SEED_RECORDS?: ReadonlyArray<{ objectApiName?: unknown; record?: { recordId?: unknown } }>;
  CANONICAL_EDN_FORMS?: readonly EdnValue[];
}

// Deferral rules. Temporary until the generator gains a compact row form
// (Kanji #655, requested after global-energy-datoms PR #18): generated modules
// are about 4x the EDN size, so these files stay EDN-only for now.
export const DEFERRAL = {
  // Same ceiling the generator was run with (maxFileBytes = 2 MiB).
  maxFileBytes: 2 * 1024 * 1024,
  // Path globs, each with its reason: `*` matches within one segment, a trailing `/**` everything below.
  pathGlobs: [
    {
      glob: "skills/knowledge/corporate-entity-knowledge/**",
      reason: "555 files, 10.4 MB EDN -> 38.5 MB .osdk.mts; deferred for repo size (Yataverse item 880, option B)",
    },
    {
      glob: "profiles/*/run/*.edn",
      reason: "written from ontology/bot-purpose.mts; scripts/bot-purpose.mts --check compares every byte with that typed source (ADR 0022)",
    },
    {
      glob: "docs/evidence/awai-414-first-digest.edn",
      reason: "a dated record in the EDN form of its profile, written by scripts/compute-energy-digest.mts and never edited (AWAI-414)",
    },
    {
      glob: "profiles/*/role/*.edn",
      reason: "written from ontology/bot-role.mts; scripts/bot-role.mts --check compares every byte with that typed source (ADR 0025)",
    },
    {
      glob: "catalogs/proposals/shinario/blueprint.edn",
      reason: "staged Shinario Store acceptance blueprint awaiting owner review (AWAI-3963 / SHINARIO-7.6); verified by tests/test_shinario_proposal.py and tests/shinario-proposal.test.mts",
    },
  ],
} as const;

// Supports `*` within a segment and a trailing `/**` (everything below a directory).
function globToRegExp(glob: string): RegExp {
  const esc = (t: string) => t.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*");
  const deep = glob.endsWith("/**");
  const body = deep ? glob.slice(0, -3) : glob;
  if (body.includes("**")) throw new Error(`unsupported deferral glob ${glob}`);
  return new RegExp(`^${esc(body)}${deep ? "/.+" : ""}$`);
}
const deferralRules = DEFERRAL.pathGlobs.map((g) => ({ ...g, re: globToRegExp(g.glob) }));

function deferralReason(rel: string, size: number): string | undefined {
  const byPath = deferralRules.find((r) => r.re.test(rel));
  if (byPath) return `path ${byPath.glob}: ${byPath.reason}`;
  if (size > DEFERRAL.maxFileBytes) return `size ${size} bytes > ${DEFERRAL.maxFileBytes}`;
  return undefined;
}

const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

// Only git-tracked files are in scope (.sources/ and .joins/ checkouts are untracked).
const tracked = execFileSync("git", ["-C", REPO_ROOT, "ls-files", "-z", "--", "*.edn"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean)
  .sort();
const excluded = tracked.filter((rel) => excludedReason(rel)).map((rel) => `${rel} (${excludedReason(rel)})`);
const ednData = tracked.filter((rel) => !excludedReason(rel));

const modulesBySource = new Map<string, { file: string; mod: OsdkDataModule }>();
for (const file of (await readdir(DATA_DIR)).filter((f) => f.endsWith(".osdk.mts")).sort()) {
  const mod = (await import(pathToFileURL(join(DATA_DIR, file)).href)) as OsdkDataModule;
  const rel = mod.SOURCE_METADATA?.relativePath;
  if (!rel) throw new Error(`${file}: SOURCE_METADATA.relativePath missing`);
  modulesBySource.set(rel, { file, mod });
}

let passed = 0;
const failures: string[] = [];
const deferred: string[] = [];
const parseErrors: string[] = [];

for (const rel of ednData) {
  const entry = modulesBySource.get(rel);
  const size = (await stat(join(REPO_ROOT, rel))).size;
  const deferReason = deferralReason(rel, size);
  if (!entry && !deferReason) {
    failures.push(`${rel}: no osdk/data/*.osdk.mts module (coverage gap)`);
    continue;
  }
  if (entry && deferReason) {
    failures.push(`${rel} <- osdk/data/${entry.file}: module present for a deferred file (${deferReason})`);
    continue;
  }
  const raw = await readFile(join(REPO_ROOT, rel), "utf8");
  let forms: EdnValue[];
  try {
    forms = parseEdnAll(raw);
  } catch (e) {
    parseErrors.push(`${rel}: ${(e as Error).message}`);
    continue;
  }
  if (!entry) {
    deferred.push(`${rel} (${deferReason}; ${forms.length} form(s) parsed; no module by design)`);
    continue;
  }
  const { mod, file } = entry;
  const issues: string[] = [];
  const exported = (mod.CANONICAL_EDN_FORMS ?? []) as readonly EdnValue[];
  if (!Array.isArray(mod.CANONICAL_EDN_FORMS)) issues.push("CANONICAL_EDN_FORMS missing");
  if (canonicalEdnHash(forms) !== canonicalEdnHash(exported)) {
    const diffs = diffCanonicalEdn(forms, exported, 5);
    issues.push(`canonical EDN mismatch at ${diffs.map((d) => d.path).join(", ") || "(root)"}`);
  }
  const srcSha = sha256(raw);
  if (mod.SOURCE_METADATA?.sourceSha256 !== srcSha) {
    issues.push(`source sha256 drift (module=${String(mod.SOURCE_METADATA?.sourceSha256).slice(0, 12)} edn=${srcSha.slice(0, 12)}); regenerate`);
  }
  if (mod.SOURCE_METADATA?.dualMaintenanceMode !== "mts-canonical-edn-retained") {
    issues.push(`unexpected dualMaintenanceMode ${String(mod.SOURCE_METADATA?.dualMaintenanceMode)}`);
  }
  const stats = inspectEdnStructure(forms);
  const mapped = new Set((mod.EDN_KEY_MAPPING ?? []).map((k) => k.ednKey));
  const missing = stats.keys.filter((k) => !mapped.has(k.ednKey));
  if (missing.length > 0) issues.push(`${missing.length} EDN key(s) unmapped, e.g. ${missing[0].ednKey}`);
  if ((mod.EDN_TAGGED_VALUES ?? []).length !== stats.taggedValues.length) {
    issues.push(`tagged literal count ${String(mod.EDN_TAGGED_VALUES?.length)} != ${stats.taggedValues.length}`);
  }
  if (
    !Array.isArray(mod.OSDK_SEED_RECORDS) ||
    mod.OSDK_SEED_RECORDS.some((r) => typeof r?.objectApiName !== "string" || typeof r?.record?.recordId !== "string")
  ) {
    issues.push("OSDK_SEED_RECORDS missing or malformed");
  }
  if (issues.length === 0) {
    passed += 1;
    console.log(`PASS ${rel} <- osdk/data/${file}`);
  } else {
    failures.push(`${rel} <- osdk/data/${file}: ${issues.join("; ")}`);
  }
}

for (const rel of modulesBySource.keys()) {
  if (!ednData.includes(rel)) failures.push(`${rel}: module present but .edn is not a tracked data file (orphan)`);
}

for (const d of deferred) console.log(`DEFER ${d}`);
for (const e of excluded) console.log(`SKIP ${e}`);
for (const e of parseErrors) console.error(`PARSE-ERROR ${e}`);
for (const f of failures) console.error(`FAIL ${f}`);
const parseable = ednData.length - parseErrors.length;
console.log(
  `[osdk:parity] edn-data=${ednData.length} parseable=${parseable} passed=${passed} deferred=${deferred.length} failed=${failures.length} parse-errors=${parseErrors.length} excluded=${excluded.length}`,
);
if (failures.length > 0 || parseErrors.length > 0) process.exitCode = 1;
