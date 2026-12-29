/**
 * Generates or checks catalogs/proposals/bot-disclosure-drafts.json and per-account draft JSONs (AWAI-4024).
 *
 *   node scripts/bot-disclosure-drafts.mts --write
 *   node scripts/bot-disclosure-drafts.mts --check
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import {
  PDS_ACCOUNTS,
  buildDisclosureManifest,
  disclosureDraftsErrors,
  formatDraft,
  type BotDisclosureDraftsManifest,
} from "../ontology/bot-disclosure-drafts.mts";

const ROOT = join(import.meta.dirname, "..");
const MANIFEST_PATH = join(ROOT, "catalogs/proposals/bot-disclosure-drafts.json");
const DRAFT_DIR = join(ROOT, "catalogs/proposals/bot-disclosure-drafts");

const { values } = parseArgs({ options: { write: { type: "boolean" }, check: { type: "boolean" } } });
if (values.write) {
  mkdirSync(DRAFT_DIR, { recursive: true });
  for (const a of PDS_ACCOUNTS) {
    if (a.observedLive.liveStatus !== "pending-owner-broker" || !a.draftPath) continue;
    writeFileSync(join(ROOT, a.draftPath), formatDraft(a));
  }
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(buildDisclosureManifest(), null, 2)}\n`);
}
const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8")) as BotDisclosureDraftsManifest;
const files = new Map<string, string>();
for (const d of manifest.drafts) {
  const full = join(ROOT, d.path);
  if (existsSync(full)) files.set(d.path, readFileSync(full, "utf8"));
}
const errors = disclosureDraftsErrors(manifest, files);
if (errors.length) throw new Error(errors.join("\n"));
console.log(JSON.stringify(manifest.counts));
