// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-aadhaar/q9-findings.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-aadhaar/q9-findings.edn",
  "sourceSha256": "f96b0b009aae07b56d6c26529d7ef2cbb0b4c5f34589786b84c044fd9c1cba96",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAadhaarQ9FindingsRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": "",
    "keyKind": "string",
    "localName": "",
    "osdkProperty": "field",
    "occurrences": 2
  },
  {
    "ednKey": " 42 ",
    "keyKind": "string",
    "localName": " 42 ",
    "osdkProperty": "prop42",
    "occurrences": 1
  },
  {
    "ednKey": "#() fn literals",
    "keyKind": "string",
    "localName": "#() fn literals",
    "osdkProperty": "fnLiterals",
    "occurrences": 1
  },
  {
    "ednKey": "(:k m) keyword projection",
    "keyKind": "string",
    "localName": "(:k m) keyword projection",
    "osdkProperty": "kMKeywordProjection",
    "occurrences": 1
  },
  {
    "ednKey": "(contains? m :k)",
    "keyKind": "string",
    "localName": "(contains? m :k)",
    "osdkProperty": "containsMK",
    "occurrences": 1
  },
  {
    "ednKey": "(count v)",
    "keyKind": "string",
    "localName": "(count v)",
    "osdkProperty": "countV",
    "occurrences": 1
  },
  {
    "ednKey": "(def d [{:a 1} {:b 2}]) used",
    "keyKind": "string",
    "localName": "(def d [{:a 1} {:b 2}]) used",
    "osdkProperty": "defDA1B2Used",
    "occurrences": 1
  },
  {
    "ednKey": "(filterv f xs)",
    "keyKind": "string",
    "localName": "(filterv f xs)",
    "osdkProperty": "filtervFXs",
    "occurrences": 1
  },
  {
    "ednKey": "(keys m)",
    "keyKind": "string",
    "localName": "(keys m)",
    "osdkProperty": "keysM",
    "occurrences": 1
  },
  {
    "ednKey": "(long x)",
    "keyKind": "string",
    "localName": "(long x)",
    "osdkProperty": "longX",
    "occurrences": 1
  },
  {
    "ednKey": "(mapv f xs)",
    "keyKind": "string",
    "localName": "(mapv f xs)",
    "osdkProperty": "mapvFXs",
    "occurrences": 1
  },
  {
    "ednKey": "(min a b)",
    "keyKind": "string",
    "localName": "(min a b)",
    "osdkProperty": "minAB",
    "occurrences": 1
  },
  {
    "ednKey": "(reduce f 0 xs)",
    "keyKind": "string",
    "localName": "(reduce f 0 xs)",
    "osdkProperty": "reduceF0Xs",
    "occurrences": 1
  },
  {
    "ednKey": "(reduce-kv f 0 m)",
    "keyKind": "string",
    "localName": "(reduce-kv f 0 m)",
    "osdkProperty": "reduceKvF0M",
    "occurrences": 1
  },
  {
    "ednKey": "(remove f xs)",
    "keyKind": "string",
    "localName": "(remove f xs)",
    "osdkProperty": "removeFXs",
    "occurrences": 1
  },
  {
    "ednKey": "(seq xs)",
    "keyKind": "string",
    "localName": "(seq xs)",
    "osdkProperty": "seqXs",
    "occurrences": 1
  },
  {
    "ednKey": "(some-> x f)",
    "keyKind": "string",
    "localName": "(some-> x f)",
    "osdkProperty": "someXF",
    "occurrences": 1
  },
  {
    "ednKey": "(str a b)",
    "keyKind": "string",
    "localName": "(str a b)",
    "osdkProperty": "strAB",
    "occurrences": 1
  },
  {
    "ednKey": "-5",
    "keyKind": "other",
    "localName": "-5",
    "osdkProperty": "prop5",
    "occurrences": 1
  },
  {
    "ednKey": "-7",
    "keyKind": "string",
    "localName": "-7",
    "osdkProperty": "prop7",
    "occurrences": 1
  },
  {
    "ednKey": "0",
    "keyKind": "other",
    "localName": "0",
    "osdkProperty": "prop0",
    "occurrences": 7
  },
  {
    "ednKey": "1",
    "keyKind": "other",
    "localName": "1",
    "osdkProperty": "prop1",
    "occurrences": 7
  },
  {
    "ednKey": "100",
    "keyKind": "other",
    "localName": "100",
    "osdkProperty": "prop100",
    "occurrences": 1
  },
  {
    "ednKey": "1000000000",
    "keyKind": "other",
    "localName": "1000000000",
    "osdkProperty": "prop1000000000",
    "occurrences": 1
  },
  {
    "ednKey": "101",
    "keyKind": "other",
    "localName": "101",
    "osdkProperty": "prop101",
    "occurrences": 1
  },
  {
    "ednKey": "12",
    "keyKind": "string",
    "localName": "12",
    "osdkProperty": "prop12",
    "occurrences": 1
  },
  {
    "ednKey": "1757000000",
    "keyKind": "other",
    "localName": "1757000000",
    "osdkProperty": "prop1757000000",
    "occurrences": 1
  },
  {
    "ednKey": "2",
    "keyKind": "other",
    "localName": "2",
    "osdkProperty": "prop2",
    "occurrences": 4
  },
  {
    "ednKey": "20",
    "keyKind": "other",
    "localName": "20",
    "osdkProperty": "prop20",
    "occurrences": 1
  },
  {
    "ednKey": "250",
    "keyKind": "other",
    "localName": "250",
    "osdkProperty": "prop250",
    "occurrences": 1
  },
  {
    "ednKey": "3",
    "keyKind": "other",
    "localName": "3",
    "osdkProperty": "prop3",
    "occurrences": 3
  },
  {
    "ednKey": "4",
    "keyKind": "other",
    "localName": "4",
    "osdkProperty": "prop4",
    "occurrences": 3
  },
  {
    "ednKey": "5",
    "keyKind": "other",
    "localName": "5",
    "osdkProperty": "prop5",
    "occurrences": 3
  },
  {
    "ednKey": "99",
    "keyKind": "other",
    "localName": "99",
    "osdkProperty": "prop99",
    "occurrences": 1
  },
  {
    "ednKey": ":agree",
    "keyKind": "keyword",
    "localName": "agree",
    "osdkProperty": "agree",
    "occurrences": 5
  },
  {
    "ednKey": ":also-refused",
    "keyKind": "keyword",
    "localName": "also-refused",
    "osdkProperty": "alsoRefused",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-which-amu",
    "keyKind": "keyword",
    "localName": "amu-which-amu",
    "osdkProperty": "amuWhichAmu",
    "occurrences": 1
  },
  {
    "ednKey": ":apply-filters",
    "keyKind": "keyword",
    "localName": "apply-filters",
    "osdkProperty": "applyFilters",
    "occurrences": 1
  },
  {
    "ednKey": ":as-bool",
    "keyKind": "keyword",
    "localName": "as-bool",
    "osdkProperty": "asBool",
    "occurrences": 1
  },
  {
    "ednKey": ":as-bool-native-equals-oracle-on-all-nine",
    "keyKind": "keyword",
    "localName": "as-bool-native-equals-oracle-on-all-nine",
    "osdkProperty": "asBoolNativeEqualsOracleOnAllNine",
    "occurrences": 1
  },
  {
    "ednKey": ":as-float",
    "keyKind": "keyword",
    "localName": "as-float",
    "osdkProperty": "asFloat",
    "occurrences": 2
  },
  {
    "ednKey": ":as-int",
    "keyKind": "keyword",
    "localName": "as-int",
    "osdkProperty": "asInt",
    "occurrences": 2
  },
  {
    "ednKey": ":as-of",
    "keyKind": "keyword",
    "localName": "as-of",
    "osdkProperty": "asOf",
    "occurrences": 1
  },
  {
    "ednKey": ":built",
    "keyKind": "keyword",
    "localName": "built",
    "osdkProperty": "built",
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
    "ednKey": ":call",
    "keyKind": "keyword",
    "localName": "call",
    "osdkProperty": "call",
    "occurrences": 1
  },
  {
    "ednKey": ":capability-imports",
    "keyKind": "keyword",
    "localName": "capability-imports",
    "osdkProperty": "capabilityImports",
    "occurrences": 1
  },
  {
    "ednKey": ":check",
    "keyKind": "keyword",
    "localName": "check",
    "osdkProperty": "check",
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
    "ednKey": ":clock/now",
    "keyKind": "keyword",
    "namespace": "clock",
    "localName": "now",
    "osdkProperty": "clockNow",
    "occurrences": 1
  },
  {
    "ednKey": ":clojure-vocabulary-tested-against-a-different-language",
    "keyKind": "keyword",
    "localName": "clojure-vocabulary-tested-against-a-different-language",
    "osdkProperty": "clojureVocabularyTestedAgainstADifferentLanguage",
    "occurrences": 1
  },
  {
    "ednKey": ":coerce-field",
    "keyKind": "keyword",
    "localName": "coerce-field",
    "osdkProperty": "coerceField",
    "occurrences": 1
  },
  {
    "ednKey": ":command",
    "keyKind": "keyword",
    "localName": "command",
    "osdkProperty": "command",
    "occurrences": 2
  },
  {
    "ednKey": ":compared",
    "keyKind": "keyword",
    "localName": "compared",
    "osdkProperty": "compared",
    "occurrences": 33
  },
  {
    "ednKey": ":compile",
    "keyKind": "keyword",
    "localName": "compile",
    "osdkProperty": "compile",
    "occurrences": 1
  },
  {
    "ednKey": ":consequence",
    "keyKind": "keyword",
    "localName": "consequence",
    "osdkProperty": "consequence",
    "occurrences": 2
  },
  {
    "ednKey": ":consumer-cutover",
    "keyKind": "keyword",
    "localName": "consumer-cutover",
    "osdkProperty": "consumerCutover",
    "occurrences": 1
  },
  {
    "ednKey": ":cursor-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "cursor-native-equals-oracle",
    "osdkProperty": "cursorNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":default-limit",
    "keyKind": "keyword",
    "localName": "default-limit",
    "osdkProperty": "defaultLimit",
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
    "ednKey": ":emit-facts",
    "keyKind": "keyword",
    "localName": "emit-facts",
    "osdkProperty": "emitFacts",
    "occurrences": 1
  },
  {
    "ednKey": ":emit-facts-hashes-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "emit-facts-hashes-native-equals-oracle",
    "osdkProperty": "emitFactsHashesNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":encoding",
    "keyKind": "keyword",
    "localName": "encoding",
    "osdkProperty": "encoding",
    "occurrences": 1
  },
  {
    "ednKey": ":entities",
    "keyKind": "keyword",
    "localName": "entities",
    "osdkProperty": "entities",
    "occurrences": 1
  },
  {
    "ednKey": ":entities-4-vs-6",
    "keyKind": "keyword",
    "localName": "entities-4-vs-6",
    "osdkProperty": "entities4Vs6",
    "occurrences": 1
  },
  {
    "ednKey": ":entity-specs",
    "keyKind": "keyword",
    "localName": "entity-specs",
    "osdkProperty": "entitySpecs",
    "occurrences": 1
  },
  {
    "ednKey": ":entity-table-hashes-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "entity-table-hashes-native-equals-oracle",
    "osdkProperty": "entityTableHashesNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":entropy/draw",
    "keyKind": "keyword",
    "namespace": "entropy",
    "localName": "draw",
    "osdkProperty": "entropyDraw",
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
    "occurrences": 4
  },
  {
    "ednKey": ":expand",
    "keyKind": "keyword",
    "localName": "expand",
    "osdkProperty": "expand",
    "occurrences": 1
  },
  {
    "ednKey": ":expand-hashes",
    "keyKind": "keyword",
    "localName": "expand-hashes",
    "osdkProperty": "expandHashes",
    "occurrences": 1
  },
  {
    "ednKey": ":explanation",
    "keyKind": "keyword",
    "localName": "explanation",
    "osdkProperty": "explanation",
    "occurrences": 1
  },
  {
    "ednKey": ":filters-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "filters-native-equals-oracle",
    "osdkProperty": "filtersNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":float-absent-vs-reached",
    "keyKind": "keyword",
    "localName": "float-absent-vs-reached",
    "osdkProperty": "floatAbsentVsReached",
    "occurrences": 1
  },
  {
    "ednKey": ":form",
    "keyKind": "keyword",
    "localName": "form",
    "osdkProperty": "form",
    "occurrences": 1
  },
  {
    "ednKey": ":fresh-store",
    "keyKind": "keyword",
    "localName": "fresh-store",
    "osdkProperty": "freshStore",
    "occurrences": 1
  },
  {
    "ednKey": ":fuel",
    "keyKind": "keyword",
    "localName": "fuel",
    "osdkProperty": "fuel",
    "occurrences": 1
  },
  {
    "ednKey": ":fuel-required-by-this-component",
    "keyKind": "keyword",
    "localName": "fuel-required-by-this-component",
    "osdkProperty": "fuelRequiredByThisComponent",
    "occurrences": 1
  },
  {
    "ednKey": ":grant",
    "keyKind": "keyword",
    "localName": "grant",
    "osdkProperty": "grant",
    "occurrences": 1
  },
  {
    "ednKey": ":handle-create",
    "keyKind": "keyword",
    "localName": "handle-create",
    "osdkProperty": "handleCreate",
    "occurrences": 1
  },
  {
    "ednKey": ":handle-delete",
    "keyKind": "keyword",
    "localName": "handle-delete",
    "osdkProperty": "handleDelete",
    "occurrences": 1
  },
  {
    "ednKey": ":handle-get",
    "keyKind": "keyword",
    "localName": "handle-get",
    "osdkProperty": "handleGet",
    "occurrences": 1
  },
  {
    "ednKey": ":handle-list",
    "keyKind": "keyword",
    "localName": "handle-list",
    "osdkProperty": "handleList",
    "occurrences": 1
  },
  {
    "ednKey": ":handle-update",
    "keyKind": "keyword",
    "localName": "handle-update",
    "osdkProperty": "handleUpdate",
    "occurrences": 1
  },
  {
    "ednKey": ":handler-status-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "handler-status-native-equals-oracle",
    "osdkProperty": "handlerStatusNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":headline",
    "keyKind": "keyword",
    "localName": "headline",
    "osdkProperty": "headline",
    "occurrences": 1
  },
  {
    "ednKey": ":healthz",
    "keyKind": "keyword",
    "localName": "healthz",
    "osdkProperty": "healthz",
    "occurrences": 1
  },
  {
    "ednKey": ":healthz-hash-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "healthz-hash-native-equals-oracle",
    "osdkProperty": "healthzHashNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":host",
    "keyKind": "keyword",
    "localName": "host",
    "osdkProperty": "host",
    "occurrences": 1
  },
  {
    "ednKey": ":input",
    "keyKind": "keyword",
    "localName": "input",
    "osdkProperty": "input",
    "occurrences": 1
  },
  {
    "ednKey": ":isolating-control",
    "keyKind": "keyword",
    "localName": "isolating-control",
    "osdkProperty": "isolatingControl",
    "occurrences": 1
  },
  {
    "ednKey": ":kernels-present-vs-absent",
    "keyKind": "keyword",
    "localName": "kernels-present-vs-absent",
    "osdkProperty": "kernelsPresentVsAbsent",
    "occurrences": 1
  },
  {
    "ednKey": ":layer",
    "keyKind": "keyword",
    "localName": "layer",
    "osdkProperty": "layer",
    "occurrences": 1
  },
  {
    "ednKey": ":layers-of-main-cljc",
    "keyKind": "keyword",
    "localName": "layers-of-main-cljc",
    "osdkProperty": "layersOfMainCljc",
    "occurrences": 1
  },
  {
    "ednKey": ":loader",
    "keyKind": "keyword",
    "localName": "loader",
    "osdkProperty": "loader",
    "occurrences": 1
  },
  {
    "ednKey": ":main",
    "keyKind": "keyword",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": ":max-limit",
    "keyKind": "keyword",
    "localName": "max-limit",
    "osdkProperty": "maxLimit",
    "occurrences": 1
  },
  {
    "ednKey": ":measured",
    "keyKind": "keyword",
    "localName": "measured",
    "osdkProperty": "measured",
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
    "ednKey": ":measured-in-both-directions",
    "keyKind": "keyword",
    "localName": "measured-in-both-directions",
    "osdkProperty": "measuredInBothDirections",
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
    "ednKey": ":mismatch",
    "keyKind": "keyword",
    "localName": "mismatch",
    "osdkProperty": "mismatch",
    "occurrences": 1
  },
  {
    "ednKey": ":native",
    "keyKind": "keyword",
    "localName": "native",
    "osdkProperty": "native",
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
    "ednKey": ":nbb-oracle",
    "keyKind": "keyword",
    "localName": "nbb-oracle",
    "osdkProperty": "nbbOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":new-id",
    "keyKind": "keyword",
    "localName": "new-id",
    "osdkProperty": "newId",
    "occurrences": 1
  },
  {
    "ednKey": ":not-measured",
    "keyKind": "keyword",
    "localName": "not-measured",
    "osdkProperty": "notMeasured",
    "occurrences": 2
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 5
  },
  {
    "ednKey": ":note-on-the-first-probe",
    "keyKind": "keyword",
    "localName": "note-on-the-first-probe",
    "osdkProperty": "noteOnTheFirstProbe",
    "occurrences": 1
  },
  {
    "ednKey": ":now",
    "keyKind": "keyword",
    "localName": "now",
    "osdkProperty": "now",
    "occurrences": 1
  },
  {
    "ednKey": ":ns-prefix",
    "keyKind": "keyword",
    "localName": "ns-prefix",
    "osdkProperty": "nsPrefix",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle",
    "keyKind": "keyword",
    "localName": "oracle",
    "osdkProperty": "oracle",
    "occurrences": 6
  },
  {
    "ednKey": ":oracle-agrees",
    "keyKind": "keyword",
    "localName": "oracle-agrees",
    "osdkProperty": "oracleAgrees",
    "occurrences": 1
  },
  {
    "ednKey": ":otherwise-identical",
    "keyKind": "keyword",
    "localName": "otherwise-identical",
    "osdkProperty": "otherwiseIdentical",
    "occurrences": 1
  },
  {
    "ednKey": ":page-limit",
    "keyKind": "keyword",
    "localName": "page-limit",
    "osdkProperty": "pageLimit",
    "occurrences": 1
  },
  {
    "ednKey": ":page-limit-native-equals-oracle-on-all-eight",
    "keyKind": "keyword",
    "localName": "page-limit-native-equals-oracle-on-all-eight",
    "osdkProperty": "pageLimitNativeEqualsOracleOnAllEight",
    "occurrences": 1
  },
  {
    "ednKey": ":paginate",
    "keyKind": "keyword",
    "localName": "paginate",
    "osdkProperty": "paginate",
    "occurrences": 1
  },
  {
    "ednKey": ":paginate-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "paginate-native-equals-oracle",
    "osdkProperty": "paginateNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":persist!",
    "keyKind": "keyword",
    "localName": "persist!",
    "osdkProperty": "persist",
    "occurrences": 1
  },
  {
    "ednKey": ":policy",
    "keyKind": "keyword",
    "localName": "policy",
    "osdkProperty": "policy",
    "occurrences": 1
  },
  {
    "ednKey": ":port",
    "keyKind": "keyword",
    "localName": "port",
    "osdkProperty": "port",
    "occurrences": 5
  },
  {
    "ednKey": ":previous-round",
    "keyKind": "keyword",
    "localName": "previous-round",
    "osdkProperty": "previousRound",
    "occurrences": 1
  },
  {
    "ednKey": ":probe",
    "keyKind": "keyword",
    "localName": "probe",
    "osdkProperty": "probe",
    "occurrences": 4
  },
  {
    "ednKey": ":query",
    "keyKind": "keyword",
    "localName": "query",
    "osdkProperty": "query",
    "occurrences": 1
  },
  {
    "ednKey": ":rand-hex16",
    "keyKind": "keyword",
    "localName": "rand-hex16",
    "osdkProperty": "randHex16",
    "occurrences": 1
  },
  {
    "ednKey": ":reduce",
    "keyKind": "keyword",
    "localName": "reduce",
    "osdkProperty": "reduce",
    "occurrences": 1
  },
  {
    "ednKey": ":refs-empty-vs-live",
    "keyKind": "keyword",
    "localName": "refs-empty-vs-live",
    "osdkProperty": "refsEmptyVsLive",
    "occurrences": 1
  },
  {
    "ednKey": ":refs-hashes-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "refs-hashes-native-equals-oracle",
    "osdkProperty": "refsHashesNativeEqualsOracle",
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
    "ednKey": ":reject-unknown",
    "keyKind": "keyword",
    "localName": "reject-unknown",
    "osdkProperty": "rejectUnknown",
    "occurrences": 1
  },
  {
    "ednKey": ":reproduces-1-trim",
    "keyKind": "keyword",
    "localName": "reproduces-1-trim",
    "osdkProperty": "reproduces1Trim",
    "occurrences": 1
  },
  {
    "ednKey": ":reproduces-2-vector-of-maps-constant",
    "keyKind": "keyword",
    "localName": "reproduces-2-vector-of-maps-constant",
    "osdkProperty": "reproduces2VectorOfMapsConstant",
    "occurrences": 1
  },
  {
    "ednKey": ":require-fields",
    "keyKind": "keyword",
    "localName": "require-fields",
    "osdkProperty": "requireFields",
    "occurrences": 1
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 2
  },
  {
    "ednKey": ":retract!",
    "keyKind": "keyword",
    "localName": "retract!",
    "osdkProperty": "retract",
    "occurrences": 1
  },
  {
    "ednKey": ":rfc3339-hashes-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "rfc3339-hashes-native-equals-oracle",
    "osdkProperty": "rfc3339HashesNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":routes",
    "keyKind": "keyword",
    "localName": "routes",
    "osdkProperty": "routes",
    "occurrences": 1
  },
  {
    "ednKey": ":row-count-ceiling",
    "keyKind": "keyword",
    "localName": "row-count-ceiling",
    "osdkProperty": "rowCountCeiling",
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
    "ednKey": ":rows-that-were-never-gaps",
    "keyKind": "keyword",
    "localName": "rows-that-were-never-gaps",
    "osdkProperty": "rowsThatWereNeverGaps",
    "occurrences": 1
  },
  {
    "ednKey": ":scope",
    "keyKind": "keyword",
    "localName": "scope",
    "osdkProperty": "scope",
    "occurrences": 1
  },
  {
    "ednKey": ":seconds",
    "keyKind": "keyword",
    "localName": "seconds",
    "osdkProperty": "seconds",
    "occurrences": 1
  },
  {
    "ednKey": ":see",
    "keyKind": "keyword",
    "localName": "see",
    "osdkProperty": "see",
    "occurrences": 1
  },
  {
    "ednKey": ":spec-for",
    "keyKind": "keyword",
    "localName": "spec-for",
    "osdkProperty": "specFor",
    "occurrences": 1
  },
  {
    "ednKey": ":start!",
    "keyKind": "keyword",
    "localName": "start!",
    "osdkProperty": "start",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 35
  },
  {
    "ednKey": ":store-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "store-native-equals-oracle",
    "osdkProperty": "storeNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":summary-of-the-divergence",
    "keyKind": "keyword",
    "localName": "summary-of-the-divergence",
    "osdkProperty": "summaryOfTheDivergence",
    "occurrences": 1
  },
  {
    "ednKey": ":the-clj-arm-of-as-int",
    "keyKind": "keyword",
    "localName": "the-clj-arm-of-as-int",
    "osdkProperty": "theCljArmOfAsInt",
    "occurrences": 1
  },
  {
    "ednKey": ":the-gap-table-re-measured",
    "keyKind": "keyword",
    "localName": "the-gap-table-re-measured",
    "osdkProperty": "theGapTableReMeasured",
    "occurrences": 1
  },
  {
    "ednKey": ":the-json-scanner-on-adversarial-input",
    "keyKind": "keyword",
    "localName": "the-json-scanner-on-adversarial-input",
    "osdkProperty": "theJsonScannerOnAdversarialInput",
    "occurrences": 1
  },
  {
    "ednKey": ":the-limit-of-this-whole-table",
    "keyKind": "keyword",
    "localName": "the-limit-of-this-whole-table",
    "osdkProperty": "theLimitOfThisWholeTable",
    "occurrences": 1
  },
  {
    "ednKey": ":the-one-mismatch",
    "keyKind": "keyword",
    "localName": "the-one-mismatch",
    "osdkProperty": "theOneMismatch",
    "occurrences": 1
  },
  {
    "ednKey": ":the-other-five-entities-end-to-end",
    "keyKind": "keyword",
    "localName": "the-other-five-entities-end-to-end",
    "osdkProperty": "theOtherFiveEntitiesEndToEnd",
    "occurrences": 1
  },
  {
    "ednKey": ":the-two-previously-unresolved-rows-were-both-wrong-spellings",
    "keyKind": "keyword",
    "localName": "the-two-previously-unresolved-rows-were-both-wrong-spellings",
    "osdkProperty": "theTwoPreviouslyUnresolvedRowsWereBothWrongSpellings",
    "occurrences": 1
  },
  {
    "ednKey": ":the-wasm-and-web-targets",
    "keyKind": "keyword",
    "localName": "the-wasm-and-web-targets",
    "osdkProperty": "theWasmAndWebTargets",
    "occurrences": 1
  },
  {
    "ednKey": ":the-workaround-does-not-survive-the-backend",
    "keyKind": "keyword",
    "localName": "the-workaround-does-not-survive-the-backend",
    "osdkProperty": "theWorkaroundDoesNotSurviveTheBackend",
    "occurrences": 1
  },
  {
    "ednKey": ":three-distinct-causes-of-the-wrong-table",
    "keyKind": "keyword",
    "localName": "three-distinct-causes-of-the-wrong-table",
    "osdkProperty": "threeDistinctCausesOfTheWrongTable",
    "occurrences": 1
  },
  {
    "ednKey": ":tier",
    "keyKind": "keyword",
    "localName": "tier",
    "osdkProperty": "tier",
    "occurrences": 1
  },
  {
    "ednKey": ":typed-map-get",
    "keyKind": "keyword",
    "localName": "typed-map-get",
    "osdkProperty": "typedMapGet",
    "occurrences": 1
  },
  {
    "ednKey": ":unused-definitions-are-not-type-checked",
    "keyKind": "keyword",
    "localName": "unused-definitions-are-not-type-checked",
    "osdkProperty": "unusedDefinitionsAreNotTypeChecked",
    "occurrences": 1
  },
  {
    "ednKey": ":validation-hashes-native-equals-oracle",
    "keyKind": "keyword",
    "localName": "validation-hashes-native-equals-oracle",
    "osdkProperty": "validationHashesNativeEqualsOracle",
    "occurrences": 1
  },
  {
    "ednKey": ":verdict",
    "keyKind": "keyword",
    "localName": "verdict",
    "osdkProperty": "verdict",
    "occurrences": 1
  },
  {
    "ednKey": ":verdicts",
    "keyKind": "keyword",
    "localName": "verdicts",
    "osdkProperty": "verdicts",
    "occurrences": 1
  },
  {
    "ednKey": ":what-differs-from-the-com-aave-sibling",
    "keyKind": "keyword",
    "localName": "what-differs-from-the-com-aave-sibling",
    "osdkProperty": "whatDiffersFromTheComAaveSibling",
    "occurrences": 1
  },
  {
    "ednKey": ":what-the-grant-actually-answers",
    "keyKind": "keyword",
    "localName": "what-the-grant-actually-answers",
    "osdkProperty": "whatTheGrantActuallyAnswers",
    "occurrences": 1
  },
  {
    "ednKey": ":what-the-port-does-instead",
    "keyKind": "keyword",
    "localName": "what-the-port-does-instead",
    "osdkProperty": "whatThePortDoesInstead",
    "occurrences": 1
  },
  {
    "ednKey": ":why-it-matters-more-here-than-in-aave",
    "keyKind": "keyword",
    "localName": "why-it-matters-more-here-than-in-aave",
    "osdkProperty": "whyItMattersMoreHereThanInAave",
    "occurrences": 1
  },
  {
    "ednKey": ":why-the-contrast-matters",
    "keyKind": "keyword",
    "localName": "why-the-contrast-matters",
    "osdkProperty": "whyTheContrastMatters",
    "occurrences": 1
  },
  {
    "ednKey": ":wire-id",
    "keyKind": "keyword",
    "localName": "wire-id",
    "osdkProperty": "wireId",
    "occurrences": 2
  },
  {
    "ednKey": ":workaround",
    "keyKind": "keyword",
    "localName": "workaround",
    "osdkProperty": "workaround",
    "occurrences": 1
  },
  {
    "ednKey": "JSON number 0",
    "keyKind": "string",
    "localName": "JSON number 0",
    "osdkProperty": "jsonNumber0",
    "occurrences": 1
  },
  {
    "ednKey": "JSON number 12.5",
    "keyKind": "string",
    "localName": "JSON number 12.5",
    "osdkProperty": "jsonNumber125",
    "occurrences": 1
  },
  {
    "ednKey": "JSON string \"12.5\"",
    "keyKind": "string",
    "localName": "JSON string \"12.5\"",
    "osdkProperty": "jsonString125",
    "occurrences": 1
  },
  {
    "ednKey": "JSON string \"abc\"",
    "keyKind": "string",
    "localName": "JSON string \"abc\"",
    "osdkProperty": "jsonStringAbc",
    "occurrences": 1
  },
  {
    "ednKey": "TRUE",
    "keyKind": "string",
    "localName": "TRUE",
    "osdkProperty": "true",
    "occurrences": 1
  },
  {
    "ednKey": "Yes",
    "keyKind": "string",
    "localName": "Yes",
    "osdkProperty": "yes",
    "occurrences": 1
  },
  {
    "ednKey": "absent field",
    "keyKind": "string",
    "localName": "absent field",
    "osdkProperty": "absentField",
    "occurrences": 1
  },
  {
    "ednKey": "baseline, unexpanded cred-row 1",
    "keyKind": "string",
    "localName": "baseline, unexpanded cred-row 1",
    "osdkProperty": "baselineUnexpandedCredRow1",
    "occurrences": 1
  },
  {
    "ednKey": "count after re-putting an existing id",
    "keyKind": "string",
    "localName": "count after re-putting an existing id",
    "osdkProperty": "countAfterRePuttingAnExistingId",
    "occurrences": 1
  },
  {
    "ednKey": "count after retracting a present id",
    "keyKind": "string",
    "localName": "count after retracting a present id",
    "osdkProperty": "countAfterRetractingAPresentId",
    "occurrences": 1
  },
  {
    "ednKey": "count after retracting an absent id",
    "keyKind": "string",
    "localName": "count after retracting an absent id",
    "osdkProperty": "countAfterRetractingAnAbsentId",
    "occurrences": 1
  },
  {
    "ednKey": "count after seeding 3",
    "keyKind": "string",
    "localName": "count after seeding 3",
    "osdkProperty": "countAfterSeeding3",
    "occurrences": 1
  },
  {
    "ednKey": "count of an entity never written",
    "keyKind": "string",
    "localName": "count of an entity never written",
    "osdkProperty": "countOfAnEntityNeverWritten",
    "occurrences": 1
  },
  {
    "ednKey": "create missing required",
    "keyKind": "string",
    "localName": "create missing required",
    "osdkProperty": "createMissingRequired",
    "occurrences": 1
  },
  {
    "ednKey": "create unknown field",
    "keyKind": "string",
    "localName": "create unknown field",
    "osdkProperty": "createUnknownField",
    "occurrences": 1
  },
  {
    "ednKey": "create valid",
    "keyKind": "string",
    "localName": "create valid",
    "osdkProperty": "createValid",
    "occurrences": 1
  },
  {
    "ednKey": "cred-row 9 unexpanded, for contrast with selector 2",
    "keyKind": "string",
    "localName": "cred-row 9 unexpanded, for contrast with selector 2",
    "osdkProperty": "credRow9UnexpandedForContrastWithSelector2",
    "occurrences": 1
  },
  {
    "ednKey": "delete absent",
    "keyKind": "string",
    "localName": "delete absent",
    "osdkProperty": "deleteAbsent",
    "occurrences": 1
  },
  {
    "ednKey": "delete present",
    "keyKind": "string",
    "localName": "delete present",
    "osdkProperty": "deletePresent",
    "occurrences": 1
  },
  {
    "ednKey": "externalId=3",
    "keyKind": "string",
    "localName": "externalId=3",
    "osdkProperty": "externalid3",
    "occurrences": 1
  },
  {
    "ednKey": "externalId=99",
    "keyKind": "string",
    "localName": "externalId=99",
    "osdkProperty": "externalid99",
    "occurrences": 1
  },
  {
    "ednKey": "false",
    "keyKind": "string",
    "localName": "false",
    "osdkProperty": "false",
    "occurrences": 1
  },
  {
    "ednKey": "get absent",
    "keyKind": "string",
    "localName": "get absent",
    "osdkProperty": "getAbsent",
    "occurrences": 1
  },
  {
    "ednKey": "get present",
    "keyKind": "string",
    "localName": "get present",
    "osdkProperty": "getPresent",
    "occurrences": 1
  },
  {
    "ednKey": "jurisdiction=<empty>",
    "keyKind": "string",
    "localName": "jurisdiction=<empty>",
    "osdkProperty": "jurisdictionEmpty",
    "occurrences": 1
  },
  {
    "ednKey": "jurisdiction=IN",
    "keyKind": "string",
    "localName": "jurisdiction=IN",
    "osdkProperty": "jurisdictionIn",
    "occurrences": 1
  },
  {
    "ednKey": "list",
    "keyKind": "string",
    "localName": "list",
    "osdkProperty": "list",
    "occurrences": 1
  },
  {
    "ednKey": "list total",
    "keyKind": "string",
    "localName": "list total",
    "osdkProperty": "listTotal",
    "occurrences": 1
  },
  {
    "ednKey": "lower-case",
    "keyKind": "string",
    "localName": "lower-case",
    "osdkProperty": "lowerCase",
    "occurrences": 1
  },
  {
    "ednKey": "n=0 limit=2",
    "keyKind": "string",
    "localName": "n=0 limit=2",
    "osdkProperty": "n0Limit2",
    "occurrences": 1
  },
  {
    "ednKey": "n=3 after=0",
    "keyKind": "string",
    "localName": "n=3 after=0",
    "osdkProperty": "n3After0",
    "occurrences": 1
  },
  {
    "ednKey": "n=3 limit=2",
    "keyKind": "string",
    "localName": "n=3 limit=2",
    "osdkProperty": "n3Limit2",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 after=0",
    "keyKind": "string",
    "localName": "n=5 after=0",
    "osdkProperty": "n5After0",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 after=2",
    "keyKind": "string",
    "localName": "n=5 after=2",
    "osdkProperty": "n5After2",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 after=4",
    "keyKind": "string",
    "localName": "n=5 after=4",
    "osdkProperty": "n5After4",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 after=9 (absent cursor)",
    "keyKind": "string",
    "localName": "n=5 after=9 (absent cursor)",
    "osdkProperty": "n5After9AbsentCursor",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 limit=0",
    "keyKind": "string",
    "localName": "n=5 limit=0",
    "osdkProperty": "n5Limit0",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 limit=2",
    "keyKind": "string",
    "localName": "n=5 limit=2",
    "osdkProperty": "n5Limit2",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 limit=200",
    "keyKind": "string",
    "localName": "n=5 limit=200",
    "osdkProperty": "n5Limit200",
    "occurrences": 1
  },
  {
    "ednKey": "n=5 limit=5",
    "keyKind": "string",
    "localName": "n=5 limit=5",
    "osdkProperty": "n5Limit5",
    "occurrences": 1
  },
  {
    "ednKey": "no filter",
    "keyKind": "string",
    "localName": "no filter",
    "osdkProperty": "noFilter",
    "occurrences": 1
  },
  {
    "ednKey": "nope",
    "keyKind": "string",
    "localName": "nope",
    "osdkProperty": "nope",
    "occurrences": 1
  },
  {
    "ednKey": "notAField=x",
    "keyKind": "string",
    "localName": "notAField=x",
    "osdkProperty": "notafieldX",
    "occurrences": 1
  },
  {
    "ednKey": "null",
    "keyKind": "string",
    "localName": "null",
    "osdkProperty": "null",
    "occurrences": 1
  },
  {
    "ednKey": "on",
    "keyKind": "string",
    "localName": "on",
    "osdkProperty": "on",
    "occurrences": 1
  },
  {
    "ednKey": "parse-long",
    "keyKind": "string",
    "localName": "parse-long",
    "osdkProperty": "parseLong",
    "occurrences": 1
  },
  {
    "ednKey": "reduce (previously UNRESOLVED)",
    "keyKind": "string",
    "localName": "reduce (previously UNRESOLVED)",
    "osdkProperty": "reducePreviouslyUnresolved",
    "occurrences": 1
  },
  {
    "ednKey": "rows after create",
    "keyKind": "string",
    "localName": "rows after create",
    "osdkProperty": "rowsAfterCreate",
    "occurrences": 1
  },
  {
    "ednKey": "rows after delete",
    "keyKind": "string",
    "localName": "rows after delete",
    "osdkProperty": "rowsAfterDelete",
    "occurrences": 1
  },
  {
    "ednKey": "selector 0: ref present, resolved",
    "keyKind": "string",
    "localName": "selector 0: ref present, resolved",
    "osdkProperty": "selector0RefPresentResolved",
    "occurrences": 1
  },
  {
    "ednKey": "selector 1: expand asks for another field",
    "keyKind": "string",
    "localName": "selector 1: expand asks for another field",
    "osdkProperty": "selector1ExpandAsksForAnotherField",
    "occurrences": 1
  },
  {
    "ednKey": "selector 2: ref names an absent row, null arm",
    "keyKind": "string",
    "localName": "selector 2: ref names an absent row, null arm",
    "osdkProperty": "selector2RefNamesAnAbsentRowNullArm",
    "occurrences": 1
  },
  {
    "ednKey": "selector 3: Identity, whose refs really are empty",
    "keyKind": "string",
    "localName": "selector 3: Identity, whose refs really are empty",
    "osdkProperty": "selector3IdentityWhoseRefsReallyAreEmpty",
    "occurrences": 1
  },
  {
    "ednKey": "string literals anywhere",
    "keyKind": "string",
    "localName": "string literals anywhere",
    "osdkProperty": "stringLiteralsAnywhere",
    "occurrences": 1
  },
  {
    "ednKey": "trim",
    "keyKind": "string",
    "localName": "trim",
    "osdkProperty": "trim",
    "occurrences": 1
  },
  {
    "ednKey": "true",
    "keyKind": "string",
    "localName": "true",
    "osdkProperty": "true",
    "occurrences": 2
  },
  {
    "ednKey": "typed-map-get (previously UNRESOLVED)",
    "keyKind": "string",
    "localName": "typed-map-get (previously UNRESOLVED)",
    "osdkProperty": "typedMapGetPreviouslyUnresolved",
    "occurrences": 1
  },
  {
    "ednKey": "update absent",
    "keyKind": "string",
    "localName": "update absent",
    "osdkProperty": "updateAbsent",
    "occurrences": 1
  },
  {
    "ednKey": "update present",
    "keyKind": "string",
    "localName": "update present",
    "osdkProperty": "updatePresent",
    "occurrences": 1
  },
  {
    "ednKey": "updated field hash",
    "keyKind": "string",
    "localName": "updated field hash",
    "osdkProperty": "updatedFieldHash",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAadhaarQ9FindingsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-findings.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-findings.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-findings.edn#root",
      "asOf": "2026-09-09",
      "amuWhichAmu": "Measured in a clean worktree of kotoba-lang/amu at 6ffc1d71, which is the\n  west pin 24516340 plus two commits (the pin is an ancestor; verified with\n  git merge-base --is-ancestor). The 2026-09-03 table was measured against\n  57ba0ee0 and a later partial re-measurement against 13acc443, so three\n  different amu shas are in play across the three rounds and the sha is named\n  on every claim below rather than assumed.",
      "loader": "tools/kexe_loader.c built FROM THE SAME WORKTREE, not from\n  orgs/kotoba-lang/amu. The shared checkout was verified to carry KEXE_FUEL\n  support as well (grep -c KEXE_FUEL = 3 in both), so the two agree here, but\n  the worktree copy is the one that was built and run.",
      "whatDiffersFromTheComAaveSibling": "{\":entities-4-vs-6\":\"aave has four entity specs, aadhaar has six.\",\":refs-empty-vs-live\":\"EVERY aave spec is :refs {}. FIVE OF SIX aadhaar specs carry\\n   :refs {:identityId \\\"Identity\\\"}. In aave the `expand` fold was therefore\\n   dead on the production path and its port could only be exercised by handing\\n   it a SYNTHETIC refs table. Here `handle-get` reaches it with the real table\\n   for Credential, Consent, Transaction, Document and VerificationRequest. This\\n   is a layer that is genuinely exercised here and was not there.\",\":float-absent-vs-reached\":\"aave coerces nothing to :float, so its missing as-float was a public\\n   function of the oracle that NOTHING IN THE COMPONENT REACHED. aadhaar's\\n   Transaction spec is :coerce {:amount :float}, and `amount` is also one of\\n   Transaction's two REQUIRED fields. So the blocked layer is on the\\n   create/update path of one of the six entities. This is the materially\\n   bigger gap, and it is stated loudly under :as-float below.\",\":kernels-present-vs-absent\":\"aave.main additionally defines as-int-kernel, clamp-limit and\\n   has-more-kernel? as public functions, kept beside page-limit for a retired\\n   slice. aadhaar.main defines NONE of them. They are therefore absent from\\n   this port on purpose: porting them would be inventing a surface the oracle\\n   does not have.\",\":otherwise-identical\":\"Beyond the ns docstring, ns-prefix, the entity-specs table, the healthz\\n   actor string and the start! keyword, the two .cljc files are byte-identical\\n   in structure. So the framing was right about the template and wrong about\\n   the size of the difference.\"}",
      "capabilityImports": "{\":clock/now\":{\":wire-id\":7,\":status\":\":pass\"},\":entropy/draw\":{\":wire-id\":23,\":status\":\":pass\"},\":form\":\"(ns … (:capabilities #{:clock/now :entropy/draw})) then (clock/now x)\",\":policy\":\"{:allow #{[:cap/call 7] [:cap/call 23]}}\",\":probe\":\"q9-probes/g24-capability-stub.kotoba\",\":what-the-grant-actually-answers\":\"seed + 1, for BOTH capabilities. Measured over five seeds: 0->1, 1->2,\\n   2->3, 5->6, 100->101. The com-aave component header says the granted\\n   clock/now 'answers 1'; that is true only at seed 0, and this port's header\\n   was corrected rather than carrying the claim forward.\",\":measured-in-both-directions\":\"With the grant WITHDRAWN (loader capability argument `-`), both calls answer\\n   KEXE_TRAP {:kind :signal :signal :SIGTRAP}, exit 120. This is the control\\n   that matters: without it, a stub that ignored the policy entirely would look\\n   identical to a capability that is really being granted.\",\":consequence\":\"`now` and `rand-hex16` are therefore exercised at a STUB instant.\\n   oracle-clock and oracle-entropy are determinism checks on the artifact, NOT\\n   parity checks against aadhaar.main, whose `now` reads a real clock and whose\\n   `rand-hex16` reads a real UUID. Neither is reproducible by construction.\"}",
      "built": "{\":check\":{\":command\":\"amu check --jvm-free --policy policy.edn\",\":result\":\":ok\",\":exit\":0},\":compile\":{\":command\":\"amu compile --target aarch64-macos --policy policy.edn\",\":result\":\":ok\",\":exit\":0,\":bytes\":236678,\":seconds\":14},\":note\":\"A build is NOT acceptance. A backend can accept a module and return\\n         the wrong answer, so every claim under :executed comes from running\\n         the artifact, not from the compile succeeding.\"}",
      "executed": "{\":host\":\"aarch64 (aarch64-macos), 2026-09-09\",\":fuel\":100000000,\":grant\":\"7,23\",\":main\":{\":call\":\"(route-count)\",\":native\":30,\":oracle\":30,\":note\":\"5 routes x 6 entities. The aave sibling's 4 entities give 20.\"},\":page-limit-native-equals-oracle-on-all-eight\":{\"0\":20,\"1\":1,\"20\":20,\"99\":99,\"100\":100,\"101\":100,\"250\":100,\"-5\":20},\":as-bool-native-equals-oracle-on-all-nine\":{\"0\":0,\"1\":1,\"true\":1,\"TRUE\":1,\"Yes\":1,\"on\":1,\"false\":0,\"\":0,\"nope\":0},\":as-int\":{\"12\":12,\" 42 \":42,\"-7\":-7,\"\":0,\"true\":0,\"null\":0,\":mismatch\":\"12abc\",\":see\":\":the-one-mismatch\"},\":entity-table-hashes-native-equals-oracle\":{\"0\":606641388,\"1\":493984944,\"2\":920032920,\"3\":912737106,\"4\":806688006,\"5\":49995144,\":note\":\"str-hash of entity|plural|id-prefix|fields|required|coerce, six of six.\"},\":refs-hashes-native-equals-oracle\":{\"0\":7,\"1\":51785050,\"2\":51785050,\"3\":51785050,\"4\":51785050,\"5\":51785050,\":note\":\"7 is str-hash of the empty string (the seed), which is Identity's\\n          :refs {}. The other five are identityId:Identity. This table is LIVE\\n          data here and was empty in the sibling.\"},\":validation-hashes-native-equals-oracle\":{\"0\":7,\"1\":167386404,\"2\":7,\"3\":84460935,\"4\":668828864,\"5\":7,\":note\":\"7 = no error. 1 is a missing required field, 3 an unknown field,\\n          4 an empty body against Identity's two required fields.\"},\":store-native-equals-oracle\":{\"count after seeding 3\":3,\"count after retracting a present id\":2,\"count after retracting an absent id\":3,\"count after re-putting an existing id\":3,\"count of an entity never written\":0},\":filters-native-equals-oracle\":{\"no filter\":5,\"jurisdiction=IN\":3,\"jurisdiction=<empty>\":5,\"externalId=3\":1,\"externalId=99\":0,\"notAField=x\":5},\":paginate-native-equals-oracle\":{\"n=5 limit=2\":21,\"n=5 limit=5\":50,\"n=5 limit=0\":50,\"n=5 limit=200\":50,\"n=3 limit=2\":21,\"n=0 limit=2\":0,\":encoding\":\"page-count * 10 + (1 if has_more else 0)\"},\":cursor-native-equals-oracle\":{\"n=5 after=0\":4,\"n=5 after=2\":2,\"n=5 after=4\":0,\"n=5 after=9 (absent cursor)\":5,\"n=3 after=0\":2},\":handler-status-native-equals-oracle\":{\"create valid\":201,\"create missing required\":400,\"create unknown field\":400,\"list\":200,\"get present\":200,\"get absent\":404,\"update present\":200,\"update absent\":404,\"delete present\":200,\"delete absent\":404,\"rows after delete\":1,\"rows after create\":3,\"list total\":2,\"updated field hash\":131345},\":emit-facts-hashes-native-equals-oracle\":{\"0\":608815705,\"1\":924134878,\"2\":185328250},\":healthz-hash-native-equals-oracle\":433977676,\":rfc3339-hashes-native-equals-oracle\":{\"0\":150414568,\"1\":150414699,\"1000000000\":703727407,\"1757000000\":765967994},\":expand-hashes\":{\"baseline, unexpanded cred-row 1\":597806217,\"selector 0: ref present, resolved\":424334403,\"selector 1: expand asks for another field\":597806217,\"selector 2: ref names an absent row, null arm\":721605006,\"selector 3: Identity, whose refs really are empty\":597806217,\"cred-row 9 unexpanded, for contrast with selector 2\":465553225,\":why-the-contrast-matters\":\"Selector 2 must differ from cred-row 9's own hash, or the null arm did\\n    nothing and the green would be a green that did no work. 721605006 vs\\n    465553225: it did work.\",\":oracle-agrees\":\"aadhaar.main answers changed?=1 for selector 0, changed?=0 for 1 and 3,\\n    changed?=1 with identityId_obj nil for selector 2. Same four verdicts.\"}}",
      "theOneMismatch": "{\":layer\":\"as-int\",\":input\":\"12abc\",\":native\":0,\":nbb-oracle\":12,\":verdict\":\":oracle-disagrees-with-itself\",\":explanation\":\"aadhaar.main/as-int is a reader conditional. The :clj arm is\\n   (Long/parseLong (str/trim v)) inside a try whose catch answers 0, so on the\\n   JVM it answers 0. The :cljs arm is (js/parseInt v 10), which truncates at\\n   the first non-digit and answers 12. The port matches the :clj arm.\\n   This is not a defect introduced by the port -- it is a pre-existing\\n   platform split in the oracle that the port made visible.\",\":measured\":\"The :cljs arm, under nbb: js/parseInt gives 12. Confirmed.\",\":not-measured\":\"The :clj arm was NOT executed. This is a JVM-free exercise, so its value of\\n   0 is read from the source and from Long/parseLong's documented contract,\\n   not run. If that reading is wrong, the port matches neither arm.\"}",
      "asFloat": "{\":disposition\":\":blocked\",\":probe\":\"q9-probes/g23-f64.kotoba\",\":check-exit\":0,\":native-compile-exit\":70,\":refusal\":\"typed values currently require the kotoba-script web target, typed Wasm target, or qualified native string/scalar-record/option-i64/result-i64 features\",\":note-on-the-first-probe\":\"A first attempt declared the return type :f64 directly and was refused by\\n   CHECK with a different message -- 'expression type mismatch: expected f64,\\n   got [:option :f64]'. That is the parser's failure being representable in the\\n   type, which is the language working, not the gap. The probe was corrected to\\n   thread the option through option-value-of, at which point check passes and\\n   the BACKEND is what refuses. Recording the first message as the gap would\\n   have been recording my own spelling error as a language finding.\",\":why-it-matters-more-here-than-in-aave\":\"aave: no spec coerces to :float, so as-float was missing but unreachable.\\n   aadhaar: Transaction is :coerce {:amount :float} and `amount` is one of its\\n   two REQUIRED fields. The arm is on the create and update path of one of the\\n   six entities.\",\":what-the-port-does-instead\":\"coerce-field carries an EXPLICIT `float` arm that preserves the raw JSON\\n   token, placed after the empty-token check so an absent field still answers\\n   null. It is written out rather than left to fall through :else, so the\\n   divergence is visible in the source instead of being an accident of cond\\n   ordering.\",\":measured-divergence\":{\"JSON number 12.5\":{\":oracle\":\"12.5\",\":port\":\"12.5\",\":agree\":true},\"JSON string \\\"12.5\\\"\":{\":oracle\":\"12.5\",\":port\":\"\\\"12.5\\\"\",\":agree\":false},\"JSON string \\\"abc\\\"\":{\":oracle\":\"0\",\":port\":\"\\\"abc\\\"\",\":agree\":false},\"JSON number 0\":{\":oracle\":\"0\",\":port\":\"0\",\":agree\":true},\"absent field\":{\":oracle\":\"0\",\":port\":\"null\",\":agree\":false}},\":summary-of-the-divergence\":\"The float arm agrees only when the incoming JSON token is already a decimal\\n   literal that round-trips as text. It diverges for a numeric STRING (the port\\n   keeps it a string where the oracle makes it a number), for non-numeric input\\n   (the oracle coerces to 0, the port keeps the text), and for an absent field\\n   (the oracle stores 0, the port stores null). Three of five probed inputs\\n   disagree.\",\":consequence\":\"This port is PARTIAL, not complete. One field of one of six entities does\\n   not store what aadhaar.main stores. That is recorded here rather than being\\n   rounded up, and the component is not reshaped to dodge it: the entity table\\n   still declares amount:float truthfully.\"}",
      "layersOfMainCljc": "{\":ns-prefix\":{\":status\":\":ported\",\":compared\":\"constant, in the entity-table hashes\"},\":tier\":{\":status\":\":ported\",\":compared\":\"constant, in the healthz hash\"},\":default-limit\":{\":status\":\":ported\",\":compared\":\"page-limit at 0 and -5 answers 20\"},\":max-limit\":{\":status\":\":ported\",\":compared\":\"page-limit at 101 and 250 answers 100\"},\":entity-specs\":{\":status\":\":ported\",\":compared\":\"six table hashes, all equal\"},\":entities\":{\":status\":\":ported\",\":compared\":\"healthz hash carries the six names\"},\":routes\":{\":status\":\":ported\",\":compared\":\"route-count 30; thirty route-shape hashes\"},\":now\":{\":status\":\":ported-against-a-stub\",\":compared\":\"rfc3339 hashes equal at four instants; the clock itself is\\n                   the loader stub seed+1, so this is not a wall-clock check\"},\":rand-hex16\":{\":status\":\":ported-against-a-stub\",\":compared\":\"determinism only; the oracle reads a real UUID\"},\":new-id\":{\":status\":\":ported-against-a-stub\",\":compared\":\"determinism only\"},\":as-int\":{\":status\":\":ported-with-one-divergence\",\":compared\":\"6 of 7 inputs equal; see :the-one-mismatch\"},\":as-float\":{\":status\":\":blocked\",\":compared\":\"not portable; see :as-float\"},\":as-bool\":{\":status\":\":ported\",\":compared\":\"nine inputs, all equal\"},\":coerce-field\":{\":status\":\":partial\",\":compared\":\"int and bool arms equal on seven inputs; the float\\n                            arm diverges on three of five, see :as-float\"},\":page-limit\":{\":status\":\":ported\",\":compared\":\"eight inputs, all equal\"},\":emit-facts\":{\":status\":\":ported\",\":compared\":\"three record hashes, all equal\"},\":persist!\":{\":status\":\":ported-as-store-put\",\":compared\":\"store counts, all equal\"},\":query\":{\":status\":\":ported-as-store-query\",\":compared\":\"store counts and a row hash\"},\":retract!\":{\":status\":\":ported-as-store-retract\",\":compared\":\"present and absent id\"},\":fresh-store\":{\":status\":\":ported-as-store-empty\",\":compared\":\"threaded rather than held; the atom is refused by\\n                           the language on purpose\"},\":require-fields\":{\":status\":\":ported\",\":compared\":\"validation hashes 0, 1, 4\"},\":reject-unknown\":{\":status\":\":ported\",\":compared\":\"validation hashes 2, 3, 5\"},\":apply-filters\":{\":status\":\":ported\",\":compared\":\"six filter counts, all equal\"},\":paginate\":{\":status\":\":ported\",\":compared\":\"six paginate encodings and five cursor counts\"},\":expand\":{\":status\":\":ported\",\":compared\":\"four hashes, independently recomputed;\\n                                      LIVE here, dead in the sibling\"},\":handle-create\":{\":status\":\":ported\",\":compared\":\"201 / 400 / 400 and a row count\"},\":handle-list\":{\":status\":\":ported\",\":compared\":\"200 and a total\"},\":handle-get\":{\":status\":\":ported\",\":compared\":\"200 / 404 and the expand path\"},\":handle-update\":{\":status\":\":ported\",\":compared\":\"200 / 404 and a field hash\"},\":handle-delete\":{\":status\":\":ported\",\":compared\":\"200 / 404 and a row count\"},\":healthz\":{\":status\":\":ported\",\":compared\":\"one hash, equal\"},\":start!\":{\":status\":\":ported\",\":compared\":\"keyword-name length 20\"},\":spec-for\":{\":status\":\":ported-as-dispatch\",\":compared\":\"inlined into entity-at / plural-of / fields-of etc.;\\n                        exercised by every table hash\"}}",
      "theGapTableReMeasured": "{\":rows-claimed-rejected\":18,\":rows-that-reproduce\":2,\":headline\":\"Twenty of twenty-two claims do not reproduce. Two do. The two that do are\\n   not the two the table emphasised, and one of them was recorded as a PASS in\\n   the previous round for a reason that turns out to be a measurement defect.\",\":three-distinct-causes-of-the-wrong-table\":{\":unused-definitions-are-not-type-checked\":\"The decisive control, and the reason this matters beyond bookkeeping. The\\n    IDENTICAL (def specs [{:a 1} {:a 2}]) answers exit 0 when nothing consumes\\n    it (q9-probes/g00a) and is REFUSED with 'expression type mismatch: expected\\n    i64, got map' when an exported function's return value reaches it\\n    (q9-probes/g00b). The passing run does not even list `specs` in its\\n    :order. So a probe that defines a value and never uses it reports a\\n    meaningless PASS -- which is exactly how the vector-of-maps row was\\n    recorded PASS on 2026-09-03 while actually being refused.\",\":clojure-vocabulary-tested-against-a-different-language\":\"parse-long, lower-case, seq, remove, reduce-kv and long are simply not\\n    heads. The capabilities exist under other names: string-fold-case,\\n    first/rest, filter with a complement, and an indexed vals walk all pass.\\n    A probe written in Clojure's spelling measures whether Clojure's names\\n    resolve, not whether the capability exists.\",\":rows-that-were-never-gaps\":\"str, mapv and filterv are accepted AS SPELLED IN CLOJURE, and are not\\n    merely also-accepted -- they are the SAME operation, proven by identical\\n    definition CIDs (str = string-concat, mapv = map, filterv = filter).\\n    #(> % 1) is accepted verbatim as a predicate.\"},\":verdicts\":{\"string literals anywhere\":\":passes\",\"(str a b)\":\":passes\",\"parse-long\":\":vocabulary-mismatch\",\"lower-case\":\":vocabulary-mismatch\",\"trim\":\":reproduces\",\"(count v)\":\":passes\",\"(reduce f 0 xs)\":\":passes\",\"(mapv f xs)\":\":passes\",\"(filterv f xs)\":\":passes\",\"(remove f xs)\":\":vocabulary-mismatch\",\"(min a b)\":\":passes\",\"(seq xs)\":\":vocabulary-mismatch\",\"(some-> x f)\":\":vocabulary-mismatch\",\"(keys m)\":\":vocabulary-mismatch\",\"(reduce-kv f 0 m)\":\":vocabulary-mismatch\",\"(long x)\":\":vocabulary-mismatch\",\"#() fn literals\":\":passes\",\"(:k m) keyword projection\":\":vocabulary-mismatch\",\"(contains? m :k)\":\":vocabulary-mismatch\",\"(def d [{:a 1} {:b 2}]) used\":\":reproduces\",\"reduce (previously UNRESOLVED)\":\":passes\",\"typed-map-get (previously UNRESOLVED)\":\":passes\"},\":reproduces-1-trim\":{\":probe\":\"q9-probes/g05a-trim-clj.kotoba\",\":exit\":65,\":message\":\"unknown operation: trim is not a builtin, a sugar head, or a function of this module\",\":scope\":\"No admitted head trims under ANY spelling; the whole string-operations\\n           table in frontend.cljc was read and has no trim or strip entry.\",\":workaround\":\"A hand-written walk over string-code-point-at and\\n                string-substring passes (q9-probes/g05b), which is exactly what\\n                this component's `trim` does. So this is a STDLIB gap, not a\\n                language limit, and it did not block the port.\"},\":reproduces-2-vector-of-maps-constant\":{\":probe\":\"q9-probes/g20-vector-of-maps-used.kotoba\",\":exit\":65,\":message\":\"map literal with keyword keys carries i64 values; the value at key :entity is :string. A keyword-keyed literal lowers to the legacy untagged pair map that `map-get`, `map-assoc` and every `match` map pattern are written against, so its value type is not inferred; write (typed-map-new [:map :keyword :string] ...) for a typed map with keyword keys\",\":also-refused\":\"i64-valued maps ('expression type mismatch: expected i64, got map'); a\\n    vector of typed-map-new; the [:vector T] annotation; and (document [...])\\n    as a def ('constant value must be closed bounded integer/string/keyword/\\n    boolean/nil/vector/map or non-empty keyword-set data').\",\":isolating-control\":\"q9-probes/g20k-i64-count-control.kotoba is g20b with the ELEMENT TYPE\\n    changed and nothing else -- same consumer, same shape -- and it passes.\\n    (An earlier control, g20i, differed in the consumer as well as the element\\n    type and so did not isolate the cause; g20k was added to close that.) The\\n    refusal is therefore the map element, not the vector constant.\",\":the-workaround-does-not-survive-the-backend\":\"(document [...]) INSIDE a function body passes check (q9-probes/g20f). It\\n    does NOT survive compilation: amu compile --target aarch64-macos answers\\n    exit 70, 'typed values currently require the kotoba-script web target,\\n    typed Wasm target, or qualified native ... features'. So for the native\\n    target there is NO working spelling of a vector-of-maps constant. Measured,\\n    not assumed -- and this is why this component carries the entity table as\\n    comma-separated strings rather than as a table of maps.\",\":previous-round\":\"Recorded PASS on 2026-09-03. That PASS is the\\n                    unused-definition artifact described above.\"},\":the-two-previously-unresolved-rows-were-both-wrong-spellings\":{\":typed-map-get\":\"frontend.cljc desugars it as (type value key) -- TYPE FIRST, three\\n    arguments, no default. The old (typed-map-get m :k default) put the MAP in\\n    the type slot, which is why it answered 'value type is outside the safe\\n    profile'. With the real arity it passes for :i64 and :string values alike;\\n    it answers an option, so option-value-of supplies the default.\",\":reduce\":\"Works. It demands a vector-i64 receiver and refuses [:list T], which is\\n    what a [:list :i64] parameter and the `vals` projection both are. The\\n    earlier rejection was a RECEIVER type, not an absent capability.\"},\":the-limit-of-this-whole-table\":\"Every verdict above is `amu check --jvm-free` -- the FRONTEND ONLY. Check\\n   acceptance is not backend acceptance, and this component is the proof: its\\n   own blocked layer (:f64) passes check and is refused by aarch64 with exit\\n   70, and so is the one workaround for row 20. A gap table measured with\\n   `check` alone cannot tell you what will run.\"}",
      "notMeasured": "{\":the-clj-arm-of-as-int\":\"The one mismatch rests on Long/parseLong throwing on '12abc'. That arm was\\n   NOT executed -- this is a JVM-free exercise. Read from source, not run.\",\":fuel-required-by-this-component\":\"Every execution was run at KEXE_FUEL=100000000, chosen for being large. A\\n   structured report on one call showed 99986767 remaining of 100000000, so\\n   that call used about 13000 -- but the per-layer requirement was not\\n   measured, so nothing here says what budget a host would have to grant.\",\":the-wasm-and-web-targets\":\"Only aarch64-macos was compiled. The refusal message names kotoba-script web\\n   and typed Wasm as targets that DO carry typed values, so a :document-carried\\n   version -- and possibly as-float itself -- may well compile there. Not tried,\\n   so the as-float gap is a gap in THIS target, not proven to be a gap in the\\n   language.\",\":the-json-scanner-on-adversarial-input\":\"Escape DECODING is not implemented: a string value containing a backslash is\\n   read as its raw bytes. Every fixture here is escape-free ASCII. Behaviour on\\n   escaped or non-ASCII input is untested.\",\":row-count-ceiling\":\"arr-count-from stops at 64 and key-count-from at 32. No store larger than\\n   five rows was executed, so the behaviour at those ceilings is untested.\",\":the-other-five-entities-end-to-end\":\"Handler probes drive Identity, and the expand probes drive Credential. The\\n   table, refs and route hashes cover all six entities, but Consent,\\n   Transaction, Document and VerificationRequest were not driven through\\n   create/list/get/update/delete end to end. Notably that means the float arm\\n   was probed directly but NOT through handle-create on a Transaction.\",\":consumer-cutover\":\"Nothing was cut over. aadhaar.main remains the oracle and nothing requires\\n   aadhaar.whole-component. This is a whole-component BUILD that runs, not a\\n   completed migration.\"}"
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
          "name": "as-of"
        },
        "2026-09-09"
      ],
      [
        {
          "$edn": "kw",
          "name": "amu-which-amu"
        },
        "Measured in a clean worktree of kotoba-lang/amu at 6ffc1d71, which is the\n  west pin 24516340 plus two commits (the pin is an ancestor; verified with\n  git merge-base --is-ancestor). The 2026-09-03 table was measured against\n  57ba0ee0 and a later partial re-measurement against 13acc443, so three\n  different amu shas are in play across the three rounds and the sha is named\n  on every claim below rather than assumed."
      ],
      [
        {
          "$edn": "kw",
          "name": "loader"
        },
        "tools/kexe_loader.c built FROM THE SAME WORKTREE, not from\n  orgs/kotoba-lang/amu. The shared checkout was verified to carry KEXE_FUEL\n  support as well (grep -c KEXE_FUEL = 3 in both), so the two agree here, but\n  the worktree copy is the one that was built and run."
      ],
      [
        {
          "$edn": "kw",
          "name": "what-differs-from-the-com-aave-sibling"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "entities-4-vs-6"
              },
              "aave has four entity specs, aadhaar has six."
            ],
            [
              {
                "$edn": "kw",
                "name": "refs-empty-vs-live"
              },
              "EVERY aave spec is :refs {}. FIVE OF SIX aadhaar specs carry\n   :refs {:identityId \"Identity\"}. In aave the `expand` fold was therefore\n   dead on the production path and its port could only be exercised by handing\n   it a SYNTHETIC refs table. Here `handle-get` reaches it with the real table\n   for Credential, Consent, Transaction, Document and VerificationRequest. This\n   is a layer that is genuinely exercised here and was not there."
            ],
            [
              {
                "$edn": "kw",
                "name": "float-absent-vs-reached"
              },
              "aave coerces nothing to :float, so its missing as-float was a public\n   function of the oracle that NOTHING IN THE COMPONENT REACHED. aadhaar's\n   Transaction spec is :coerce {:amount :float}, and `amount` is also one of\n   Transaction's two REQUIRED fields. So the blocked layer is on the\n   create/update path of one of the six entities. This is the materially\n   bigger gap, and it is stated loudly under :as-float below."
            ],
            [
              {
                "$edn": "kw",
                "name": "kernels-present-vs-absent"
              },
              "aave.main additionally defines as-int-kernel, clamp-limit and\n   has-more-kernel? as public functions, kept beside page-limit for a retired\n   slice. aadhaar.main defines NONE of them. They are therefore absent from\n   this port on purpose: porting them would be inventing a surface the oracle\n   does not have."
            ],
            [
              {
                "$edn": "kw",
                "name": "otherwise-identical"
              },
              "Beyond the ns docstring, ns-prefix, the entity-specs table, the healthz\n   actor string and the start! keyword, the two .cljc files are byte-identical\n   in structure. So the framing was right about the template and wrong about\n   the size of the difference."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "capability-imports"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "clock",
                "name": "now"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "wire-id"
                    },
                    7
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "pass"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "entropy",
                "name": "draw"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "wire-id"
                    },
                    23
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "pass"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "form"
              },
              "(ns … (:capabilities #{:clock/now :entropy/draw})) then (clock/now x)"
            ],
            [
              {
                "$edn": "kw",
                "name": "policy"
              },
              "{:allow #{[:cap/call 7] [:cap/call 23]}}"
            ],
            [
              {
                "$edn": "kw",
                "name": "probe"
              },
              "q9-probes/g24-capability-stub.kotoba"
            ],
            [
              {
                "$edn": "kw",
                "name": "what-the-grant-actually-answers"
              },
              "seed + 1, for BOTH capabilities. Measured over five seeds: 0->1, 1->2,\n   2->3, 5->6, 100->101. The com-aave component header says the granted\n   clock/now 'answers 1'; that is true only at seed 0, and this port's header\n   was corrected rather than carrying the claim forward."
            ],
            [
              {
                "$edn": "kw",
                "name": "measured-in-both-directions"
              },
              "With the grant WITHDRAWN (loader capability argument `-`), both calls answer\n   KEXE_TRAP {:kind :signal :signal :SIGTRAP}, exit 120. This is the control\n   that matters: without it, a stub that ignored the policy entirely would look\n   identical to a capability that is really being granted."
            ],
            [
              {
                "$edn": "kw",
                "name": "consequence"
              },
              "`now` and `rand-hex16` are therefore exercised at a STUB instant.\n   oracle-clock and oracle-entropy are determinism checks on the artifact, NOT\n   parity checks against aadhaar.main, whose `now` reads a real clock and whose\n   `rand-hex16` reads a real UUID. Neither is reproducible by construction."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "built"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "check"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "amu check --jvm-free --policy policy.edn"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "result"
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
                "name": "compile"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "amu compile --target aarch64-macos --policy policy.edn"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "result"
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
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "seconds"
                    },
                    14
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "A build is NOT acceptance. A backend can accept a module and return\n         the wrong answer, so every claim under :executed comes from running\n         the artifact, not from the compile succeeding."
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
                "name": "host"
              },
              "aarch64 (aarch64-macos), 2026-09-09"
            ],
            [
              {
                "$edn": "kw",
                "name": "fuel"
              },
              100000000
            ],
            [
              {
                "$edn": "kw",
                "name": "grant"
              },
              "7,23"
            ],
            [
              {
                "$edn": "kw",
                "name": "main"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "call"
                    },
                    "(route-count)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "native"
                    },
                    30
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "oracle"
                    },
                    30
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "5 routes x 6 entities. The aave sibling's 4 entities give 20."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "page-limit-native-equals-oracle-on-all-eight"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    -5,
                    20
                  ],
                  [
                    0,
                    20
                  ],
                  [
                    1,
                    1
                  ],
                  [
                    20,
                    20
                  ],
                  [
                    99,
                    99
                  ],
                  [
                    100,
                    100
                  ],
                  [
                    101,
                    100
                  ],
                  [
                    250,
                    100
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "as-bool-native-equals-oracle-on-all-nine"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "true",
                    1
                  ],
                  [
                    "TRUE",
                    1
                  ],
                  [
                    "Yes",
                    1
                  ],
                  [
                    "on",
                    1
                  ],
                  [
                    "1",
                    1
                  ],
                  [
                    "0",
                    0
                  ],
                  [
                    "false",
                    0
                  ],
                  [
                    "",
                    0
                  ],
                  [
                    "nope",
                    0
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "as-int"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "12",
                    12
                  ],
                  [
                    " 42 ",
                    42
                  ],
                  [
                    "-7",
                    -7
                  ],
                  [
                    "",
                    0
                  ],
                  [
                    "true",
                    0
                  ],
                  [
                    "null",
                    0
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "mismatch"
                    },
                    "12abc"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "see"
                    },
                    {
                      "$edn": "kw",
                      "name": "the-one-mismatch"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "entity-table-hashes-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    606641388
                  ],
                  [
                    1,
                    493984944
                  ],
                  [
                    2,
                    920032920
                  ],
                  [
                    3,
                    912737106
                  ],
                  [
                    4,
                    806688006
                  ],
                  [
                    5,
                    49995144
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "str-hash of entity|plural|id-prefix|fields|required|coerce, six of six."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "refs-hashes-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    7
                  ],
                  [
                    1,
                    51785050
                  ],
                  [
                    2,
                    51785050
                  ],
                  [
                    3,
                    51785050
                  ],
                  [
                    4,
                    51785050
                  ],
                  [
                    5,
                    51785050
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "7 is str-hash of the empty string (the seed), which is Identity's\n          :refs {}. The other five are identityId:Identity. This table is LIVE\n          data here and was empty in the sibling."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "validation-hashes-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    7
                  ],
                  [
                    1,
                    167386404
                  ],
                  [
                    2,
                    7
                  ],
                  [
                    3,
                    84460935
                  ],
                  [
                    4,
                    668828864
                  ],
                  [
                    5,
                    7
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "7 = no error. 1 is a missing required field, 3 an unknown field,\n          4 an empty body against Identity's two required fields."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "store-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "count after seeding 3",
                    3
                  ],
                  [
                    "count after retracting a present id",
                    2
                  ],
                  [
                    "count after retracting an absent id",
                    3
                  ],
                  [
                    "count after re-putting an existing id",
                    3
                  ],
                  [
                    "count of an entity never written",
                    0
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "filters-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "no filter",
                    5
                  ],
                  [
                    "jurisdiction=IN",
                    3
                  ],
                  [
                    "jurisdiction=<empty>",
                    5
                  ],
                  [
                    "externalId=3",
                    1
                  ],
                  [
                    "externalId=99",
                    0
                  ],
                  [
                    "notAField=x",
                    5
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "paginate-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "n=5 limit=2",
                    21
                  ],
                  [
                    "n=5 limit=5",
                    50
                  ],
                  [
                    "n=5 limit=0",
                    50
                  ],
                  [
                    "n=5 limit=200",
                    50
                  ],
                  [
                    "n=3 limit=2",
                    21
                  ],
                  [
                    "n=0 limit=2",
                    0
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "encoding"
                    },
                    "page-count * 10 + (1 if has_more else 0)"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "cursor-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "n=5 after=0",
                    4
                  ],
                  [
                    "n=5 after=2",
                    2
                  ],
                  [
                    "n=5 after=4",
                    0
                  ],
                  [
                    "n=5 after=9 (absent cursor)",
                    5
                  ],
                  [
                    "n=3 after=0",
                    2
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "handler-status-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "create valid",
                    201
                  ],
                  [
                    "create missing required",
                    400
                  ],
                  [
                    "create unknown field",
                    400
                  ],
                  [
                    "list",
                    200
                  ],
                  [
                    "get present",
                    200
                  ],
                  [
                    "get absent",
                    404
                  ],
                  [
                    "update present",
                    200
                  ],
                  [
                    "update absent",
                    404
                  ],
                  [
                    "delete present",
                    200
                  ],
                  [
                    "delete absent",
                    404
                  ],
                  [
                    "rows after delete",
                    1
                  ],
                  [
                    "rows after create",
                    3
                  ],
                  [
                    "list total",
                    2
                  ],
                  [
                    "updated field hash",
                    131345
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "emit-facts-hashes-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    608815705
                  ],
                  [
                    1,
                    924134878
                  ],
                  [
                    2,
                    185328250
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "healthz-hash-native-equals-oracle"
              },
              433977676
            ],
            [
              {
                "$edn": "kw",
                "name": "rfc3339-hashes-native-equals-oracle"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    150414568
                  ],
                  [
                    1,
                    150414699
                  ],
                  [
                    1000000000,
                    703727407
                  ],
                  [
                    1757000000,
                    765967994
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "expand-hashes"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "baseline, unexpanded cred-row 1",
                    597806217
                  ],
                  [
                    "selector 0: ref present, resolved",
                    424334403
                  ],
                  [
                    "selector 1: expand asks for another field",
                    597806217
                  ],
                  [
                    "selector 2: ref names an absent row, null arm",
                    721605006
                  ],
                  [
                    "selector 3: Identity, whose refs really are empty",
                    597806217
                  ],
                  [
                    "cred-row 9 unexpanded, for contrast with selector 2",
                    465553225
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "why-the-contrast-matters"
                    },
                    "Selector 2 must differ from cred-row 9's own hash, or the null arm did\n    nothing and the green would be a green that did no work. 721605006 vs\n    465553225: it did work."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "oracle-agrees"
                    },
                    "aadhaar.main answers changed?=1 for selector 0, changed?=0 for 1 and 3,\n    changed?=1 with identityId_obj nil for selector 2. Same four verdicts."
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
          "name": "the-one-mismatch"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "layer"
              },
              "as-int"
            ],
            [
              {
                "$edn": "kw",
                "name": "input"
              },
              "12abc"
            ],
            [
              {
                "$edn": "kw",
                "name": "native"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "nbb-oracle"
              },
              12
            ],
            [
              {
                "$edn": "kw",
                "name": "verdict"
              },
              {
                "$edn": "kw",
                "name": "oracle-disagrees-with-itself"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "explanation"
              },
              "aadhaar.main/as-int is a reader conditional. The :clj arm is\n   (Long/parseLong (str/trim v)) inside a try whose catch answers 0, so on the\n   JVM it answers 0. The :cljs arm is (js/parseInt v 10), which truncates at\n   the first non-digit and answers 12. The port matches the :clj arm.\n   This is not a defect introduced by the port -- it is a pre-existing\n   platform split in the oracle that the port made visible."
            ],
            [
              {
                "$edn": "kw",
                "name": "measured"
              },
              "The :cljs arm, under nbb: js/parseInt gives 12. Confirmed."
            ],
            [
              {
                "$edn": "kw",
                "name": "not-measured"
              },
              "The :clj arm was NOT executed. This is a JVM-free exercise, so its value of\n   0 is read from the source and from Long/parseLong's documented contract,\n   not run. If that reading is wrong, the port matches neither arm."
            ]
          ]
        }
      ],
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
                "name": "disposition"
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
                "name": "note-on-the-first-probe"
              },
              "A first attempt declared the return type :f64 directly and was refused by\n   CHECK with a different message -- 'expression type mismatch: expected f64,\n   got [:option :f64]'. That is the parser's failure being representable in the\n   type, which is the language working, not the gap. The probe was corrected to\n   thread the option through option-value-of, at which point check passes and\n   the BACKEND is what refuses. Recording the first message as the gap would\n   have been recording my own spelling error as a language finding."
            ],
            [
              {
                "$edn": "kw",
                "name": "why-it-matters-more-here-than-in-aave"
              },
              "aave: no spec coerces to :float, so as-float was missing but unreachable.\n   aadhaar: Transaction is :coerce {:amount :float} and `amount` is one of its\n   two REQUIRED fields. The arm is on the create and update path of one of the\n   six entities."
            ],
            [
              {
                "$edn": "kw",
                "name": "what-the-port-does-instead"
              },
              "coerce-field carries an EXPLICIT `float` arm that preserves the raw JSON\n   token, placed after the empty-token check so an absent field still answers\n   null. It is written out rather than left to fall through :else, so the\n   divergence is visible in the source instead of being an accident of cond\n   ordering."
            ],
            [
              {
                "$edn": "kw",
                "name": "measured-divergence"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "JSON number 12.5",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle"
                          },
                          "12.5"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "port"
                          },
                          "12.5"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "agree"
                          },
                          true
                        ]
                      ]
                    }
                  ],
                  [
                    "JSON string \"12.5\"",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle"
                          },
                          "12.5"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "port"
                          },
                          "\"12.5\""
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "agree"
                          },
                          false
                        ]
                      ]
                    }
                  ],
                  [
                    "JSON string \"abc\"",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle"
                          },
                          "0"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "port"
                          },
                          "\"abc\""
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "agree"
                          },
                          false
                        ]
                      ]
                    }
                  ],
                  [
                    "JSON number 0",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle"
                          },
                          "0"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "port"
                          },
                          "0"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "agree"
                          },
                          true
                        ]
                      ]
                    }
                  ],
                  [
                    "absent field",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle"
                          },
                          "0"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "port"
                          },
                          "null"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "agree"
                          },
                          false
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
                "name": "summary-of-the-divergence"
              },
              "The float arm agrees only when the incoming JSON token is already a decimal\n   literal that round-trips as text. It diverges for a numeric STRING (the port\n   keeps it a string where the oracle makes it a number), for non-numeric input\n   (the oracle coerces to 0, the port keeps the text), and for an absent field\n   (the oracle stores 0, the port stores null). Three of five probed inputs\n   disagree."
            ],
            [
              {
                "$edn": "kw",
                "name": "consequence"
              },
              "This port is PARTIAL, not complete. One field of one of six entities does\n   not store what aadhaar.main stores. That is recorded here rather than being\n   rounded up, and the component is not reshaped to dodge it: the entity table\n   still declares amount:float truthfully."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "layers-of-main-cljc"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "ns-prefix"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "constant, in the entity-table hashes"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "tier"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "constant, in the healthz hash"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "default-limit"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "page-limit at 0 and -5 answers 20"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "max-limit"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "page-limit at 101 and 250 answers 100"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "entity-specs"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "six table hashes, all equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "entities"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "healthz hash carries the six names"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "routes"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "route-count 30; thirty route-shape hashes"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "now"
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
                      "name": "ported-against-a-stub"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "rfc3339 hashes equal at four instants; the clock itself is\n                   the loader stub seed+1, so this is not a wall-clock check"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "rand-hex16"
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
                      "name": "ported-against-a-stub"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "determinism only; the oracle reads a real UUID"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "new-id"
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
                      "name": "ported-against-a-stub"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "determinism only"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "as-int"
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
                      "name": "ported-with-one-divergence"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "6 of 7 inputs equal; see :the-one-mismatch"
                  ]
                ]
              }
            ],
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
                      "name": "compared"
                    },
                    "not portable; see :as-float"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "as-bool"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "nine inputs, all equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "coerce-field"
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
                      "name": "partial"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "int and bool arms equal on seven inputs; the float\n                            arm diverges on three of five, see :as-float"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "page-limit"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "eight inputs, all equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "emit-facts"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "three record hashes, all equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "persist!"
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
                      "name": "ported-as-store-put"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "store counts, all equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "query"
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
                      "name": "ported-as-store-query"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "store counts and a row hash"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "retract!"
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
                      "name": "ported-as-store-retract"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "present and absent id"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "fresh-store"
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
                      "name": "ported-as-store-empty"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "threaded rather than held; the atom is refused by\n                           the language on purpose"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "require-fields"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "validation hashes 0, 1, 4"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "reject-unknown"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "validation hashes 2, 3, 5"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "apply-filters"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "six filter counts, all equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "paginate"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "six paginate encodings and five cursor counts"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "expand"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "four hashes, independently recomputed;\n                                      LIVE here, dead in the sibling"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "handle-create"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "201 / 400 / 400 and a row count"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "handle-list"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "200 and a total"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "handle-get"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "200 / 404 and the expand path"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "handle-update"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "200 / 404 and a field hash"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "handle-delete"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "200 / 404 and a row count"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "healthz"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "one hash, equal"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "start!"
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "keyword-name length 20"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "spec-for"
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
                      "name": "ported-as-dispatch"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "compared"
                    },
                    "inlined into entity-at / plural-of / fields-of etc.;\n                        exercised by every table hash"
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
          "name": "the-gap-table-re-measured"
        },
        {
          "$edn": "map",
          "entries": [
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
                "name": "headline"
              },
              "Twenty of twenty-two claims do not reproduce. Two do. The two that do are\n   not the two the table emphasised, and one of them was recorded as a PASS in\n   the previous round for a reason that turns out to be a measurement defect."
            ],
            [
              {
                "$edn": "kw",
                "name": "three-distinct-causes-of-the-wrong-table"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "unused-definitions-are-not-type-checked"
                    },
                    "The decisive control, and the reason this matters beyond bookkeeping. The\n    IDENTICAL (def specs [{:a 1} {:a 2}]) answers exit 0 when nothing consumes\n    it (q9-probes/g00a) and is REFUSED with 'expression type mismatch: expected\n    i64, got map' when an exported function's return value reaches it\n    (q9-probes/g00b). The passing run does not even list `specs` in its\n    :order. So a probe that defines a value and never uses it reports a\n    meaningless PASS -- which is exactly how the vector-of-maps row was\n    recorded PASS on 2026-09-03 while actually being refused."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "clojure-vocabulary-tested-against-a-different-language"
                    },
                    "parse-long, lower-case, seq, remove, reduce-kv and long are simply not\n    heads. The capabilities exist under other names: string-fold-case,\n    first/rest, filter with a complement, and an indexed vals walk all pass.\n    A probe written in Clojure's spelling measures whether Clojure's names\n    resolve, not whether the capability exists."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "rows-that-were-never-gaps"
                    },
                    "str, mapv and filterv are accepted AS SPELLED IN CLOJURE, and are not\n    merely also-accepted -- they are the SAME operation, proven by identical\n    definition CIDs (str = string-concat, mapv = map, filterv = filter).\n    #(> % 1) is accepted verbatim as a predicate."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "verdicts"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "string literals anywhere",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(str a b)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "parse-long",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "lower-case",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "trim",
                    {
                      "$edn": "kw",
                      "name": "reproduces"
                    }
                  ],
                  [
                    "(count v)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(reduce f 0 xs)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(mapv f xs)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(filterv f xs)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(remove f xs)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(min a b)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(seq xs)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(some-> x f)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(keys m)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(reduce-kv f 0 m)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(long x)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "#() fn literals",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "(:k m) keyword projection",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(contains? m :k)",
                    {
                      "$edn": "kw",
                      "name": "vocabulary-mismatch"
                    }
                  ],
                  [
                    "(def d [{:a 1} {:b 2}]) used",
                    {
                      "$edn": "kw",
                      "name": "reproduces"
                    }
                  ],
                  [
                    "reduce (previously UNRESOLVED)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ],
                  [
                    "typed-map-get (previously UNRESOLVED)",
                    {
                      "$edn": "kw",
                      "name": "passes"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "reproduces-1-trim"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "probe"
                    },
                    "q9-probes/g05a-trim-clj.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exit"
                    },
                    65
                  ],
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
                      "name": "scope"
                    },
                    "No admitted head trims under ANY spelling; the whole string-operations\n           table in frontend.cljc was read and has no trim or strip entry."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "workaround"
                    },
                    "A hand-written walk over string-code-point-at and\n                string-substring passes (q9-probes/g05b), which is exactly what\n                this component's `trim` does. So this is a STDLIB gap, not a\n                language limit, and it did not block the port."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "reproduces-2-vector-of-maps-constant"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "probe"
                    },
                    "q9-probes/g20-vector-of-maps-used.kotoba"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exit"
                    },
                    65
                  ],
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
                      "name": "also-refused"
                    },
                    "i64-valued maps ('expression type mismatch: expected i64, got map'); a\n    vector of typed-map-new; the [:vector T] annotation; and (document [...])\n    as a def ('constant value must be closed bounded integer/string/keyword/\n    boolean/nil/vector/map or non-empty keyword-set data')."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "isolating-control"
                    },
                    "q9-probes/g20k-i64-count-control.kotoba is g20b with the ELEMENT TYPE\n    changed and nothing else -- same consumer, same shape -- and it passes.\n    (An earlier control, g20i, differed in the consumer as well as the element\n    type and so did not isolate the cause; g20k was added to close that.) The\n    refusal is therefore the map element, not the vector constant."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "the-workaround-does-not-survive-the-backend"
                    },
                    "(document [...]) INSIDE a function body passes check (q9-probes/g20f). It\n    does NOT survive compilation: amu compile --target aarch64-macos answers\n    exit 70, 'typed values currently require the kotoba-script web target,\n    typed Wasm target, or qualified native ... features'. So for the native\n    target there is NO working spelling of a vector-of-maps constant. Measured,\n    not assumed -- and this is why this component carries the entity table as\n    comma-separated strings rather than as a table of maps."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "previous-round"
                    },
                    "Recorded PASS on 2026-09-03. That PASS is the\n                    unused-definition artifact described above."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "the-two-previously-unresolved-rows-were-both-wrong-spellings"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "typed-map-get"
                    },
                    "frontend.cljc desugars it as (type value key) -- TYPE FIRST, three\n    arguments, no default. The old (typed-map-get m :k default) put the MAP in\n    the type slot, which is why it answered 'value type is outside the safe\n    profile'. With the real arity it passes for :i64 and :string values alike;\n    it answers an option, so option-value-of supplies the default."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reduce"
                    },
                    "Works. It demands a vector-i64 receiver and refuses [:list T], which is\n    what a [:list :i64] parameter and the `vals` projection both are. The\n    earlier rejection was a RECEIVER type, not an absent capability."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "the-limit-of-this-whole-table"
              },
              "Every verdict above is `amu check --jvm-free` -- the FRONTEND ONLY. Check\n   acceptance is not backend acceptance, and this component is the proof: its\n   own blocked layer (:f64) passes check and is refused by aarch64 with exit\n   70, and so is the one workaround for row 20. A gap table measured with\n   `check` alone cannot tell you what will run."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "not-measured"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "the-clj-arm-of-as-int"
              },
              "The one mismatch rests on Long/parseLong throwing on '12abc'. That arm was\n   NOT executed -- this is a JVM-free exercise. Read from source, not run."
            ],
            [
              {
                "$edn": "kw",
                "name": "fuel-required-by-this-component"
              },
              "Every execution was run at KEXE_FUEL=100000000, chosen for being large. A\n   structured report on one call showed 99986767 remaining of 100000000, so\n   that call used about 13000 -- but the per-layer requirement was not\n   measured, so nothing here says what budget a host would have to grant."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-wasm-and-web-targets"
              },
              "Only aarch64-macos was compiled. The refusal message names kotoba-script web\n   and typed Wasm as targets that DO carry typed values, so a :document-carried\n   version -- and possibly as-float itself -- may well compile there. Not tried,\n   so the as-float gap is a gap in THIS target, not proven to be a gap in the\n   language."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-json-scanner-on-adversarial-input"
              },
              "Escape DECODING is not implemented: a string value containing a backslash is\n   read as its raw bytes. Every fixture here is escape-free ASCII. Behaviour on\n   escaped or non-ASCII input is untested."
            ],
            [
              {
                "$edn": "kw",
                "name": "row-count-ceiling"
              },
              "arr-count-from stops at 64 and key-count-from at 32. No store larger than\n   five rows was executed, so the behaviour at those ceilings is untested."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-other-five-entities-end-to-end"
              },
              "Handler probes drive Identity, and the expand probes drive Credential. The\n   table, refs and route hashes cover all six entities, but Consent,\n   Transaction, Document and VerificationRequest were not driven through\n   create/list/get/update/delete end to end. Notably that means the float arm\n   was probed directly but NOT through handle-create on a Transaction."
            ],
            [
              {
                "$edn": "kw",
                "name": "consumer-cutover"
              },
              "Nothing was cut over. aadhaar.main remains the oracle and nothing requires\n   aadhaar.whole-component. This is a whole-component BUILD that runs, not a\n   completed migration."
            ]
          ]
        }
      ]
    ]
  }
] as const;
