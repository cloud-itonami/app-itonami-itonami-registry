/**
 * Makes one Circle Goal unit by hand, once: no timer, no tool, no network except the model gateway on the node.
 * Rules: ontology/bot-goal-unit.mts.
 *
 *   node scripts/bot-goal-unit.mts --bot ID --records FILE --soul FILE --soul-sha256 HEX --peers DIR --store DIR
 *
 * --records      catalogs/bot-records.json (goal, circle and role of the bot)
 * --soul         the bot's SOUL.md; it must equal the sha256 its manifest pins
 * --peers        saved runs of other bots, <run id>/{result,receipt}.json
 * --store        where the unit is saved in the same layout; it is read back before the receipt says so
 *
 * Exit 3 when the run is refused; nothing is asked and nothing is saved then.
 */
import { createHash, randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { PROPOSAL_FORM, artifactText, checkProposal, choosePeer, goalPrompt, rawCid, type GoalOfBot, type StoredRun } from "../ontology/bot-goal-unit.mts";
import type { BotRecords } from "../ontology/bot-record.mts";

const MODEL = "qwen4-35b-a3b";
const BASE = process.env.BOT_RUN_MURAKUMO_BASE ?? "http://127.0.0.1:18238/v1";
const { values: v } = parseArgs({ options: Object.fromEntries(["bot", "records", "soul", "soul-sha256", "peers", "store"].map((k) => [k, { type: "string" as const }])) });
const need = (k: string): string => { const x = (v as Record<string, string | undefined>)[k]; if (!x) throw new Error(`--${k} is required`); return x; };
const refuse = (why: string): never => { console.error(`refused: ${why}`); process.exit(3); };
const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));

const bot = need("bot"), store = need("store");
const goal = (read(need("records")) as BotRecords).records.find((r) => r.id === bot)?.goal ?? refuse(`${bot} has no Circle Goal`);
const g: GoalOfBot = { bot, goal: goal.goal, circle: goal.circle, role: goal.role };
const soul = readFileSync(need("soul"), "utf8");
if (createHash("sha256").update(soul).digest("hex") !== need("soul-sha256")) refuse("SOUL.md differs from the pinned file");
const dir = need("peers");
const runs: StoredRun[] = existsSync(dir) ? readdirSync(dir).filter((id) => ["result.json", "receipt.json"].every((f) => existsSync(join(dir, id, f))))
  .map((id) => ({ result: read(join(dir, id, "result.json")), receipt: read(join(dir, id, "receipt.json")) })) : [];
const peer = choosePeer(g, runs) ?? refuse(`no usable receipt of another bot in ${g.circle}`);

const startedAt = new Date().toISOString();
const res = await fetch(`${BASE}/chat/completions`, {
  method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(180_000),
  body: JSON.stringify({ model: MODEL, messages: [{ role: "user", content: goalPrompt(g, soul, peer) }], temperature: 0, reasoning_effort: "none", max_tokens: 1200, response_format: PROPOSAL_FORM }),
});
if (!res.ok) throw new Error(`model gateway HTTP ${res.status}`);
const answer = await res.json() as { choices: { message: { content: string } }[]; usage: { prompt_tokens: number; completion_tokens: number } };
const { prompt_tokens: inputTokens, completion_tokens: outputTokens } = answer.usage;
if (![inputTokens, outputTokens].every((n) => Number.isInteger(n) && n > 0)) throw new Error("the model returned no token usage");
const text = artifactText(g, peer, checkProposal(answer.choices[0]!.message.content, peer));
const artifactCid = rawCid(text);

const runId = randomUUID();
const out = join(store, runId);
const base = { runId, botId: `profile:${bot}`, role: g.role, circleId: g.circle, issueId: goal.issue, trigger: "manual", provider: "murakumo", model: MODEL, tools: [], artifactCid,
  peerInputs: [{ botId: peer.receipt.botId, runId: peer.receipt.runId, cid: peer.receipt.artifactCid, completedAt: peer.receipt.completedAt }] };
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "result.json"), `${JSON.stringify({ ...base, text }, null, 1)}\n`, { flag: "wx" });
const storeReadback = rawCid(read(join(out, "result.json")).text) === artifactCid;
writeFileSync(join(out, "receipt.json"), `${JSON.stringify({ ...base, state: "completed", startedAt, completedAt: new Date().toISOString(), storeReadback, inputs: { soulSha256: need("soul-sha256") }, usage: { models: [{ model: MODEL, inputTokens, outputTokens }] } }, null, 1)}\n`, { flag: "wx" });
console.log(JSON.stringify({ runId, bot, peer: peer.receipt.botId, artifactCid, inputTokens, outputTokens, storeReadback }));
