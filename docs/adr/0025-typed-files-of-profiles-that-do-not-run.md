# ADR 0025 Typed files of the profiles that do not run

Status: accepted, 2026-12-25. AWAI-4687, AWAI-320, AWAI-322.

## Context

219 of 238 registered profiles do not run (ADR 0022). Most of them exist only in the Hermes layout, so nothing in the
registry said in Itonami's own form what they are for and that they may do nothing.

## Decision

1. `scripts/bot-role.mts` writes `profiles/<id>/role/` for each of them: `role.json` with the facts, and from it
   `itonami.edn` and `yakuwari.edn`. A file that the owner already pins is not written a second time.
2. A fact is a quote of a pinned file with its sha256: what the bot is for (its own description, or a sentence of a
   `SOUL.md` that names this bot) and what it may not do alone. Text that a host adds to every `SOUL.md`, the default
   text of Hermes and the text of another bot are no facts about this bot.
3. A profile without such a sentence gets no typed file. `role.json` and `catalogs/bot-records.json` name the missing
   fact. The generator never fills it in.
4. `yakuwari.edn` blocks every capability, also where the source would allow one: a definition does not act.
   `itonami.edn` says `:invocation :none`. A profile that starts to run gets `run/` instead (ADR 0022).
5. The scored decision is `docs/evidence/awai-4687-typed-files-decision.json`.

## The five open Circle Goal units

`scripts/bot-goal-unit.mts` makes one unit by hand, without a timer and without tools (rules in
`ontology/bot-goal-unit.mts`). Its input is the newest saved result of another bot of the same Circle. Without a
completed receipt whose text still equals its CID, the run is refused before a model is asked, and the answer must
quote the other bot. On 2026-12-25 it was run once each for `aiueos-cfree`, `amu-falsify`, `cyber-maint`,
`itonami-cli-maint` and `physai-cofog-03-2`. The inputs are of 2026-11-20, the last day of the old controller. A unit is
a proposal: no business goal is reached by it, and these five bots still do not run.

## Consequences

- A new pin or a changed purpose makes `--check` fail until the files are generated again (`--sources DIR`).
- CI writes the files again only for profiles whose files the registry holds; for the others it checks the pin, the
  sha256 of each quoted file and that no file was edited by hand.
- An owner who adds the missing sentence, or pins the typed files, takes the profile off the list.
- 2026-12-29: `objectiveOf` accepts an H1 title `# <id> — <description>` (including after a `##` preamble) and a concise non-boilerplate first sentence of a pinned cron prompt; `limitsOf` adds a sentence-joined fallback for wrapped/Japanese limits and `propose-only PRs` only when the raw-line pass finds none. `typedProfile` moved 217 → 229 and `authority` 175 → 213 of 238, with 0 changes to the 175 previously passing profiles; 9 blank profiles and 16 without stated limits remain listed as missing.
- 2026-12-29 (`AWAI-359`): `catalogs/proposals/bot-role-gaps.json` (checked by `scripts/bot-role-gaps.mts --check`) classifies those 9 blank + 16 limit-missing profiles (`retire-proposal`, `owner-input-needed`, or `merged-retire-or-pin-limits`) without fabricating source quotes or limits (`requiresOwner: true`).
