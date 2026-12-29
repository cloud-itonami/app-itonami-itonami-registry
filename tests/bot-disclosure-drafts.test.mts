import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  PDS_ACCOUNTS,
  disclosureDraftsErrors,
  disclosureErrors,
  profileRecord,
  type BotDisclosureDraftsManifest,
} from "../ontology/bot-disclosure-drafts.mts";

const ROOT = join(import.meta.dirname, "..");
const load = () => {
  const manifest = JSON.parse(readFileSync(join(ROOT, "catalogs/proposals/bot-disclosure-drafts.json"), "utf8")) as BotDisclosureDraftsManifest;
  const files = new Map<string, string>();
  for (const d of manifest.drafts) files.set(d.path, readFileSync(join(ROOT, d.path), "utf8"));
  return { manifest, files };
};

test("published PDS disclosure drafts manifest and all 4 draft JSONs are valid and honest", () => {
  const { manifest, files } = load();
  assert.deepEqual(disclosureDraftsErrors(manifest, files), []);
  assert.deepEqual(manifest.counts, { totalAccounts: 7, liveCompliant: 3, pendingOwnerBroker: 4, draftsPrepared: 4 });
  assert.equal(manifest.requiresOwner, true);
  assert.equal(manifest.liveWritePerformed, false);
  for (const a of PDS_ACCOUNTS) assert.deepEqual(disclosureErrors(profileRecord(a)), [], a.botLabel);
});

test("disclosureErrors rejects missing bot label, operator, correction URL, embedded email, and >256 graphemes", () => {
  const good = profileRecord(PDS_ACCOUNTS[0]!);
  assert.deepEqual(disclosureErrors(good), []);
  assert.match(disclosureErrors({ ...good, labels: { $type: "com.atproto.label.defs#selfLabels", values: [] } as never }).join("\n"), /self-label bot/);
  assert.match(disclosureErrors({ ...good, description: good.description.replace("awai.network", "example.org") }).join("\n"), /names no operator/);
  assert.match(disclosureErrors({ ...good, description: good.description.replace(/https:\/\/\S+/, "") }).join("\n"), /correction/);
  assert.match(disclosureErrors({ ...good, description: `${good.description} owner@example.org` }).join("\n"), /e-mail/);
  assert.match(disclosureErrors({ ...good, description: `${good.description}${"あ".repeat(260)}` }).join("\n"), /256 characters/);
});

test("disclosureDraftsErrors detects tampered draft sha256 and forbidden liveWritePerformed flag", () => {
  const { manifest, files } = load();
  const first = manifest.drafts[0]!;
  const tampered = new Map(files);
  tampered.set(first.path, files.get(first.path)!.replace("技師", "偽師"));
  assert.match(disclosureDraftsErrors(manifest, tampered).join("\n"), /sha256 mismatch/);
  assert.match(disclosureDraftsErrors({ ...manifest, liveWritePerformed: true as never }, files).join("\n"), /liveWritePerformed:false/);
});
