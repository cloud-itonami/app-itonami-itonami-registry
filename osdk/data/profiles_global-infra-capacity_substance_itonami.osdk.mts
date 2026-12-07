// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: profiles/global-infra-capacity/substance/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "profiles/global-infra-capacity/substance/itonami.edn",
  "sourceSha256": "969015ee988891f39fb7018cb53ff33355013c6906d4fb7ed8879cfe7f6fa01c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SubstanceItonamiRecord3",
  "SubstanceItonamiCapabilitiesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agent/kind",
    "keyKind": "keyword",
    "namespace": "agent",
    "localName": "kind",
    "osdkProperty": "agentKind",
    "occurrences": 1
  },
  {
    "ednKey": ":authorities",
    "keyKind": "keyword",
    "localName": "authorities",
    "osdkProperty": "authorities",
    "occurrences": 1
  },
  {
    "ednKey": ":authority",
    "keyKind": "keyword",
    "localName": "authority",
    "osdkProperty": "authority",
    "occurrences": 1
  },
  {
    "ednKey": ":bundle",
    "keyKind": "keyword",
    "localName": "bundle",
    "osdkProperty": "bundle",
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
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 10
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 1
  },
  {
    "ednKey": ":cron?",
    "keyKind": "keyword",
    "localName": "cron?",
    "osdkProperty": "cron",
    "occurrences": 1
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 10
  },
  {
    "ednKey": ":default-decision",
    "keyKind": "keyword",
    "localName": "default-decision",
    "osdkProperty": "defaultDecision",
    "occurrences": 1
  },
  {
    "ednKey": ":deny-hosts",
    "keyKind": "keyword",
    "localName": "deny-hosts",
    "osdkProperty": "denyHosts",
    "occurrences": 1
  },
  {
    "ednKey": ":engine",
    "keyKind": "keyword",
    "localName": "engine",
    "osdkProperty": "engine",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":inference",
    "keyKind": "keyword",
    "localName": "inference",
    "osdkProperty": "inference",
    "occurrences": 1
  },
  {
    "ednKey": ":inference-rail",
    "keyKind": "keyword",
    "localName": "inference-rail",
    "osdkProperty": "inferenceRail",
    "occurrences": 1
  },
  {
    "ednKey": ":invocation",
    "keyKind": "keyword",
    "localName": "invocation",
    "osdkProperty": "invocation",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami/schema",
    "keyKind": "keyword",
    "namespace": "itonami",
    "localName": "schema",
    "osdkProperty": "itonamiSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":mode",
    "keyKind": "keyword",
    "localName": "mode",
    "osdkProperty": "mode",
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
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 1
  },
  {
    "ednKey": ":org/path",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "path",
    "osdkProperty": "orgPath",
    "occurrences": 1
  },
  {
    "ednKey": ":org/unit",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "unit",
    "osdkProperty": "orgUnit",
    "occurrences": 1
  },
  {
    "ednKey": ":org/world",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "world",
    "osdkProperty": "orgWorld",
    "occurrences": 1
  },
  {
    "ednKey": ":peers",
    "keyKind": "keyword",
    "localName": "peers",
    "osdkProperty": "peers",
    "occurrences": 1
  },
  {
    "ednKey": ":placement",
    "keyKind": "keyword",
    "localName": "placement",
    "osdkProperty": "placement",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/description",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "description",
    "osdkProperty": "profileDescription",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/hermes-compatible",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "hermes-compatible",
    "osdkProperty": "profileHermesCompatible",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":rails",
    "keyKind": "keyword",
    "localName": "rails",
    "osdkProperty": "rails",
    "occurrences": 1
  },
  {
    "ednKey": ":ref",
    "keyKind": "keyword",
    "localName": "ref",
    "osdkProperty": "ref",
    "occurrences": 1
  },
  {
    "ednKey": ":results",
    "keyKind": "keyword",
    "localName": "results",
    "osdkProperty": "results",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":scheduler",
    "keyKind": "keyword",
    "localName": "scheduler",
    "osdkProperty": "scheduler",
    "occurrences": 1
  },
  {
    "ednKey": ":secrets",
    "keyKind": "keyword",
    "localName": "secrets",
    "osdkProperty": "secrets",
    "occurrences": 1
  },
  {
    "ednKey": ":skills",
    "keyKind": "keyword",
    "localName": "skills",
    "osdkProperty": "skills",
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
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 1
  },
  {
    "ednKey": ":workspace",
    "keyKind": "keyword",
    "localName": "workspace",
    "osdkProperty": "workspace",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SubstanceItonamiRecord3",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#root",
      "capabilities": "[{\":capability\":\":measure_public_data\",\":decision\":\":autonomous\",\":note\":\"read-only public HTTP via the profile evidence script only\"},{\":capability\":\":append_own_ledger\",\":decision\":\":autonomous\",\":note\":\"append-only ledger under this profile workspace\"},{\":capability\":\":research_public_web\",\":decision\":\":autonomous\",\":note\":\"read-only public research for outlook claims, recorded with source URL and date\"},{\":capability\":\":write_workspace_files\",\":decision\":\":autonomous\",\":note\":\"summary and claim files under this profile workspace only\"},{\":capability\":\":propose_source_additions\",\":decision\":\":approval-required\",\":note\":\"proposals go to workspace/proposals, owner decides\"},{\":capability\":\":publish\",\":decision\":\":blocked\",\":note\":\"no publishing anywhere\"},{\":capability\":\":external_write\",\":decision\":\":blocked\",\":note\":\"no posts, no mail, no external service writes\"},{\":capability\":\":git_write\",\":decision\":\":blocked\",\":note\":\"no commits, no pushes\"},{\":capability\":\":merge\",\":decision\":\":blocked\",\":note\":\"no merges\"},{\":capability\":\":approve\",\":decision\":\":blocked\",\":note\":\"no approvals\"}]",
      "orgUnit": ":cloud-itonami",
      "orgPath": "[\":etzhayyim\",\":awai\",\":cloud-itonami\"]",
      "authority": "{\":default-decision\":\":approval-required\",\":source\":\":yakuwari\",\":ref\":\"yakuwari.edn\"}",
      "profileDescription": "World power, CPU, network, storage, GPU production and utilization tracker: measures public indicators, keeps a ledger, proposes outlook and source updates. Propose-only.",
      "bundle": "{\":cid\":\"bafkreie2civtvanxirhbjcvzaqnmiefgnegy3d5lbvleedy2y6j5m42gz4\",\":files\":6,\":skills\":[]}",
      "profileId": "global-infra-capacity",
      "state": "{\":workspace\":\":host-local\",\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\"}",
      "invocation": ":resident",
      "profileHermesCompatible": true,
      "agentKind": ":worker",
      "inference": "{\":rails\":[\":murakumo\"],\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"]}",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "orgWorld": ":awai",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "placement": "{\":mode\":\":p2p\",\":order\":[\":peer\",\":local\"],\":peers\":\":trusted\",\":inference-rail\":\":murakumo\"}",
      "cron": true
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[0]",
      "capability": ":measure_public_data",
      "decision": ":autonomous",
      "note": "read-only public HTTP via the profile evidence script only"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[1]",
      "capability": ":append_own_ledger",
      "decision": ":autonomous",
      "note": "append-only ledger under this profile workspace"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[2]",
      "capability": ":research_public_web",
      "decision": ":autonomous",
      "note": "read-only public research for outlook claims, recorded with source URL and date"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[3]",
      "capability": ":write_workspace_files",
      "decision": ":autonomous",
      "note": "summary and claim files under this profile workspace only"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[4]",
      "capability": ":propose_source_additions",
      "decision": ":approval-required",
      "note": "proposals go to workspace/proposals, owner decides"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[5]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": "no publishing anywhere"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[6]",
      "capability": ":external_write",
      "decision": ":blocked",
      "note": "no posts, no mail, no external service writes"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[7]",
      "capability": ":git_write",
      "decision": ":blocked",
      "note": "no commits, no pushes"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[8]",
      "capability": ":merge",
      "decision": ":blocked",
      "note": "no merges"
    }
  },
  {
    "objectApiName": "SubstanceItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/global-infra-capacity/substance/itonami.edn#:capabilities[9]",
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
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "unit"
        },
        {
          "$edn": "kw",
          "name": "cloud-itonami"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "path"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "etzhayyim"
            },
            {
              "$edn": "kw",
              "name": "awai"
            },
            {
              "$edn": "kw",
              "name": "cloud-itonami"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "authority"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "default-decision"
              },
              {
                "$edn": "kw",
                "name": "approval-required"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "source"
              },
              {
                "$edn": "kw",
                "name": "yakuwari"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "ref"
              },
              "yakuwari.edn"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "description"
        },
        "World power, CPU, network, storage, GPU production and utilization tracker: measures public indicators, keeps a ledger, proposes outlook and source updates. Propose-only."
      ],
      [
        {
          "$edn": "kw",
          "name": "bundle"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cid"
              },
              "bafkreie2civtvanxirhbjcvzaqnmiefgnegy3d5lbvleedy2y6j5m42gz4"
            ],
            [
              {
                "$edn": "kw",
                "name": "files"
              },
              6
            ],
            [
              {
                "$edn": "kw",
                "name": "skills"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "global-infra-capacity"
      ],
      [
        {
          "$edn": "kw",
          "name": "state"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              {
                "$edn": "kw",
                "name": "host-local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "results"
              },
              {
                "$edn": "kw",
                "name": "cid-receipts"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "secrets"
              },
              {
                "$edn": "kw",
                "name": "never-leave-host"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "invocation"
        },
        {
          "$edn": "kw",
          "name": "resident"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "hermes-compatible"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "agent",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "worker"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "inference"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "rails"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "murakumo"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "authorities"
              },
              {
                "$edn": "vec",
                "items": [
                  "api.murakumo.cloud"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "deny-hosts"
              },
              {
                "$edn": "vec",
                "items": [
                  "openrouter.ai"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              {
                "$edn": "kw",
                "name": "itonami-agent"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "scheduler"
              },
              {
                "$edn": "kw",
                "name": "itonami"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "world"
        },
        {
          "$edn": "kw",
          "name": "awai"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
      ],
      [
        {
          "$edn": "kw",
          "name": "placement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "p2p"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "order"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "peer"
                  },
                  {
                    "$edn": "kw",
                    "name": "local"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "peers"
              },
              {
                "$edn": "kw",
                "name": "trusted"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "inference-rail"
              },
              {
                "$edn": "kw",
                "name": "murakumo"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        true
      ]
    ]
  }
] as const;
