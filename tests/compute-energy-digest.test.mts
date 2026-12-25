import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { chips, csv, digestEdn, digestEntries } from "../scripts/compute-energy-digest.mts";

const EMBER = `Area,Year,Electricity source,Generation (TWh),Generation YoY change (TWh),Capacity (GW)
World,2024,Total generation,90,5,9
World,2025,Total generation,100.5,10.5,10
World,2025,Demand,100.5,10.5,
Japan,2026,Total generation,1,1,1
`;
const H = "Name,Chip manufacturer,Start date,End date,Incomplete,Compute estimate in H100e (median),H100e (5th percentile),H100e (95th percentile),Chip type\n";
const EPOCH = `${H}a,Nvidia,2026-04-01,2026-06-30,,10,8,12,A
b,"Big, Co",2026-04-01,2026-06-30,,30,20,40,B
c,Nvidia,2026-07-01,2026-09-30,True,99,90,110,A
d,Google,2026-07-01,2026-09-30,,50,40,60,T
`;
const read = { retrievedAt: "2026-12-25T00:00:00Z", sha256: "0", updated: null };

test("a quoted cell keeps its comma", () => assert.equal(csv(EPOCH)[1]!["Chip manufacturer"], "Big, Co"));
test("a quarter with an open row is not used, and our own sum is marked with its formula", () => {
  const [published, own] = chips(EPOCH);
  assert.deepEqual([published!.kind, published!.value, published!.range, published!.period], ["published-estimate", 30, [20, 40], "2026-04-01/2026-06-30"]);
  assert.deepEqual([own!.kind, own!.value], ["own-estimate", 40]);
  assert.ok(own!.formula && own!.assumptions!.length);
});
test("only world values of the latest year are taken, unknown stays unknown", () => {
  const e = digestEntries(EMBER, EPOCH);
  assert.deepEqual(e.slice(0, 3).map((x) => [x.id, x.value, x.period]), [["power.generation", 100.5, "2025"], ["power.capacity", 10, "2025"], ["power.demand", 100.5, "2025"]]);
  assert.ok(e.filter((x) => x.kind === "unknown").every((x) => x.value === undefined));
  const text = digestEdn(e, { ember: read, epoch: read }, "2026-12-25T00:00:00Z", "test");
  assert.equal(text.match(/:value-kind :unknown\n   :value nil/g)!.length, 10);
  assert.equal(text.match(/:retrieved-at/g)!.length, 5);
});
test("a missing number stops the digest", () => assert.throws(() => digestEntries(EMBER.replace("100.5,10.5,10\n", ",10.5,10\n"), EPOCH), /no number/));
test("nothing is fetched without an approval", () => {
  const r = spawnSync(process.execPath, ["--no-warnings", "scripts/compute-energy-digest.mts", "--out", "never.edn"], { encoding: "utf8" });
  assert.equal(r.status, 3);
  assert.match(r.stderr, /needs an approval/);
});
