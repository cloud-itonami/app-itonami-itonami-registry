# Supplemental discovery

These files supplement the Hermes-format index. tools.json identifies tools by provider and native input schema; it is not a tool installer or an authority grant. sources.json pins derivation inputs, with hashes of the original files, not copies of profiles. external-registries.json describes immutable references that need a federation-aware consumer. Generic Hermes clients are not expected to consume these Itonami extensions.

 inventory.json surveys public default-branch filename markers and records selected/deferred ownership decisions. Its snapshot commit differs from a curated entry sourceCommit when that entry intentionally retains an earlier pinned derivation. Private repositories appear only as aggregate counts. Full tree survey does not mean every source file was semantically reviewed.

candidate-reviews.json records the separately dated review of previously pending owners. It pins evidence identities and ownership/registration decisions without copying the original profiles or claiming runtime qualification. The original whole-organization inventory remains dated; registration and review relationships may reference newer source commits.

`targeted-public-sources.json` records specifically reviewed public owners beyond the dated full-organization inventory. It does not assert a full survey of additional organizations. Its pinned registrations are validated alongside inventory provenance.

`proposals/pylori.json` records the source review for six proposed Pylori profiles and the Pylori dapp. The recorded SHA identifies the reviewed Draft PR revision. The profile checksums cover the listed registry-eligible files and use the ADR 0002 tree checksum. Formal registration requires the upstream PR to merge and Legal to confirm, followed by recomputing the digests from the merged revision. The draft review grants no authority and leaves the profiles out of `index.json`.

`proposals/shinario.json` and `proposals/shinario/` (`blueprint.edn`, `app-descriptor.json`, `NOTICE`, `PINS.json`) stage the Shinario (`dapp:shinario` / `itonami.shinario.rules` v1.0.0) Store acceptance proposal for `AWAI-3963` (parent `AWAI-3955`, related `AWAI-4699`), pinned to `cloud-itonami/itonami#533` (`fd0ff1602a744103f35e2df28e3fcb045daefc17`, private `Apache-2.0` repository). `app-descriptor.json` declares `operations: []` and the exact `SHINARIO-7.5` Store description; `NOTICE` and `PINS.json` declare a clean-room pure isomorphic TypeScript implementation with zero MiroFish AGPL-3.0 code bundled and zero vendored third-party files, targeting `AGPL-3.0-or-later` for public Store release. The staged proposal grants no authority (`authority: {grants: false, default: "blocked"}`), stays out of `index.json` and `catalogs/blueprints.json`, and does not promote live Store pointers pending Organizer/Owner confirmation (`requiresOwner: true`).

`proposals/bot-role-gaps.json` (model `ontology/bot-role-gaps.mts`, checked by `node scripts/bot-role-gaps.mts --check`) records the deterministic missing-input manifest for the 25 profiles remaining partial under ADR 0025: 9 blank profiles (`objective` and `limits` missing) and 16 profiles missing stated authority/action limits only. Each entry assigns `retire-proposal`, `owner-input-needed`, or `merged-retire-or-pin-limits` without fabricating source quotes or limits (`requiresOwner: true`, `authority: {grants: false, default: "blocked"}`).

`proposals/bot-disclosure-drafts.json` and `proposals/bot-disclosure-drafts/{gishi,honne,dokushinjutsu,hyoka}.profile.json` (model `ontology/bot-disclosure-drafts.mts`, checked by `node scripts/bot-disclosure-drafts.mts --check`) record the observed live PDS disclosure status of all 7 accounts on `pds.yataverse.com` (`3` live-compliant, `4` pending owner signing broker) and stage reviewed `app.bsky.actor.profile` draft JSONs matching `network-awai/app-itonami-yataverse#508` (`AWAI-4024`). No live write is performed here (`liveWritePerformed: false`, `requiresOwner: true`).

`datasets/{lei,assoc,municipality}.json` index keyed data repositories of the cloud-itonami organization by pinned commit and file sha256 (ADR 0004). They are references, not copies, are not in `index.json`, and change no owning repository. `unverified` entries have no digests because the builder had no local commit object. Regenerate with `scripts/build_dataset_catalog.py --clones <dir>`.

`actors.json` indexes public Kotoba actor repositories by pinned commit and identity-file sha256 (ADR 0011). It is a reference, not a copy, is not in `index.json`, grants no authority, and changes no owning repository. Regenerate with `scripts/build_actor_catalog.py`.

`datasets/lei.json` (185 entries) and `datasets/municipality.json` (62 entries): their repositories were deleted on 2026-11-17 after the substance moved into `skills/knowledge/corporate-entity-knowledge` (ADR 0017) and `skills/knowledge/municipal-ordinance-knowledge` (ADR 0018). The pins and digests stay as historical provenance of those skills; the repository URLs no longer resolve. Read the data from the skills, not from these catalogs.

`bot-records.json` holds one record per bot: seven measured dimensions of its maturity and, where it has one, its goal (ADR 0021). It grants no authority and starts nothing. Check with `node scripts/bot-records.mts --check`.

`repository-roles.json` lists every public repository of the cloud-itonami organization once, with the commit that was read, the files that decided (`markers`), the rule, the role and the owner's term of 2026-11-21: Itonami dapp, Awai app or neither. Private repositories are counted, not named. The rules are in `ontology/repository-role.mts`; a repository's name decides nothing, and what no rule recognises is `unresolved` with its issue. A role is not a release, a licence review or a qualification; that stays in `network-awai/cloud-itonami` `resources/itonami-dapp-qualification.v1.json`, whose class is repeated as `reviewed`. `node scripts/repository-roles.mts --check` works offline, `--compare` refuses gaps, duplicates and names that no longer exist, `--write` reads everything again (about 8 minutes). It replaces the role part of `apps.json`, `blueprints.json` and `actors.json`, which stay as observed on 2026-11-17.

## When a pinned dataset source moves

`scripts/build_municipality_knowledge.py` reads every file from the `archive` pin at the top of `datasets/municipality.json`:

| Field | Meaning | Now |
|---|---|---|
| `archive.repository` | the repository that holds the files | this registry |
| `archive.commit` | a 40-digit commit in which all files exist | the commit that carried them in (#100) |
| `archive.path` | their directory; a file is at `<path>/<city id>/<file name>` | `skills/knowledge/municipal-ordinance-knowledge/references/municipality` |

After moving the files:

1. Merge the move first, then change the changed `archive` fields. `commit` must be on the default branch of `archive.repository`.
2. Leave each entry's `repository`, `commit` and `sha256` as they are. They record where the data came from, and
   `sources.json`, `inventory.json` and the skill's `sourceRefs` name the same commits. A `sha256` that no longer matches
   means the content changed: that is new data, not a move.
3. Try one city, which writes nothing: `python scripts/build_municipality_knowledge.py --check are-abu-dhabi`.
4. Rebuild over the network, `python scripts/build_municipality_knowledge.py`, then from the local copies with
   `--from-copies`. Both must exit 0 and leave `git status` with no change outside your edit.
5. If the skill directory itself moved, also change `SK` in the script and in `tests/test_municipality_knowledge.py`.
6. Run `python scripts/validate.py` and `python -m unittest tests.test_municipality_knowledge tests.test_dataset_catalog`.

`scripts/build_dataset_catalog.py` leaves `municipality.json` alone, because its listing of the deleted repositories would be empty.
