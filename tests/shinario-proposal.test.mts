import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parseEdnAll } from "../osdk/tools/edn-parser.mts";

const ROOT = join(import.meta.dirname, "..");
const PROPOSAL_DIR = join(ROOT, "catalogs/proposals/shinario");
const PROPOSAL_JSON = join(ROOT, "catalogs/proposals/shinario.json");
const STORE_DESC =
  "類型の人たちの反応をシミュレーションして、判断の材料を作ります。未来を言い当てるものではありません。実在の個人は演じません。外れた結果も公開します。";
const SOURCE_COMMIT = "fd0ff1602a744103f35e2df28e3fcb045daefc17";

function digestOf(path: string): { bytes: number; sha256: string } {
  const data = readFileSync(path);
  return { bytes: data.length, sha256: createHash("sha256").update(data).digest("hex") };
}

test("blueprint.edn parses cleanly and is explicitly deferred in osdk/parity.mts", () => {
  const raw = readFileSync(join(PROPOSAL_DIR, "blueprint.edn"), "utf8");
  const forms = parseEdnAll(raw);
  assert.equal(forms.length, 1);
  const paritySrc = readFileSync(join(ROOT, "osdk/parity.mts"), "utf8");
  assert.ok(
    paritySrc.includes('glob: "catalogs/proposals/shinario/blueprint.edn"'),
    "expected explicit DEFERRAL entry for catalogs/proposals/shinario/blueprint.edn",
  );
});

test("app-descriptor.json satisfies kotoba.app.client-runtime.v1 with operations: [] and SHINARIO-7.5 copy", () => {
  const desc = JSON.parse(readFileSync(join(PROPOSAL_DIR, "app-descriptor.json"), "utf8")) as Record<string, any>;
  assert.equal(desc.schema, "kotoba.app.client-runtime.v1");
  assert.equal(desc.entry, "index.html");
  assert.ok(desc["local-state"] && typeof desc["local-state"] === "object");
  assert.deepEqual(desc.operations, []);
  assert.equal(desc.handlesUserDataOrExternalComms, false);
  assert.equal(desc.dappId, "dapp:shinario");
  assert.equal(desc.specId, "itonami.shinario.rules");
  assert.equal(desc.store?.description, STORE_DESC);
  assert.equal(desc.store?.license, "AGPL-3.0-or-later");
  assert.equal(desc.store?.releaseGate?.requiresOwner, true);
  assert.equal(desc.store?.releaseGate?.liveStorePointerPromoted, false);
  assert.equal(desc.provenance?.sourceCommit, SOURCE_COMMIT);
});

test("PINS.json and shinario.json match disk SHA-256 digests and keep owner gate closed", () => {
  const pins = JSON.parse(readFileSync(join(PROPOSAL_DIR, "PINS.json"), "utf8")) as Record<string, any>;
  assert.equal(pins.cleanRoom, true);
  assert.equal(pins.zeroMiroFishCodeBundled, true);
  assert.deepEqual(pins.vendoredThirdParty, []);
  assert.deepEqual(pins.files, {});
  assert.equal(pins.source?.commit, SOURCE_COMMIT);
  for (const item of pins.proposalArtifacts as Array<{ path: string; bytes: number; sha256: string }>) {
    assert.deepEqual(digestOf(join(PROPOSAL_DIR, item.path)), { bytes: item.bytes, sha256: item.sha256 }, item.path);
  }

  const proposal = JSON.parse(readFileSync(PROPOSAL_JSON, "utf8")) as Record<string, any>;
  assert.equal(proposal.status, "pending-owner-review");
  assert.deepEqual(proposal.authority, { grants: false, default: "blocked" });
  assert.equal(proposal.releaseGate?.requiresOwner, true);
  assert.equal(proposal.releaseGate?.liveStorePointerPromoted, false);
  assert.equal(proposal.releaseGate?.autoMergeAllowed, false);
  assert.equal(proposal.acceptance?.["APP-13.6"]?.ownerConfirmed, false);
  for (const item of proposal.artifacts as Array<{ path: string; bytes: number; sha256: string }>) {
    assert.deepEqual(digestOf(join(ROOT, item.path)), { bytes: item.bytes, sha256: item.sha256 }, item.path);
  }
});
