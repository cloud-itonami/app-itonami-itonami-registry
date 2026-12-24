# ADR 0022 A purpose for every profile, and generated run files

Status: accepted, 2026-12-24. AWAI-4687, AWAI-2864.

## Context

239 profiles are registered and one of them had both a typed profile and a role file with a job that can run.
"Every registered bot runs" had no honest denominator: 58 profiles pin no job at all, and most of the others work
in a checkout on the retired host (JUN-1525).

## Decision

1. Every registered profile has one purpose in `catalogs/bot-records.json`: `run`, `merged` (into a bot or service
   that runs and does the same job) or `definition-only`. The rule is `decidePurpose` in `ontology/bot-purpose.mts`.
   It reads only the pinned files and stops at the first condition of `run` that is not met: a repeated job, switched
   on, no checkout, no key, no publishing, no file or private address of the retired host, and someone who takes the
   result. The record quotes the text that decided. A job with reachable inputs and no entry in the tables stops the
   generator, so nothing is put aside in silence.
2. The scored decision is `docs/evidence/awai-4687-bot-purpose-decision.json` (this rule 144, only profiles that
   already pin a role file 122, every enabled job 77; the cost score is equal and cannot change the order).
3. A profile that runs by reading public sources gets `profiles/<id>/run/{watch.json,itonami.edn,yakuwari.edn}`,
   written by `scripts/bot-purpose.mts` and never by hand. The owner's pinned tree and its checksum do not change.
   Each file names the checksum it was generated from; a new pin makes `--check` fail until they are generated again.
4. `yakuwari.edn` grants two rights, reading public sources and saving a finding, and only with the sentence of the
   source that names them. Everything else is blocked, also where the source would allow more.

## Consequences

- Nothing is deleted and nothing starts here. The runner of `cloud-itonami/itonami` decides what it starts and reads
  these files at a pinned commit (ADR 0001).
- CI decides again only for profiles whose files the registry holds. For the others it checks the tables, the
  checksum and the sha256 of each quoted file; the full run needs the pinned sources (`--sources`).
- A `definition-only` profile becomes `run` when its condition changes, for example when its app exists.
- 2026-12-25: `tobari`, `kaikei` and `kaisya` changed to `run`, because the pages and repositories they ask about are
  public now. A watch may name one `peer`: its yakuwari.edn then grants `read_peer_receipt`, with the sentence of the
  source that names the other bot. Five dots of the itonami app are switched off for good and carry a purpose too:
  one is merged, four have no public input (`STOPPED_DOTS`). No owner step holds any of them.
