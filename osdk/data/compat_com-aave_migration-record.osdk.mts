// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-aave/migration-record.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-aave/migration-record.edn",
  "sourceSha256": "a90dfc2b15753836be43ee5bbfc79b5c81da1a3eeb98317eb2f78cb8b397ab72",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAaveMigrationRecordRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":amu-check-aarch64",
    "keyKind": "keyword",
    "localName": "amu-check-aarch64",
    "osdkProperty": "amuCheckAarch64",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-check-wasm32",
    "keyKind": "keyword",
    "localName": "amu-check-wasm32",
    "osdkProperty": "amuCheckWasm32",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-compile-aarch64",
    "keyKind": "keyword",
    "localName": "amu-compile-aarch64",
    "osdkProperty": "amuCompileAarch64",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-compile-wasm32",
    "keyKind": "keyword",
    "localName": "amu-compile-wasm32",
    "osdkProperty": "amuCompileWasm32",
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
    "occurrences": 2
  },
  {
    "ednKey": ":capabilities",
    "keyKind": "keyword",
    "localName": "capabilities",
    "osdkProperty": "capabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":capability-control",
    "keyKind": "keyword",
    "localName": "capability-control",
    "osdkProperty": "capabilityControl",
    "occurrences": 1
  },
  {
    "ednKey": ":carried",
    "keyKind": "keyword",
    "localName": "carried",
    "osdkProperty": "carried",
    "occurrences": 1
  },
  {
    "ednKey": ":clamp-limit",
    "keyKind": "keyword",
    "localName": "clamp-limit",
    "osdkProperty": "clampLimit",
    "occurrences": 1
  },
  {
    "ednKey": ":component",
    "keyKind": "keyword",
    "localName": "component",
    "osdkProperty": "component",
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
    "occurrences": 4
  },
  {
    "ednKey": ":harness",
    "keyKind": "keyword",
    "localName": "harness",
    "osdkProperty": "harness",
    "occurrences": 2
  },
  {
    "ednKey": ":has-more-kernel?",
    "keyKind": "keyword",
    "localName": "has-more-kernel?",
    "osdkProperty": "hasMoreKernel",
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
    "ednKey": ":measured",
    "keyKind": "keyword",
    "localName": "measured",
    "osdkProperty": "measured",
    "occurrences": 1
  },
  {
    "ednKey": ":not-claimed",
    "keyKind": "keyword",
    "localName": "not-claimed",
    "osdkProperty": "notClaimed",
    "occurrences": 1
  },
  {
    "ednKey": ":origin",
    "keyKind": "keyword",
    "localName": "origin",
    "osdkProperty": "origin",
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
    "ednKey": ":parity",
    "keyKind": "keyword",
    "localName": "parity",
    "osdkProperty": "parity",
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
    "ednKey": ":policy-less-control",
    "keyKind": "keyword",
    "localName": "policy-less-control",
    "osdkProperty": "policyLessControl",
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
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 5
  },
  {
    "ednKey": ":supersedes",
    "keyKind": "keyword",
    "localName": "supersedes",
    "osdkProperty": "supersedes",
    "occurrences": 1
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 2
  },
  {
    "ednKey": ":wave",
    "keyKind": "keyword",
    "localName": "wave",
    "osdkProperty": "wave",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAaveMigrationRecordRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aave/migration-record.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-aave/migration-record.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-aave/migration-record.edn#root",
      "kotobaLangQ9MigrationRecordVersion": 1,
      "repository": "orgs/kotoba-lang/com-aave",
      "asOf": "2026-09-24",
      "wave": ":wave-1",
      "disposition": ":whole-component-gates-green",
      "recordAuthor": "jvm-dep-migrator tick85: the gate measurements below are fresh (2026-09-24,\n  amu 10202b13 frozen worktree /private/tmp/jvm-tick81/work). The component\n  source and its execution/parity evidence pre-date this tick and are cited,\n  not re-measured, where they are not re-run.",
      "component": "{\":source\":\"src/aave/whole_component.kotoba\",\":origin\":\"Committed 2026-09-09 (com-aave 32c5d5f 'q9: the whole component, and it\\n   runs'), generated from aave.main's own entity-specs table by the wave-1\\n   generator (scripts/gen-whole-component.cljs in kotoba-lang), the same\\n   provenance as com-8th-wall's record. 172 defn, ns aave.whole-component,\\n   rows crossing as JSON text because the aarch64 backend refuses :document\\n   at compile (q9-probes/p17-native-carrier.kotoba).\",\":capabilities\":\"#{:clock/now :entropy/draw}\",\":policy\":\"policy.edn = {:allow #{[:cap/call 7] [:cap/call 23]}}\"}",
      "builds": "{\":amu-check-wasm32\":{\":status\":\":ok\",\":exit\":0},\":amu-compile-wasm32\":{\":status\":\":ok\",\":exit\":0,\":target\":\":wasm32-kotoba-v1\",\":bytes\":22063},\":amu-check-aarch64\":{\":status\":\":ok\",\":exit\":0},\":amu-compile-aarch64\":{\":status\":\":ok\",\":exit\":0,\":target\":\":aarch64-macos-kotoba-v1\",\":bytes\":227072},\":policy-less-control\":\"check --jvm-free WITHOUT policy.rc=65 :kotoba/admission-denied 'capability\\n   policy denies required effects' — deny-by-default admission, not a language\\n   gap (tick83 established the same pair on com-aadhaar).\"}",
      "executed": "{\":measured\":\"2026-09-09 (q9-findings.edn :executed), not re-run this tick\",\":harness\":\"amu extract-native + cc -O2 tools/kexe_loader.c, KEXE_FUEL=100000000, aarch64 7,23\",\":carried\":{\":page-limit\":\"8/8 native==oracle (-5,0,1,20,99,100,101,250)\",\":clamp-limit\":\"3/3\",\":has-more-kernel?\":\"3/3\",\":capability-control\":\"grant withdrawn -> SIGTRAP exit 120 in both directions\"}}",
      "parity": "{\":harness\":\"q9-oracle.cljk (2026-09-09; the aave.main oracle runs under nbb, retained)\",\":status\":\"carried from q9-findings, not re-run this tick\"}",
      "notClaimed": "[\"No execution measured this tick: the aarch64/wasm32 artifacts were compiled\\n  and the gates re-measured; the 2026-09-09 execution and parity numbers are\\n  cited, not re-run.\",\"No consumer cutover. main.cljk remains the oracle.\",\"as-float: public function of aave.main, NOT migrated — :f64 passes amu\\n  check but the aarch64 backend refuses it (q9-probes/p12-f64.kotoba, native\\n  exit 70). Per ADR-q9 this marks the surface, not a shrunk component.\",\"wasm32 artifact not executed (plain wasmtime lacks the\\n  kotoba:typed::literal import; tick83).\"]",
      "supersedes": "migration-evidence-gates-20260906.txt (page_limit/paginate slice only)"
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
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "repository"
        },
        "orgs/kotoba-lang/com-aave"
      ],
      [
        {
          "$edn": "kw",
          "name": "as-of"
        },
        "2026-09-24"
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
          "name": "whole-component-gates-green"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "record-author"
        },
        "jvm-dep-migrator tick85: the gate measurements below are fresh (2026-09-24,\n  amu 10202b13 frozen worktree /private/tmp/jvm-tick81/work). The component\n  source and its execution/parity evidence pre-date this tick and are cited,\n  not re-measured, where they are not re-run."
      ],
      [
        {
          "$edn": "kw",
          "name": "component"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "source"
              },
              "src/aave/whole_component.kotoba"
            ],
            [
              {
                "$edn": "kw",
                "name": "origin"
              },
              "Committed 2026-09-09 (com-aave 32c5d5f 'q9: the whole component, and it\n   runs'), generated from aave.main's own entity-specs table by the wave-1\n   generator (scripts/gen-whole-component.cljs in kotoba-lang), the same\n   provenance as com-8th-wall's record. 172 defn, ns aave.whole-component,\n   rows crossing as JSON text because the aarch64 backend refuses :document\n   at compile (q9-probes/p17-native-carrier.kotoba)."
            ],
            [
              {
                "$edn": "kw",
                "name": "capabilities"
              },
              "#{:clock/now :entropy/draw}"
            ],
            [
              {
                "$edn": "kw",
                "name": "policy"
              },
              "policy.edn = {:allow #{[:cap/call 7] [:cap/call 23]}}"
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
                "name": "amu-check-wasm32"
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
                "name": "amu-compile-wasm32"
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
                      "name": "target"
                    },
                    {
                      "$edn": "kw",
                      "name": "wasm32-kotoba-v1"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "bytes"
                    },
                    22063
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "amu-check-aarch64"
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
                "name": "amu-compile-aarch64"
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
                      "name": "target"
                    },
                    {
                      "$edn": "kw",
                      "name": "aarch64-macos-kotoba-v1"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "bytes"
                    },
                    227072
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "policy-less-control"
              },
              "check --jvm-free WITHOUT policy.rc=65 :kotoba/admission-denied 'capability\n   policy denies required effects' — deny-by-default admission, not a language\n   gap (tick83 established the same pair on com-aadhaar)."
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
                "name": "measured"
              },
              "2026-09-09 (q9-findings.edn :executed), not re-run this tick"
            ],
            [
              {
                "$edn": "kw",
                "name": "harness"
              },
              "amu extract-native + cc -O2 tools/kexe_loader.c, KEXE_FUEL=100000000, aarch64 7,23"
            ],
            [
              {
                "$edn": "kw",
                "name": "carried"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "page-limit"
                    },
                    "8/8 native==oracle (-5,0,1,20,99,100,101,250)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "clamp-limit"
                    },
                    "3/3"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "has-more-kernel?"
                    },
                    "3/3"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "capability-control"
                    },
                    "grant withdrawn -> SIGTRAP exit 120 in both directions"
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
          "name": "parity"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "harness"
              },
              "q9-oracle.cljk (2026-09-09; the aave.main oracle runs under nbb, retained)"
            ],
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              "carried from q9-findings, not re-run this tick"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "not-claimed"
        },
        {
          "$edn": "vec",
          "items": [
            "No execution measured this tick: the aarch64/wasm32 artifacts were compiled\n  and the gates re-measured; the 2026-09-09 execution and parity numbers are\n  cited, not re-run.",
            "No consumer cutover. main.cljk remains the oracle.",
            "as-float: public function of aave.main, NOT migrated — :f64 passes amu\n  check but the aarch64 backend refuses it (q9-probes/p12-f64.kotoba, native\n  exit 70). Per ADR-q9 this marks the surface, not a shrunk component.",
            "wasm32 artifact not executed (plain wasmtime lacks the\n  kotoba:typed::literal import; tick83)."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "supersedes"
        },
        "migration-evidence-gates-20260906.txt (page_limit/paginate slice only)"
      ]
    ]
  }
] as const;
