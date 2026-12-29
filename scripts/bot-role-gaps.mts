/**
 * Generates or checks catalogs/proposals/bot-role-gaps.json (model: ontology/bot-role-gaps.mts).
 *
 *   node scripts/bot-role-gaps.mts --write
 *   node scripts/bot-role-gaps.mts --check
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { buildRoleGapsManifest, roleGapsErrors, type BotRoleGapsManifest } from "../ontology/bot-role-gaps.mts";
import type { BotRecords } from "../ontology/bot-record.mts";
import type { RoleFile } from "../ontology/bot-role.mts";
import { manifests } from "./bot-purpose.mts";

const ROOT = join(import.meta.dirname, "..");
const RECORDS = join(ROOT, "catalogs/bot-records.json");
const OUT = join(ROOT, "catalogs/proposals/bot-role-gaps.json");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));

const all = manifests();
const doc = read(RECORDS) as BotRecords;
const roles = new Map<string, RoleFile>();
for (const m of all) {
  const rp = join(ROOT, "profiles", m.id, "role", "role.json");
  if (existsSync(rp)) roles.set(m.id, read(rp) as RoleFile);
}

const { values } = parseArgs({ options: { write: { type: "boolean" }, check: { type: "boolean" } } });
if (values.write) {
  const built = buildRoleGapsManifest(doc, all, roles);
  writeFileSync(OUT, `${JSON.stringify(built, null, 2)}\n`);
}
const manifest = read(OUT) as BotRoleGapsManifest;
const errors = roleGapsErrors(manifest, doc, all, roles);
if (errors.length) throw new Error(errors.join("\n"));
console.log(JSON.stringify(manifest.counts));
