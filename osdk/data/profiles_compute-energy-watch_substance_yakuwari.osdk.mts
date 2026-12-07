// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: profiles/compute-energy-watch/substance/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "profiles/compute-energy-watch/substance/yakuwari.edn",
  "sourceSha256": "364395acf111c0d1ee7088587e4ac28cb093ff5ee74fb56802e227c46d3cbde0",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SubstanceYakuwariRecord",
  "SubstanceYakuwariYakuwariCapabilitiesItem",
  "SubstanceYakuwariYakuwariRunnersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 8
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 8
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 3
  },
  {
    "ednKey": ":runner",
    "keyKind": "keyword",
    "localName": "runner",
    "osdkProperty": "runner",
    "occurrences": 1
  },
  {
    "ednKey": ":weight",
    "keyKind": "keyword",
    "localName": "weight",
    "osdkProperty": "weight",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/capabilities",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "capabilities",
    "osdkProperty": "yakuwariCapabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/runners",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "runners",
    "osdkProperty": "yakuwariRunners",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SubstanceYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#root",
      "yakuwariCapabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\"},{\":capability\":\":write_digest\",\":decision\":\":autonomous\",\":note\":\"local workspace only; every figure carries source URL, retrieval date, unit and period\"},{\":capability\":\":fetch_public_source\",\":decision\":\":approval-required\",\":note\":\"per-operation approval naming the service, endpoint and data categories; only sources marked verified in docs/design.md\"},{\":capability\":\":send_external\",\":decision\":\":blocked\"},{\":capability\":\":trade_or_transfer\",\":decision\":\":blocked\"},{\":capability\":\":give_investment_advice\",\":decision\":\":blocked\"},{\":capability\":\":use_remote_inference\",\":decision\":\":blocked\",\":note\":\"inference stays on the murakumo rail; no remote fallback\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":hermes\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": ""
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":write_digest",
      "decision": ":autonomous",
      "note": "local workspace only; every figure carries source URL, retrieval date, unit and period"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":fetch_public_source",
      "decision": ":approval-required",
      "note": "per-operation approval naming the service, endpoint and data categories; only sources marked verified in docs/design.md"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":send_external",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":trade_or_transfer",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":give_investment_advice",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":use_remote_inference",
      "decision": ":blocked",
      "note": "inference stays on the murakumo rail; no remote fallback"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariRunnersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/compute-energy-watch/substance/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":hermes",
      "weight": 1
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
          "ns": "yakuwari",
          "name": "capabilities"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "read_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "write_digest"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "local workspace only; every figure carries source URL, retrieval date, unit and period"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "fetch_public_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "approval-required"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "per-operation approval naming the service, endpoint and data categories; only sources marked verified in docs/design.md"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "send_external"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "trade_or_transfer"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "give_investment_advice"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "use_remote_inference"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "inference stays on the murakumo rail; no remote fallback"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "enable_cron"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
          "name": "runners"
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
                    "name": "runner"
                  },
                  {
                    "$edn": "kw",
                    "name": "hermes"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "weight"
                  },
                  1
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
