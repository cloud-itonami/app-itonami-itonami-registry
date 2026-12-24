// What each repository of the cloud-itonami organisation is, decided by rule from its files (AWAI-507).
// Terms: owner decision 2026-11-21 (JUN-1416), network-awai-apex docs/itonami-dapp-distribution-index.md section 0:
// an Itonami dapp has a bot profile, an Awai app is a Tauri app without one, everything else is neither.
// The name of a repository never decides anything. What no rule recognises stays "unresolved".
// Pure functions: no network, no files. A role grants no authority and says nothing about quality or release.

export type Marker =
  | "tauri" | "bot-profile" | "app-descriptor" | "appview" | "actor" | "service" | "site" | "dataset" | "blueprint" | "library" | "action" | "org-profile";
export type Term = "itonami-dapp" | "awai-app" | "neither" | "unresolved";
export type Role =
  | "itonami-dapp" | "awai-app" | "web-app" | "bot" | "actor" | "service" | "data" | "blueprint" | "site" | "library" | "infrastructure" | "upstream-copy" | "archive" | "unresolved";
export interface Files { root: readonly string[]; tauri: string | null; botProfiles: string | null }
export interface Facts { archived: boolean; fork: boolean; markers: Partial<Record<Marker, string>> }

const first = (root: readonly string[], names: readonly string[]) => names.find((n) => root.includes(n));

/** The markers a repository carries, each with the path that shows it. */
export function markersOf({ root, tauri, botProfiles }: Files): Partial<Record<Marker, string>> {
  const out: Partial<Record<Marker, string>> = {};
  const set = (marker: Marker, path: string | null | undefined) => { if (path) out[marker] = path; };
  set("tauri", tauri);
  set("bot-profile", botProfiles ?? first(root, ["SOUL.md"]));
  set("app-descriptor", first(root, ["kotoba.app.edn", "app-descriptor.json"]));
  set("appview", first(root, ["appview"]));
  set("actor", first(root, ["actor.edn", "actor-manifest.jsonld"]) ?? (root.includes("manifest.edn") ? first(root, ["lex", "wire"]) : undefined));
  set("service", first(root, ["wrangler.jsonc", "wrangler.toml", "worker"]));
  set("dataset", first(root, [".datalad"]) ?? (root.includes("src") ? undefined : first(root, ["data", "datasets"])));
  set("blueprint", first(root, ["blueprint.edn"]));
  set("site", first(root, [".nojekyll", "index.html"]));
  set("library", root.includes("src") ? first(root, ["deps.edn", "package.json", "Cargo.toml", "pyproject.toml", "bb.edn", "nbb.edn"]) : undefined);
  set("action", first(root, ["action.yml", "action.yaml"]));
  set("org-profile", root.includes("profile") && !root.includes("src") ? "profile" : undefined);
  return out;
}

interface Rule { id: string; role: Role; term: Term; reason: string; when: (f: Facts) => boolean }
const app = (f: Facts) => Boolean(f.markers.tauri || f.markers["app-descriptor"]);
/** In this order; the first rule that holds decides. */
export const RULES: readonly Rule[] = [
  { id: "archived", role: "archive", term: "neither", reason: "The repository is archived.", when: (f) => f.archived },
  { id: "fork", role: "upstream-copy", term: "neither", reason: "A copy of somebody else's repository.", when: (f) => f.fork },
  { id: "app-with-bot", role: "itonami-dapp", term: "itonami-dapp", reason: "An app with a bot profile. Wallet, DID and running by itself are not measured here.", when: (f) => app(f) && Boolean(f.markers["bot-profile"]) },
  { id: "tauri-without-bot", role: "awai-app", term: "awai-app", reason: "A Tauri app without a bot profile.", when: (f) => Boolean(f.markers.tauri) },
  { id: "web-app", role: "web-app", term: "neither", reason: "Has an app description or web screen, but no Tauri app and no bot.", when: (f) => Boolean(f.markers["app-descriptor"] || f.markers.appview) },
  { id: "bot-only", role: "bot", term: "neither", reason: "Bot profiles without an app of their own.", when: (f) => Boolean(f.markers["bot-profile"]) },
  { id: "actor", role: "actor", term: "neither", reason: "An actor: a part that runs for others, without a screen.", when: (f) => Boolean(f.markers.actor) },
  { id: "dataset", role: "data", term: "neither", reason: "A data collection without program code of its own.", when: (f) => Boolean(f.markers.dataset) && !f.markers.blueprint },
  { id: "blueprint", role: "blueprint", term: "neither", reason: "The model of a trade, occupation or organisation. Not an app.", when: (f) => Boolean(f.markers.blueprint) },
  { id: "service", role: "service", term: "neither", reason: "A network service.", when: (f) => Boolean(f.markers.service) },
  { id: "site", role: "site", term: "neither", reason: "A static web site.", when: (f) => Boolean(f.markers.site) },
  { id: "library", role: "library", term: "neither", reason: "Program code for other repositories.", when: (f) => Boolean(f.markers.library) },
  { id: "infrastructure", role: "infrastructure", term: "neither", reason: "Serves the organisation or its checks.", when: (f) => Boolean(f.markers.action || f.markers["org-profile"]) },
];

