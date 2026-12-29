/**
 * Decides what every registered profile is for and generates the run files of those that should run
 * (rule and tables: ontology/bot-purpose.mts, ADR 0022).
 *
 *   node scripts/bot-purpose.mts --sources DIR   DIR/<id>/<pinned path>; each file must equal its pinned sha256
 *   node scripts/bot-purpose.mts --check         no network: records, tables and run files agree; profiles whose
 *                                                files the registry holds are decided again from those files
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { NO_RECIPIENT, OWN_SCRIPT_CONTRACTS, RUNS_ITS_OWN_SCRIPT, SAME_JOB, STOPPED_DOTS, WATCHES, decidePurpose, runFiles, startContractErrors, watchErrors, watchFile, watchStartContracts, withCatalogue, type PinnedText, type PurposeRecord, type WatchFile } from "../ontology/bot-purpose.mts";
import { fromManifest, score, summarize, type BotRecords, type PinnedManifest } from "../ontology/bot-record.mts";
import { MISSING, type RoleFile } from "../ontology/bot-role.mts";

const ROOT = join(import.meta.dirname, "..");
const RECORDS = join(ROOT, "catalogs/bot-records.json");
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
type Manifest = PinnedManifest & { readonly profile: { readonly checksum: string; readonly files: readonly { path: string; sha256: string }[] } };

/** What profiles/<id>/role/ holds, for the records (written by scripts/bot-role.mts). */
function roleOf(id: string): Pick<PinnedManifest, "role"> {
  const dir = join(ROOT, "profiles", id, "role");
  if (!existsSync(dir)) return {};
  return { role: { files: readdirSync(dir).sort(), missing: (read(join(dir, "role.json")) as RoleFile).missing.map((k) => MISSING[k]) } };
}

export const manifests = (): Manifest[] => readdirSync(join(ROOT, "profiles")).sort()
  .filter((id) => existsSync(join(ROOT, "profiles", id, "manifest.json")))
  .map((id) => ({ ...read(join(ROOT, "profiles", id, "manifest.json")), generatedRun: existsSync(join(ROOT, "profiles", id, "run")), ...roleOf(id) }));

/** Text files of one profile without its skills. A byte that differs from the pin stops everything. */
export function pinnedText(m: Manifest, dir: string): PinnedText {
  return Object.fromEntries(m.profile.files.filter((f) => !f.path.startsWith("skills/") && !f.path.endsWith(".pyc")).map((f) => {
    const bytes = readFileSync(join(dir, f.path));
    if (createHash("sha256").update(bytes).digest("hex") !== f.sha256) throw new Error(`${m.id}/${f.path} differs from its pin`);
    return [f.path, bytes.toString("utf8")];
  }));
}

export const catalogue = (): { id: string; url?: string }[] => read(join(ROOT, "absorbed/hiraku/data/catalog.json")).entries;

/** The run files of one profile, from its pinned text; refuses a right or a source the text does not name. */
export function generate(m: Manifest, files: PinnedText): WatchFile {
  const w = withCatalogue(WATCHES[m.id]!, catalogue());
  const errors = watchErrors(m.id, w, files);
  if (errors.length) throw new Error(errors.join("\n"));
  return watchFile(m.id, w, files, m.profile);
}

