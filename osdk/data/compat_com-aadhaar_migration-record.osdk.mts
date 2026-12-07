// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-aadhaar/migration-record.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-aadhaar/migration-record.edn",
  "sourceSha256": "35f8f1915a48d09e2b596ca58b9b91cd8a9bc41286875fef270b0737fb9211fc",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAadhaarMigrationRecordRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":amu",
    "keyKind": "keyword",
    "localName": "amu",
    "osdkProperty": "amu",
    "occurrences": 2
  },
  {
    "ednKey": ":amu-check",
    "keyKind": "keyword",
    "localName": "amu-check",
    "osdkProperty": "amuCheck",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-compile-native",
    "keyKind": "keyword",
    "localName": "amu-compile-native",
    "osdkProperty": "amuCompileNative",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-measured-against",
    "keyKind": "keyword",
    "localName": "amu-measured-against",
    "osdkProperty": "amuMeasuredAgainst",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-pin-relationship",
    "keyKind": "keyword",
    "localName": "amu-pin-relationship",
    "osdkProperty": "amuPinRelationship",
    "occurrences": 1
  },
  {
    "ednKey": ":as-float",
    "keyKind": "keyword",
    "localName": "as-float",
    "osdkProperty": "asFloat",
    "occurrences": 1
  },
  {
    "ednKey": ":as-of",
    "keyKind": "keyword",
    "localName": "as-of",
    "osdkProperty": "asOf",
    "occurrences": 3
  },
  {
    "ednKey": ":assessment",
    "keyKind": "keyword",
    "localName": "assessment",
    "osdkProperty": "assessment",
    "occurrences": 1
  },
  {
    "ednKey": ":baseline-paths",
    "keyKind": "keyword",
    "localName": "baseline-paths",
    "osdkProperty": "baselinePaths",
    "occurrences": 1
  },
  {
    "ednKey": ":blocked-layers",
    "keyKind": "keyword",
    "localName": "blocked-layers",
    "osdkProperty": "blockedLayers",
    "occurrences": 1
  },
  {
    "ednKey": ":builds",
    "keyKind": "keyword",
    "localName": "builds",
    "osdkProperty": "builds",
    "occurrences": 1
  },
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 1
  },
  {
    "ednKey": ":check-exit",
    "keyKind": "keyword",
    "localName": "check-exit",
    "osdkProperty": "checkExit",
    "occurrences": 1
  },
  {
    "ednKey": ":claim",
    "keyKind": "keyword",
    "localName": "claim",
    "osdkProperty": "claim",
    "occurrences": 1
  },
  {
    "ednKey": ":classifications",
    "keyKind": "keyword",
    "localName": "classifications",
    "osdkProperty": "classifications",
    "occurrences": 1
  },
  {
    "ednKey": ":command",
    "keyKind": "keyword",
    "localName": "command",
    "osdkProperty": "command",
    "occurrences": 5
  },
  {
    "ednKey": ":component-boundary",
    "keyKind": "keyword",
    "localName": "component-boundary",
    "osdkProperty": "componentBoundary",
    "occurrences": 1
  },
  {
    "ednKey": ":consumer-cutover",
    "keyKind": "keyword",
    "localName": "consumer-cutover",
    "osdkProperty": "consumerCutover",
    "occurrences": 1
  },
  {
    "ednKey": ":consumers",
    "keyKind": "keyword",
    "localName": "consumers",
    "osdkProperty": "consumers",
    "occurrences": 1
  },
  {
    "ednKey": ":disposition",
    "keyKind": "keyword",
    "localName": "disposition",
    "osdkProperty": "disposition",
    "occurrences": 1
  },
  {
    "ednKey": ":executed",
    "keyKind": "keyword",
    "localName": "executed",
    "osdkProperty": "executed",
    "occurrences": 1
  },
  {
    "ednKey": ":exit",
    "keyKind": "keyword",
    "localName": "exit",
    "osdkProperty": "exit",
    "occurrences": 2
  },
  {
    "ednKey": ":isolated",
    "keyKind": "keyword",
    "localName": "isolated",
    "osdkProperty": "isolated",
    "occurrences": 1
  },
  {
    "ednKey": ":jvm-free-process-proof",
    "keyKind": "keyword",
    "localName": "jvm-free-process-proof",
    "osdkProperty": "jvmFreeProcessProof",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.lang.q9.migration-record/version",
    "keyKind": "keyword",
    "namespace": "kotoba.lang.q9.migration-record",
    "localName": "version",
    "osdkProperty": "kotobaLangQ9MigrationRecordVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":language-subset-gaps-measured-20260903",
    "keyKind": "keyword",
    "localName": "language-subset-gaps-measured-20260903",
    "osdkProperty": "languageSubsetGapsMeasured20260903",
    "occurrences": 1
  },
  {
    "ednKey": ":language-subset-gaps-remeasured-20260909",
    "keyKind": "keyword",
    "localName": "language-subset-gaps-remeasured-20260909",
    "osdkProperty": "languageSubsetGapsRemeasured20260909",
    "occurrences": 1
  },
  {
    "ednKey": ":layers-compared",
    "keyKind": "keyword",
    "localName": "layers-compared",
    "osdkProperty": "layersCompared",
    "occurrences": 1
  },
  {
    "ednKey": ":measured-divergence",
    "keyKind": "keyword",
    "localName": "measured-divergence",
    "osdkProperty": "measuredDivergence",
    "occurrences": 1
  },
  {
    "ednKey": ":message",
    "keyKind": "keyword",
    "localName": "message",
    "osdkProperty": "message",
    "occurrences": 2
  },
  {
    "ednKey": ":native-compile-exit",
    "keyKind": "keyword",
    "localName": "native-compile-exit",
    "osdkProperty": "nativeCompileExit",
    "occurrences": 1
  },
  {
    "ednKey": ":no-native-workaround",
    "keyKind": "keyword",
    "localName": "no-native-workaround",
    "osdkProperty": "noNativeWorkaround",
    "occurrences": 1
  },
  {
    "ednKey": ":not-proven-to-be-a-language-gap",
    "keyKind": "keyword",
    "localName": "not-proven-to-be-a-language-gap",
    "osdkProperty": "notProvenToBeALanguageGap",
    "occurrences": 1
  },
  {
    "ednKey": ":not-reshaped",
    "keyKind": "keyword",
    "localName": "not-reshaped",
    "osdkProperty": "notReshaped",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 3
  },
  {
    "ednKey": ":oracle-harness",
    "keyKind": "keyword",
    "localName": "oracle-harness",
    "osdkProperty": "oracleHarness",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle-parity",
    "keyKind": "keyword",
    "localName": "oracle-parity",
    "osdkProperty": "oracleParity",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle-retained",
    "keyKind": "keyword",
    "localName": "oracle-retained",
    "osdkProperty": "oracleRetained",
    "occurrences": 1
  },
  {
    "ednKey": ":original-blocked-reason",
    "keyKind": "keyword",
    "localName": "original-blocked-reason",
    "osdkProperty": "originalBlockedReason",
    "occurrences": 1
  },
  {
    "ednKey": ":passes",
    "keyKind": "keyword",
    "localName": "passes",
    "osdkProperty": "passes",
    "occurrences": 1
  },
  {
    "ednKey": ":path-mapping",
    "keyKind": "keyword",
    "localName": "path-mapping",
    "osdkProperty": "pathMapping",
    "occurrences": 1
  },
  {
    "ednKey": ":probe",
    "keyKind": "keyword",
    "localName": "probe",
    "osdkProperty": "probe",
    "occurrences": 1
  },
  {
    "ednKey": ":probes",
    "keyKind": "keyword",
    "localName": "probes",
    "osdkProperty": "probes",
    "occurrences": 1
  },
  {
    "ednKey": ":reached-by-this-component",
    "keyKind": "keyword",
    "localName": "reached-by-this-component",
    "osdkProperty": "reachedByThisComponent",
    "occurrences": 1
  },
  {
    "ednKey": ":record-author",
    "keyKind": "keyword",
    "localName": "record-author",
    "osdkProperty": "recordAuthor",
    "occurrences": 1
  },
  {
    "ednKey": ":refusal",
    "keyKind": "keyword",
    "localName": "refusal",
    "osdkProperty": "refusal",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":reproduces",
    "keyKind": "keyword",
    "localName": "reproduces",
    "osdkProperty": "reproduces",
    "occurrences": 1
  },
  {
    "ednKey": ":residual-risk",
    "keyKind": "keyword",
    "localName": "residual-risk",
    "osdkProperty": "residualRisk",
    "occurrences": 1
  },
  {
    "ednKey": ":rollback",
    "keyKind": "keyword",
    "localName": "rollback",
    "osdkProperty": "rollback",
    "occurrences": 1
  },
  {
    "ednKey": ":rows-claimed-rejected",
    "keyKind": "keyword",
    "localName": "rows-claimed-rejected",
    "osdkProperty": "rowsClaimedRejected",
    "occurrences": 1
  },
  {
    "ednKey": ":rows-that-reproduce",
    "keyKind": "keyword",
    "localName": "rows-that-reproduce",
    "osdkProperty": "rowsThatReproduce",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 6
  },
  {
    "ednKey": ":summary",
    "keyKind": "keyword",
    "localName": "summary",
    "osdkProperty": "summary",
    "occurrences": 1
  },
  {
    "ednKey": ":superseded-by",
    "keyKind": "keyword",
    "localName": "superseded-by",
    "osdkProperty": "supersededBy",
    "occurrences": 1
  },
  {
    "ednKey": ":the-limit-of-a-check-only-table",
    "keyKind": "keyword",
    "localName": "the-limit-of-a-check-only-table",
    "osdkProperty": "theLimitOfACheckOnlyTable",
    "occurrences": 1
  },
  {
    "ednKey": ":the-method-error",
    "keyKind": "keyword",
    "localName": "the-method-error",
    "osdkProperty": "theMethodError",
    "occurrences": 1
  },
  {
    "ednKey": ":the-one-disagreement",
    "keyKind": "keyword",
    "localName": "the-one-disagreement",
    "osdkProperty": "theOneDisagreement",
    "occurrences": 1
  },
  {
    "ednKey": ":trim",
    "keyKind": "keyword",
    "localName": "trim",
    "osdkProperty": "trim",
    "occurrences": 1
  },
  {
    "ednKey": ":vector-of-maps-constant",
    "keyKind": "keyword",
    "localName": "vector-of-maps-constant",
    "osdkProperty": "vectorOfMapsConstant",
    "occurrences": 1
  },
  {
    "ednKey": ":verdict-on-that-reason",
    "keyKind": "keyword",
    "localName": "verdict-on-that-reason",
    "osdkProperty": "verdictOnThatReason",
    "occurrences": 1
  },
  {
    "ednKey": ":verification",
    "keyKind": "keyword",
    "localName": "verification",
    "osdkProperty": "verification",
    "occurrences": 1
  },
  {
    "ednKey": ":vocabulary-mismatch",
    "keyKind": "keyword",
    "localName": "vocabulary-mismatch",
    "osdkProperty": "vocabularyMismatch",
    "occurrences": 1
  },
  {
    "ednKey": ":was-recorded-pass-in-the-previous-round",
    "keyKind": "keyword",
    "localName": "was-recorded-pass-in-the-previous-round",
    "osdkProperty": "wasRecordedPassInThePreviousRound",
    "occurrences": 1
  },
  {
    "ednKey": ":wave",
    "keyKind": "keyword",
    "localName": "wave",
    "osdkProperty": "wave",
    "occurrences": 1
  },
  {
    "ednKey": ":what-changed-in-this-revision",
    "keyKind": "keyword",
    "localName": "what-changed-in-this-revision",
    "osdkProperty": "whatChangedInThisRevision",
    "occurrences": 1
  },
  {
    "ednKey": ":why-that-matters",
    "keyKind": "keyword",
    "localName": "why-that-matters",
    "osdkProperty": "whyThatMatters",
    "occurrences": 1
  },
  {
    "ednKey": "aadhaar.main",
    "keyKind": "string",
    "localName": "aadhaar.main",
    "osdkProperty": "aadhaarMain",
    "occurrences": 1
  },
  {
    "ednKey": "schema/aadhaar.kotoba-schema",
    "keyKind": "string",
    "localName": "schema/aadhaar.kotoba-schema",
    "osdkProperty": "schemaAadhaarKotobaSchema",
    "occurrences": 1
  },
  {
    "ednKey": "src/aadhaar/main.cljk",
    "keyKind": "string",
    "localName": "src/aadhaar/main.cljk",
    "osdkProperty": "srcAadhaarMainCljk",
    "occurrences": 1
  },
  {
    "ednKey": "src/aadhaar/page_limit.kotoba",
    "keyKind": "string",
    "localName": "src/aadhaar/page_limit.kotoba",
    "osdkProperty": "srcAadhaarPageLimitKotoba",
    "occurrences": 1
  },
  {
    "ednKey": "src/aadhaar/whole_component.kotoba",
    "keyKind": "string",
    "localName": "src/aadhaar/whole_component.kotoba",
    "osdkProperty": "srcAadhaarWholeComponentKotoba",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAadhaarMigrationRecordRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/migration-record.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/migration-record.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/migration-record.edn#root",
      "kotobaLangQ9MigrationRecordVersion": 2,
      "repository": "orgs/kotoba-lang/com-aadhaar",
      "asOf": "2026-09-09",
      "wave": ":wave-1",
      "disposition": ":partial-and-running",
      "recordAuthor": "whole-component port + re-measurement, 2026-09-09",
      "whatChangedInThisRevision": "Version 1 recorded :disposition :blocked on the strength of a language-subset\n  gap table measured 2026-09-03 against amu 57ba0ee0. That record's own\n  :residual-risk said to re-run the probes after any amu frontend landing.\n  This is that re-run, against amu 6ffc1d71, plus the whole-component port the\n  re-run showed was possible.\n\n  The old table is NOT deleted -- it is kept below under\n  :language-subset-gaps-measured-20260903 with each claim next to what replaced\n  it, because the SHAPE of its error is the most useful thing in this file.\n\n  The disposition moves from :blocked to :partial-and-running. Not to\n  :complete: one layer is genuinely blocked, and unlike the com-aave sibling\n  this component REACHES it.",
      "baselinePaths": "[\"src/aadhaar/main.cljk\",\"src/aadhaar/page_limit.kotoba\",\"src/aadhaar/whole_component.kotoba\",\"schema/aadhaar.kotoba-schema\"]",
      "classifications": "{\"src/aadhaar/main.cljk\":\":retained-oracle\",\"src/aadhaar/page_limit.kotoba\":\":kotoba-only\",\"src/aadhaar/whole_component.kotoba\":\":whole-component-entry\",\"schema/aadhaar.kotoba-schema\":\":generated\"}",
      "amuMeasuredAgainst": "6ffc1d71",
      "amuPinRelationship": "The west pin for amu is 2451634067a9676f5f063ea17121f8dac278eee6. 6ffc1d71 is\n  that pin plus two commits; the pin is an ancestor (verified with\n  git merge-base --is-ancestor). Three different amu shas appear across the\n  three rounds of measurement on this repo -- 57ba0ee0 (2026-09-03),\n  13acc443 (a partial re-measure), 6ffc1d71 (this one) -- so every claim below\n  names its sha instead of saying 'current'.",
      "componentBoundary": "src/aadhaar/whole_component.kotoba is the whole public surface of\n  aadhaar.main as ONE component entry: the six-entity table, the thirty routes,\n  coercion, the store, validation, filtering, pagination, relationship\n  expansion, all five handlers, healthz and start. It was not shrunk to a\n  decision core and the domain was not reshaped to fit the backend.\n\n  Two structural choices, both forced by measurement and both documented in the\n  file's header:\n    * rows cross as JSON TEXT rather than as :document, because :document\n      passes `amu check` and is refused by the aarch64 backend (exit 70). For a\n      REST actor this is the wire format the component already speaks, not a\n      reshaping.\n    * the store is THREADED rather than held in an atom, because ambient module\n      state is refused by the language on purpose (:ambient-authority-\n      forbidden). Every handler in aadhaar.main already takes the store as its\n      first argument.\n\n  Native TCB members cross as DECLARED CAPABILITY IMPORTS, which ADR-q9 says is\n  the correct treatment and not a reason to keep a component in Clojure:\n  clock/now (wire id 7) and entropy/draw (wire id 23), granted by policy.edn.",
      "pathMapping": "{\"aadhaar.main\":\"aadhaar.whole-component\"}",
      "builds": "{\":amu-check\":{\":command\":\"amu check src/aadhaar/whole_component.kotoba --jvm-free --policy policy.edn\",\":status\":\":ok\",\":exit\":0},\":amu-compile-native\":{\":command\":\"amu compile src/aadhaar/whole_component.kotoba --target aarch64-macos --policy policy.edn --output aadhaar.kexe\",\":status\":\":ok\",\":exit\":0,\":bytes\":236678},\":executed\":{\":command\":\"KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]\",\":status\":\":ok\",\":note\":\"A build is not acceptance. Every layer below was RUN and compared\\n          against aadhaar.main under nbb; see q9-findings.edn.\"}}",
      "verification": "{\":oracle-parity\":\":reached-except-one-input\",\":oracle-harness\":\"q9-oracle.cljk (runs aadhaar.main under nbb)\",\":layers-compared\":15,\":summary\":\"route-count, page-limit (8 inputs), as-bool (9), the six entity-table\\n   hashes, the six refs hashes, validation (6), store counts (5), filters (6),\\n   paginate (6), cursor (5), handler status codes (13), emit-facts (3),\\n   healthz, rfc3339 (4) and expand (4) all agree between the native artifact\\n   and aadhaar.main.\",\":the-one-disagreement\":\"as-int(\\\"12abc\\\"): native 0, nbb oracle 12. The oracle disagrees with\\n   ITSELF here -- aadhaar.main/as-int is a reader conditional whose :clj arm\\n   answers 0 (Long/parseLong throws into a catch) and whose :cljs arm answers\\n   12 (js/parseInt truncates). The port matches the :clj arm. The :cljs arm was\\n   measured; the :clj arm was NOT executed (JVM-free exercise) and is read from\\n   the source.\",\":jvm-free-process-proof\":\"All compilation and checking used --jvm-free. No java/clojure process was\\n   invoked by any gate in this record. The oracle side runs under nbb (Node),\\n   not the JVM.\"}",
      "blockedLayers": "{\":as-float\":{\":status\":\":blocked\",\":probe\":\"q9-probes/g23-f64.kotoba\",\":check-exit\":0,\":native-compile-exit\":70,\":refusal\":\"typed values currently require the kotoba-script web target, typed Wasm target, or qualified native string/scalar-record/option-i64/result-i64 features\",\":reached-by-this-component\":true,\":why-that-matters\":\"This is the one place com-aadhaar is materially worse off than the com-aave\\n    sibling, and it must not be read across from that record. aave coerces\\n    NOTHING to :float, so its missing as-float was a public function of the\\n    oracle that no code path reached. aadhaar's Transaction spec is\\n    :coerce {:amount :float} and `amount` is ALSO one of Transaction's two\\n    required fields, so the blocked arm sits on the create and update path of\\n    one of the six entities.\",\":measured-divergence\":\"coerce-field on the :float kind, oracle vs port, five inputs:\\n      JSON number 12.5    -> 12.5 vs 12.5    agree\\n      JSON string \\\"12.5\\\" -> 12.5 vs \\\"12.5\\\" DIFFER\\n      JSON string \\\"abc\\\"  -> 0    vs \\\"abc\\\"  DIFFER\\n      JSON number 0       -> 0    vs 0       agree\\n      absent field        -> 0    vs null    DIFFER\\n    Three of five disagree. The port keeps the raw JSON token where the oracle\\n    stores a double.\",\":not-reshaped\":\"The entity table still declares amount:float truthfully and coerce-field\\n    carries an explicit `float` arm rather than letting the case fall through\\n    :else, so the divergence is visible in the source instead of being an\\n    accident of cond ordering.\",\":not-proven-to-be-a-language-gap\":\"Only aarch64-macos was compiled. The refusal names kotoba-script web and\\n    typed Wasm as targets that DO carry typed values, so this may be a gap in\\n    THIS TARGET rather than in the language. Not tried.\"}}",
      "languageSubsetGapsMeasured20260903": "{\":superseded-by\":\":language-subset-gaps-remeasured-20260909\",\":as-of\":\"2026-09-03\",\":amu\":\"57ba0ee0\",\":command\":\"amu check --jvm-free\",\":claim\":\"PASS: (get m :k) (get m :k 0) (assoc m :k 1) {:a x} [x x] (case x 1 2 0)\\n         (if b 1 2) (pos? x) (empty?) (first) (take 2 xs) map/vector literals,\\n         int arithmetic.\\n   REJECTED (:subset-reject / :source-read-failed):\\n     string literals anywhere (def or fn body); (str a b) / (str a) / (str x \\\"y\\\");\\n     parse-long / lower-case / trim; (count v); (reduce f 0 xs); (mapv f xs);\\n     (filterv f xs); (remove f xs); (min a b); (seq xs); (some-> x f);\\n     (keys m); (reduce-kv f 0 m); (long x); #() fn literals (read failure);\\n     (:k m) keyword projection (:record-projection-unresolved);\\n     (contains? m :k) on maps (:map-presence-receiver);\\n     (def d [{:a 1} {:b 2}]) vector-of-maps top-level constant.\",\":original-blocked-reason\":\"The whole public surface of aadhaar.main cannot be expressed in the admitted\\n   kotoba subset exposed by amu --jvm-free at amu@57ba0ee0: every route spec,\\n   error message, id prefix, filter comparison and entity name is a string;\\n   handlers fold with reduce/mapv/filterv/reduce-kv/keys. Shrinking the\\n   component to the int-only decision core is forbidden\\n   (:decision-only-extraction-forbidden), so the whole-component migration is\\n   recorded as :blocked, not :partial.\",\":verdict-on-that-reason\":\"False in its premise and therefore false in its conclusion. Strings, count,\\n   reduce, mapv, filterv, min and #() literals all pass. The component was\\n   built without shrinking it.\"}",
      "languageSubsetGapsRemeasured20260909": "{\":as-of\":\"2026-09-09\",\":amu\":\"6ffc1d71\",\":command\":\"amu check --jvm-free\",\":probes\":\"q9-probes/ (one file per row; failing probes kept as evidence)\",\":rows-claimed-rejected\":18,\":rows-that-reproduce\":2,\":passes\":[\"string literals anywhere\",\"(str a b)\",\"(count v)\",\"(reduce f 0 xs)\",\"(mapv f xs)\",\"(filterv f xs)\",\"(min a b)\",\"#() fn literals\",\"typed-map-get (previously UNRESOLVED)\",\"reduce (previously UNRESOLVED)\"],\":vocabulary-mismatch\":[\"parse-long\",\"lower-case\",\"(remove f xs)\",\"(seq xs)\",\"(some-> x f)\",\"(keys m)\",\"(reduce-kv f 0 m)\",\"(long x)\",\"(:k m)\",\"(contains? m :k)\"],\":reproduces\":[\"trim\",\"(def d [{:a 1} {:b 2}]) as a USED top-level constant\"],\":trim\":{\":message\":\"unknown operation: trim is not a builtin, a sugar head, or a function of this module\",\":assessment\":\"A stdlib gap, not a language limit. No admitted head trims under any\\n    spelling, but a hand-written walk over string-code-point-at and\\n    string-substring passes and is what this component uses. It did not block\\n    the port.\"},\":vector-of-maps-constant\":{\":message\":\"map literal with keyword keys carries i64 values; the value at key :entity is :string. A keyword-keyed literal lowers to the legacy untagged pair map that `map-get`, `map-assoc` and every `match` map pattern are written against, so its value type is not inferred; write (typed-map-new [:map :keyword :string] ...) for a typed map with keyword keys\",\":isolated\":\"q9-probes/g20k-i64-count-control.kotoba is the same def with only the\\n    ELEMENT TYPE changed, same consumer, and it passes. So the refusal is the\\n    map element, not the vector constant.\",\":no-native-workaround\":\"(document [...]) inside a function body passes check, and then fails\\n    compilation for aarch64-macos with exit 70. For the native target there is\\n    no working spelling of a vector-of-maps constant. This is precisely why the\\n    component carries its entity table as comma-separated strings.\",\":was-recorded-pass-in-the-previous-round\":\"and that PASS was a measurement defect -- see :the-method-error below.\"},\":the-method-error\":\"Three distinct causes, and the first is the one worth carrying forward.\\n\\n   1. UNUSED DEFINITIONS ARE NOT TYPE-CHECKED. The identical\\n      (def specs [{:a 1} {:a 2}]) answers exit 0 when nothing consumes it and\\n      is refused with 'expression type mismatch: expected i64, got map' when an\\n      exported function's return value reaches it. The passing run does not even\\n      list `specs` in its :order. That is exactly how the vector-of-maps row was\\n      recorded PASS on 2026-09-03 while actually being refused. Every probe in\\n      this round consumes its own result.\\n\\n   2. CLOJURE'S VOCABULARY TESTED AGAINST A DIFFERENT LANGUAGE. parse-long,\\n      lower-case, seq, remove, reduce-kv and long are not heads; the\\n      capabilities exist under other names. A probe in Clojure's spelling\\n      measures whether Clojure's names resolve, not whether the capability\\n      exists.\\n\\n   3. ROWS THAT WERE NEVER GAPS. str, mapv and filterv are accepted as spelled\\n      in Clojure AND are the same operations as string-concat, map and filter --\\n      proven by identical definition CIDs, not by inspection.\\n\\n   A :blocked disposition derived this way understates the language and, left\\n   standing, keeps a component out of the migration for a reason that was never\\n   true. This one stood for six days.\",\":the-limit-of-a-check-only-table\":\"Every verdict in this section is `amu check --jvm-free`, the FRONTEND ONLY.\\n   Check acceptance is NOT backend acceptance, and this component proves it\\n   twice: its blocked :f64 layer passes check and is refused by aarch64 with\\n   exit 70, and so is the only workaround for the vector-of-maps row. A gap\\n   table measured with check alone cannot say what will run. The 2026-09-03\\n   table was measured that way and so is this one; the difference is that this\\n   one says so.\"}",
      "consumers": "{\":status\":\":unchanged\",\":note\":\"No consumer cutover attempted; aadhaar.main is retained as the oracle\\n         and nothing requires aadhaar.whole-component. This is a\\n         whole-component BUILD that runs and is compared, not a completed\\n         migration.\"}",
      "rollback": "{\":status\":\":not-applicable\",\":oracle-retained\":true,\":consumer-cutover\":false,\":note\":\"Nothing landed on main; working branch agent/whole-component-kotoba\\n         only. Removing src/aadhaar/whole_component.kotoba and policy.edn\\n         returns the repo to its previous state.\"}",
      "residualRisk": "One layer is blocked (as-float) and it is REACHED by this component, so the\n  port is partial: Transaction.amount does not store what aadhaar.main stores\n  for three of five probed inputs. Do not read the com-aave record across to\n  this repo on that point.\n\n  Four of the six entities (Consent, Transaction, Document,\n  VerificationRequest) were not driven end to end through the handlers; the\n  table, refs and route hashes cover all six, but the float arm in particular\n  was probed directly and NOT through handle-create on a Transaction.\n\n  The as-float refusal is a NATIVE-TARGET refusal. kotoba-script web and typed\n  Wasm are named by the refusal itself as targets that carry typed values and\n  were not tried, so this may not be a language gap at all.\n\n  Re-run q9-probes/ after any amu frontend OR BACKEND landing -- the 2026-09-03\n  record said 'frontend' and that was too narrow: the two things that block\n  this component now are both backend refusals of modules the frontend admits."
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "kotoba.lang.q9.migration-record",
          "name": "version"
        },
        2
      ],
      [
        {
          "$edn": "kw",
          "name": "repository"
        },
        "orgs/kotoba-lang/com-aadhaar"
      ],
      [
        {
          "$edn": "kw",
          "name": "as-of"
        },
        "2026-09-09"
      ],
      [
        {
          "$edn": "kw",
          "name": "wave"
        },
        {
          "$edn": "kw",
          "name": "wave-1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "disposition"
        },
        {
          "$edn": "kw",
          "name": "partial-and-running"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "record-author"
        },
        "whole-component port + re-measurement, 2026-09-09"
      ],
      [
        {
          "$edn": "kw",
          "name": "what-changed-in-this-revision"
        },
        "Version 1 recorded :disposition :blocked on the strength of a language-subset\n  gap table measured 2026-09-03 against amu 57ba0ee0. That record's own\n  :residual-risk said to re-run the probes after any amu frontend landing.\n  This is that re-run, against amu 6ffc1d71, plus the whole-component port the\n  re-run showed was possible.\n\n  The old table is NOT deleted -- it is kept below under\n  :language-subset-gaps-measured-20260903 with each claim next to what replaced\n  it, because the SHAPE of its error is the most useful thing in this file.\n\n  The disposition moves from :blocked to :partial-and-running. Not to\n  :complete: one layer is genuinely blocked, and unlike the com-aave sibling\n  this component REACHES it."
      ],
      [
        {
          "$edn": "kw",
          "name": "baseline-paths"
        },
        {
          "$edn": "vec",
          "items": [
            "src/aadhaar/main.cljk",
            "src/aadhaar/page_limit.kotoba",
            "src/aadhaar/whole_component.kotoba",
            "schema/aadhaar.kotoba-schema"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "classifications"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "src/aadhaar/main.cljk",
              {
                "$edn": "kw",
                "name": "retained-oracle"
              }
            ],
            [
              "src/aadhaar/page_limit.kotoba",
              {
                "$edn": "kw",
                "name": "kotoba-only"
              }
            ],
            [
              "src/aadhaar/whole_component.kotoba",
              {
                "$edn": "kw",
                "name": "whole-component-entry"
              }
            ],
            [
              "schema/aadhaar.kotoba-schema",
              {
                "$edn": "kw",
                "name": "generated"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "amu-measured-against"
        },
        "6ffc1d71"
      ],
      [
        {
          "$edn": "kw",
          "name": "amu-pin-relationship"
        },
        "The west pin for amu is 2451634067a9676f5f063ea17121f8dac278eee6. 6ffc1d71 is\n  that pin plus two commits; the pin is an ancestor (verified with\n  git merge-base --is-ancestor). Three different amu shas appear across the\n  three rounds of measurement on this repo -- 57ba0ee0 (2026-09-03),\n  13acc443 (a partial re-measure), 6ffc1d71 (this one) -- so every claim below\n  names its sha instead of saying 'current'."
      ],
      [
        {
          "$edn": "kw",
          "name": "component-boundary"
        },
        "src/aadhaar/whole_component.kotoba is the whole public surface of\n  aadhaar.main as ONE component entry: the six-entity table, the thirty routes,\n  coercion, the store, validation, filtering, pagination, relationship\n  expansion, all five handlers, healthz and start. It was not shrunk to a\n  decision core and the domain was not reshaped to fit the backend.\n\n  Two structural choices, both forced by measurement and both documented in the\n  file's header:\n    * rows cross as JSON TEXT rather than as :document, because :document\n      passes `amu check` and is refused by the aarch64 backend (exit 70). For a\n      REST actor this is the wire format the component already speaks, not a\n      reshaping.\n    * the store is THREADED rather than held in an atom, because ambient module\n      state is refused by the language on purpose (:ambient-authority-\n      forbidden). Every handler in aadhaar.main already takes the store as its\n      first argument.\n\n  Native TCB members cross as DECLARED CAPABILITY IMPORTS, which ADR-q9 says is\n  the correct treatment and not a reason to keep a component in Clojure:\n  clock/now (wire id 7) and entropy/draw (wire id 23), granted by policy.edn."
      ],
      [
        {
          "$edn": "kw",
          "name": "path-mapping"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "aadhaar.main",
              "aadhaar.whole-component"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "builds"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "amu-check"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "amu check src/aadhaar/whole_component.kotoba --jvm-free --policy policy.edn"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "ok"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exit"
                    },
                    0
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "amu-compile-native"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "amu compile src/aadhaar/whole_component.kotoba --target aarch64-macos --policy policy.edn --output aadhaar.kexe"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "ok"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exit"
                    },
                    0
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "bytes"
                    },
                    236678
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "executed"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "ok"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "A build is not acceptance. Every layer below was RUN and compared\n          against aadhaar.main under nbb; see q9-findings.edn."
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "verification"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "oracle-parity"
              },
              {
                "$edn": "kw",
                "name": "reached-except-one-input"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "oracle-harness"
              },
              "q9-oracle.cljk (runs aadhaar.main under nbb)"
            ],
            [
              {
                "$edn": "kw",
                "name": "layers-compared"
              },
              15
            ],
            [
              {
                "$edn": "kw",
                "name": "summary"
              },
              "route-count, page-limit (8 inputs), as-bool (9), the six entity-table\n   hashes, the six refs hashes, validation (6), store counts (5), filters (6),\n   paginate (6), cursor (5), handler status codes (13), emit-facts (3),\n   healthz, rfc3339 (4) and expand (4) all agree between the native artifact\n   and aadhaar.main."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-one-disagreement"
              },
              "as-int(\"12abc\"): native 0, nbb oracle 12. The oracle disagrees with\n   ITSELF here -- aadhaar.main/as-int is a reader conditional whose :clj arm\n   answers 0 (Long/parseLong throws into a catch) and whose :cljs arm answers\n   12 (js/parseInt truncates). The port matches the :clj arm. The :cljs arm was\n   measured; the :clj arm was NOT executed (JVM-free exercise) and is read from\n   the source."
            ],
            [
              {
                "$edn": "kw",
                "name": "jvm-free-process-proof"
              },
              "All compilation and checking used --jvm-free. No java/clojure process was\n   invoked by any gate in this record. The oracle side runs under nbb (Node),\n   not the JVM."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "blocked-layers"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "as-float"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "blocked"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "probe"
                    },
                    "q9-probes/g23-f64.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "check-exit"
                    },
                    0
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "native-compile-exit"
                    },
                    70
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "refusal"
                    },
                    "typed values currently require the kotoba-script web target, typed Wasm target, or qualified native string/scalar-record/option-i64/result-i64 features"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reached-by-this-component"
                    },
                    true
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "why-that-matters"
                    },
                    "This is the one place com-aadhaar is materially worse off than the com-aave\n    sibling, and it must not be read across from that record. aave coerces\n    NOTHING to :float, so its missing as-float was a public function of the\n    oracle that no code path reached. aadhaar's Transaction spec is\n    :coerce {:amount :float} and `amount` is ALSO one of Transaction's two\n    required fields, so the blocked arm sits on the create and update path of\n    one of the six entities."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured-divergence"
                    },
                    "coerce-field on the :float kind, oracle vs port, five inputs:\n      JSON number 12.5    -> 12.5 vs 12.5    agree\n      JSON string \"12.5\" -> 12.5 vs \"12.5\" DIFFER\n      JSON string \"abc\"  -> 0    vs \"abc\"  DIFFER\n      JSON number 0       -> 0    vs 0       agree\n      absent field        -> 0    vs null    DIFFER\n    Three of five disagree. The port keeps the raw JSON token where the oracle\n    stores a double."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "not-reshaped"
                    },
                    "The entity table still declares amount:float truthfully and coerce-field\n    carries an explicit `float` arm rather than letting the case fall through\n    :else, so the divergence is visible in the source instead of being an\n    accident of cond ordering."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "not-proven-to-be-a-language-gap"
                    },
                    "Only aarch64-macos was compiled. The refusal names kotoba-script web and\n    typed Wasm as targets that DO carry typed values, so this may be a gap in\n    THIS TARGET rather than in the language. Not tried."
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "language-subset-gaps-measured-20260903"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "superseded-by"
              },
              {
                "$edn": "kw",
                "name": "language-subset-gaps-remeasured-20260909"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "as-of"
              },
              "2026-09-03"
            ],
            [
              {
                "$edn": "kw",
                "name": "amu"
              },
              "57ba0ee0"
            ],
            [
              {
                "$edn": "kw",
                "name": "command"
              },
              "amu check --jvm-free"
            ],
            [
              {
                "$edn": "kw",
                "name": "claim"
              },
              "PASS: (get m :k) (get m :k 0) (assoc m :k 1) {:a x} [x x] (case x 1 2 0)\n         (if b 1 2) (pos? x) (empty?) (first) (take 2 xs) map/vector literals,\n         int arithmetic.\n   REJECTED (:subset-reject / :source-read-failed):\n     string literals anywhere (def or fn body); (str a b) / (str a) / (str x \"y\");\n     parse-long / lower-case / trim; (count v); (reduce f 0 xs); (mapv f xs);\n     (filterv f xs); (remove f xs); (min a b); (seq xs); (some-> x f);\n     (keys m); (reduce-kv f 0 m); (long x); #() fn literals (read failure);\n     (:k m) keyword projection (:record-projection-unresolved);\n     (contains? m :k) on maps (:map-presence-receiver);\n     (def d [{:a 1} {:b 2}]) vector-of-maps top-level constant."
            ],
            [
              {
                "$edn": "kw",
                "name": "original-blocked-reason"
              },
              "The whole public surface of aadhaar.main cannot be expressed in the admitted\n   kotoba subset exposed by amu --jvm-free at amu@57ba0ee0: every route spec,\n   error message, id prefix, filter comparison and entity name is a string;\n   handlers fold with reduce/mapv/filterv/reduce-kv/keys. Shrinking the\n   component to the int-only decision core is forbidden\n   (:decision-only-extraction-forbidden), so the whole-component migration is\n   recorded as :blocked, not :partial."
            ],
            [
              {
                "$edn": "kw",
                "name": "verdict-on-that-reason"
              },
              "False in its premise and therefore false in its conclusion. Strings, count,\n   reduce, mapv, filterv, min and #() literals all pass. The component was\n   built without shrinking it."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "language-subset-gaps-remeasured-20260909"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "as-of"
              },
              "2026-09-09"
            ],
            [
              {
                "$edn": "kw",
                "name": "amu"
              },
              "6ffc1d71"
            ],
            [
              {
                "$edn": "kw",
                "name": "command"
              },
              "amu check --jvm-free"
            ],
            [
              {
                "$edn": "kw",
                "name": "probes"
              },
              "q9-probes/ (one file per row; failing probes kept as evidence)"
            ],
            [
              {
                "$edn": "kw",
                "name": "rows-claimed-rejected"
              },
              18
            ],
            [
              {
                "$edn": "kw",
                "name": "rows-that-reproduce"
              },
              2
            ],
            [
              {
                "$edn": "kw",
                "name": "passes"
              },
              {
                "$edn": "vec",
                "items": [
                  "string literals anywhere",
                  "(str a b)",
                  "(count v)",
                  "(reduce f 0 xs)",
                  "(mapv f xs)",
                  "(filterv f xs)",
                  "(min a b)",
                  "#() fn literals",
                  "typed-map-get (previously UNRESOLVED)",
                  "reduce (previously UNRESOLVED)"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "vocabulary-mismatch"
              },
              {
                "$edn": "vec",
                "items": [
                  "parse-long",
                  "lower-case",
                  "(remove f xs)",
                  "(seq xs)",
                  "(some-> x f)",
                  "(keys m)",
                  "(reduce-kv f 0 m)",
                  "(long x)",
                  "(:k m)",
                  "(contains? m :k)"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "reproduces"
              },
              {
                "$edn": "vec",
                "items": [
                  "trim",
                  "(def d [{:a 1} {:b 2}]) as a USED top-level constant"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "trim"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "message"
                    },
                    "unknown operation: trim is not a builtin, a sugar head, or a function of this module"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "assessment"
                    },
                    "A stdlib gap, not a language limit. No admitted head trims under any\n    spelling, but a hand-written walk over string-code-point-at and\n    string-substring passes and is what this component uses. It did not block\n    the port."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "vector-of-maps-constant"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "message"
                    },
                    "map literal with keyword keys carries i64 values; the value at key :entity is :string. A keyword-keyed literal lowers to the legacy untagged pair map that `map-get`, `map-assoc` and every `match` map pattern are written against, so its value type is not inferred; write (typed-map-new [:map :keyword :string] ...) for a typed map with keyword keys"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "isolated"
                    },
                    "q9-probes/g20k-i64-count-control.kotoba is the same def with only the\n    ELEMENT TYPE changed, same consumer, and it passes. So the refusal is the\n    map element, not the vector constant."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "no-native-workaround"
                    },
                    "(document [...]) inside a function body passes check, and then fails\n    compilation for aarch64-macos with exit 70. For the native target there is\n    no working spelling of a vector-of-maps constant. This is precisely why the\n    component carries its entity table as comma-separated strings."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "was-recorded-pass-in-the-previous-round"
                    },
                    "and that PASS was a measurement defect -- see :the-method-error below."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "the-method-error"
              },
              "Three distinct causes, and the first is the one worth carrying forward.\n\n   1. UNUSED DEFINITIONS ARE NOT TYPE-CHECKED. The identical\n      (def specs [{:a 1} {:a 2}]) answers exit 0 when nothing consumes it and\n      is refused with 'expression type mismatch: expected i64, got map' when an\n      exported function's return value reaches it. The passing run does not even\n      list `specs` in its :order. That is exactly how the vector-of-maps row was\n      recorded PASS on 2026-09-03 while actually being refused. Every probe in\n      this round consumes its own result.\n\n   2. CLOJURE'S VOCABULARY TESTED AGAINST A DIFFERENT LANGUAGE. parse-long,\n      lower-case, seq, remove, reduce-kv and long are not heads; the\n      capabilities exist under other names. A probe in Clojure's spelling\n      measures whether Clojure's names resolve, not whether the capability\n      exists.\n\n   3. ROWS THAT WERE NEVER GAPS. str, mapv and filterv are accepted as spelled\n      in Clojure AND are the same operations as string-concat, map and filter --\n      proven by identical definition CIDs, not by inspection.\n\n   A :blocked disposition derived this way understates the language and, left\n   standing, keeps a component out of the migration for a reason that was never\n   true. This one stood for six days."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-limit-of-a-check-only-table"
              },
              "Every verdict in this section is `amu check --jvm-free`, the FRONTEND ONLY.\n   Check acceptance is NOT backend acceptance, and this component proves it\n   twice: its blocked :f64 layer passes check and is refused by aarch64 with\n   exit 70, and so is the only workaround for the vector-of-maps row. A gap\n   table measured with check alone cannot say what will run. The 2026-09-03\n   table was measured that way and so is this one; the difference is that this\n   one says so."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "consumers"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "unchanged"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "No consumer cutover attempted; aadhaar.main is retained as the oracle\n         and nothing requires aadhaar.whole-component. This is a\n         whole-component BUILD that runs and is compared, not a completed\n         migration."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "rollback"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "not-applicable"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "oracle-retained"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "consumer-cutover"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "Nothing landed on main; working branch agent/whole-component-kotoba\n         only. Removing src/aadhaar/whole_component.kotoba and policy.edn\n         returns the repo to its previous state."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "residual-risk"
        },
        "One layer is blocked (as-float) and it is REACHED by this component, so the\n  port is partial: Transaction.amount does not store what aadhaar.main stores\n  for three of five probed inputs. Do not read the com-aave record across to\n  this repo on that point.\n\n  Four of the six entities (Consent, Transaction, Document,\n  VerificationRequest) were not driven end to end through the handlers; the\n  table, refs and route hashes cover all six, but the float arm in particular\n  was probed directly and NOT through handle-create on a Transaction.\n\n  The as-float refusal is a NATIVE-TARGET refusal. kotoba-script web and typed\n  Wasm are named by the refusal itself as targets that carry typed values and\n  were not tried, so this may not be a language gap at all.\n\n  Re-run q9-probes/ after any amu frontend OR BACKEND landing -- the 2026-09-03\n  record said 'frontend' and that was too narrow: the two things that block\n  this component now are both backend refusals of modules the frontend admits."
      ]
    ]
  }
] as const;
