# OSDK definitions (dual-maintenance mode)

Generated Palantir OSDK definitions for this repository's EDN data
(Kanji #655, Phase 2 / Wave 1, Yataverse item 880).

**The `.edn` files remain canonical.** Nothing here replaces them; every `.edn`
file in the repository is unchanged. The `.mts` files mirror them and are
checked against them by `osdk/parity.mts`. Until cutover, edit the `.edn` and
regenerate; never hand-edit the generated `.mts`. (The generated file headers
say ".mts is canonical"; that is the generator's cutover wording, not the
current mode.)

This directory is not a registry entry: it is not read by `scripts/validate.py`,
`scripts/build_index.py` or the site build, and it grants no runtime authority.

| Path | What |
|---|---|
| `ontology.mts` | `@osdk/maker` ontology: `EdnArtifactIndex` + 652 inferred object types, 652 links, create/modify actions |
| `data/*.osdk.mts` | one typed data module per EDN data file not deferred (617), with `CANONICAL_EDN_FORMS` |
| `index.mts` | barrel with package metadata and module list |
| `parity.mts` | lossless EDN ↔ `.osdk.mts` parity gate, including the deferral rules |
| `tools/edn-parser.mts` | EDN parser vendored unchanged from the generator |

## Commands

```sh
pnpm osdk:parity    # no install needed (Node >= 22.18); exits 1 on any drift
pnpm install        # only for osdk:compile
pnpm osdk:compile   # compiles ontology.mts to osdk/ontology.json (gitignored)
```

CI runs both in `.github/workflows/osdk-parity.yml`.

`osdk:parity` covers the git-tracked `.edn` files only. It skips toolchain
configs (`deps.edn`, `nbb.edn`, `cljk-origin.edn`, …), sensitive files and
GFTD/MITHRIL paths, and fails on: canonical EDN mismatch, source sha256 drift
(the `.edn` changed without regenerating), unmapped keys, tagged-literal count
mismatch, malformed seed records, a data `.edn` with no module that no deferral
rule covers, a module for a deferred file, an unparseable `.edn`, or an orphan
module.

## Deferred files (temporary)

The deferral rules are the `DEFERRAL` constant in `parity.mts`:

| Rule | Files | Reason |
|---|---:|---|
| size above 2 MiB (generator `maxFileBytes`) | 0 | generated modules are about 4x the EDN size |
| path `skills/knowledge/corporate-entity-knowledge/**` | 555 | 10.4 MB of EDN would become 38.5 MB of `.osdk.mts` |

A deferred file has no module, but the gate still parses it and reports it as
`DEFER` with its reason. All 555 deferred files parse, and a local full run
gave 1172/1172 lossless parity, so size is the only reason for the deferral.
This is temporary, until the generator gains a compact row form for large
row-oriented EDN (Kanji #655 spec gap, requested after
cloud-itonami/app-itonami-global-energy-datoms#18); the path rule should then
be removed and the modules generated.

## Provenance

Generated from `origin/main` at `67e2fe5` with the EDN-to-OSDK generator
(Kanji #655), run unmodified with repo-relative source paths,
`maxFileBytes = 2 MiB` and the deferred paths left out of its input:

| File | sha256 |
|---|---|
| `generator.mts` | `2b0d807ac7592ea12b3a01e4caede2a6b0c8ad22c93fa4f4eb2cc39e31a74ebb` |
| `edn-parser.mts` (vendored as `tools/edn-parser.mts`) | `d85210019e88110cdb3724321a133de841497060f2e2db00bbbd1c0ee3203c39` |
| `parity.mts` (generator side) | `3ae886c638de4d01c6eef7ad2658ac1bc4caea297e5d5b0fb087834cbe249e49` |
| `exclusions.mts` | `9c9b29340f19d196d2af26734a22fe683ef828234a2389f61711a8cd0728757c` |
