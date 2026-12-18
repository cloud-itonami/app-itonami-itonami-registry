// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-amadeus-airlines/kotoba-qualification.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-amadeus-airlines/kotoba-qualification.edn",
  "sourceSha256": "7e0c1df12881a4a01ca88bbe6bbaed8242882f2392a05247028c2cb9bd576bb3",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAmadeusAirlinesKotobaQualificationRecord"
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
    "occurrences": 1
  },
  {
    "ednKey": ":function",
    "keyKind": "keyword",
    "localName": "function",
    "osdkProperty": "function",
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
    "ednKey": ":namespace",
    "keyKind": "keyword",
    "localName": "namespace",
    "osdkProperty": "namespace",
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
    "ednKey": ":oracle-retained",
    "keyKind": "keyword",
    "localName": "oracle-retained",
    "osdkProperty": "oracleRetained",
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
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAmadeusAirlinesKotobaQualificationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-amadeus-airlines/kotoba-qualification.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-amadeus-airlines/kotoba-qualification.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-amadeus-airlines/kotoba-qualification.edn#root",
      "kotobaQ9PilotVersion": 1,
      "source": "src/amadeus_airlines/page_limit.kotoba",
      "oracle": "{\":namespace\":\"amadeus_airlines.main\",\":function\":\"page-limit\",\":cases\":[-1,0,1,20,250],\":expected\":[20,20,1,20,100]}",
      "effects": "[]",
      "capabilities": "[]",
      "hostBoundary": "{\":retained-cljc\":[\"src/amadeus_airlines/main.cljk\"],\":owns\":[\":clock\",\":uuid\",\":mutable-crud-state\",\":exceptions\",\":maps\",\":strings\",\":floating-point\"]}",
      "rollback": "{\":oracle-retained\":true,\":consumer-cutover\":false,\":action\":\":remove-pilot-source-and-continue-using-cljc-oracle\"}"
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
          "name": "source"
        },
        "src/amadeus_airlines/page_limit.kotoba"
      ],
      [
        {
          "$edn": "kw",
          "name": "oracle"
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
                "name": "amadeus_airlines.main"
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
                  "src/amadeus_airlines/main.cljk"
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
                "name": "consumer-cutover"
              },
              false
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
