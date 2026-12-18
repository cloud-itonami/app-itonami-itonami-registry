// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-aadhaar/q9-probes/probe-report.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-aadhaar/q9-probes/probe-report.edn",
  "sourceSha256": "22bef332591602ed5001a7ff0734ded39123262dd323a54cdb907dbabb81accf",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Q9ProbesProbeReportEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":claim",
    "keyKind": "keyword",
    "localName": "claim",
    "osdkProperty": "claim",
    "occurrences": 23
  },
  {
    "ednKey": ":classification",
    "keyKind": "keyword",
    "localName": "classification",
    "osdkProperty": "classification",
    "occurrences": 23
  },
  {
    "ednKey": ":exit",
    "keyKind": "keyword",
    "localName": "exit",
    "osdkProperty": "exit",
    "occurrences": 64
  },
  {
    "ednKey": ":file",
    "keyKind": "keyword",
    "localName": "file",
    "osdkProperty": "file",
    "occurrences": 64
  },
  {
    "ednKey": ":message",
    "keyKind": "keyword",
    "localName": "message",
    "osdkProperty": "message",
    "occurrences": 64
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 23
  },
  {
    "ednKey": ":probes",
    "keyKind": "keyword",
    "localName": "probes",
    "osdkProperty": "probes",
    "occurrences": 23
  },
  {
    "ednKey": ":row",
    "keyKind": "keyword",
    "localName": "row",
    "osdkProperty": "row",
    "occurrences": 23
  },
  {
    "ednKey": ":spelling",
    "keyKind": "keyword",
    "localName": "spelling",
    "osdkProperty": "spelling",
    "occurrences": 64
  },
  {
    "ednKey": ":verdict",
    "keyKind": "keyword",
    "localName": "verdict",
    "osdkProperty": "verdict",
    "occurrences": 64
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[0]",
      "row": 0,
      "claim": "CONTROL: is an unused definition type-checked?",
      "probes": "[{\":file\":\"q9-probes/g00a-unused-not-checked.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g00b-used-is-checked.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected i64, got map\"}]",
      "classification": ":passes",
      "note": "The identical (def specs [{:a 1} {:a 2}]) is accepted when nothing consumes it and refused when the export's return value reaches it, so a probe that does not consume its own definition reports a meaningless PASS."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[1]",
      "row": 1,
      "claim": "string literals anywhere (in a def or a fn body)",
      "probes": "[{\":file\":\"q9-probes/g01-string-literal.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "A string literal in a top-level def and a string literal in a function body are both accepted, both consumed by the export's return value."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[2]",
      "row": 2,
      "claim": "(str a b) string concatenation",
      "probes": "[{\":file\":\"q9-probes/g02a-str-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g02b-str-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "`str` is accepted as spelled and is the SAME operation as string-concat, not merely another accepted one: both spellings give definition CID bafyreibglwm7agmoh2fveyglbjxa4mxcdavswfdqdsd6b7foc3u6gczvfm for the concatenating function."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[3]",
      "row": 3,
      "claim": "parse-long",
      "probes": "[{\":file\":\"q9-probes/g03a-parse-long-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: parse-long is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g03b-parse-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g03c-parse-handwritten.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "frontend.cljc's `string-operations` table carries no integer parser under any name; `decimal-operations` carries decimal-f64-parse, whose failure is an [:option :f64]. Parsing then truncating is two admitted heads and passes, as does the hand-written digit walk aave/whole_component.kotoba uses. The builtin route is exact only to 2^53."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[4]",
      "row": 4,
      "claim": "lower-case",
      "probes": "[{\":file\":\"q9-probes/g04a-lower-case-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: lower-case is not a builtin, a sugar head, or a function of this module; nearest defined: lower (function)\"},{\":file\":\"q9-probes/g04b-lower-case-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "The head is spelled string-fold-case (string-upper is its pair); the capability is present and only the name differs."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[5]",
      "row": 5,
      "claim": "trim",
      "probes": "[{\":file\":\"q9-probes/g05a-trim-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: trim is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g05b-trim-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":reproduces",
      "note": "No admitted head trims, under any spelling: the whole `string-operations` table in frontend.cljc was read and it has no trim/strip entry. The capability is reachable only by hand-written recursion over string-code-point-at/string-substring, which passes -- so this is a stdlib gap, not a language limit."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[6]",
      "row": 6,
      "claim": "(count v)",
      "probes": "[{\":file\":\"q9-probes/g06-count.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "count over a vector literal constant, consumed by the export."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[7]",
      "row": 7,
      "claim": "(reduce f 0 xs)",
      "probes": "[{\":file\":\"q9-probes/g07a-reduce-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g21a-reduce-list-param.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected vector-i64, got [:list :i64]\"}]",
      "classification": ":passes",
      "note": "reduce with a named top-level callback over a vector-literal receiver is accepted as spelled. It does NOT accept a [:list T] receiver -- the refusal names vector-i64 -- which is why the `vals` projection cannot be folded directly (row 15)."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[8]",
      "row": 8,
      "claim": "(mapv f xs)",
      "probes": "[{\":file\":\"q9-probes/g08a-mapv-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g08b-map-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "mapv is accepted as spelled and is the SAME operation as map: both give definition CID bafyreicnnjcc6lrtkjwpyi56sqenwg3rqc5ogssqms4lhz33kzhcg2bubi for the export."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[9]",
      "row": 9,
      "claim": "(filterv f xs)",
      "probes": "[{\":file\":\"q9-probes/g09a-filterv-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g09b-filter-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "filterv is accepted as spelled and is the SAME operation as filter: both give definition CID bafyreiaahc2yurpkf6jbdcjolxnefn3jxg3sn3gdp37yvoxct2mhkr3664 for the export."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[10]",
      "row": 10,
      "claim": "(remove f xs)",
      "probes": "[{\":file\":\"q9-probes/g10a-remove-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unbound symbol has no value type: big? is not a parameter, a let binding, or a function of this module\"},{\":file\":\"q9-probes/g10e-order-control.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unbound symbol has no value type: big? is not a parameter, a let binding, or a function of this module\"},{\":file\":\"q9-probes/g10a3-remove-fnshape.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: remove is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g10d2-filter-fnshape.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g10b-remove-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "The first spelling refused naming the PREDICATE, not `remove`; the ordering control shows the frontend types arguments before it resolves the head, so that refusal said nothing about `remove`. With a well-typed inline predicate the refusal is `unknown operation: remove`, and the discriminating control -- the identical form with `filter` -- passes. filter with the complement predicate passes."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[11]",
      "row": 11,
      "claim": "(min a b)",
      "probes": "[{\":file\":\"q9-probes/g11-min.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "Accepted as spelled."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[12]",
      "row": 12,
      "claim": "(seq xs)",
      "probes": "[{\":file\":\"q9-probes/g12a-seq-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: seq is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g12b1-empty.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"equality operands must have the same value type\"},{\":file\":\"q9-probes/g12b2-first.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g12b3-rest.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g12b4-empty-via-count.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "`seq` is not a head. Both things it does are spelled by heads that are: first and rest give the seq view, and emptiness is (= (count xs) 0). SECONDARY FINDING: `empty?` itself refuses on a vector-literal receiver with `equality operands must have the same value type`, so it is not the emptiness spelling here."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[13]",
      "row": 13,
      "claim": "(some-> x f)",
      "probes": "[{\":file\":\"q9-probes/g13c-some-thread-plain.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected [:option :i64], got i64\"},{\":file\":\"q9-probes/g13d-some-thread-option-steps.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "The head is admitted; what is refused is threading a PLAIN value. guest-grammar.edn's :some-> note says the compiler steps consume and return explicit Options, and with Option-typed steps the same form passes."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[14]",
      "row": 14,
      "claim": "(keys m)",
      "probes": "[{\":file\":\"q9-probes/g14a-keys-maplit.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"keys projects a canonical typed map; got :map. The legacy keyword-keyed bounded map answers to get and assoc and has no projection primitive; write the canonical [:map K V] with typed-map-new to project it\"},{\":file\":\"q9-probes/g14b-keys-typedmap.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "The head is admitted; the RECEIVER was wrong. A {:a 1} literal lowers to the legacy keyword-keyed bounded map, which has no projection primitive; over the canonical [:map K V] built with typed-map-new, keys passes. The refusal names the fix itself."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[15]",
      "row": 15,
      "claim": "(reduce-kv f 0 m)",
      "probes": "[{\":file\":\"q9-probes/g15a-reduce-kv-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: reduce-kv is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g15b-reduce-kv-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"vals projects a canonical typed map; got :map. The legacy keyword-keyed bounded map answers to get and assoc and has no projection primitive; write the canonical [:map K V] with typed-map-new to project it\"},{\":file\":\"q9-probes/g15c-reduce-kv-typedmap.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected vector-i64, got [:list :i64]\"},{\":file\":\"q9-probes/g15e-reduce-kv-nth-vals.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "reduce-kv is not a head. Folding every value of a typed map passes, but NOT via (reduce f 0 (vals m)): vals answers a [:list T] and reduce demands vector-i64. The fold is the indexed walk over (nth (vals m) i), which frontend.cljc documents as naming the same entry order typed-map-entry-at walks."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[16]",
      "row": 16,
      "claim": "(long x)",
      "probes": "[{\":file\":\"q9-probes/g16a-long-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: long is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g16b-long-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"unknown operation: i64 is not a builtin, a sugar head, or a function of this module\"},{\":file\":\"q9-probes/g16c-long-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "`long` is not a head and neither is `i64` (which the superproject's vocabulary listing advertises). In a typed language the widening has nothing to spell -- an integer already HAS type :i64 -- and the coercion that does exist, float to integer, is f64-to-i64-truncating / f64-to-i64-checked, which passes."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[17]",
      "row": 17,
      "claim": "#() fn literals",
      "probes": "[{\":file\":\"q9-probes/g17a-fn-literal-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g17b-fn-literal-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "#(> % 1) is accepted as a filter predicate exactly as spelled in Clojure, as is the explicit (fn [x] expr). NOTE the shape bound: a fn given TYPED parameters in that position is refused `filter pred must be (fn [x] single-expr)`."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[18]",
      "row": 18,
      "claim": "(:k m) keyword projection",
      "probes": "[{\":file\":\"q9-probes/g18a-keyword-projection-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"record-get without a type descriptor requires a record value; got :map\"},{\":file\":\"q9-probes/g18c-keyword-projection-typedmap.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"record-get without a type descriptor requires a record value; got [:map :keyword :i64]\"},{\":file\":\"q9-probes/g18b-keyword-projection-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "A keyword in operator position is record-get and is reserved for RECORDS: it is refused on the legacy map AND on the canonical typed map, so this one is not a receiver problem. Map lookup is spelled `get`, which passes."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[19]",
      "row": 19,
      "claim": "(contains? m :k)",
      "probes": "[{\":file\":\"q9-probes/g19-contains.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"contains? requires a canonical typed map [:map key-type value-type]; got :map. A typed set answers to typed-set-contains, and the bounded keyword map has no presence primitive at all\"},{\":file\":\"q9-probes/g19b-contains-typedmap.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":vocabulary-mismatch",
      "note": "Same receiver story as keys: refused on the {:a 1} literal, accepted over the canonical [:map K V] from typed-map-new. The refusal names the fix."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[20]",
      "row": 20,
      "claim": "(def d [{:a 1} {:b 2}]) -- a vector-of-maps top-level constant, USED",
      "probes": "[{\":file\":\"q9-probes/g20-vector-of-maps-used.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"map literal with keyword keys carries i64 values; the value at key :entity is :string. A keyword-keyed literal lowers to the legacy untagged pair map that `map-get`, `map-assoc` and every `match` map pattern are written against, so its value type is not inferred; write (typed-map-new [:map :keyword :string] ...) for a typed map with keyword keys\"},{\":file\":\"q9-probes/g20b-vector-of-maps-i64.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected i64, got map\"},{\":file\":\"q9-probes/g20i-vector-of-i64-control.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g20j-vector-of-maps-first-get.kotoba\",\":spelling\":\":clojure\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected i64, got map\"},{\":file\":\"q9-probes/g20c-vector-of-typedmaps.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected i64, got [:map :keyword :string]\"},{\":file\":\"q9-probes/g20e-hetero-vector-type.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected i64, got [:map :keyword :string]\"},{\":file\":\"q9-probes/g20g-document-def.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"constant value must be closed bounded integer/string/keyword/boolean/nil/vector/map or non-empty keyword-set data\"},{\":file\":\"q9-probes/g20f-document-carrier.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":reproduces",
      "note": "Refused at every spelling tried as a top-level CONSTANT: string-valued keyword literals, i64-valued ones, a vector of canonical typed maps, the [:vector T] annotation, and (document [...]) as a def. The discriminating control -- the identical def with i64 elements -- passes, so the refusal is the map element and not the vector constant. The one thing that passes is (document [...]) INSIDE a function body, which is a different carrier and not a top-level constant. This row was PASS in the previous round only because nothing consumed the def."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[21]",
      "row": 21,
      "claim": "reduce / folding a collection (previously UNRESOLVED)",
      "probes": "[{\":file\":\"q9-probes/g07a-reduce-clj.kotoba\",\":spelling\":\":clojure\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g21a-reduce-list-param.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"expression type mismatch: expected vector-i64, got [:list :i64]\"},{\":file\":\"q9-probes/g15e-reduce-kv-nth-vals.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "RESOLVED. Folding works: (reduce named-fn 0 vector-literal) passes with the result consumed. The earlier rejection was a RECEIVER type, not an absent capability -- reduce demands vector-i64 and refuses [:list T], which is what a [:list :i64] parameter and the `vals` projection both are."
    }
  },
  {
    "objectApiName": "Q9ProbesProbeReportEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aadhaar/q9-probes/probe-report.edn#item[22]",
      "row": 22,
      "claim": "typed-map-get / map lookup (previously UNRESOLVED)",
      "probes": "[{\":file\":\"q9-probes/g22a-typed-map-get-i64.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"value type is outside the safe profile\"},{\":file\":\"q9-probes/g22b-typed-map-get-string.kotoba\",\":spelling\":\":kotoba\",\":exit\":65,\":verdict\":\":refused\",\":message\":\"value type is outside the safe profile\"},{\":file\":\"q9-probes/g22c-typed-map-get-arity.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g22d-typed-map-get-string.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"},{\":file\":\"q9-probes/g18b-keyword-projection-kotoba.kotoba\",\":spelling\":\":kotoba\",\":exit\":0,\":verdict\":\":pass\",\":message\":\"\"}]",
      "classification": ":passes",
      "note": "RESOLVED, and the earlier spelling was the error. frontend.cljc desugars typed-map-get as (type value key) -- type FIRST, three arguments, no default -- so the (map key default) spelling put the MAP in the type slot and answered `value type is outside the safe profile`. With the real arity it passes for :i64 and :string values alike; it answers an option, so option-value-of supplies the default. Plain `get` over the legacy map literal also passes."
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            0
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "CONTROL: is an unused definition type-checked?"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g00a-unused-not-checked.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g00b-used-is-checked.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected i64, got map"
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "The identical (def specs [{:a 1} {:a 2}]) is accepted when nothing consumes it and refused when the export's return value reaches it, so a probe that does not consume its own definition reports a meaningless PASS."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            1
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "string literals anywhere (in a def or a fn body)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g01-string-literal.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "A string literal in a top-level def and a string literal in a function body are both accepted, both consumed by the export's return value."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            2
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(str a b) string concatenation"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g02a-str-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g02b-str-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "`str` is accepted as spelled and is the SAME operation as string-concat, not merely another accepted one: both spellings give definition CID bafyreibglwm7agmoh2fveyglbjxa4mxcdavswfdqdsd6b7foc3u6gczvfm for the concatenating function."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            3
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "parse-long"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g03a-parse-long-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: parse-long is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g03b-parse-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g03c-parse-handwritten.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "frontend.cljc's `string-operations` table carries no integer parser under any name; `decimal-operations` carries decimal-f64-parse, whose failure is an [:option :f64]. Parsing then truncating is two admitted heads and passes, as does the hand-written digit walk aave/whole_component.kotoba uses. The builtin route is exact only to 2^53."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            4
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "lower-case"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g04a-lower-case-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: lower-case is not a builtin, a sugar head, or a function of this module; nearest defined: lower (function)"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g04b-lower-case-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "The head is spelled string-fold-case (string-upper is its pair); the capability is present and only the name differs."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            5
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "trim"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g05a-trim-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: trim is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g05b-trim-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "reproduces"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "No admitted head trims, under any spelling: the whole `string-operations` table in frontend.cljc was read and it has no trim/strip entry. The capability is reachable only by hand-written recursion over string-code-point-at/string-substring, which passes -- so this is a stdlib gap, not a language limit."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            6
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(count v)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g06-count.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "count over a vector literal constant, consumed by the export."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            7
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(reduce f 0 xs)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g07a-reduce-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g21a-reduce-list-param.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected vector-i64, got [:list :i64]"
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "reduce with a named top-level callback over a vector-literal receiver is accepted as spelled. It does NOT accept a [:list T] receiver -- the refusal names vector-i64 -- which is why the `vals` projection cannot be folded directly (row 15)."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            8
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(mapv f xs)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g08a-mapv-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g08b-map-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "mapv is accepted as spelled and is the SAME operation as map: both give definition CID bafyreicnnjcc6lrtkjwpyi56sqenwg3rqc5ogssqms4lhz33kzhcg2bubi for the export."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            9
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(filterv f xs)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g09a-filterv-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g09b-filter-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "filterv is accepted as spelled and is the SAME operation as filter: both give definition CID bafyreiaahc2yurpkf6jbdcjolxnefn3jxg3sn3gdp37yvoxct2mhkr3664 for the export."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            10
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(remove f xs)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g10a-remove-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unbound symbol has no value type: big? is not a parameter, a let binding, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g10e-order-control.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unbound symbol has no value type: big? is not a parameter, a let binding, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g10a3-remove-fnshape.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: remove is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g10d2-filter-fnshape.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g10b-remove-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "The first spelling refused naming the PREDICATE, not `remove`; the ordering control shows the frontend types arguments before it resolves the head, so that refusal said nothing about `remove`. With a well-typed inline predicate the refusal is `unknown operation: remove`, and the discriminating control -- the identical form with `filter` -- passes. filter with the complement predicate passes."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            11
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(min a b)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g11-min.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "Accepted as spelled."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            12
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(seq xs)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g12a-seq-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: seq is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g12b1-empty.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "equality operands must have the same value type"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g12b2-first.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g12b3-rest.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g12b4-empty-via-count.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "`seq` is not a head. Both things it does are spelled by heads that are: first and rest give the seq view, and emptiness is (= (count xs) 0). SECONDARY FINDING: `empty?` itself refuses on a vector-literal receiver with `equality operands must have the same value type`, so it is not the emptiness spelling here."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            13
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(some-> x f)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g13c-some-thread-plain.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected [:option :i64], got i64"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g13d-some-thread-option-steps.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "The head is admitted; what is refused is threading a PLAIN value. guest-grammar.edn's :some-> note says the compiler steps consume and return explicit Options, and with Option-typed steps the same form passes."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            14
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(keys m)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g14a-keys-maplit.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "keys projects a canonical typed map; got :map. The legacy keyword-keyed bounded map answers to get and assoc and has no projection primitive; write the canonical [:map K V] with typed-map-new to project it"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g14b-keys-typedmap.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "The head is admitted; the RECEIVER was wrong. A {:a 1} literal lowers to the legacy keyword-keyed bounded map, which has no projection primitive; over the canonical [:map K V] built with typed-map-new, keys passes. The refusal names the fix itself."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            15
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(reduce-kv f 0 m)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g15a-reduce-kv-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: reduce-kv is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g15b-reduce-kv-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "vals projects a canonical typed map; got :map. The legacy keyword-keyed bounded map answers to get and assoc and has no projection primitive; write the canonical [:map K V] with typed-map-new to project it"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g15c-reduce-kv-typedmap.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected vector-i64, got [:list :i64]"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g15e-reduce-kv-nth-vals.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "reduce-kv is not a head. Folding every value of a typed map passes, but NOT via (reduce f 0 (vals m)): vals answers a [:list T] and reduce demands vector-i64. The fold is the indexed walk over (nth (vals m) i), which frontend.cljc documents as naming the same entry order typed-map-entry-at walks."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            16
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(long x)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g16a-long-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: long is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g16b-long-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "unknown operation: i64 is not a builtin, a sugar head, or a function of this module"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g16c-long-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "`long` is not a head and neither is `i64` (which the superproject's vocabulary listing advertises). In a typed language the widening has nothing to spell -- an integer already HAS type :i64 -- and the coercion that does exist, float to integer, is f64-to-i64-truncating / f64-to-i64-checked, which passes."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            17
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "#() fn literals"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g17a-fn-literal-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g17b-fn-literal-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "#(> % 1) is accepted as a filter predicate exactly as spelled in Clojure, as is the explicit (fn [x] expr). NOTE the shape bound: a fn given TYPED parameters in that position is refused `filter pred must be (fn [x] single-expr)`."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            18
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(:k m) keyword projection"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g18a-keyword-projection-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "record-get without a type descriptor requires a record value; got :map"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g18c-keyword-projection-typedmap.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "record-get without a type descriptor requires a record value; got [:map :keyword :i64]"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g18b-keyword-projection-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "A keyword in operator position is record-get and is reserved for RECORDS: it is refused on the legacy map AND on the canonical typed map, so this one is not a receiver problem. Map lookup is spelled `get`, which passes."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            19
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(contains? m :k)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g19-contains.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "contains? requires a canonical typed map [:map key-type value-type]; got :map. A typed set answers to typed-set-contains, and the bounded keyword map has no presence primitive at all"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g19b-contains-typedmap.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "vocabulary-mismatch"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "Same receiver story as keys: refused on the {:a 1} literal, accepted over the canonical [:map K V] from typed-map-new. The refusal names the fix."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            20
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "(def d [{:a 1} {:b 2}]) -- a vector-of-maps top-level constant, USED"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20-vector-of-maps-used.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "map literal with keyword keys carries i64 values; the value at key :entity is :string. A keyword-keyed literal lowers to the legacy untagged pair map that `map-get`, `map-assoc` and every `match` map pattern are written against, so its value type is not inferred; write (typed-map-new [:map :keyword :string] ...) for a typed map with keyword keys"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20b-vector-of-maps-i64.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected i64, got map"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20i-vector-of-i64-control.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20j-vector-of-maps-first-get.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected i64, got map"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20c-vector-of-typedmaps.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected i64, got [:map :keyword :string]"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20e-hetero-vector-type.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected i64, got [:map :keyword :string]"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20g-document-def.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "constant value must be closed bounded integer/string/keyword/boolean/nil/vector/map or non-empty keyword-set data"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g20f-document-carrier.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "reproduces"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "Refused at every spelling tried as a top-level CONSTANT: string-valued keyword literals, i64-valued ones, a vector of canonical typed maps, the [:vector T] annotation, and (document [...]) as a def. The discriminating control -- the identical def with i64 elements -- passes, so the refusal is the map element and not the vector constant. The one thing that passes is (document [...]) INSIDE a function body, which is a different carrier and not a top-level constant. This row was PASS in the previous round only because nothing consumed the def."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            21
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "reduce / folding a collection (previously UNRESOLVED)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g07a-reduce-clj.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "clojure"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g21a-reduce-list-param.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "expression type mismatch: expected vector-i64, got [:list :i64]"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g15e-reduce-kv-nth-vals.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "RESOLVED. Folding works: (reduce named-fn 0 vector-literal) passes with the result consumed. The earlier rejection was a RECEIVER type, not an absent capability -- reduce demands vector-i64 and refuses [:list T], which is what a [:list :i64] parameter and the `vals` projection both are."
          ]
        ]
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "row"
            },
            22
          ],
          [
            {
              "$edn": "kw",
              "name": "claim"
            },
            "typed-map-get / map lookup (previously UNRESOLVED)"
          ],
          [
            {
              "$edn": "kw",
              "name": "probes"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g22a-typed-map-get-i64.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "value type is outside the safe profile"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g22b-typed-map-get-string.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
                      }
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "refused"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      "value type is outside the safe profile"
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g22c-typed-map-get-arity.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g22d-typed-map-get-string.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                },
                {
                  "$edn": "map",
                  "entries": [
                    [
                      {
                        "$edn": "kw",
                        "name": "file"
                      },
                      "q9-probes/g18b-keyword-projection-kotoba.kotoba"
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "spelling"
                      },
                      {
                        "$edn": "kw",
                        "name": "kotoba"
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
                        "name": "verdict"
                      },
                      {
                        "$edn": "kw",
                        "name": "pass"
                      }
                    ],
                    [
                      {
                        "$edn": "kw",
                        "name": "message"
                      },
                      ""
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "classification"
            },
            {
              "$edn": "kw",
              "name": "passes"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "note"
            },
            "RESOLVED, and the earlier spelling was the error. frontend.cljc desugars typed-map-get as (type value key) -- type FIRST, three arguments, no default -- so the (map key default) spelling put the MAP in the type slot and answered `value type is outside the safe profile`. With the real arity it passes for :i64 and :string values alike; it answers an option, so option-value-of supplies the default. Plain `get` over the legacy map literal also passes."
          ]
        ]
      }
    ]
  }
] as const;
