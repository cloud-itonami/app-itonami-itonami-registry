// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-ads-b-aviation/migration-record.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-ads-b-aviation/migration-record.edn",
  "sourceSha256": "18e042465544d9f9d2ebf3bb79603a8d3f24c8fee1e27c2f9b9d4a2c498acbd8",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAdsBaviationMigrationRecordRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": "0",
    "keyKind": "other",
    "localName": "0",
    "osdkProperty": "prop0",
    "occurrences": 1
  },
  {
    "ednKey": "1",
    "keyKind": "other",
    "localName": "1",
    "osdkProperty": "prop1",
    "occurrences": 1
  },
  {
    "ednKey": "2",
    "keyKind": "other",
    "localName": "2",
    "osdkProperty": "prop2",
    "occurrences": 1
  },
  {
    "ednKey": "3",
    "keyKind": "other",
    "localName": "3",
    "osdkProperty": "prop3",
    "occurrences": 1
  },
  {
    "ednKey": "4",
    "keyKind": "other",
    "localName": "4",
    "osdkProperty": "prop4",
    "occurrences": 1
  },
  {
    "ednKey": "5",
    "keyKind": "other",
    "localName": "5",
    "osdkProperty": "prop5",
    "occurrences": 1
  },
  {
    "ednKey": ":added",
    "keyKind": "keyword",
    "localName": "added",
    "osdkProperty": "added",
    "occurrences": 1
  },
  {
    "ednKey": ":agrees",
    "keyKind": "keyword",
    "localName": "agrees",
    "osdkProperty": "agrees",
    "occurrences": 1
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
    "ednKey": ":artifact",
    "keyKind": "keyword",
    "localName": "artifact",
    "osdkProperty": "artifact",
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
    "ednKey": ":as-int-trailing-garbage",
    "keyKind": "keyword",
    "localName": "as-int-trailing-garbage",
    "osdkProperty": "asIntTrailingGarbage",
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
    "ednKey": ":cleared-by",
    "keyKind": "keyword",
    "localName": "cleared-by",
    "osdkProperty": "clearedBy",
    "occurrences": 1
  },
  {
    "ednKey": ":collides",
    "keyKind": "keyword",
    "localName": "collides",
    "osdkProperty": "collides",
    "occurrences": 1
  },
  {
    "ednKey": ":command",
    "keyKind": "keyword",
    "localName": "command",
    "osdkProperty": "command",
    "occurrences": 1
  },
  {
    "ednKey": ":detail",
    "keyKind": "keyword",
    "localName": "detail",
    "osdkProperty": "detail",
    "occurrences": 1
  },
  {
    "ednKey": ":disagrees",
    "keyKind": "keyword",
    "localName": "disagrees",
    "osdkProperty": "disagrees",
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
    "ednKey": ":entity-table",
    "keyKind": "keyword",
    "localName": "entity-table",
    "osdkProperty": "entityTable",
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
    "ednKey": ":expand-fold",
    "keyKind": "keyword",
    "localName": "expand-fold",
    "osdkProperty": "expandFold",
    "occurrences": 1
  },
  {
    "ednKey": ":generated-not-hand-ported",
    "keyKind": "keyword",
    "localName": "generated-not-hand-ported",
    "osdkProperty": "generatedNotHandPorted",
    "occurrences": 1
  },
  {
    "ednKey": ":harness",
    "keyKind": "keyword",
    "localName": "harness",
    "osdkProperty": "harness",
    "occurrences": 2
  },
  {
    "ednKey": ":harness-relevelled-2026-09-11",
    "keyKind": "keyword",
    "localName": "harness-relevelled-2026-09-11",
    "osdkProperty": "harnessRelevelled20260911",
    "occurrences": 1
  },
  {
    "ednKey": ":harness-unchanged",
    "keyKind": "keyword",
    "localName": "harness-unchanged",
    "osdkProperty": "harnessUnchanged",
    "occurrences": 1
  },
  {
    "ednKey": ":how-much-each-layer-carries",
    "keyKind": "keyword",
    "localName": "how-much-each-layer-carries",
    "osdkProperty": "howMuchEachLayerCarries",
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
    "ednKey": ":invisible-to",
    "keyKind": "keyword",
    "localName": "invisible-to",
    "osdkProperty": "invisibleTo",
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
    "ednKey": ":main",
    "keyKind": "keyword",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": ":meaning",
    "keyKind": "keyword",
    "localName": "meaning",
    "osdkProperty": "meaning",
    "occurrences": 1
  },
  {
    "ednKey": ":measured",
    "keyKind": "keyword",
    "localName": "measured",
    "osdkProperty": "measured",
    "occurrences": 2
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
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
    "ednKey": ":not-covered",
    "keyKind": "keyword",
    "localName": "not-covered",
    "osdkProperty": "notCovered",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle-expand",
    "keyKind": "keyword",
    "localName": "oracle-expand",
    "osdkProperty": "oracleExpand",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle-under-nbb",
    "keyKind": "keyword",
    "localName": "oracle-under-nbb",
    "osdkProperty": "oracleUnderNbb",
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
    "ednKey": ":reading",
    "keyKind": "keyword",
    "localName": "reading",
    "osdkProperty": "reading",
    "occurrences": 2
  },
  {
    "ednKey": ":record-author",
    "keyKind": "keyword",
    "localName": "record-author",
    "osdkProperty": "recordAuthor",
    "occurrences": 1
  },
  {
    "ednKey": ":ref-count",
    "keyKind": "keyword",
    "localName": "ref-count",
    "osdkProperty": "refCount",
    "occurrences": 1
  },
  {
    "ednKey": ":refs",
    "keyKind": "keyword",
    "localName": "refs",
    "osdkProperty": "refs",
    "occurrences": 1
  },
  {
    "ednKey": ":regenerated-2026-09-11",
    "keyKind": "keyword",
    "localName": "regenerated-2026-09-11",
    "osdkProperty": "regenerated20260911",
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
    "ednKey": ":reserved-name-collision",
    "keyKind": "keyword",
    "localName": "reserved-name-collision",
    "osdkProperty": "reservedNameCollision",
    "occurrences": 1
  },
  {
    "ednKey": ":route-count",
    "keyKind": "keyword",
    "localName": "route-count",
    "osdkProperty": "routeCount",
    "occurrences": 1
  },
  {
    "ednKey": ":shape",
    "keyKind": "keyword",
    "localName": "shape",
    "osdkProperty": "shape",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 2
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 1
  },
  {
    "ednKey": ":value",
    "keyKind": "keyword",
    "localName": "value",
    "osdkProperty": "value",
    "occurrences": 1
  },
  {
    "ednKey": ":values",
    "keyKind": "keyword",
    "localName": "values",
    "osdkProperty": "values",
    "occurrences": 1
  },
  {
    "ednKey": ":verified",
    "keyKind": "keyword",
    "localName": "verified",
    "osdkProperty": "verified",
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
    "ednKey": ":why",
    "keyKind": "keyword",
    "localName": "why",
    "osdkProperty": "why",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAdsBaviationMigrationRecordRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-ads-b-aviation/migration-record.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-ads-b-aviation/migration-record.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-ads-b-aviation/migration-record.edn#root",
      "kotobaLangQ9MigrationRecordVersion": 1,
      "repository": "orgs/kotoba-lang/com-ads-b-aviation",
      "asOf": "2026-09-10",
      "wave": ":wave-1",
      "disposition": ":partial-and-running",
      "recordAuthor": "whole-component port, GENERATED by kotoba-lang scripts/gen-whole-component.cljs",
      "generatedNotHandPorted": "Every entity name, plural, id prefix, field list, required list, coercion\n  pair and ref pair is derived from src/ads_b_aviation/main.cljk's own entity-specs\n  table. The generator exists because the third port in this cohort was hand\n  written and carried the previous repository's ref field name into the expand\n  oracle, where it would have folded over nothing and gone green.",
      "reservedNameCollision": "{\":collides\":true,\":name\":\"query\",\":cleared-by\":\":rename-in-the-migrated-component\",\":detail\":\"main.cljc declares a public `query`, reserved as a head 2026-09-06. The migrated component names it store-query; the .cljc is unchanged.\"}",
      "shape": "{\":refs\":\"refs=Position objectId:Object\",\":ref-count\":1,\":expand-fold\":\":exercised\"}",
      "builds": "{\":amu-check\":{\":status\":\":ok\",\":exit\":0},\":amu-compile-native\":{\":status\":\":ok\",\":exit\":0,\":target\":\":aarch64-macos\"}}",
      "executed": "{\":harness\":\"cc -O2 amu/tools/kexe_loader.c, then KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]\",\":main\":{\":value\":30,\":meaning\":\"route-count: five routes per entity\"},\":oracle-expand\":{\":values\":{\"0\":399427153,\"1\":354468715,\"2\":184350733,\"3\":354468715,\"4\":399427153,\"5\":354468715},\":reading\":\"Selectors 1, 3 and 5 must collapse to one value -- not-a-ref,\\n    empty-refs, and no expansion at all -- and they do. That floor is what makes\\n    the rest mean anything: selector 0 expands a ref and differs, selector 2\\n    points at a row the store does not hold and lands on the null arm. Selector\\n    4 asks for ALL refs; it equals selector 0 here because the ref entity\\n    carries exactly one, and differs where one carries two (com-abb-robotics).\"}}",
      "notClaimed": "[\"No consumer cutover. main.cljc remains the oracle.\",\"No value-by-value parity against the CLJC oracle.\",\"wasm32 was not built; only aarch64-macos was compiled and executed.\"]",
      "parity": "{\":harness\":\"q9-oracle.cljk, GENERATED by kotoba-lang scripts/gen-parity-harness.cljs\",\":command\":\"kbb --backend sci --classpath src:<kotoba-lang/text>/src q9-oracle.cljk\",\":measured\":\"2026-09-11, against the component compiled to aarch64-macos (237236 bytes) and executed through tools/kexe_loader.c\",\":agrees\":{\":route-count\":\"30 on both sides\",\":as-bool\":\"9 of 9\",\":page-limit\":\"8 of 8\"},\":how-much-each-layer-carries\":\"Not equally. route-count VARIES across the cohort (25 here or there, 30\\n   elsewhere), so its agreement is evidence. page-limit cannot vary: every one\\n   of the twenty pilots declares default-limit 20 and max-limit 100, so 8 of 8\\n   is uniform by construction and is the weakest row here. as-int is the only\\n   row that ever differs.\",\":disagrees\":{\":as-int-trailing-garbage\":{\":input\":\"12abc\",\":artifact\":0,\":oracle-under-nbb\":12,\":reading\":\"The cohort-wide reader-conditional divergence recorded in kotoba-lang/lang/q9-wave1-tranche-1.edn. Not a defect in this port: the oracle's own :clj and :cljs branches disagree and the component matches :clj.\"}},\":not-covered\":\"The store, filter, pagination, handler and expand layers, which need fixtures\\n   shaped to this repository's own entities.\"}",
      "regenerated20260911": "{\":why\":\"This component predated three generator fixes and carried the pre-fix\\n   cred-row: its ref field was emitted TWICE -- a duplicate JSON key -- next to\\n   a `quantity` field this repository does not declare. Eleven of the twenty\\n   pilots carried it.\",\":invisible-to\":\"Everything that was checking. `amu check` returns :ok true because the object\\n   is built with jkv calls and the compiler has no schema for it, and NO layer\\n   of the parity harness reads cred-row -- route count, as-int, as-bool,\\n   page-limit and the entity table all derive from entity-specs or a fixed\\n   string table.\",\":verified\":\"amu check :ok true, compiled to aarch64-macos, executed through\\n   tools/kexe_loader.c, and every harness layer compared again afterwards.\",\":harness-unchanged\":\"Exactly one row differs, and it is the as-int \\\"12abc\\\" control. That was the\\n   expectation set BEFORE running it: the regeneration rewrites cred-row and\\n   must move no harness layer, because no layer reads cred-row. A regeneration\\n   that had moved one would have meant something else changed too.\"}",
      "harnessRelevelled20260911": "{\":added\":\"the entity-table layer\",\":why\":\"This harness was generated before that layer existed and compared only the\\n   route count, as-int, as-bool and page-limit. Of those, page-limit CANNOT vary\\n   across this cohort -- every pilot declares default-limit 20 and max-limit 100\\n   -- so the harness carried one row of per-repository signal and three that\\n   could not distinguish this repository from any other.\",\":measured\":{\":entity-table\":\"6 of 6 agreeing, against the component compiled to aarch64-macos and executed\"},\":note\":\"The row count follows the entity table on both sides: 6 entities here.\"}"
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
        "orgs/kotoba-lang/com-ads-b-aviation"
      ],
      [
        {
          "$edn": "kw",
          "name": "as-of"
        },
        "2026-09-10"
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
        "whole-component port, GENERATED by kotoba-lang scripts/gen-whole-component.cljs"
      ],
      [
        {
          "$edn": "kw",
          "name": "generated-not-hand-ported"
        },
        "Every entity name, plural, id prefix, field list, required list, coercion\n  pair and ref pair is derived from src/ads_b_aviation/main.cljk's own entity-specs\n  table. The generator exists because the third port in this cohort was hand\n  written and carried the previous repository's ref field name into the expand\n  oracle, where it would have folded over nothing and gone green."
      ],
      [
        {
          "$edn": "kw",
          "name": "reserved-name-collision"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "collides"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "name"
              },
              "query"
            ],
            [
              {
                "$edn": "kw",
                "name": "cleared-by"
              },
              {
                "$edn": "kw",
                "name": "rename-in-the-migrated-component"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "detail"
              },
              "main.cljc declares a public `query`, reserved as a head 2026-09-06. The migrated component names it store-query; the .cljc is unchanged."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "shape"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "refs"
              },
              "refs=Position objectId:Object"
            ],
            [
              {
                "$edn": "kw",
                "name": "ref-count"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "name": "expand-fold"
              },
              {
                "$edn": "kw",
                "name": "exercised"
              }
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
                      "name": "aarch64-macos"
                    }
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
                "name": "harness"
              },
              "cc -O2 amu/tools/kexe_loader.c, then KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]"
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
                      "name": "value"
                    },
                    30
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "meaning"
                    },
                    "route-count: five routes per entity"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "oracle-expand"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "values"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          0,
                          399427153
                        ],
                        [
                          1,
                          354468715
                        ],
                        [
                          2,
                          184350733
                        ],
                        [
                          3,
                          354468715
                        ],
                        [
                          4,
                          399427153
                        ],
                        [
                          5,
                          354468715
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reading"
                    },
                    "Selectors 1, 3 and 5 must collapse to one value -- not-a-ref,\n    empty-refs, and no expansion at all -- and they do. That floor is what makes\n    the rest mean anything: selector 0 expands a ref and differs, selector 2\n    points at a row the store does not hold and lands on the null arm. Selector\n    4 asks for ALL refs; it equals selector 0 here because the ref entity\n    carries exactly one, and differs where one carries two (com-abb-robotics)."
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
          "name": "not-claimed"
        },
        {
          "$edn": "vec",
          "items": [
            "No consumer cutover. main.cljc remains the oracle.",
            "No value-by-value parity against the CLJC oracle.",
            "wasm32 was not built; only aarch64-macos was compiled and executed."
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
              "q9-oracle.cljk, GENERATED by kotoba-lang scripts/gen-parity-harness.cljs"
            ],
            [
              {
                "$edn": "kw",
                "name": "command"
              },
              "kbb --backend sci --classpath src:<kotoba-lang/text>/src q9-oracle.cljk"
            ],
            [
              {
                "$edn": "kw",
                "name": "measured"
              },
              "2026-09-11, against the component compiled to aarch64-macos (237236 bytes) and executed through tools/kexe_loader.c"
            ],
            [
              {
                "$edn": "kw",
                "name": "agrees"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "route-count"
                    },
                    "30 on both sides"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "as-bool"
                    },
                    "9 of 9"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "page-limit"
                    },
                    "8 of 8"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "how-much-each-layer-carries"
              },
              "Not equally. route-count VARIES across the cohort (25 here or there, 30\n   elsewhere), so its agreement is evidence. page-limit cannot vary: every one\n   of the twenty pilots declares default-limit 20 and max-limit 100, so 8 of 8\n   is uniform by construction and is the weakest row here. as-int is the only\n   row that ever differs."
            ],
            [
              {
                "$edn": "kw",
                "name": "disagrees"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "as-int-trailing-garbage"
                    },
                    {
                      "$edn": "map",
                      "entries": [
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
                            "name": "artifact"
                          },
                          0
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle-under-nbb"
                          },
                          12
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "reading"
                          },
                          "The cohort-wide reader-conditional divergence recorded in kotoba-lang/lang/q9-wave1-tranche-1.edn. Not a defect in this port: the oracle's own :clj and :cljs branches disagree and the component matches :clj."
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
                "name": "not-covered"
              },
              "The store, filter, pagination, handler and expand layers, which need fixtures\n   shaped to this repository's own entities."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "regenerated-2026-09-11"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "why"
              },
              "This component predated three generator fixes and carried the pre-fix\n   cred-row: its ref field was emitted TWICE -- a duplicate JSON key -- next to\n   a `quantity` field this repository does not declare. Eleven of the twenty\n   pilots carried it."
            ],
            [
              {
                "$edn": "kw",
                "name": "invisible-to"
              },
              "Everything that was checking. `amu check` returns :ok true because the object\n   is built with jkv calls and the compiler has no schema for it, and NO layer\n   of the parity harness reads cred-row -- route count, as-int, as-bool,\n   page-limit and the entity table all derive from entity-specs or a fixed\n   string table."
            ],
            [
              {
                "$edn": "kw",
                "name": "verified"
              },
              "amu check :ok true, compiled to aarch64-macos, executed through\n   tools/kexe_loader.c, and every harness layer compared again afterwards."
            ],
            [
              {
                "$edn": "kw",
                "name": "harness-unchanged"
              },
              "Exactly one row differs, and it is the as-int \"12abc\" control. That was the\n   expectation set BEFORE running it: the regeneration rewrites cred-row and\n   must move no harness layer, because no layer reads cred-row. A regeneration\n   that had moved one would have meant something else changed too."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "harness-relevelled-2026-09-11"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "added"
              },
              "the entity-table layer"
            ],
            [
              {
                "$edn": "kw",
                "name": "why"
              },
              "This harness was generated before that layer existed and compared only the\n   route count, as-int, as-bool and page-limit. Of those, page-limit CANNOT vary\n   across this cohort -- every pilot declares default-limit 20 and max-limit 100\n   -- so the harness carried one row of per-repository signal and three that\n   could not distinguish this repository from any other."
            ],
            [
              {
                "$edn": "kw",
                "name": "measured"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "entity-table"
                    },
                    "6 of 6 agreeing, against the component compiled to aarch64-macos and executed"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "The row count follows the entity table on both sides: 6 entities here."
            ]
          ]
        }
      ]
    ]
  }
] as const;
