// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: profiles/global-infra-capacity/substance/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "profiles/global-infra-capacity/substance/yakuwari.edn",
  "sourceSha256": "d44f265509c078692ec481058f12e2753a627bcdb7735f250af008668c182686",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SubstanceYakuwariRecord2",
  "SubstanceYakuwariYakuwariRunnersItem2",
  "SubstanceYakuwariYakuwariCapabilitiesItem2"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 10
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 10
  },
  {
    "ednKey": ":desired",
    "keyKind": "keyword",
    "localName": "desired",
    "osdkProperty": "desired",
    "occurrences": 1
  },
  {
    "ednKey": ":max",
    "keyKind": "keyword",
    "localName": "max",
    "osdkProperty": "max",
    "occurrences": 1
  },
  {
    "ednKey": ":min",
    "keyKind": "keyword",
    "localName": "min",
    "osdkProperty": "min",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 10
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
    "ednKey": ":yakuwari/id",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "id",
    "osdkProperty": "yakuwariId",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/objective",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "objective",
    "osdkProperty": "yakuwariObjective",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/project",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "project",
    "osdkProperty": "yakuwariProject",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/runners",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "runners",
    "osdkProperty": "yakuwariRunners",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/scale",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "scale",
    "osdkProperty": "yakuwariScale",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SubstanceYakuwariRecord2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#root",
      "yakuwariId": ":global-infra-capacity",
      "yakuwariProject": "/Users/junkawasaki/.hermes/profiles/global-infra-capacity",
      "yakuwariObjective": "Measure and summarize world power, CPU, network, storage and GPU production, utilization, makers, history and outlook from public sources, and propose updates. Propose-only: nothing is published.",
      "yakuwariScale": "{\":min\":1,\":desired\":1,\":max\":1}",
      "yakuwariRunners": "[{\":runner\":\":claude\",\":weight\":1}]",
      "yakuwariCapabilities": "[{\":capability\":\":measure_public_data\",\":decision\":\":autonomous\",\":note\":\"read-only public HTTP via the profile evidence script only\"},{\":capability\":\":append_own_ledger\",\":decision\":\":autonomous\",\":note\":\"append-only ledger under this profile workspace\"},{\":capability\":\":research_public_web\",\":decision\":\":autonomous\",\":note\":\"read-only public research for outlook claims, recorded with source URL and date\"},{\":capability\":\":write_workspace_files\",\":decision\":\":autonomous\",\":note\":\"summary and claim files under this profile workspace only\"},{\":capability\":\":propose_source_additions\",\":decision\":\":approval-required\",\":note\":\"proposals go to workspace/proposals, owner decides\"},{\":capability\":\":publish\",\":decision\":\":blocked\",\":note\":\"no publishing anywhere\"},{\":capability\":\":external_write\",\":decision\":\":blocked\",\":note\":\"no posts, no mail, no external service writes\"},{\":capability\":\":git_write\",\":decision\":\":blocked\",\":note\":\"no commits, no pushes\"},{\":capability\":\":merge\",\":decision\":\":blocked\",\":note\":\"no merges\"},{\":capability\":\":approve\",\":decision\":\":blocked\",\":note\":\"no approvals\"}]"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariRunnersItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":claude",
      "weight": 1
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":measure_public_data",
      "decision": ":autonomous",
      "note": "read-only public HTTP via the profile evidence script only"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":append_own_ledger",
      "decision": ":autonomous",
      "note": "append-only ledger under this profile workspace"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":research_public_web",
      "decision": ":autonomous",
      "note": "read-only public research for outlook claims, recorded with source URL and date"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":write_workspace_files",
      "decision": ":autonomous",
      "note": "summary and claim files under this profile workspace only"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":propose_source_additions",
      "decision": ":approval-required",
      "note": "proposals go to workspace/proposals, owner decides"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": "no publishing anywhere"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":external_write",
      "decision": ":blocked",
      "note": "no posts, no mail, no external service writes"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":git_write",
      "decision": ":blocked",
      "note": "no commits, no pushes"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":merge",
      "decision": ":blocked",
      "note": "no merges"
    }
  },
  {
    "objectApiName": "SubstanceYakuwariYakuwariCapabilitiesItem2",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":approve",
      "decision": ":blocked",
      "note": "no approvals"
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
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "global-infra-capacity"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
          "name": "project"
        },
        "/Users/junkawasaki/.hermes/profiles/global-infra-capacity"
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
          "name": "objective"
        },
        "Measure and summarize world power, CPU, network, storage and GPU production, utilization, makers, history and outlook from public sources, and propose updates. Propose-only: nothing is published."
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
          "name": "scale"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "min"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "name": "desired"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "name": "max"
              },
              1
            ]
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
                    "name": "claude"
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
      ],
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
                    "name": "measure_public_data"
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
                  "read-only public HTTP via the profile evidence script only"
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
                    "name": "append_own_ledger"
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
                  "append-only ledger under this profile workspace"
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
                    "name": "research_public_web"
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
                  "read-only public research for outlook claims, recorded with source URL and date"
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
                    "name": "write_workspace_files"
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
                  "summary and claim files under this profile workspace only"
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
                    "name": "propose_source_additions"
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
                  "proposals go to workspace/proposals, owner decides"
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
                    "name": "publish"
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
                  "no publishing anywhere"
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
                    "name": "external_write"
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
                  "no posts, no mail, no external service writes"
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
                    "name": "git_write"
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
                  "no commits, no pushes"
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
                    "name": "merge"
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
                  "no merges"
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
                    "name": "approve"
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
                  "no approvals"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
