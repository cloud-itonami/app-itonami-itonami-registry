# ADR 0024 When a registry bot counts as running, tested and useful

Status: accepted, 2026-12-24. AWAI-4687. Extends ADR 0021 and ADR 0022.

## Context

ADR 0022 names the 16 profiles that should run. Nothing said when one of them really does, and `scheduler`, `lastRun`
and `evaluation` stayed `unmeasured`.

## Decision

1. The runner and its receipts belong to `cloud-itonami/itonami`. `scripts/bot-run-observation.mts` reads its receipts,
   the timers of the bot host and one evaluation, and writes `catalogs/bot-run-observation.json`. That file holds
   times, counts and content ids of receipts. A finding, a ledger line or a log never enters this repository.
2. `scheduler` passes when the timer is active and every job has three completed runs that the timer itself started.
   A manual run or a retry does not count. Fewer runs are `partial`, a timer that is off is `fail`.
3. `evaluation` passes when every recorded case passes. The cases and their rules are in the runner's repository; the
   answers are in `docs/evidence/bot-evaluation.json`. The rules find wrong answers. They do not show that an answer helps.
4. `disclosure` does not apply to these bots: they save proposals on their host and speak to nobody.
5. An outcome is measured in the world, not in the output: the same measure before and after a change, with the
   receipt of both runs, a link to the change and a note that says who made it and how the runs started.
   The first one, `kumiai-sources`, shows a change made by an agent and an after run started by hand. It proves that
   the outcome can be measured, not yet that the bot causes it.

## Consequences

- The records follow from the observation; `--check` fails when one is edited alone.
- A record still starts nothing and grants nothing. An old observation gets old, not wrong.
