// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-airbus-analytx/kotoba-qualification.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-airbus-analytx/kotoba-qualification.edn",
  "sourceSha256": "75a7d72f9c5497510c647ffb5e75abc59bcb5d92e547623d062942a78747ec5c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAirbusAnalytxKotobaQualificationRecord",
  "ComAirbusAnalytxKotobaQualificationOraclesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":action",
    "keyKind": "keyword",
    "localName": "action",
    "osdkProperty": "action",
    "occurrences": 1
  },
  {
    "ednKey": ":capabilities",
    "keyKind": "keyword",
    "localName": "capabilities",
    "osdkProperty": "capabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":cases",
    "keyKind": "keyword",
    "localName": "cases",
    "osdkProperty": "cases",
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
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 1
  },
  {
    "ednKey": ":expected",
    "keyKind": "keyword",
    "localName": "expected",
    "osdkProperty": "expected",
    "occurrences": 2
  },
  {
    "ednKey": ":function",
    "keyKind": "keyword",
    "localName": "function",
    "osdkProperty": "function",
    "occurrences": 1
  },
  {
    "ednKey": ":functions",
    "keyKind": "keyword",
    "localName": "functions",
    "osdkProperty": "functions",
    "occurrences": 1
  },
  {
    "ednKey": ":host-boundary",
    "keyKind": "keyword",
    "localName": "host-boundary",
    "osdkProperty": "hostBoundary",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.q9.pilot/version",
    "keyKind": "keyword",
    "namespace": "kotoba.q9.pilot",
    "localName": "version",
    "osdkProperty": "kotobaQ9PilotVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":main-expression",
    "keyKind": "keyword",
    "localName": "main-expression",
    "osdkProperty": "mainExpression",
    "occurrences": 1
  },
  {
    "ednKey": ":namespace",
    "keyKind": "keyword",
    "localName": "namespace",
    "osdkProperty": "namespace",
    "occurrences": 2
  },
  {
    "ednKey": ":oracle-retained",
    "keyKind": "keyword",
    "localName": "oracle-retained",
    "osdkProperty": "oracleRetained",
    "occurrences": 1
  },
  {
    "ednKey": ":oracles",
    "keyKind": "keyword",
    "localName": "oracles",
    "osdkProperty": "oracles",
    "occurrences": 1
  },
  {
    "ednKey": ":owns",
    "keyKind": "keyword",
    "localName": "owns",
    "osdkProperty": "owns",
    "occurrences": 1
  },
  {
    "ednKey": ":retained-cljc",
    "keyKind": "keyword",
    "localName": "retained-cljc",
    "osdkProperty": "retainedCljc",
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
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 2
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAirbusAnalytxKotobaQualificationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn#root",
      "kotobaQ9PilotVersion": 1,
      "sources": "[\"src/airbus_analytx/page_limit.kotoba\",\"src/airbus_analytx/paginate.kotoba\"]",
      "oracles": "[{\":namespace\":\"airbus-analytx.main\",\":function\":\"page-limit\",\":source\":\"src/airbus_analytx/page_limit.kotoba\",\":cases\":[-1,0,1,20,250],\":expected\":[20,20,1,20,100]},{\":namespace\":\"airbus-analytx.main\",\":functions\":[\"as-int-kernel\",\"clamp-limit\",\"has-more-kernel?\"],\":source\":\"src/airbus_analytx/paginate.kotoba\",\":main-expression\":[\"has-more-kernel?\",101,[\"clamp-limit\",[\"as-int-kernel\",100]]],\":expected\":true}]",
      "effects": "[]",
      "capabilities": "[]",
      "consumerCutover": false,
      "hostBoundary": "{\":retained-cljc\":[\"src/airbus_analytx/main.cljk\"],\":owns\":[\":clock\",\":uuid\",\":mutable-crud-state\",\":exceptions\",\":maps\",\":strings\",\":floating-point\"]}",
      "rollback": "{\":oracle-retained\":true,\":action\":\":remove-pilot-source-and-continue-using-cljc-oracle\"}"
    }
  },
  {
    "objectApiName": "ComAirbusAnalytxKotobaQualificationOraclesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn#:oracles[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn#:oracles[0]",
      "namespace": "\"airbus-analytx.main\"",
      "function": "\"page-limit\"",
      "source": "src/airbus_analytx/page_limit.kotoba",
      "cases": "[-1,0,1,20,250]",
      "expected": "[20,20,1,20,100]",
      "functions": "",
      "mainExpression": ""
    }
  },
  {
    "objectApiName": "ComAirbusAnalytxKotobaQualificationOraclesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn#:oracles[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-airbus-analytx/kotoba-qualification.edn#:oracles[1]",
      "namespace": "\"airbus-analytx.main\"",
      "function": "",
      "source": "src/airbus_analytx/paginate.kotoba",
      "cases": "",
      "expected": "true",
      "functions": "[\"as-int-kernel\",\"clamp-limit\",\"has-more-kernel?\"]",
      "mainExpression": "[\"has-more-kernel?\",101,[\"clamp-limit\",[\"as-int-kernel\",100]]]"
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
          "ns": "kotoba.q9.pilot",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
        },
        {
          "$edn": "vec",
          "items": [
            "src/airbus_analytx/page_limit.kotoba",
            "src/airbus_analytx/paginate.kotoba"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "oracles"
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
                    "name": "namespace"
                  },
                  {
                    "$edn": "sym",
                    "name": "airbus-analytx.main"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "function"
                  },
                  {
                    "$edn": "sym",
                    "name": "page-limit"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  "src/airbus_analytx/page_limit.kotoba"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cases"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      -1,
                      0,
                      1,
                      20,
                      250
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "expected"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      20,
                      20,
                      1,
                      20,
                      100
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "namespace"
                  },
                  {
                    "$edn": "sym",
                    "name": "airbus-analytx.main"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "functions"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "as-int-kernel"
                      },
                      {
                        "$edn": "sym",
                        "name": "clamp-limit"
                      },
                      {
                        "$edn": "sym",
                        "name": "has-more-kernel?"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source"
                  },
                  "src/airbus_analytx/paginate.kotoba"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "main-expression"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "has-more-kernel?"
                      },
                      101,
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "clamp-limit"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "as-int-kernel"
                              },
                              100
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "expected"
                  },
                  true
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "effects"
        },
        {
          "$edn": "set",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "capabilities"
        },
        {
          "$edn": "set",
          "items": []
        }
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
          "name": "host-boundary"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "retained-cljc"
              },
              {
                "$edn": "vec",
                "items": [
                  "src/airbus_analytx/main.cljk"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "owns"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "clock"
                  },
                  {
                    "$edn": "kw",
                    "name": "uuid"
                  },
                  {
                    "$edn": "kw",
                    "name": "mutable-crud-state"
                  },
                  {
                    "$edn": "kw",
                    "name": "exceptions"
                  },
                  {
                    "$edn": "kw",
                    "name": "maps"
                  },
                  {
                    "$edn": "kw",
                    "name": "strings"
                  },
                  {
                    "$edn": "kw",
                    "name": "floating-point"
                  }
                ]
              }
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
                "name": "oracle-retained"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "action"
              },
              {
                "$edn": "kw",
                "name": "remove-pilot-source-and-continue-using-cljc-oracle"
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
