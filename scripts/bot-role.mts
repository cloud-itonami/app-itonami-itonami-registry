/**
 * Writes the typed profile and the role file of every registered profile that does not run (ontology/bot-role.mts, ADR 0025).
 *
 *   node scripts/bot-role.mts --sources DIR   DIR/<id>/<pinned path>; each file must equal its pinned sha256
 *   node scripts/bot-role.mts --check         no network: files, pins and records agree; profiles whose files the
 *                                             registry holds are written again from those files and compared
 *
 * Run it after scripts/bot-purpose.mts: the purpose of a profile decides whether it gets run/ or role/.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { fromManifest, score, summarize, type BotRecords } from "../ontology/bot-record.mts";
import { roleFile, roleFiles, type RoleFile, type RoleManifest } from "../ontology/bot-role.mts";
import { manifests, pinnedText } from "./bot-purpose.mts";

const ROOT = join(import.meta.dirname, "..");
const RECORDS = join(ROOT, "catalogs/bot-records.json");
type Manifest = ReturnType<typeof manifests>[number] & RoleManifest;
const all = () => manifests() as Manifest[];
const roleDir = (id: string): string => join(ROOT, "profiles", id, "role");

/** A profile that does not run and whose owner does not pin both typed files. */
export const needsRole = (m: Manifest, purpose: string | undefined): boolean =>
  purpose !== "run" && !["itonami.edn", "yakuwari.edn"].every((p) => m.profile.files.some((f) => f.path === p));

export function problems(doc: BotRecords, list: readonly Manifest[] = all()): string[] {
  const out: string[] = [];
  const purposes = new Map(doc.records.map((r) => [r.id, r.purpose]));
  for (const m of list) {
    const purpose = purposes.get(m.id), dir = roleDir(m.id);
    if (existsSync(dir) !== needsRole(m, purpose?.kind)) { out.push(`${m.id}: role files and purpose disagree`); continue; }
    if (!existsSync(dir)) continue;
    const r: RoleFile = JSON.parse(readFileSync(join(dir, "role.json"), "utf8"));
    if (r.id !== m.id || r.derivedFrom !== m.profile.checksum) out.push(`${m.id}: role files come from an older pin`);
    if (JSON.stringify(r.purpose) !== JSON.stringify(purpose)) out.push(`${m.id}: role.json has another purpose than the record`);
    for (const q of [r.objective, ...r.limits]) if (q && m.profile.files.find((f) => f.path === q.file)?.sha256 !== q.sha256) out.push(`${m.id}: a quote is not from the pinned ${q.file}`);
    const files = roleFiles(r);
    if (readdirSync(dir).sort().join() !== Object.keys(files).sort().join()) out.push(`${m.id}: unexpected role file`);
    for (const [name, body] of Object.entries(files)) if (!existsSync(join(dir, name)) || readFileSync(join(dir, name), "utf8") !== body) out.push(`${m.id}: role/${name} was edited by hand`);
    const own = join(ROOT, "profiles", m.id, "substance");
    if (existsSync(own) && JSON.stringify(roleFile(m, purpose!, pinnedText(m, own))) !== JSON.stringify(r)) out.push(`${m.id}: the pinned files give another role.json`);
  }
  return out;
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { check: { type: "boolean" }, sources: { type: "string" } } });
  if (!values.check && !values.sources) throw new Error("usage: bot-role.mts --check | --sources DIR");
  if (values.sources) {
    const doc = JSON.parse(readFileSync(RECORDS, "utf8")) as BotRecords;
    const purposes = new Map(doc.records.map((r) => [r.id, r.purpose]));
    for (const m of all()) {
      rmSync(roleDir(m.id), { recursive: true, force: true });
      if (!needsRole(m, purposes.get(m.id)?.kind)) continue;
      const files = roleFiles(roleFile(m, purposes.get(m.id)!, pinnedText(m, join(values.sources, m.id))));
      mkdirSync(roleDir(m.id));
      for (const [name, body] of Object.entries(files)) writeFileSync(join(roleDir(m.id), name), body);
    }
    const byId = new Map(all().map((m) => [m.id, m]));
    const records = doc.records.map((r) => {
      const m = byId.get(r.id);
      if (!m) return r;
      const dimensions = { ...r.dimensions, ...fromManifest(m) };
      return { ...r, dimensions, ...score(dimensions) };
    });
    writeFileSync(RECORDS, `${JSON.stringify({ ...doc, summary: summarize(records), records }, null, 1)}\n`);
  }
  const doc = JSON.parse(readFileSync(RECORDS, "utf8")) as BotRecords;
  const found = problems(doc);
  if (found.length) throw new Error(found.join("\n"));
  const { typedProfile, authority } = doc.summary.byDimension["registry-profile"];
  console.log(JSON.stringify({ typedProfile, authority }));
}
