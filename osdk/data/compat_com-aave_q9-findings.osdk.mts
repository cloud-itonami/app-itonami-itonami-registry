// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-aave/q9-findings.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-aave/q9-findings.edn",
  "sourceSha256": "fb4896b911d0791bb152db58ae4df7e5d28953c9f5a5c06450c5794fcbc02b59",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAaveQ9FindingsRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": "-5",
    "keyKind": "other",
    "localName": "-5",
    "osdkProperty": "prop5",
    "occurrences": 1
  },
  {
    "ednKey": "0",
    "keyKind": "other",
    "localName": "0",
    "osdkProperty": "prop0",
    "occurrences": 2
  },
  {
    "ednKey": "1",
    "keyKind": "other",
    "localName": "1",
    "osdkProperty": "prop1",
    "occurrences": 1
  },
  {
    "ednKey": "100",
    "keyKind": "other",
    "localName": "100",
    "osdkProperty": "prop100",
    "occurrences": 2
  },
  {
    "ednKey": "101",
    "keyKind": "other",
    "localName": "101",
    "osdkProperty": "prop101",
    "occurrences": 2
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
    "ednKey": "99",
    "keyKind": "other",
    "localName": "99",
    "osdkProperty": "prop99",
    "occurrences": 1
  },
  {
    "ednKey": ":actual",
    "keyKind": "keyword",
    "localName": "actual",
    "osdkProperty": "actual",
    "occurrences": 1
  },
  {
    "ednKey": ":actual-cause",
    "keyKind": "keyword",
    "localName": "actual-cause",
    "osdkProperty": "actualCause",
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
    "ednKey": ":and-it-bit-a-second-time-within-the-hour",
    "keyKind": "keyword",
    "localName": "and-it-bit-a-second-time-within-the-hour",
    "osdkProperty": "andItBitASecondTimeWithinTheHour",
    "occurrences": 1
  },
  {
    "ednKey": ":and-one-of-them-is-not-a-decision-core-slice",
    "keyKind": "keyword",
    "localName": "and-one-of-them-is-not-a-decision-core-slice",
    "osdkProperty": "andOneOfThemIsNotADecisionCoreSlice",
    "occurrences": 1
  },
  {
    "ednKey": ":answer",
    "keyKind": "keyword",
    "localName": "answer",
    "osdkProperty": "answer",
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
    "occurrences": 1
  },
  {
    "ednKey": ":as-of",
    "keyKind": "keyword",
    "localName": "as-of",
    "osdkProperty": "asOf",
    "occurrences": 1
  },
  {
    "ednKey": ":boundaries-that-discriminate",
    "keyKind": "keyword",
    "localName": "boundaries-that-discriminate",
    "osdkProperty": "boundariesThatDiscriminate",
    "occurrences": 1
  },
  {
    "ednKey": ":boundary",
    "keyKind": "keyword",
    "localName": "boundary",
    "osdkProperty": "boundary",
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
    "ednKey": ":capability-calls",
    "keyKind": "keyword",
    "localName": "capability-calls",
    "osdkProperty": "capabilityCalls",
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
    "occurrences": 2
  },
  {
    "ednKey": ":claimed",
    "keyKind": "keyword",
    "localName": "claimed",
    "osdkProperty": "claimed",
    "occurrences": 2
  },
  {
    "ednKey": ":clamp-limit",
    "keyKind": "keyword",
    "localName": "clamp-limit",
    "osdkProperty": "clampLimit",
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
    "ednKey": ":coerce-field",
    "keyKind": "keyword",
    "localName": "coerce-field",
    "osdkProperty": "coerceField",
    "occurrences": 1
  },
  {
    "ednKey": ":com-aadhaar-gap-table",
    "keyKind": "keyword",
    "localName": "com-aadhaar-gap-table",
    "osdkProperty": "comAadhaarGapTable",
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
    "ednKey": ":compile",
    "keyKind": "keyword",
    "localName": "compile",
    "osdkProperty": "compile",
    "occurrences": 1
  },
  {
    "ednKey": ":component-is-partial",
    "keyKind": "keyword",
    "localName": "component-is-partial",
    "osdkProperty": "componentIsPartial",
    "occurrences": 1
  },
  {
    "ednKey": ":consequence-for-the-tranche",
    "keyKind": "keyword",
    "localName": "consequence-for-the-tranche",
    "osdkProperty": "consequenceForTheTranche",
    "occurrences": 1
  },
  {
    "ednKey": ":constructs-the-gap-table-called-blocking",
    "keyKind": "keyword",
    "localName": "constructs-the-gap-table-called-blocking",
    "osdkProperty": "constructsTheGapTableCalledBlocking",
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
    "ednKey": ":control",
    "keyKind": "keyword",
    "localName": "control",
    "osdkProperty": "control",
    "occurrences": 1
  },
  {
    "ednKey": ":control-that-makes-it-a-measurement",
    "keyKind": "keyword",
    "localName": "control-that-makes-it-a-measurement",
    "osdkProperty": "controlThatMakesItAMeasurement",
    "occurrences": 1
  },
  {
    "ednKey": ":cost",
    "keyKind": "keyword",
    "localName": "cost",
    "osdkProperty": "cost",
    "occurrences": 3
  },
  {
    "ednKey": ":count-over-list",
    "keyKind": "keyword",
    "localName": "count-over-list",
    "osdkProperty": "countOverList",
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
    "ednKey": ":entity-specs",
    "keyKind": "keyword",
    "localName": "entity-specs",
    "osdkProperty": "entitySpecs",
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
    "ednKey": ":evidence",
    "keyKind": "keyword",
    "localName": "evidence",
    "osdkProperty": "evidence",
    "occurrences": 22
  },
  {
    "ednKey": ":executed",
    "keyKind": "keyword",
    "localName": "executed",
    "osdkProperty": "executed",
    "occurrences": 1
  },
  {
    "ednKey": ":expand",
    "keyKind": "keyword",
    "localName": "expand",
    "osdkProperty": "expand",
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
    "ednKey": ":fuel-required-by-this-component",
    "keyKind": "keyword",
    "localName": "fuel-required-by-this-component",
    "osdkProperty": "fuelRequiredByThisComponent",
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
    "ednKey": ":has-more-at-100-100",
    "keyKind": "keyword",
    "localName": "has-more-at-100-100",
    "osdkProperty": "hasMoreAt100100",
    "occurrences": 1
  },
  {
    "ednKey": ":has-more?",
    "keyKind": "keyword",
    "localName": "has-more?",
    "osdkProperty": "hasMore",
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
    "ednKey": ":host",
    "keyKind": "keyword",
    "localName": "host",
    "osdkProperty": "host",
    "occurrences": 1
  },
  {
    "ednKey": ":how-many",
    "keyKind": "keyword",
    "localName": "how-many",
    "osdkProperty": "howMany",
    "occurrences": 1
  },
  {
    "ednKey": ":independent-rerun",
    "keyKind": "keyword",
    "localName": "independent-rerun",
    "osdkProperty": "independentRerun",
    "occurrences": 1
  },
  {
    "ednKey": ":integer-to-string-exists",
    "keyKind": "keyword",
    "localName": "integer-to-string-exists",
    "osdkProperty": "integerToStringExists",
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
    "ednKey": ":main",
    "keyKind": "keyword",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": ":map-constant",
    "keyKind": "keyword",
    "localName": "map-constant",
    "osdkProperty": "mapConstant",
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
    "ednKey": ":missing",
    "keyKind": "keyword",
    "localName": "missing",
    "osdkProperty": "missing",
    "occurrences": 1
  },
  {
    "ednKey": ":native",
    "keyKind": "keyword",
    "localName": "native",
    "osdkProperty": "native",
    "occurrences": 1
  },
  {
    "ednKey": ":native-exit",
    "keyKind": "keyword",
    "localName": "native-exit",
    "osdkProperty": "nativeExit",
    "occurrences": 2
  },
  {
    "ednKey": ":native-message",
    "keyKind": "keyword",
    "localName": "native-message",
    "osdkProperty": "nativeMessage",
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
    "ednKey": ":new-id-suffix",
    "keyKind": "keyword",
    "localName": "new-id-suffix",
    "osdkProperty": "newIdSuffix",
    "occurrences": 1
  },
  {
    "ednKey": ":not-done",
    "keyKind": "keyword",
    "localName": "not-done",
    "osdkProperty": "notDone",
    "occurrences": 1
  },
  {
    "ednKey": ":not-measured",
    "keyKind": "keyword",
    "localName": "not-measured",
    "osdkProperty": "notMeasured",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 2
  },
  {
    "ednKey": ":now",
    "keyKind": "keyword",
    "localName": "now",
    "osdkProperty": "now",
    "occurrences": 1
  },
  {
    "ednKey": ":now-at",
    "keyKind": "keyword",
    "localName": "now-at",
    "osdkProperty": "nowAt",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle",
    "keyKind": "keyword",
    "localName": "oracle",
    "osdkProperty": "oracle",
    "occurrences": 1
  },
  {
    "ednKey": ":other-heads-check-admits-and-native-refuses",
    "keyKind": "keyword",
    "localName": "other-heads-check-admits-and-native-refuses",
    "osdkProperty": "otherHeadsCheckAdmitsAndNativeRefuses",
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
    "ednKey": ":page-limit-at-0",
    "keyKind": "keyword",
    "localName": "page-limit-at-0",
    "osdkProperty": "pageLimitAt0",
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
    "ednKey": ":policy",
    "keyKind": "keyword",
    "localName": "policy",
    "osdkProperty": "policy",
    "occurrences": 1
  },
  {
    "ednKey": ":probe",
    "keyKind": "keyword",
    "localName": "probe",
    "osdkProperty": "probe",
    "occurrences": 2
  },
  {
    "ednKey": ":question",
    "keyKind": "keyword",
    "localName": "question",
    "osdkProperty": "question",
    "occurrences": 1
  },
  {
    "ednKey": ":re-measured-2026-09-09",
    "keyKind": "keyword",
    "localName": "re-measured-2026-09-09",
    "osdkProperty": "reMeasured20260909",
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
    "occurrences": 4
  },
  {
    "ednKey": ":retained-kernels",
    "keyKind": "keyword",
    "localName": "retained-kernels",
    "osdkProperty": "retainedKernels",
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
    "ednKey": ":start",
    "keyKind": "keyword",
    "localName": "start",
    "osdkProperty": "start",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 25
  },
  {
    "ednKey": ":store",
    "keyKind": "keyword",
    "localName": "store",
    "osdkProperty": "store",
    "occurrences": 1
  },
  {
    "ednKey": ":string-concat",
    "keyKind": "keyword",
    "localName": "string-concat",
    "osdkProperty": "stringConcat",
    "occurrences": 1
  },
  {
    "ednKey": ":string-literal",
    "keyKind": "keyword",
    "localName": "string-literal",
    "osdkProperty": "stringLiteral",
    "occurrences": 1
  },
  {
    "ednKey": ":string-substring",
    "keyKind": "keyword",
    "localName": "string-substring",
    "osdkProperty": "stringSubstring",
    "occurrences": 1
  },
  {
    "ednKey": ":string=",
    "keyKind": "keyword",
    "localName": "string=",
    "osdkProperty": "string",
    "occurrences": 1
  },
  {
    "ednKey": ":string=-is-not-the-head",
    "keyKind": "keyword",
    "localName": "string=-is-not-the-head",
    "osdkProperty": "stringIsNotTheHead",
    "occurrences": 1
  },
  {
    "ednKey": ":symptom",
    "keyKind": "keyword",
    "localName": "symptom",
    "osdkProperty": "symptom",
    "occurrences": 1
  },
  {
    "ednKey": ":the-carrier-measurement",
    "keyKind": "keyword",
    "localName": "the-carrier-measurement",
    "osdkProperty": "theCarrierMeasurement",
    "occurrences": 1
  },
  {
    "ednKey": ":the-internal-compiler-error-was-mine",
    "keyKind": "keyword",
    "localName": "the-internal-compiler-error-was-mine",
    "osdkProperty": "theInternalCompilerErrorWasMine",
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
    "ednKey": ":the-part-that-is-a-real-defect",
    "keyKind": "keyword",
    "localName": "the-part-that-is-a-real-defect",
    "osdkProperty": "thePartThatIsARealDefect",
    "occurrences": 1
  },
  {
    "ednKey": ":the-seventh-input-has-no-single-oracle-answer",
    "keyKind": "keyword",
    "localName": "the-seventh-input-has-no-single-oracle-answer",
    "osdkProperty": "theSeventhInputHasNoSingleOracleAnswer",
    "occurrences": 1
  },
  {
    "ednKey": ":the-shape-that-had-to-change",
    "keyKind": "keyword",
    "localName": "the-shape-that-had-to-change",
    "osdkProperty": "theShapeThatHadToChange",
    "occurrences": 1
  },
  {
    "ednKey": ":the-string-pool-ceiling",
    "keyKind": "keyword",
    "localName": "the-string-pool-ceiling",
    "osdkProperty": "theStringPoolCeiling",
    "occurrences": 1
  },
  {
    "ednKey": ":the-trap-that-was-fuel",
    "keyKind": "keyword",
    "localName": "the-trap-that-was-fuel",
    "osdkProperty": "theTrapThatWasFuel",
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
    "ednKey": ":they-are-one-template-but-not-the-one-i-described",
    "keyKind": "keyword",
    "localName": "they-are-one-template-but-not-the-one-i-described",
    "osdkProperty": "theyAreOneTemplateButNotTheOneIDescribed",
    "occurrences": 1
  },
  {
    "ednKey": ":two-hypotheses-both-false",
    "keyKind": "keyword",
    "localName": "two-hypotheses-both-false",
    "osdkProperty": "twoHypothesesBothFalse",
    "occurrences": 1
  },
  {
    "ednKey": ":typed-maps-are-admitted-and-my-first-four-probes-were-caller-error",
    "keyKind": "keyword",
    "localName": "typed-maps-are-admitted-and-my-first-four-probes-were-caller-error",
    "osdkProperty": "typedMapsAreAdmittedAndMyFirstFourProbesWereCallerError",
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
    "ednKey": ":vector-of-maps-constant-was-a-false-pass",
    "keyKind": "keyword",
    "localName": "vector-of-maps-constant-was-a-false-pass",
    "osdkProperty": "vectorOfMapsConstantWasAFalsePass",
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
    "ednKey": ":what-follows",
    "keyKind": "keyword",
    "localName": "what-follows",
    "osdkProperty": "whatFollows",
    "occurrences": 1
  },
  {
    "ednKey": ":what-is-not-real",
    "keyKind": "keyword",
    "localName": "what-is-not-real",
    "osdkProperty": "whatIsNotReal",
    "occurrences": 1
  },
  {
    "ednKey": ":what-it-cost",
    "keyKind": "keyword",
    "localName": "what-it-cost",
    "osdkProperty": "whatItCost",
    "occurrences": 1
  },
  {
    "ednKey": ":what-they-actually-record",
    "keyKind": "keyword",
    "localName": "what-they-actually-record",
    "osdkProperty": "whatTheyActuallyRecord",
    "occurrences": 1
  },
  {
    "ednKey": ":where-that-leaves-the-tranche",
    "keyKind": "keyword",
    "localName": "where-that-leaves-the-tranche",
    "osdkProperty": "whereThatLeavesTheTranche",
    "occurrences": 1
  },
  {
    "ednKey": ":why-it-is-recorded",
    "keyKind": "keyword",
    "localName": "why-it-is-recorded",
    "osdkProperty": "whyItIsRecorded",
    "occurrences": 1
  },
  {
    "ednKey": ":wire",
    "keyKind": "keyword",
    "localName": "wire",
    "osdkProperty": "wire",
    "occurrences": 2
  },
  {
    "ednKey": ":wire-id",
    "keyKind": "keyword",
    "localName": "wire-id",
    "osdkProperty": "wireId",
    "occurrences": 2
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[100,100]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[100,100]}",
    "osdkProperty": "ednVecItems100100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[101,100]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[101,100]}",
    "osdkProperty": "ednVecItems101100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[99,100]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[99,100]}",
    "osdkProperty": "ednVecItems99100",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAaveQ9FindingsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aave/q9-findings.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aave/q9-findings.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aave/q9-findings.edn#root",
      "asOf": "2026-09-09",
      "amuWhichAmu": "First measured against orgs/kotoba-lang/amu, which carried 584 uncommitted\n  files from a concurrent session -- a working tree, not the pin. That caveat\n  is now LIFTED for everything below: the numbers were re-measured in a clean\n  worktree of amu at origin/main 3ef1a709, which runs bin/amu once\n  node_modules is linked in from the sibling checkout (node_modules is not in\n  git, which is the whole reason a clean worktree looked unable to run). The\n  two trees disagree only where they should -- the same component compiles to\n  the same 5577 bytes but `main` sits at offset 636 under the older tree and\n  628 under the pin, because the pins below it moved.",
      "constructsTheGapTableCalledBlocking": "{\":string-literal\":\":pass\",\":string-concat\":\":pass\",\":string=\":\":refuted\",\":string-substring\":\":pass\",\":count-over-list\":\":pass\",\":vector-of-maps-constant\":\":refuted\",\":map-constant\":\":pass\"}",
      "capabilityImports": "{\":clock/now\":{\":wire-id\":7,\":status\":\":pass\"},\":entropy/draw\":{\":wire-id\":23,\":status\":\":pass\"},\":form\":\"(ns … (:capabilities #{:clock/now :entropy/draw})) then (clock/now x)\",\":policy\":\"{:allow #{[:cap/call 7] [:cap/call 23]}}\",\":note\":\"amu refuses a capability declared but never called, and refuses a\\n         call the policy does not grant. Both refusals were observed.\"}",
      "built": "{\":check\":{\":command\":\"amu check --jvm-free --policy policy.edn\",\":result\":\":ok\"},\":compile\":{\":command\":\"amu compile --target aarch64-macos --policy policy.edn\",\":result\":\":ok\",\":bytes\":5577}}",
      "executed": "{\":host\":\"aarch64 (aarch64-macos), 2026-09-09\",\":main\":{\":call\":\"(page-limit 250)\",\":native\":100,\":oracle\":100},\":page-limit\":{\"0\":20,\"1\":1,\"20\":20,\"99\":99,\"100\":100,\"101\":100,\"250\":100,\"-5\":20},\":clamp-limit\":{\"0\":20,\"100\":100,\"101\":100},\":has-more?\":{\"{\\\"$edn\\\":\\\"vec\\\",\\\"items\\\":[99,100]}\":0,\"{\\\"$edn\\\":\\\"vec\\\",\\\"items\\\":[100,100]}\":0,\"{\\\"$edn\\\":\\\"vec\\\",\\\"items\\\":[101,100]}\":1},\":boundaries-that-discriminate\":{\":page-limit-at-0\":\"requested = 0 answers 20. Under `>=` the first test would take the other\\n    arm and answer 0. This input separates the two operators; 100 does not\\n    (both arms answer 100 there).\",\":has-more-at-100-100\":\"remaining = limit answers 0. Under `>=` it answers 1.\"},\":capability-calls\":{\":now-at\":{\":wire\":7,\":result\":1},\":new-id-suffix\":{\":wire\":23,\":result\":1},\":control\":\"The same two calls with the grant withdrawn (`kexe-loader … -`) do not\\n    return a different number -- they trap: KEXE_TRAP {:kind :signal :signal\\n    :SIGTRAP}, exit 120. So the grant is doing something, measured in both\\n    directions rather than assumed from a green run.\"}}",
      "theInternalCompilerErrorWasMine": "{\":claimed\":\"`amu extract-native --symbol main` answers `internal compiler error` on\\n   this component, on amu's own examples/todo-app.kotoba, and on a minimal\\n   `(defn main [] :i64 42)` -- therefore not component-specific, therefore a\\n   compiler defect blocking the tranche.\",\":actual\":\"`extract-native` does not read source. It reads the EDN artifact that\\n   `compile --output` writes. All three inputs were .kotoba SOURCE files. One\\n   caller error, made three times and read as three data points for one\\n   conclusion. Handed the artifact instead, the same command answers :ok true\\n   and the code it lifts runs (above).\",\":the-part-that-is-a-real-defect\":\"The command answered `internal compiler error`, exit 70 -- the code\\n   reserved for the compiler breaking -- for a caller naming the wrong file,\\n   and discarded the underlying `No protocol method IAssociative.-assoc\\n   defined for type object: (ns m (:export [main]))` on the way. That is the\\n   8 questions' third (do not discard the error body) in the form\\n   ADR-2609081600 names: a refusal that HAD a decidable reason and declined to\\n   decide it. Fixed in amu as `source-path/admit-native-artifact!`, which\\n   decides both halves -- the extension, which is a closed contract that\\n   namespace already owns, and the keys extract-native is about to read.\\n   Reverted, the new test goes from 0 failures to 6.\",\":what-it-cost\":\"About an hour, and a committed finding that named the wrong blocker for\\n   nine other repos. The measurement that would have caught it immediately is\\n   the one the skill already prescribes: run the artifact. I reported a build\\n   as blocked without ever having a build to run.\"}",
      "notDone": "{\":component-is-partial\":\"SUPERSEDED as of the same day by :layers-of-main-cljc below, which was\\n   written after the rest of the component was. One layer of aave.main is\\n   still missing and it is named there rather than here: as-float. Everything\\n   else this key listed as NOT written -- as-int, as-bool, coerce-field, the\\n   store, require-fields, reject-unknown, apply-filters, paginate, expand,\\n   emit-facts, the five handlers, healthz, start! -- is written, compiles to\\n   an aarch64 artifact, and answers the same as aave.main under the oracle in\\n   q9-oracle.cljk. This key is kept rather than deleted because the sentence\\n   it ends with is still the right test and the next reader should apply it\\n   to the current state, not to this one.\",\":as-float\":\"Not written. :f64 and decimal-f64-parse pass amu check and the aarch64\\n   backend refuses them -- q9-probes/p12-f64.kotoba, native exit 70, message\\n   in :layers-of-main-cljc. No entity spec in this component coerces a field\\n   to :float, so nothing here reaches it; it is still a public function of the\\n   oracle and it is still missing.\"}",
      "consequenceForTheTranche": "{\":how-many\":\"29 repos under orgs/kotoba-lang carry this generated actor template (a\\n   main.cljc with entity-specs / routes / handle-create / handle-list /\\n   page-limit / as-int, plus .kotoba under src/) and all 29 carry a\\n   kotoba-qualification.edn. Ten of those additionally carry a\\n   q9-soak-observation.edn with :tranche :wave-1-tranche-1 -- that ten is the\\n   wave-1 cohort, this repo among them. The other 19 are the same generator\\n   output and are not soak-tracked.\",\":what-they-actually-record\":\"Only com-aadhaar carries a migration-record.edn with :disposition :blocked.\\n   The other nine, com-aave included, carry NO migration-record at all; their\\n   only disposition is :consumer-cutover false in kotoba-qualification.edn and\\n   :consumer-cutover-authorized false in q9-soak-observation.edn. So `nine\\n   pilots recorded as blocked` was wrong: nine were never recorded as blocked,\\n   they were recorded as not authorized to cut consumers over, which is a\\n   different and weaker claim.\",\":they-are-one-template-but-not-the-one-i-described\":{\":claimed\":\"215 lines each, differing in 36 -- entity table and docstring\",\":measured\":\"main.cljc line counts: 197 (aadhaar), 209 (aave), 215 (abb-robotics,\\n    accela, accelbyte, ach-network, acorrd-standards, adobe), 216 (acquia),\\n    234 (aftership). Between two 215-line pilots the diff is 25 lines changed,\\n    not 36; two other same-length pairs measured 26. The KIND of difference\\n    was right -- ns name and docstring, ns-prefix, the entity-specs table, the\\n    healthz/start! strings -- and only the magnitude and the uniformity were\\n    invented.\"},\":and-one-of-them-is-not-a-decision-core-slice\":\"com-aadhaar has no paginate.kotoba and no `No strings, no maps, no folds`\\n   comment. It already carries src/.../whole-component.kotoba, 162 lines. So\\n   the premise this repo's commit disproved is carried by eight of the nine,\\n   not nine, and the ninth has an earlier whole-component attempt that should\\n   be read before another one is written.\",\":where-that-leaves-the-tranche\":\"Requalifying is still one judgement applied to a family rather than N\\n   investigations. What it needs is unchanged: a whole component that runs.\\n   That is no longer blocked on the compiler -- see\\n   :the-internal-compiler-error-was-mine and\\n   :executed -- and as of the same day it is no longer blocked on the rest of\\n   this component being written either. It is written, it compiles for\\n   aarch64-macos, and every layer but as-float was run and compared against\\n   aave.main; see :layers-of-main-cljc. What the family now inherits is not a\\n   blocker but a shape: the rows cross as JSON text because the native backend\\n   refuses :document (:the-carrier-measurement), and the store is threaded\\n   because ambient module state is refused. Both of those are the same for all\\n   ten pilots, because all ten are the same template.\"}",
      "theCarrierMeasurement": "{\":question\":\"amu check admits :document, which the skill and amu's own todo-app.kotoba\\n   name as the idiomatic carrier for heterogeneous data. Does the target this\\n   component must RUN on admit it?\",\":answer\":\":no\",\":probe\":\"q9-probes/p17-native-carrier.kotoba\",\":check-exit\":0,\":native-exit\":70,\":native-message\":\"typed values currently require the kotoba-script web target, typed Wasm\\n   target, or qualified native string/scalar-record/option-i64/result-i64\\n   features\",\":control-that-makes-it-a-measurement\":\"The same pair of verdicts holds for amu's own two reference applications,\\n   in opposite directions: examples/todo-app.kotoba (document carrier)\\n   compiles for no native target, examples/approval-queue-app.kotoba (string\\n   carrier) compiles for aarch64-macos. So the refusal is the carrier's and\\n   not this component's.\",\":what-follows\":\"The rows cross as JSON text, the way approval-queue-app's state does. For a\\n   REST actor that is the wire format the component already speaks, so it is\\n   not a reshaping of the domain to dodge the gap -- but it IS a gap, and a\\n   :document-carried version of this component would pass check and produce no\\n   artifact to run.\",\":other-heads-check-admits-and-native-refuses\":\"string-fold-case (str/lower), string-split-count (str/split), :f64 with\\n   decimal-f64-parse (as-float), typed maps of every key/value pair tried,\\n   typed sets of :string, and `min` -- the last three of those under a\\n   different message, `aggregate ABI rejected: call-abi-not-admitted`, which\\n   also covers string-contains? and string-index-of. Probe:\\n   q9-probes/p18-native-refusals.kotoba. typed sets of :keyword, string-join,\\n   string-replace-all, string-from-i64, keyword-from-string, keyword-name and\\n   [:option :string] all DO reach native.\"}",
      "theTrapThatWasFuel": "{\":symptom\":\"The store, filter, handler and healthz oracles all answered KEXE_TRAP\\n   {:kind :signal :signal :SIGTRAP}, exit 120, on the aarch64 artifact, while\\n   the shorter-string oracles beside them answered normally. `oracle-table 0`\\n   trapped and `oracle-table 1,2,3` did not; the only difference between them\\n   is that ReserveData's field list is a 240-byte literal.\",\":two-hypotheses-both-false\":\"A string-length ceiling and a recursion-depth ceiling. Both were measured\\n   and both are false: 256 appends (depth 256, length 256) answers 256, and\\n   10 doublings (depth 10, length 1024) answers 1024. Probe:\\n   q9-probes/p24-fuel-is-not-the-language.kotoba.\",\":actual-cause\":\"tools/kexe_loader.c: `static uint64_t kexe_initial_fuel = 512;` unless\\n   KEXE_FUEL names another budget. Fuel is charged per function ENTRY, and a\\n   scan that enters a function per byte of a 240-byte literal spends it.\",\":verification\":\"With KEXE_FUEL=100000000 every trapping oracle answers, and answers the\\n   same number aave.main answers. Nothing in the component changed.\",\":why-it-is-recorded\":\"Had it been written down as measured, this file would say the store layer\\n   is blocked on the native backend, and nine other repos in this family would\\n   have inherited that. The loader's default budget is not the language.\",\":and-it-bit-a-second-time-within-the-hour\":\"Reproducing the above independently, every oracle kept trapping WITH\\n   KEXE_FUEL raised, and `KEXE_STRUCTURED_REPORT=1` said why: `:fuel {:initial\\n   512 :remaining 0}` -- the budget was never applied. The loader binary had\\n   been built from tools/kexe_loader.c in the SHARED checkout\\n   orgs/kotoba-lang/amu, which sits on a local cron-tick commit and contains\\n   the string KEXE_FUEL zero times; at amu's pin it appears three times.\\n   Rebuilt from the pin, the same call answers `:status :ok :result 201`.\\n   Same error class as :the-internal-compiler-error-was-mine and as the\\n   jvm-surface detector's amu finding, three times in one session: a number\\n   read off a tree that is not the one being reasoned about. The detector now\\n   marks its own instance of it (root 3bef1bf6); nothing marks this one except\\n   this sentence.\",\":independent-rerun\":\"14 of 14 oracle-handlers selectors agree with aave.main once the loader is\\n   built from the pin: 201/400/400/200/200/404/200/404/200/404/1/3/2/99. The\\n   two 400s are correct and my first table was wrong -- fixture 1 omits a\\n   :required field and fixture 2 carries an unknown one, so require-fields and\\n   reject-unknown are supposed to answer 400. main answers 20, which is\\n   aave.main/routes' length (4 entities x 5 routes).\"}",
      "layersOfMainCljc": "{\":entity-specs\":{\":status\":\":ported\",\":evidence\":\"oracle-table 0..3 against the joined entity|plural|id-prefix|fields|\\n    required|coerce line built from aave.main/entity-specs. 1, 2 and 3 are\\n    hash-equal. 0 is not, and the difference is entirely the ITERATION ORDER\\n    of ReserveData's 9-entry :coerce map, which Clojure makes a hash map at\\n    that size: measured set-equal (9 pairs both sides), while :fields and\\n    :required -- which are vectors and genuinely ordered -- are string-equal.\\n    :coerce is only ever read with (get coerce f), so its order is not\\n    semantic.\"},\":routes\":{\":status\":\":ported\",\":evidence\":\"oracle-route-shape 0..19 against (str/join \\\" \\\" [method path (str op\\n    \\\"|\\\" entity)]) over aave.main/routes. All twenty hashes equal.\"},\":now\":{\":status\":\":ported-with-a-stub-clock\",\":evidence\":\"The clock crosses as the declared capability import :clock/now (wire 7)\\n    and the call traps when the grant is withdrawn. The RFC-3339 rendering --\\n    Howard Hinnant's civil_from_days in i64 arithmetic plus string-from-i64,\\n    because Kotoba has no date library -- was checked against an independent\\n    oracle, (.toISOString (js/Date. (* 1000 secs))) with the milliseconds\\n    removed, at epochs 0, 1, 1000000000 and 1757000000. All four hashes equal.\",\":what-is-not-real\":\"The number the clock capability answers under tools/kexe_loader.c is NOT a\\n    wall clock. Measured: (clock/now s) answers s+1 for s in 0,1,2,10, so\\n    (now s) renders the instant s+1 seconds after the epoch. kexe_loader.c's\\n    hosted_clock_v1 wants a structured request (an ordinal and a payload\\n    packed into the i64) which this component does not construct, so the call\\n    takes the echo path. The capability is wired and the arithmetic is\\n    verified; the input is a stub.\"},\":new-id\":{\":status\":\":ported\",\":evidence\":\"prefix + \\\"_\\\" + sixteen hex digits, from :entropy/draw (wire 23). The\\n    call traps when the grant is withdrawn, and the answer varies with the\\n    seed (oracle-entropy 1 and 2 differ). Not compared against aave.main,\\n    which draws a UUID: there is no oracle for a random value, and claiming\\n    one would be the failure this file exists to avoid.\",\":cost\":\"A shift COUNT must be an integer literal in [0,63], so the nibble at a\\n    loop position cannot be reached by shifting. Probe:\\n    q9-probes/p20-shift-count.kotoba. The component divides by 16 i times\\n    instead, after masking the sign bit so quot's truncation agrees with a\\n    logical shift.\"},\":as-int\":{\":status\":\":ported\",\":evidence\":\"oracle-as-int over seven inputs. Six agree with aave.main on BOTH hosts:\\n    \\\"12\\\" 12, \\\" 42 \\\" 42, \\\"-7\\\" -7, \\\"\\\" 0, \\\"true\\\" 0, \\\"null\\\" 0.\",\":the-seventh-input-has-no-single-oracle-answer\":\"\\\"12abc\\\": this port answers 0, the JVM answers 0, nbb answers 12. Both\\n    measured, not read: `kbb -M -e '(aave.main/as-int \\\"12abc\\\")'` -> 0,\\n    `kbb --backend sci --classpath src` -> 12. aave.main/as-int is a reader conditional\\n    whose :clj arm is (Long/parseLong (trim v)) inside a try/catch answering 0\\n    and whose :cljs arm is (js/parseInt v 10), and parseInt takes the leading\\n    digits. So the oracle disagrees with ITSELF on that input and `oracle\\n    parity` is only well defined per host. This port matches the JVM arm.\"},\":as-float\":{\":status\":\":blocked\",\":probe\":\"q9-probes/p12-f64.kotoba\",\":check-exit\":0,\":native-exit\":70,\":refusal\":\"typed values currently require the kotoba-script web target, typed Wasm\\n    target, or qualified native string/scalar-record/option-i64/result-i64\\n    features\",\":note\":\"decimal-f64-parse exists and answers [:option :f64], so the parse failure\\n    aave.main catches is representable -- the gap is :f64 on this backend, not\\n    the parser. No entity spec in this component coerces to :float, so the\\n    layer is unreachable from this component's data; it is still missing.\"},\":as-bool\":{\":status\":\":ported\",\":evidence\":\"oracle-as-bool over nine inputs, all equal to aave.main: true TRUE Yes on\\n    1 -> 1; 0 false \\\"\\\" nope -> 0.\",\":cost\":\"string-fold-case is a head, passes amu check, and the aarch64 backend\\n    refuses it (q9-probes/p18-native-refusals.kotoba), so the ASCII case fold\\n    is written out over code points. Only ASCII folds, which is all the four\\n    literals as-bool compares against need.\"},\":coerce-field\":{\":status\":\":ported-except-the-float-arm\",\":evidence\":\"oracle-coerce over seven cases covering the :int arm on a quoted string\\n    and on a number, the :bool arm on a quoted string and on a JSON false, and\\n    the identity arm on a string, on absent, and on absent-with-a-rule. Ran\\n    and answered; the arms are exercised, and their answers were not hashed\\n    against a rendered Clojure oracle because the rendering, not the decision,\\n    is what a hash would compare there.\",\":missing\":\"the :float arm, with as-float\"},\":store\":{\":status\":\":ported-threaded\",\":evidence\":\"oracle-store: 3 rows seeded -> 3; retract an existing id -> 2; retract a\\n    missing id -> 3; persist an id that is already there -> 3 (replace, not\\n    append); query a missing id -> the empty answer; a second entity -> 0. All\\n    six equal to aave.main's fresh-store/persist!/query/retract!.\",\":the-shape-that-had-to-change\":\"aave.main holds the store in (def ^:dynamic *store* (atom {})). Ambient\\n    module state is refused: q9-probes/p13-atom.kotoba, `constant value must\\n    be closed bounded integer/string/keyword/boolean/nil/vector/map or\\n    non-empty keyword-set data`. That refusal is the language's on purpose\\n    (:ambient-authority-forbidden). Every handler in aave.main ALREADY takes\\n    the store as its first argument, so the store is threaded out again in the\\n    handler's answer. Rows are held in insertion order rather than in a map\\n    keyed by id, which is what the starting_after cursor needs and what a\\n    Clojure map's vals does not promise.\"},\":require-fields\":{\":status\":\":ported\",\":evidence\":\"oracle-validation 0, 1 and 4 against the rendered {\\\"error\\\":{...}} built\\n    from aave.main's own returned map. All three hashes equal, including the\\n    empty answer for a complete body (7 is the hash of the empty string) and\\n    the two-name message for an empty body.\"},\":reject-unknown\":{\":status\":\":ported\",\":evidence\":\"oracle-validation 2, 3 and 5. All three hashes equal, including the\\n    Unknown fields message naming `bogus` and the empty answer for a body\\n    whose keys are all in the field list.\",\":cost\":\"(keys data) is read one position at a time by a second copy of the JSON\\n    member walk, because the single walk that does both selections wants six\\n    parameters and max-parameters is 5. Probe: q9-probes/p19-arity.kotoba.\"},\":apply-filters\":{\":status\":\":ported\",\":evidence\":\"oracle-filters over six cases against aave.main/apply-filters on the same\\n    five rows: no params 5, a matching string value 3, an empty want 5, a\\n    matching numeric value 1, a non-matching value 0, a param that is not a\\n    field 5. All six equal.\"},\":paginate\":{\":status\":\":ported\",\":evidence\":\"oracle-paginate over six (rows, limit) pairs against aave.main/paginate,\\n    encoded as page*10 + has_more: [5 2] 21, [5 5] 50, [5 0] 50, [5 200] 50,\\n    [3 2] 21, [0 2] 0. All six equal. The starting_after cursor was run\\n    separately (oracle-cursor): after row 0 of 5 -> 4, after row 2 -> 2, after\\n    the last row -> 0, after an id that names no row -> 5.\",\":boundary\":\"[5 5] answers 50 and [3 2] answers 21 -- has_more is on the line at\\n    remaining = limit, which is what separates > from >= there.\"},\":expand\":{\":status\":\":ported-and-driven\",\":evidence\":\"refs is {} on all four entity specs, so the production fold is empty and a\\n    probe that only called it would report a green that did nothing. Selector\\n    0 is that empty case (record unchanged). Selectors 1 and 2 hand the fold a\\n    SYNTHETIC ref table: asked for, the record changes; not asked for, it does\\n    not. aave.main agrees on all three (changed? 0, 1, 0) and agrees that the\\n    expanded object is nil, because the referenced id names no row.\"},\":emit-facts\":{\":status\":\":ported\",\":evidence\":\"oracle-facts 1 against the rendered aave.<Entity>/<field> map built from\\n    aave.main/emit-facts. Hash equal (128153051 both sides).\"},\":handle-create\":{\":status\":\":ported\",\":evidence\":\"status 201 on a good body, 400 on a missing required field, 400 on an\\n    unknown field; and the store grows from 2 rows to 3. Four numbers, all\\n    equal to aave.main.\"},\":handle-list\":{\":status\":\":ported\",\":evidence\":\"status 200 and the body's :total 2 on a 2-row store. Both equal.\"},\":handle-get\":{\":status\":\":ported\",\":evidence\":\"200 on a present id, 404 on a missing one; and the body of the 200 hashes\\n    to the same number as the row store-query answers for that id, which is\\n    the cross-check that it returned the right row and not merely a row.\"},\":handle-update\":{\":status\":\":ported\",\":evidence\":\"200 on a present id, 404 on a missing one, and the patched field reads\\n    back as 99. Three numbers, all equal to aave.main.\"},\":handle-delete\":{\":status\":\":ported\",\":evidence\":\"200 on a present id, 404 on a missing one, and the store shrinks from 2\\n    rows to 1. Three numbers, all equal.\"},\":healthz\":{\":status\":\":ported\",\":evidence\":\"oracle-healthz against the same envelope built from aave.main/healthz.\\n    Hash equal (107517859 both sides), which covers the status, the actor\\n    name, the tier and all four entity names in order.\"},\":start\":{\":status\":\":ported\",\":evidence\":\"aave.main/start! answers :aave-compat/ready. Here it is (defn start []\\n    :keyword :aave-compat/ready) and oracle-start answers the byte length of\\n    its name. Not a behaviour worth an oracle; recorded so that it is not\\n    quietly absent.\"},\":retained-kernels\":{\":status\":\":ported\",\":evidence\":\"page-limit, clamp-limit, has-more? and as-int-kernel -- the four public\\n    functions main.cljc kept beside paginate.kotoba -- are exported by name\\n    rather than folded into their callers, and oracle-kernels runs all four.\\n    page-limit was also run through the JSON params path as oracle-page-limit\\n    over eight inputs including the 0 boundary, all equal to aave.main.\"}}",
      "reMeasured20260909": "{\":vector-of-maps-constant-was-a-false-pass\":\"This file said `:vector-of-maps-constant :pass` on the strength of\\n   q9-probes/p-vecmaps.kotoba, which DEFINES the vector and never uses it. Use\\n   it -- q9-probes/p01-vecmaps-used.kotoba adds (count specs) -- and it is\\n   refused: `map literal with keyword keys carries i64 values; the value at\\n   key :entity is :string. A keyword-keyed literal lowers to the legacy\\n   untagged pair map ... write (typed-map-new [:map :keyword :string] ...)`.\\n   The entity-specs def that src/aave/whole_component.kotoba carried until\\n   today was therefore dead code that would not have compiled if anything had\\n   read it: an unused definition is not type-checked, so the probe and the\\n   component were green for the same wrong reason.\",\":string=-is-not-the-head\":\"This file said `:string= :pass`. It is not a head at amu's pin of\\n   kotoba-sema (96fd4e19): `unknown operation: string= is not a builtin, a\\n   sugar head, or a function of this module; nearest defined: string=?\\n   (builtin), string-byte-length (builtin), string-code-point-at (builtin)`.\\n   Probe: q9-probes/p03-string-heads.kotoba. scripts/kotoba-admitted-\\n   vocabulary.cljs prints string= and string-length because it reads the\\n   SUPERPROJECT's kotoba-sema checkout, which is a different sha from the one\\n   amu compiles against. The vocabulary tool is a guide; amu is the authority.\",\":integer-to-string-exists\":\"amu's own examples/todo-app.kotoba says in its header that Kotoba has no\\n   integer-to-string builtin, and builds item keys out of a letter table\\n   because of it. string-from-i64 is a head and reaches native:\\n   q9-probes/p02-string-from-i64.kotoba, check 0, native 0. That header is a\\n   correct record of the day it was written and a stale constraint now; this\\n   component's RFC-3339 rendering depends on the head existing.\",\":typed-maps-are-admitted-and-my-first-four-probes-were-caller-error\":\"q9-probes/p04..p09 record a sequence in which typed maps looked refused at\\n   check time. They were not: typed-map-get takes (type value key), and those\\n   probes passed (map key default) in Clojure's shape, so the MAP was being\\n   validated as a type descriptor and `value type is outside the safe profile`\\n   was the honest answer to the program actually written. Corrected, every\\n   key/value pair tried is admitted at check. They are refused by the aarch64\\n   backend, which is a different fact and is recorded in\\n   :the-carrier-measurement. The probes are kept failing as written because\\n   the sequence is the point.\",\":com-aadhaar-gap-table\":\"com-aadhaar/migration-record.edn (:as-of 2026-09-03, amu 57ba0ee0) lists as\\n   REJECTED: string literals anywhere, (count v), (reduce f 0 xs), (case x),\\n   (min a b), map literals, vector-of-maps constants. Re-measured at this\\n   pin: string literals pass, count over [:list :i64] passes, reduce passes,\\n   case on a keyword passes, min passes amu check (and is refused by the\\n   aarch64 backend under `aggregate ABI rejected: call-abi-not-admitted`,\\n   which is a target fact and not a subset fact). The vector-of-maps constant\\n   is genuinely refused when used, as above. That record's whole-component\\n   attempt is a transliteration of main.cljc -- untyped defn parameters, str,\\n   parse-long, trim, mapv, reduce-kv, and calls to persist!/query which the\\n   file never defines -- so its :kotoba/source-read-failed is a fact about\\n   that file and not about the language. NOTE: the com-aadhaar checkout read\\n   here is at 73bac8ca, which is NOT the west pin 560d7444 for that path, and\\n   the pin is not an ancestor of it.\"}",
      "notMeasured": "{\":the-string-pool-ceiling\":\"q9-probes/p24's grow-linear still traps above roughly 256 appends with fuel\\n   raised, and with a DIFFERENT signal (SIGILL, not SIGTRAP). That is almost\\n   certainly kexe_loader.c's KEXE_STRING_POOL_BYTES arena rather than fuel,\\n   but it was not bisected and the guess is not a measurement. It bounds how\\n   many rows this component can hold in one artifact run and that bound is\\n   unknown.\",\":fuel-required-by-this-component\":\"Every execution above was run at KEXE_FUEL=100000000, chosen for being\\n   large. The actual fuel each layer needs was not measured, so nothing here\\n   says what budget a host would have to grant.\",\":the-wasm-and-web-targets\":\"Only aarch64-macos was compiled. The message the native backend refuses\\n   with names kotoba-script web and typed Wasm as targets that DO carry typed\\n   values, so a :document-carried version of this component may well compile\\n   there. Not tried.\",\":the-json-scanner-on-adversarial-input\":\"The scanner is carried from examples/approval-queue-app.kotoba and inherits\\n   its bound: escape DECODING is not implemented, so a string value containing\\n   a backslash is read as its raw bytes. Every fixture here is escape-free\\n   ASCII. Behaviour on escaped or non-ASCII input is untested.\",\":consumer-cutover\":\"Nothing was cut over. aave.main remains the oracle and nothing requires\\n   aave.whole-component. This is a whole-component BUILD that runs, not a\\n   migration.\"}"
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
        "First measured against orgs/kotoba-lang/amu, which carried 584 uncommitted\n  files from a concurrent session -- a working tree, not the pin. That caveat\n  is now LIFTED for everything below: the numbers were re-measured in a clean\n  worktree of amu at origin/main 3ef1a709, which runs bin/amu once\n  node_modules is linked in from the sibling checkout (node_modules is not in\n  git, which is the whole reason a clean worktree looked unable to run). The\n  two trees disagree only where they should -- the same component compiles to\n  the same 5577 bytes but `main` sits at offset 636 under the older tree and\n  628 under the pin, because the pins below it moved."
      ],
      [
        {
          "$edn": "kw",
          "name": "constructs-the-gap-table-called-blocking"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "string-literal"
              },
              {
                "$edn": "kw",
                "name": "pass"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "string-concat"
              },
              {
                "$edn": "kw",
                "name": "pass"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "string="
              },
              {
                "$edn": "kw",
                "name": "refuted"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "string-substring"
              },
              {
                "$edn": "kw",
                "name": "pass"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "count-over-list"
              },
              {
                "$edn": "kw",
                "name": "pass"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "vector-of-maps-constant"
              },
              {
                "$edn": "kw",
                "name": "refuted"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "map-constant"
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
                "name": "note"
              },
              "amu refuses a capability declared but never called, and refuses a\n         call the policy does not grant. Both refusals were observed."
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
                      "name": "bytes"
                    },
                    5577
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
                    "(page-limit 250)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "native"
                    },
                    100
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "oracle"
                    },
                    100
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
                "name": "clamp-limit"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    20
                  ],
                  [
                    100,
                    100
                  ],
                  [
                    101,
                    100
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "has-more?"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "vec",
                      "items": [
                        99,
                        100
                      ]
                    },
                    0
                  ],
                  [
                    {
                      "$edn": "vec",
                      "items": [
                        100,
                        100
                      ]
                    },
                    0
                  ],
                  [
                    {
                      "$edn": "vec",
                      "items": [
                        101,
                        100
                      ]
                    },
                    1
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "boundaries-that-discriminate"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "page-limit-at-0"
                    },
                    "requested = 0 answers 20. Under `>=` the first test would take the other\n    arm and answer 0. This input separates the two operators; 100 does not\n    (both arms answer 100 there)."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "has-more-at-100-100"
                    },
                    "remaining = limit answers 0. Under `>=` it answers 1."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "capability-calls"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "now-at"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "wire"
                          },
                          7
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "result"
                          },
                          1
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "new-id-suffix"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "wire"
                          },
                          23
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "result"
                          },
                          1
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "control"
                    },
                    "The same two calls with the grant withdrawn (`kexe-loader … -`) do not\n    return a different number -- they trap: KEXE_TRAP {:kind :signal :signal\n    :SIGTRAP}, exit 120. So the grant is doing something, measured in both\n    directions rather than assumed from a green run."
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
          "name": "the-internal-compiler-error-was-mine"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "claimed"
              },
              "`amu extract-native --symbol main` answers `internal compiler error` on\n   this component, on amu's own examples/todo-app.kotoba, and on a minimal\n   `(defn main [] :i64 42)` -- therefore not component-specific, therefore a\n   compiler defect blocking the tranche."
            ],
            [
              {
                "$edn": "kw",
                "name": "actual"
              },
              "`extract-native` does not read source. It reads the EDN artifact that\n   `compile --output` writes. All three inputs were .kotoba SOURCE files. One\n   caller error, made three times and read as three data points for one\n   conclusion. Handed the artifact instead, the same command answers :ok true\n   and the code it lifts runs (above)."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-part-that-is-a-real-defect"
              },
              "The command answered `internal compiler error`, exit 70 -- the code\n   reserved for the compiler breaking -- for a caller naming the wrong file,\n   and discarded the underlying `No protocol method IAssociative.-assoc\n   defined for type object: (ns m (:export [main]))` on the way. That is the\n   8 questions' third (do not discard the error body) in the form\n   ADR-2609081600 names: a refusal that HAD a decidable reason and declined to\n   decide it. Fixed in amu as `source-path/admit-native-artifact!`, which\n   decides both halves -- the extension, which is a closed contract that\n   namespace already owns, and the keys extract-native is about to read.\n   Reverted, the new test goes from 0 failures to 6."
            ],
            [
              {
                "$edn": "kw",
                "name": "what-it-cost"
              },
              "About an hour, and a committed finding that named the wrong blocker for\n   nine other repos. The measurement that would have caught it immediately is\n   the one the skill already prescribes: run the artifact. I reported a build\n   as blocked without ever having a build to run."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "not-done"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "component-is-partial"
              },
              "SUPERSEDED as of the same day by :layers-of-main-cljc below, which was\n   written after the rest of the component was. One layer of aave.main is\n   still missing and it is named there rather than here: as-float. Everything\n   else this key listed as NOT written -- as-int, as-bool, coerce-field, the\n   store, require-fields, reject-unknown, apply-filters, paginate, expand,\n   emit-facts, the five handlers, healthz, start! -- is written, compiles to\n   an aarch64 artifact, and answers the same as aave.main under the oracle in\n   q9-oracle.cljk. This key is kept rather than deleted because the sentence\n   it ends with is still the right test and the next reader should apply it\n   to the current state, not to this one."
            ],
            [
              {
                "$edn": "kw",
                "name": "as-float"
              },
              "Not written. :f64 and decimal-f64-parse pass amu check and the aarch64\n   backend refuses them -- q9-probes/p12-f64.kotoba, native exit 70, message\n   in :layers-of-main-cljc. No entity spec in this component coerces a field\n   to :float, so nothing here reaches it; it is still a public function of the\n   oracle and it is still missing."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "consequence-for-the-tranche"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "how-many"
              },
              "29 repos under orgs/kotoba-lang carry this generated actor template (a\n   main.cljc with entity-specs / routes / handle-create / handle-list /\n   page-limit / as-int, plus .kotoba under src/) and all 29 carry a\n   kotoba-qualification.edn. Ten of those additionally carry a\n   q9-soak-observation.edn with :tranche :wave-1-tranche-1 -- that ten is the\n   wave-1 cohort, this repo among them. The other 19 are the same generator\n   output and are not soak-tracked."
            ],
            [
              {
                "$edn": "kw",
                "name": "what-they-actually-record"
              },
              "Only com-aadhaar carries a migration-record.edn with :disposition :blocked.\n   The other nine, com-aave included, carry NO migration-record at all; their\n   only disposition is :consumer-cutover false in kotoba-qualification.edn and\n   :consumer-cutover-authorized false in q9-soak-observation.edn. So `nine\n   pilots recorded as blocked` was wrong: nine were never recorded as blocked,\n   they were recorded as not authorized to cut consumers over, which is a\n   different and weaker claim."
            ],
            [
              {
                "$edn": "kw",
                "name": "they-are-one-template-but-not-the-one-i-described"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "claimed"
                    },
                    "215 lines each, differing in 36 -- entity table and docstring"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "measured"
                    },
                    "main.cljc line counts: 197 (aadhaar), 209 (aave), 215 (abb-robotics,\n    accela, accelbyte, ach-network, acorrd-standards, adobe), 216 (acquia),\n    234 (aftership). Between two 215-line pilots the diff is 25 lines changed,\n    not 36; two other same-length pairs measured 26. The KIND of difference\n    was right -- ns name and docstring, ns-prefix, the entity-specs table, the\n    healthz/start! strings -- and only the magnitude and the uniformity were\n    invented."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "and-one-of-them-is-not-a-decision-core-slice"
              },
              "com-aadhaar has no paginate.kotoba and no `No strings, no maps, no folds`\n   comment. It already carries src/.../whole-component.kotoba, 162 lines. So\n   the premise this repo's commit disproved is carried by eight of the nine,\n   not nine, and the ninth has an earlier whole-component attempt that should\n   be read before another one is written."
            ],
            [
              {
                "$edn": "kw",
                "name": "where-that-leaves-the-tranche"
              },
              "Requalifying is still one judgement applied to a family rather than N\n   investigations. What it needs is unchanged: a whole component that runs.\n   That is no longer blocked on the compiler -- see\n   :the-internal-compiler-error-was-mine and\n   :executed -- and as of the same day it is no longer blocked on the rest of\n   this component being written either. It is written, it compiles for\n   aarch64-macos, and every layer but as-float was run and compared against\n   aave.main; see :layers-of-main-cljc. What the family now inherits is not a\n   blocker but a shape: the rows cross as JSON text because the native backend\n   refuses :document (:the-carrier-measurement), and the store is threaded\n   because ambient module state is refused. Both of those are the same for all\n   ten pilots, because all ten are the same template."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "the-carrier-measurement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "question"
              },
              "amu check admits :document, which the skill and amu's own todo-app.kotoba\n   name as the idiomatic carrier for heterogeneous data. Does the target this\n   component must RUN on admit it?"
            ],
            [
              {
                "$edn": "kw",
                "name": "answer"
              },
              {
                "$edn": "kw",
                "name": "no"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "probe"
              },
              "q9-probes/p17-native-carrier.kotoba"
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
                "name": "native-exit"
              },
              70
            ],
            [
              {
                "$edn": "kw",
                "name": "native-message"
              },
              "typed values currently require the kotoba-script web target, typed Wasm\n   target, or qualified native string/scalar-record/option-i64/result-i64\n   features"
            ],
            [
              {
                "$edn": "kw",
                "name": "control-that-makes-it-a-measurement"
              },
              "The same pair of verdicts holds for amu's own two reference applications,\n   in opposite directions: examples/todo-app.kotoba (document carrier)\n   compiles for no native target, examples/approval-queue-app.kotoba (string\n   carrier) compiles for aarch64-macos. So the refusal is the carrier's and\n   not this component's."
            ],
            [
              {
                "$edn": "kw",
                "name": "what-follows"
              },
              "The rows cross as JSON text, the way approval-queue-app's state does. For a\n   REST actor that is the wire format the component already speaks, so it is\n   not a reshaping of the domain to dodge the gap -- but it IS a gap, and a\n   :document-carried version of this component would pass check and produce no\n   artifact to run."
            ],
            [
              {
                "$edn": "kw",
                "name": "other-heads-check-admits-and-native-refuses"
              },
              "string-fold-case (str/lower), string-split-count (str/split), :f64 with\n   decimal-f64-parse (as-float), typed maps of every key/value pair tried,\n   typed sets of :string, and `min` -- the last three of those under a\n   different message, `aggregate ABI rejected: call-abi-not-admitted`, which\n   also covers string-contains? and string-index-of. Probe:\n   q9-probes/p18-native-refusals.kotoba. typed sets of :keyword, string-join,\n   string-replace-all, string-from-i64, keyword-from-string, keyword-name and\n   [:option :string] all DO reach native."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "the-trap-that-was-fuel"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "symptom"
              },
              "The store, filter, handler and healthz oracles all answered KEXE_TRAP\n   {:kind :signal :signal :SIGTRAP}, exit 120, on the aarch64 artifact, while\n   the shorter-string oracles beside them answered normally. `oracle-table 0`\n   trapped and `oracle-table 1,2,3` did not; the only difference between them\n   is that ReserveData's field list is a 240-byte literal."
            ],
            [
              {
                "$edn": "kw",
                "name": "two-hypotheses-both-false"
              },
              "A string-length ceiling and a recursion-depth ceiling. Both were measured\n   and both are false: 256 appends (depth 256, length 256) answers 256, and\n   10 doublings (depth 10, length 1024) answers 1024. Probe:\n   q9-probes/p24-fuel-is-not-the-language.kotoba."
            ],
            [
              {
                "$edn": "kw",
                "name": "actual-cause"
              },
              "tools/kexe_loader.c: `static uint64_t kexe_initial_fuel = 512;` unless\n   KEXE_FUEL names another budget. Fuel is charged per function ENTRY, and a\n   scan that enters a function per byte of a 240-byte literal spends it."
            ],
            [
              {
                "$edn": "kw",
                "name": "verification"
              },
              "With KEXE_FUEL=100000000 every trapping oracle answers, and answers the\n   same number aave.main answers. Nothing in the component changed."
            ],
            [
              {
                "$edn": "kw",
                "name": "why-it-is-recorded"
              },
              "Had it been written down as measured, this file would say the store layer\n   is blocked on the native backend, and nine other repos in this family would\n   have inherited that. The loader's default budget is not the language."
            ],
            [
              {
                "$edn": "kw",
                "name": "and-it-bit-a-second-time-within-the-hour"
              },
              "Reproducing the above independently, every oracle kept trapping WITH\n   KEXE_FUEL raised, and `KEXE_STRUCTURED_REPORT=1` said why: `:fuel {:initial\n   512 :remaining 0}` -- the budget was never applied. The loader binary had\n   been built from tools/kexe_loader.c in the SHARED checkout\n   orgs/kotoba-lang/amu, which sits on a local cron-tick commit and contains\n   the string KEXE_FUEL zero times; at amu's pin it appears three times.\n   Rebuilt from the pin, the same call answers `:status :ok :result 201`.\n   Same error class as :the-internal-compiler-error-was-mine and as the\n   jvm-surface detector's amu finding, three times in one session: a number\n   read off a tree that is not the one being reasoned about. The detector now\n   marks its own instance of it (root 3bef1bf6); nothing marks this one except\n   this sentence."
            ],
            [
              {
                "$edn": "kw",
                "name": "independent-rerun"
              },
              "14 of 14 oracle-handlers selectors agree with aave.main once the loader is\n   built from the pin: 201/400/400/200/200/404/200/404/200/404/1/3/2/99. The\n   two 400s are correct and my first table was wrong -- fixture 1 omits a\n   :required field and fixture 2 carries an unknown one, so require-fields and\n   reject-unknown are supposed to answer 400. main answers 20, which is\n   aave.main/routes' length (4 entities x 5 routes)."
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
                      "name": "evidence"
                    },
                    "oracle-table 0..3 against the joined entity|plural|id-prefix|fields|\n    required|coerce line built from aave.main/entity-specs. 1, 2 and 3 are\n    hash-equal. 0 is not, and the difference is entirely the ITERATION ORDER\n    of ReserveData's 9-entry :coerce map, which Clojure makes a hash map at\n    that size: measured set-equal (9 pairs both sides), while :fields and\n    :required -- which are vectors and genuinely ordered -- are string-equal.\n    :coerce is only ever read with (get coerce f), so its order is not\n    semantic."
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
                      "name": "evidence"
                    },
                    "oracle-route-shape 0..19 against (str/join \" \" [method path (str op\n    \"|\" entity)]) over aave.main/routes. All twenty hashes equal."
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
                      "name": "ported-with-a-stub-clock"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "evidence"
                    },
                    "The clock crosses as the declared capability import :clock/now (wire 7)\n    and the call traps when the grant is withdrawn. The RFC-3339 rendering --\n    Howard Hinnant's civil_from_days in i64 arithmetic plus string-from-i64,\n    because Kotoba has no date library -- was checked against an independent\n    oracle, (.toISOString (js/Date. (* 1000 secs))) with the milliseconds\n    removed, at epochs 0, 1, 1000000000 and 1757000000. All four hashes equal."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "what-is-not-real"
                    },
                    "The number the clock capability answers under tools/kexe_loader.c is NOT a\n    wall clock. Measured: (clock/now s) answers s+1 for s in 0,1,2,10, so\n    (now s) renders the instant s+1 seconds after the epoch. kexe_loader.c's\n    hosted_clock_v1 wants a structured request (an ordinal and a payload\n    packed into the i64) which this component does not construct, so the call\n    takes the echo path. The capability is wired and the arithmetic is\n    verified; the input is a stub."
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "evidence"
                    },
                    "prefix + \"_\" + sixteen hex digits, from :entropy/draw (wire 23). The\n    call traps when the grant is withdrawn, and the answer varies with the\n    seed (oracle-entropy 1 and 2 differ). Not compared against aave.main,\n    which draws a UUID: there is no oracle for a random value, and claiming\n    one would be the failure this file exists to avoid."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "cost"
                    },
                    "A shift COUNT must be an integer literal in [0,63], so the nibble at a\n    loop position cannot be reached by shifting. Probe:\n    q9-probes/p20-shift-count.kotoba. The component divides by 16 i times\n    instead, after masking the sign bit so quot's truncation agrees with a\n    logical shift."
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
                      "name": "ported"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "evidence"
                    },
                    "oracle-as-int over seven inputs. Six agree with aave.main on BOTH hosts:\n    \"12\" 12, \" 42 \" 42, \"-7\" -7, \"\" 0, \"true\" 0, \"null\" 0."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "the-seventh-input-has-no-single-oracle-answer"
                    },
                    "\"12abc\": this port answers 0, the JVM answers 0, nbb answers 12. Both\n    measured, not read: `kbb -M -e '(aave.main/as-int \"12abc\")'` -> 0,\n    `kbb --backend sci --classpath src` -> 12. aave.main/as-int is a reader conditional\n    whose :clj arm is (Long/parseLong (trim v)) inside a try/catch answering 0\n    and whose :cljs arm is (js/parseInt v 10), and parseInt takes the leading\n    digits. So the oracle disagrees with ITSELF on that input and `oracle\n    parity` is only well defined per host. This port matches the JVM arm."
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
                      "name": "probe"
                    },
                    "q9-probes/p12-f64.kotoba"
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
                      "name": "native-exit"
                    },
                    70
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "refusal"
                    },
                    "typed values currently require the kotoba-script web target, typed Wasm\n    target, or qualified native string/scalar-record/option-i64/result-i64\n    features"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "decimal-f64-parse exists and answers [:option :f64], so the parse failure\n    aave.main catches is representable -- the gap is :f64 on this backend, not\n    the parser. No entity spec in this component coerces to :float, so the\n    layer is unreachable from this component's data; it is still missing."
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
                      "name": "evidence"
                    },
                    "oracle-as-bool over nine inputs, all equal to aave.main: true TRUE Yes on\n    1 -> 1; 0 false \"\" nope -> 0."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "cost"
                    },
                    "string-fold-case is a head, passes amu check, and the aarch64 backend\n    refuses it (q9-probes/p18-native-refusals.kotoba), so the ASCII case fold\n    is written out over code points. Only ASCII folds, which is all the four\n    literals as-bool compares against need."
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
                      "name": "ported-except-the-float-arm"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "evidence"
                    },
                    "oracle-coerce over seven cases covering the :int arm on a quoted string\n    and on a number, the :bool arm on a quoted string and on a JSON false, and\n    the identity arm on a string, on absent, and on absent-with-a-rule. Ran\n    and answered; the arms are exercised, and their answers were not hashed\n    against a rendered Clojure oracle because the rendering, not the decision,\n    is what a hash would compare there."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "missing"
                    },
                    "the :float arm, with as-float"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "store"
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
                      "name": "ported-threaded"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "evidence"
                    },
                    "oracle-store: 3 rows seeded -> 3; retract an existing id -> 2; retract a\n    missing id -> 3; persist an id that is already there -> 3 (replace, not\n    append); query a missing id -> the empty answer; a second entity -> 0. All\n    six equal to aave.main's fresh-store/persist!/query/retract!."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "the-shape-that-had-to-change"
                    },
                    "aave.main holds the store in (def ^:dynamic *store* (atom {})). Ambient\n    module state is refused: q9-probes/p13-atom.kotoba, `constant value must\n    be closed bounded integer/string/keyword/boolean/nil/vector/map or\n    non-empty keyword-set data`. That refusal is the language's on purpose\n    (:ambient-authority-forbidden). Every handler in aave.main ALREADY takes\n    the store as its first argument, so the store is threaded out again in the\n    handler's answer. Rows are held in insertion order rather than in a map\n    keyed by id, which is what the starting_after cursor needs and what a\n    Clojure map's vals does not promise."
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
                      "name": "evidence"
                    },
                    "oracle-validation 0, 1 and 4 against the rendered {\"error\":{...}} built\n    from aave.main's own returned map. All three hashes equal, including the\n    empty answer for a complete body (7 is the hash of the empty string) and\n    the two-name message for an empty body."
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
                      "name": "evidence"
                    },
                    "oracle-validation 2, 3 and 5. All three hashes equal, including the\n    Unknown fields message naming `bogus` and the empty answer for a body\n    whose keys are all in the field list."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "cost"
                    },
                    "(keys data) is read one position at a time by a second copy of the JSON\n    member walk, because the single walk that does both selections wants six\n    parameters and max-parameters is 5. Probe: q9-probes/p19-arity.kotoba."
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
                      "name": "evidence"
                    },
                    "oracle-filters over six cases against aave.main/apply-filters on the same\n    five rows: no params 5, a matching string value 3, an empty want 5, a\n    matching numeric value 1, a non-matching value 0, a param that is not a\n    field 5. All six equal."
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
                      "name": "evidence"
                    },
                    "oracle-paginate over six (rows, limit) pairs against aave.main/paginate,\n    encoded as page*10 + has_more: [5 2] 21, [5 5] 50, [5 0] 50, [5 200] 50,\n    [3 2] 21, [0 2] 0. All six equal. The starting_after cursor was run\n    separately (oracle-cursor): after row 0 of 5 -> 4, after row 2 -> 2, after\n    the last row -> 0, after an id that names no row -> 5."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "boundary"
                    },
                    "[5 5] answers 50 and [3 2] answers 21 -- has_more is on the line at\n    remaining = limit, which is what separates > from >= there."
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
                      "name": "ported-and-driven"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "evidence"
                    },
                    "refs is {} on all four entity specs, so the production fold is empty and a\n    probe that only called it would report a green that did nothing. Selector\n    0 is that empty case (record unchanged). Selectors 1 and 2 hand the fold a\n    SYNTHETIC ref table: asked for, the record changes; not asked for, it does\n    not. aave.main agrees on all three (changed? 0, 1, 0) and agrees that the\n    expanded object is nil, because the referenced id names no row."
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
                      "name": "evidence"
                    },
                    "oracle-facts 1 against the rendered aave.<Entity>/<field> map built from\n    aave.main/emit-facts. Hash equal (128153051 both sides)."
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
                      "name": "evidence"
                    },
                    "status 201 on a good body, 400 on a missing required field, 400 on an\n    unknown field; and the store grows from 2 rows to 3. Four numbers, all\n    equal to aave.main."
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
                      "name": "evidence"
                    },
                    "status 200 and the body's :total 2 on a 2-row store. Both equal."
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
                      "name": "evidence"
                    },
                    "200 on a present id, 404 on a missing one; and the body of the 200 hashes\n    to the same number as the row store-query answers for that id, which is\n    the cross-check that it returned the right row and not merely a row."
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
                      "name": "evidence"
                    },
                    "200 on a present id, 404 on a missing one, and the patched field reads\n    back as 99. Three numbers, all equal to aave.main."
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
                      "name": "evidence"
                    },
                    "200 on a present id, 404 on a missing one, and the store shrinks from 2\n    rows to 1. Three numbers, all equal."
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
                      "name": "evidence"
                    },
                    "oracle-healthz against the same envelope built from aave.main/healthz.\n    Hash equal (107517859 both sides), which covers the status, the actor\n    name, the tier and all four entity names in order."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "start"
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
                      "name": "evidence"
                    },
                    "aave.main/start! answers :aave-compat/ready. Here it is (defn start []\n    :keyword :aave-compat/ready) and oracle-start answers the byte length of\n    its name. Not a behaviour worth an oracle; recorded so that it is not\n    quietly absent."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "retained-kernels"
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
                      "name": "evidence"
                    },
                    "page-limit, clamp-limit, has-more? and as-int-kernel -- the four public\n    functions main.cljc kept beside paginate.kotoba -- are exported by name\n    rather than folded into their callers, and oracle-kernels runs all four.\n    page-limit was also run through the JSON params path as oracle-page-limit\n    over eight inputs including the 0 boundary, all equal to aave.main."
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
          "name": "re-measured-2026-09-09"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "vector-of-maps-constant-was-a-false-pass"
              },
              "This file said `:vector-of-maps-constant :pass` on the strength of\n   q9-probes/p-vecmaps.kotoba, which DEFINES the vector and never uses it. Use\n   it -- q9-probes/p01-vecmaps-used.kotoba adds (count specs) -- and it is\n   refused: `map literal with keyword keys carries i64 values; the value at\n   key :entity is :string. A keyword-keyed literal lowers to the legacy\n   untagged pair map ... write (typed-map-new [:map :keyword :string] ...)`.\n   The entity-specs def that src/aave/whole_component.kotoba carried until\n   today was therefore dead code that would not have compiled if anything had\n   read it: an unused definition is not type-checked, so the probe and the\n   component were green for the same wrong reason."
            ],
            [
              {
                "$edn": "kw",
                "name": "string=-is-not-the-head"
              },
              "This file said `:string= :pass`. It is not a head at amu's pin of\n   kotoba-sema (96fd4e19): `unknown operation: string= is not a builtin, a\n   sugar head, or a function of this module; nearest defined: string=?\n   (builtin), string-byte-length (builtin), string-code-point-at (builtin)`.\n   Probe: q9-probes/p03-string-heads.kotoba. scripts/kotoba-admitted-\n   vocabulary.cljs prints string= and string-length because it reads the\n   SUPERPROJECT's kotoba-sema checkout, which is a different sha from the one\n   amu compiles against. The vocabulary tool is a guide; amu is the authority."
            ],
            [
              {
                "$edn": "kw",
                "name": "integer-to-string-exists"
              },
              "amu's own examples/todo-app.kotoba says in its header that Kotoba has no\n   integer-to-string builtin, and builds item keys out of a letter table\n   because of it. string-from-i64 is a head and reaches native:\n   q9-probes/p02-string-from-i64.kotoba, check 0, native 0. That header is a\n   correct record of the day it was written and a stale constraint now; this\n   component's RFC-3339 rendering depends on the head existing."
            ],
            [
              {
                "$edn": "kw",
                "name": "typed-maps-are-admitted-and-my-first-four-probes-were-caller-error"
              },
              "q9-probes/p04..p09 record a sequence in which typed maps looked refused at\n   check time. They were not: typed-map-get takes (type value key), and those\n   probes passed (map key default) in Clojure's shape, so the MAP was being\n   validated as a type descriptor and `value type is outside the safe profile`\n   was the honest answer to the program actually written. Corrected, every\n   key/value pair tried is admitted at check. They are refused by the aarch64\n   backend, which is a different fact and is recorded in\n   :the-carrier-measurement. The probes are kept failing as written because\n   the sequence is the point."
            ],
            [
              {
                "$edn": "kw",
                "name": "com-aadhaar-gap-table"
              },
              "com-aadhaar/migration-record.edn (:as-of 2026-09-03, amu 57ba0ee0) lists as\n   REJECTED: string literals anywhere, (count v), (reduce f 0 xs), (case x),\n   (min a b), map literals, vector-of-maps constants. Re-measured at this\n   pin: string literals pass, count over [:list :i64] passes, reduce passes,\n   case on a keyword passes, min passes amu check (and is refused by the\n   aarch64 backend under `aggregate ABI rejected: call-abi-not-admitted`,\n   which is a target fact and not a subset fact). The vector-of-maps constant\n   is genuinely refused when used, as above. That record's whole-component\n   attempt is a transliteration of main.cljc -- untyped defn parameters, str,\n   parse-long, trim, mapv, reduce-kv, and calls to persist!/query which the\n   file never defines -- so its :kotoba/source-read-failed is a fact about\n   that file and not about the language. NOTE: the com-aadhaar checkout read\n   here is at 73bac8ca, which is NOT the west pin 560d7444 for that path, and\n   the pin is not an ancestor of it."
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
                "name": "the-string-pool-ceiling"
              },
              "q9-probes/p24's grow-linear still traps above roughly 256 appends with fuel\n   raised, and with a DIFFERENT signal (SIGILL, not SIGTRAP). That is almost\n   certainly kexe_loader.c's KEXE_STRING_POOL_BYTES arena rather than fuel,\n   but it was not bisected and the guess is not a measurement. It bounds how\n   many rows this component can hold in one artifact run and that bound is\n   unknown."
            ],
            [
              {
                "$edn": "kw",
                "name": "fuel-required-by-this-component"
              },
              "Every execution above was run at KEXE_FUEL=100000000, chosen for being\n   large. The actual fuel each layer needs was not measured, so nothing here\n   says what budget a host would have to grant."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-wasm-and-web-targets"
              },
              "Only aarch64-macos was compiled. The message the native backend refuses\n   with names kotoba-script web and typed Wasm as targets that DO carry typed\n   values, so a :document-carried version of this component may well compile\n   there. Not tried."
            ],
            [
              {
                "$edn": "kw",
                "name": "the-json-scanner-on-adversarial-input"
              },
              "The scanner is carried from examples/approval-queue-app.kotoba and inherits\n   its bound: escape DECODING is not implemented, so a string value containing\n   a backslash is read as its raw bytes. Every fixture here is escape-free\n   ASCII. Behaviour on escaped or non-ASCII input is untested."
            ],
            [
              {
                "$edn": "kw",
                "name": "consumer-cutover"
              },
              "Nothing was cut over. aave.main remains the oracle and nothing requires\n   aave.whole-component. This is a whole-component BUILD that runs, not a\n   migration."
            ]
          ]
        }
      ]
    ]
  }
] as const;