export function problems(records: BotRecords, all: readonly Manifest[]): string[] {
  const out: string[] = [];
  const byId = new Map(records.records.map((r) => [r.id, r]));
  const ids = new Set(all.map((m) => m.id));
  for (const id of [...Object.keys(WATCHES), ...Object.keys(SAME_JOB), ...Object.keys(NO_RECIPIENT), ...Object.keys(RUNS_ITS_OWN_SCRIPT)]) if (!ids.has(id)) out.push(`${id}: not a registered profile`);
  const runs = (id: string): boolean => id.startsWith("service:") || byId.get(id)?.purpose?.kind === "run" || (byId.get(id)?.kind === "manimani-dot" && byId.get(id)!.dimensions.scheduler.status === "pass");
  for (const [id, p] of Object.entries(STOPPED_DOTS)) {
    const r = byId.get(id);
    if (JSON.stringify(r?.purpose) !== JSON.stringify(p) || r?.dimensions.scheduler.status !== "not-applicable") out.push(`${id}: the record does not say why the dot is switched off`);
    if (p.into && !runs(p.into)) out.push(`${id}: merged into ${p.into}, which does not run`);
  }
  for (const m of all) {
    const p = byId.get(m.id)?.purpose;
    if (!p) { out.push(`${m.id}: no purpose`); continue; }
    if (p.kind === "merged" && !runs(p.into!)) out.push(`${m.id}: merged into ${p.into}, which does not run`);
    const own = join(ROOT, "profiles", m.id, "substance");
    const same = (a: PurposeRecord): boolean => JSON.stringify(a) === JSON.stringify(p);
    if (existsSync(own)) { if (!same(decidePurpose(m.id, pinnedText(m, own)))) out.push(`${m.id}: the rule gives another purpose`); }
    else if ((p.kind === "run") !== (m.id in WATCHES || m.id in RUNS_ITS_OWN_SCRIPT) || (p.kind === "merged") !== (m.id in SAME_JOB)) out.push(`${m.id}: the tables give another purpose`);
    const dir = join(ROOT, "profiles", m.id, "run");
    if (p.kind === "run") {
      if (!(m.id in WATCHES) && !(m.id in OWN_SCRIPT_CONTRACTS)) out.push(`${m.id}: purpose is run, but no start contract is defined`);
      if (m.id in RUNS_ITS_OWN_SCRIPT) {
        const contract = OWN_SCRIPT_CONTRACTS[m.id];
        if (!contract) out.push(`${m.id}: missing OWN_SCRIPT_CONTRACTS entry`);
        else {
          const pinnedPaths = m.profile.files.map((f) => f.path);
          for (const req of ["itonami.edn", "yakuwari.edn", "cron/jobs.json", RUNS_ITS_OWN_SCRIPT[m.id as keyof typeof RUNS_ITS_OWN_SCRIPT]]) {
            if (!pinnedPaths.includes(req)) out.push(`${m.id}: missing pinned start-contract file ${req}`);
          }
          if (existsSync(own)) {
            const ownFiles = pinnedText(m, own);
            out.push(...startContractErrors(m.id, contract, ownFiles["yakuwari.edn"] ?? "", pinnedPaths, ownFiles["cron/jobs.json"]));
          }
        }
      }
    }
    if (existsSync(dir) !== (m.id in WATCHES)) { out.push(`${m.id}: run files and watch table disagree`); continue; }
    if (!(m.id in WATCHES)) continue;
    const w: WatchFile = read(join(dir, "watch.json"));
    const table = withCatalogue(WATCHES[m.id]!, catalogue());
    if (w.derivedFrom !== m.profile.checksum) out.push(`${m.id}: run files come from an older pin`);
    if (JSON.stringify([w.reads, w.start, w.ask, w.neededBy, w.peer]) !== JSON.stringify([table.reads, table.start, table.ask, table.neededBy, table.peer])) out.push(`${m.id}: watch.json differs from the table`);
    for (const [right, q] of Object.entries(w.rights)) {
      if (q.quote !== (right === "read_peer_receipt" ? table.peer?.named : table.rights[right as keyof typeof table.rights])) out.push(`${m.id}: the right ${right} is not in the table`);
      if (m.profile.files.find((f) => f.path === q.file)?.sha256 !== q.sha256) out.push(`${m.id}: the quote for ${right} is not from the pinned ${q.file}`);
    }
    const files = runFiles(w);
    if (readdirSync(dir).sort().join() !== Object.keys(files).sort().join()) out.push(`${m.id}: unexpected run file`);
    for (const [name, body] of Object.entries(files)) if (!existsSync(join(dir, name)) || readFileSync(join(dir, name), "utf8") !== body) out.push(`${m.id}: run/${name} was edited by hand`);
    out.push(...startContractErrors(m.id, watchStartContracts(w), files["yakuwari.edn"]!));
  }
  return out;
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { check: { type: "boolean" }, "refresh-run": { type: "boolean" }, sources: { type: "string" } } });
  if (!values.check && !values["refresh-run"] && !values.sources) throw new Error("usage: bot-purpose.mts --check | --refresh-run | --sources DIR");
  let all = manifests();
  if (values["refresh-run"]) {
    for (const m of all) {
      if (!(m.id in WATCHES)) continue;
      const dir = join(ROOT, "profiles", m.id, "run");
      const w: WatchFile = read(join(dir, "watch.json"));
      const table = withCatalogue(WATCHES[m.id]!, catalogue());
      if (w.derivedFrom !== m.profile.checksum) throw new Error(`${m.id}: watch.json comes from an older pin`);
      if (JSON.stringify([w.reads, w.start, w.ask, w.neededBy, w.peer]) !== JSON.stringify([table.reads, table.start, table.ask, table.neededBy, table.peer])) throw new Error(`${m.id}: watch.json differs from the table`);
      for (const [right, q] of Object.entries(w.rights)) {
        if (q.quote !== (right === "read_peer_receipt" ? table.peer?.named : table.rights[right as keyof typeof table.rights])) throw new Error(`${m.id}: right ${right} differs from the table`);
        if (m.profile.files.find((f) => f.path === q.file)?.sha256 !== q.sha256) throw new Error(`${m.id}: quote for ${right} differs from pinned ${q.file}`);
      }
      const files = runFiles(w);
      writeFileSync(join(dir, "itonami.edn"), files["itonami.edn"]!);
    }
    all = manifests();
  }
  if (values.sources) {
    const purposes = new Map<string, PurposeRecord>();
    for (const m of all) {
      const files = pinnedText(m, join(values.sources, m.id));
      purposes.set(m.id, decidePurpose(m.id, files));
      const dir = join(ROOT, "profiles", m.id, "run");
      rmSync(dir, { recursive: true, force: true });
      if (!(m.id in WATCHES)) continue;
      mkdirSync(dir);
      for (const [name, body] of Object.entries(runFiles(generate(m, files)))) writeFileSync(join(dir, name), body);
    }
    all = manifests();
    const byId = new Map(all.map((m) => [m.id, m]));
    const doc = read(RECORDS) as BotRecords;
    // The receipt that the records were built from left some switched-off dots out; the job table of the itonami app has them all.
    const like = doc.records.find((r) => r.id === "dot-dokushinjutsu-shushu")!;
    const typed = { status: "pass" as const, detail: "typed job in ontology/bot-jobs.mts of the itonami app", evidence: like.source };
    const missing = Object.keys(STOPPED_DOTS).filter((id) => !doc.records.some((r) => r.id === id)).map((id) => ({ ...like, id, dimensions: { ...like.dimensions, typedProfile: typed } }));
    const records = [...doc.records, ...missing].map((r) => {
      const stopped = STOPPED_DOTS[r.id];
      if (stopped) {
        const dimensions = { ...r.dimensions, scheduler: { status: "not-applicable" as const, detail: `timer switched off: ${stopped.reason}` } };
        const { id, kind, source, score: _s, coveragePct: _c, dimensions: _d, purpose: _p, ...rest } = r;
        return { id, kind, source, purpose: stopped, dimensions, ...score(dimensions), ...rest };
      }
      const m = byId.get(r.id);
      if (!m) return r;
      const dimensions = { ...r.dimensions, ...fromManifest(m) };
      const { id, kind, source, score: _s, coveragePct: _c, dimensions: _d, purpose: _p, ...rest } = r;
      return { id, kind, source, purpose: purposes.get(id)!, dimensions, ...score(dimensions), ...rest };
    });
    writeFileSync(RECORDS, `${JSON.stringify({ ...doc, summary: summarize(records), records }, null, 1)}\n`);
  }
  const doc = read(RECORDS) as BotRecords;
  const found = problems(doc, all);
  if (found.length) throw new Error(found.join("\n"));
  console.log(JSON.stringify(doc.summary.purposes));
}
