#!/usr/bin/env node
// Builds and checks catalogs/repository-roles.json (AWAI-507). Read-only towards GitHub; needs a logged-in `gh`.
//   node scripts/repository-roles.mts --check     offline: rules, counts, duplicates
//   node scripts/repository-roles.mts --compare   the same, and against the present list of repositories (about 19 calls)
//   node scripts/repository-roles.mts --write     read all repositories again (about 95 calls, 8 minutes)
// Private repositories are counted and never named.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { markersOf, problemsOf, roleOf, SCHEMA, tally, type Catalog, type Entry } from "../ontology/repository-role.mts";

const ORG = "cloud-itonami";
const FILE = join(import.meta.dirname, "..", "catalogs", "repository-roles.json");
const MAX_CALLS = 130;
const TAURI = { tauri1: "src-tauri/tauri.conf.json", tauri2: "tauri/src-tauri/tauri.conf.json", tauri3: "app/src-tauri/tauri.conf.json" } as const;
const BOTS = { hermes: "hermes/profiles", profiles: "profiles", itonami: "itonami/profiles" } as const;

export interface Node {
  name: string; isArchived: boolean; isFork: boolean; visibility: string; licenseInfo: { spdxId: string } | null;
  defaultBranchRef: { target: { oid: string } } | null; root: { entries: { name: string }[] } | null;
  tauri1?: object | null; tauri2?: object | null; tauri3?: object | null;
  hermes?: { entries?: object[] } | null; profiles?: { entries?: object[] } | null; itonami?: { entries?: object[] } | null;
}
export const toEntry = (n: Node): Entry => {
  const pick = <K extends string>(paths: Record<K, string>, has: (key: K) => boolean) => { const k = (Object.keys(paths) as K[]).find(has); return k ? paths[k] : null; };
  const markers = markersOf({
    root: (n.root?.entries ?? []).map((e) => e.name),
    tauri: pick(TAURI, (k) => Boolean(n[k])),
    botProfiles: pick(BOTS, (k) => Boolean(n[k]?.entries?.length)),
  });
  const decided = roleOf({ archived: n.isArchived, fork: n.isFork, markers });
  return {
    repository: `${ORG}/${n.name}`, commit: n.defaultBranchRef?.target.oid ?? null, license: n.licenseInfo?.spdxId ?? null,
    ...(n.isArchived ? { archived: true as const } : {}), ...(n.isFork ? { fork: true as const } : {}), markers, ...decided,
    ...(decided.role === "unresolved" ? { issue: "AWAI-509" } : {}),
  };
};
export function build(nodes: readonly Node[], observedAt: string, reviewed: ReadonlyMap<string, Entry["reviewed"]> = new Map()): Catalog {
  const entries = nodes.filter((n) => n.visibility === "PUBLIC").map(toEntry).map((e) => { const r = reviewed.get(e.repository); return r ? { ...e, reviewed: r } : e; }).sort((a, b) => (a.repository < b.repository ? -1 : 1));
  return {
    schemaVersion: SCHEMA, organization: ORG, observedAt,
    terms: "https://github.com/network-awai/network-awai-apex/blob/main/docs/itonami-dapp-distribution-index.md",
    note: "Role by rule from the files at the pinned commit (ontology/repository-role.mts). Names decide nothing. A role is not a qualification, a release or a licence review; license is what GitHub detects. Private repositories are counted only.",
    unresolvedOwner: "https://linear.app/kotobalabs/issue/AWAI-509",
    counts: {
      total: nodes.length, public: entries.length, privateOmitted: nodes.length - entries.length,
      byRole: tally(entries.map((e) => e.role)), byTerm: tally(entries.map((e) => e.term)),
    },
    entries,
  };
}
export const print = (c: Catalog) => {
  const { entries, ...head } = c;
  return `${JSON.stringify(head, null, 1).slice(0, -2)},\n "entries": [\n${entries.map((e) => `  ${JSON.stringify(e)}`).join(",\n")}\n ]\n}\n`;
};

function pages<T>(size: number, fields: string): T[] {
  const query = `query($o:String!,$c:String){organization(login:$o){repositories(first:${size},after:$c,orderBy:{field:NAME,direction:ASC}){pageInfo{hasNextPage endCursor} nodes{${fields}}}}}`;
  const out: T[] = [];
  let cursor: string | null = null, failures = 0;
  for (let call = 0; call < MAX_CALLS; call++) {
    let page: { pageInfo: { hasNextPage: boolean; endCursor: string }; nodes: T[] };
    try {
      page = JSON.parse(execFileSync("gh", ["api", "graphql", "-f", `query=${query}`, "-F", `o=${ORG}`, ...(cursor ? ["-F", `c=${cursor}`] : [])], { encoding: "utf8", maxBuffer: 1 << 26, stdio: ["ignore", "pipe", "pipe"] })).data.organization.repositories;
    } catch (error) {
      // GitHub answers 502 when a page takes too long. Anything else, or a second one in a row, stops the run.
      if (++failures > 1 || !String((error as { stderr?: string }).stderr).includes("502")) throw error;
      continue;
    }
    failures = 0;
    out.push(...page.nodes);
    if (!page.pageInfo.hasNextPage) return out;
    cursor = page.pageInfo.endCursor;
  }
  throw new Error(`more than ${MAX_CALLS} calls`);
}

if (process.argv[1] === import.meta.filename) {
  const mode = process.argv[2];
  if (mode === "--write") {
    const object = (alias: string, path: string, body: string) => `${alias}:object(expression:"HEAD:${path}"){${body}}`;
    const nodes = process.argv[3] ? (JSON.parse(readFileSync(process.argv[3], "utf8")) as Node[]) : pages<Node>(20, ["name isArchived isFork visibility licenseInfo{spdxId} defaultBranchRef{target{oid}}", object("root", "", "... on Tree{entries{name}}"),
      ...Object.entries(TAURI).map(([k, p]) => object(k, p, "id")), ...Object.entries(BOTS).map(([k, p]) => object(k, p, "... on Tree{entries{name}}"))].join(" "));
    // The reviewed classes are carried over; the rules never write them.
    const reviewed = new Map((JSON.parse(readFileSync(FILE, "utf8")) as Catalog).entries.map((e) => [e.repository, e.reviewed]));
    writeFileSync(FILE, print(build(nodes, process.argv[4] ?? new Date().toISOString().replace(/\.\d+Z$/, "Z"), reviewed)));
  } else if (mode !== "--check" && mode !== "--compare") {
    console.error("usage: repository-roles.mts --check | --compare | --write"); process.exit(2);
  }
  const catalog = JSON.parse(readFileSync(FILE, "utf8")) as Catalog;
  const live = mode === "--compare" ? pages<{ name: string; visibility: string }>(100, "name visibility") : undefined;
  const problems = problemsOf(catalog, live && { names: live.filter((r) => r.visibility === "PUBLIC").map((r) => r.name), privateCount: live.filter((r) => r.visibility !== "PUBLIC").length });
  for (const p of problems.slice(0, 40)) console.error(p);
  console.log(JSON.stringify({ ok: problems.length === 0, problems: problems.length, ...catalog.counts }, null, 1));
  if (problems.length) process.exit(1);
}
