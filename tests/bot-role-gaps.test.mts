import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { roleGapsErrors, type BotRoleGapsManifest } from "../ontology/bot-role-gaps.mts";
import type { BotRecords } from "../ontology/bot-record.mts";
import type { RoleFile } from "../ontology/bot-role.mts";
import { manifests } from "../scripts/bot-purpose.mts";

const ROOT = join(import.meta.dirname, "..");
const read = (p: string) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const load = () => {
  const all = manifests();
  const doc = read("catalogs/bot-records.json") as BotRecords;
  const roles = new Map<string, RoleFile>();
  for (const m of all) {
    const rp = join(ROOT, "profiles", m.id, "role", "role.json");
    if (existsSync(rp)) roles.set(m.id, JSON.parse(readFileSync(rp, "utf8")) as RoleFile);
  }
  const manifest = read("catalogs/proposals/bot-role-gaps.json") as BotRoleGapsManifest;
  return { all, doc, roles, manifest };
};

test("published bot-role-gaps manifest matches records and role.json with honest counts", () => {
  const { all, doc, roles, manifest } = load();
  assert.deepEqual(roleGapsErrors(manifest, doc, all, roles), []);
  assert.deepEqual(manifest.counts, {
    total: 25,
    missingBoth: 9,
    missingLimitsOnly: 16,
    byDisposition: {
      "retire-proposal": 5,
      "owner-input-needed": 17,
      "merged-retire-or-pin-limits": 3,
    },
  });
  assert.equal(manifest.requiresOwner, true);
  assert.deepEqual(manifest.authority, { grants: false, default: "blocked" });
});

test("roleGapsErrors refuses missing entries, extra entries, missing mismatch, private data, and authority grant", () => {
  const { all, doc, roles, manifest } = load();
  assert.match(roleGapsErrors({ ...manifest, entries: manifest.entries.slice(1) }, doc, all, roles).join("\n"), /missing from manifest/);
  assert.match(roleGapsErrors({ ...manifest, entries: [...manifest.entries, { ...manifest.entries[0]!, id: "not-a-partial-bot" }] }, doc, all, roles).join("\n"), /not a partial profile/);
  assert.match(roleGapsErrors({ ...manifest, entries: manifest.entries.map((x, i) => (i === 0 ? { ...x, missing: ["objective"] } : x)) }, doc, all, roles).join("\n"), /missing array differs/);
  assert.match(roleGapsErrors({ ...manifest, entries: manifest.entries.map((x, i) => (i === 0 ? { ...x, reason: "email test@example.org" } : x)) }, doc, all, roles).join("\n"), /private data/);
  assert.match(roleGapsErrors({ ...manifest, requiresOwner: false as never }, doc, all, roles).join("\n"), /proposalOnly:true/);
});
