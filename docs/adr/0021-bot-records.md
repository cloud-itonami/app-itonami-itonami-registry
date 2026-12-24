# ADR 0021 One record per bot: measured maturity and goal

Status: accepted, 2026-12-24. AWAI-4687, AWAI-2864.

## Context

Until 2026-11-21 a controller gave each of 63 bots a generated Linear issue ("Circle Goal / … / profile:*") and
wrote two comments per run. Its acceptance unit is one saved proposal, not the business goal. The controller was
retired with the other host services (JUN-1525); the issues stayed open. Nothing in one place said which bots run.

## Decision

1. `catalogs/bot-records.json` holds one record per bot. The model and its rules are `ontology/bot-record.mts`;
   `scripts/bot-records.mts` builds and checks the file. It extends the registry: every entry in `profiles/` has
   exactly one record, and the typed profile and authority columns must equal what its manifest pins.
2. Eight dimensions, equal weight: typed profile, source files (can a reader still get the pinned commit or a kept copy), authority, scheduler, last run, evaluation, bound app,
   disclosure. A dimension nobody measured is `unmeasured`.
3. The goal, circle, role and acceptance unit of a bot live in its record. A Linear issue is opened only for work
   that someone will do. The scored decision is `docs/evidence/awai-4687-bot-goal-tracking-decision.json`
   (record per bot 143, issue per Circle 102, issue per bot 97; the cost score is equal and cannot change the order).
4. A reached unit means the artifact text was hashed again and equals its recorded CID, and the run has peer input
   CIDs and token usage. `businessGoal` stays `unmeasured`: no run measured a business outcome.

## Consequences

- A record grants no authority and starts no bot (ADR 0001, ADR 0002).
- Profiles removed from the registry (AWAI-3561) keep their goal as `retired-profile`.
- `lastRun` compares with the date of observation, so a file that is not rebuilt gets old, not wrong.