export function roleOf(facts: Facts): { rule: string; role: Role; term: Term } {
  const hit = RULES.find((r) => r.when(facts));
  return hit ? { rule: hit.id, role: hit.role, term: hit.term } : { rule: "none", role: "unresolved", term: "unresolved" };
}

/** `reviewed`: the class a person or agent gave this repository in network-awai/cloud-itonami resources/itonami-dapp-qualification.v1.json, and the name it had there. It says what the repository is meant to be; `role` says what its files are today. */
export interface Entry { repository: string; commit: string | null; license: string | null; archived?: true; fork?: true; markers: Partial<Record<Marker, string>>; rule: string; role: Role; term: Term; issue?: string; reviewed?: { class: string; as: string } }
export interface Catalog {
  schemaVersion: string; organization: string; observedAt: string; terms: string; note: string; unresolvedOwner: string;
  counts: { total: number; public: number; privateOmitted: number; byRole: Record<string, number>; byTerm: Record<string, number> };
  entries: Entry[];
}
export const SCHEMA = "itonami.repository-roles.v1";
export const tally = (values: readonly string[]) => Object.fromEntries([...new Set(values)].sort().map((v) => [v, values.filter((x) => x === v).length]));

/** Everything wrong with a catalogue: gaps, duplicates, hand-made roles, wrong counts. `live` is the present list of public names. */
export function problemsOf(c: Catalog, live?: { names: readonly string[]; privateCount: number }): string[] {
  const out: string[] = [];
  if (c.schemaVersion !== SCHEMA) out.push(`schema is ${c.schemaVersion}`);
  const names = c.entries.map((e) => e.repository);
  for (const n of new Set(names.filter((n, i) => names.indexOf(n) !== i))) out.push(`${n}: listed more than once`);
  if (names.some((n, i) => i > 0 && names[i - 1]! >= n)) out.push("entries are not sorted by name");
  for (const e of c.entries) {
    if (!e.repository.startsWith(`${c.organization}/`)) out.push(`${e.repository}: not in ${c.organization}`);
    if (e.commit !== null && !/^[0-9a-f]{40}$/.test(e.commit)) out.push(`${e.repository}: commit is not pinned`);
    const want = roleOf({ archived: e.archived === true, fork: e.fork === true, markers: e.markers });
    if (want.rule !== e.rule || want.role !== e.role || want.term !== e.term) out.push(`${e.repository}: says ${e.role} (${e.rule}), the rules say ${want.role} (${want.rule})`);
    if ((e.role === "unresolved") !== (e.issue !== undefined)) out.push(`${e.repository}: an unresolved repository, and only that, names its issue`);
  }
  if (c.counts.public !== c.entries.length || c.counts.total !== c.counts.public + c.counts.privateOmitted) out.push("counts do not add up");
  if (JSON.stringify(c.counts.byRole) !== JSON.stringify(tally(c.entries.map((e) => e.role)))) out.push("counts.byRole differs from the entries");
  if (JSON.stringify(c.counts.byTerm) !== JSON.stringify(tally(c.entries.map((e) => e.term)))) out.push("counts.byTerm differs from the entries");
  if (live) {
    const have = new Set(names), now = new Set(live.names.map((n) => `${c.organization}/${n}`));
    for (const n of now) if (!have.has(n)) out.push(`${n}: missing from the catalogue`);
    for (const n of have) if (!now.has(n)) out.push(`${n}: no longer a public repository of ${c.organization}`);
    if (live.privateCount !== c.counts.privateOmitted) out.push(`private repositories: ${live.privateCount} now, ${c.counts.privateOmitted} recorded`);
  }
  return out;
}
