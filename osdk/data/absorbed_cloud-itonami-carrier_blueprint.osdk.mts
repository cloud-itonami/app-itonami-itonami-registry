// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/cloud-itonami-carrier/blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/cloud-itonami-carrier/blueprint.edn",
  "sourceSha256": "3f703cac8b95417ee7b7097df8e59c108961af5ec0e7c5df8e03b78b74a36e21",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CloudItonamiCarrierBlueprintRecord",
  "CloudItonamiCarrierBlueprintItonamiBlueprintOperationsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":app",
    "keyKind": "keyword",
    "localName": "app",
    "osdkProperty": "app",
    "occurrences": 1
  },
  {
    "ednKey": ":esim",
    "keyKind": "keyword",
    "localName": "esim",
    "osdkProperty": "esim",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/boundaries",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "boundaries",
    "osdkProperty": "itonamiBlueprintBoundaries",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/domain",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "domain",
    "osdkProperty": "itonamiBlueprintDomain",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/governor",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "governor",
    "osdkProperty": "itonamiBlueprintGovernor",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/id",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "id",
    "osdkProperty": "itonamiBlueprintId",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/implemented-slice",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "implemented-slice",
    "osdkProperty": "itonamiBlueprintImplementedSlice",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/license",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "license",
    "osdkProperty": "itonamiBlueprintLicense",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/maturity",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "maturity",
    "osdkProperty": "itonamiBlueprintMaturity",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/name",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "name",
    "osdkProperty": "itonamiBlueprintName",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/operations",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "operations",
    "osdkProperty": "itonamiBlueprintOperations",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/optional-technologies",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "optional-technologies",
    "osdkProperty": "itonamiBlueprintOptionalTechnologies",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/required-technologies",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "required-technologies",
    "osdkProperty": "itonamiBlueprintRequiredTechnologies",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/robotics",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "robotics",
    "osdkProperty": "itonamiBlueprintRobotics",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/social-impact",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "social-impact",
    "osdkProperty": "itonamiBlueprintSocialImpact",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/status",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "status",
    "osdkProperty": "itonamiBlueprintStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":op/effect",
    "keyKind": "keyword",
    "namespace": "op",
    "localName": "effect",
    "osdkProperty": "opEffect",
    "occurrences": 5
  },
  {
    "ednKey": ":op/name",
    "keyKind": "keyword",
    "namespace": "op",
    "localName": "name",
    "osdkProperty": "opName",
    "occurrences": 5
  },
  {
    "ednKey": ":op/note",
    "keyKind": "keyword",
    "namespace": "op",
    "localName": "note",
    "osdkProperty": "opNote",
    "occurrences": 5
  },
  {
    "ednKey": ":spectrum",
    "keyKind": "keyword",
    "localName": "spectrum",
    "osdkProperty": "spectrum",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CloudItonamiCarrierBlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-carrier",
      "itonamiBlueprintName": "Mobile Carrier Service Operations (Starlink Direct-to-Cell wholesale)",
      "itonamiBlueprintDomain": ":communication/carrier-service",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":connectivity\",\":remote-area-inclusion\",\":disaster-resilience\"]",
      "itonamiBlueprintGovernor": ":carrier-service-governor",
      "itonamiBlueprintRobotics": false,
      "itonamiBlueprintRequiredTechnologies": "[\":identity\",\":forms\",\":dmn\",\":audit-ledger\",\":esim\",\":x402\"]",
      "itonamiBlueprintOptionalTechnologies": "[\":phone\"]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintMaturity": ":scaffolded",
      "itonamiBlueprintImplementedSlice": "R0 scaffold: Carrier Service Governor ⊣ Advisor actor skeleton. The actor\n reuses cloud-itonami-esim's eSIM Provisioning Advisor ⊣ Governor as the\n provisioning authority (no reimplementation of profile lifecycle) and\n delegates payment to network-awai/nexus-x402 (x402/USDC). Spectrum/coverage\n truth is intentionally external: wholesale partner + Starlink public coverage\n map. This repo owns only the subscriber service plane: signup, billing,\n support, outage notification. Ops that mutate a real person's line\n (:profile/download, :profile/lifecycle, :ownership/transfer) remain\n :effect :propose only and ABSENT from every phase's :auto set — inherited\n permanently from the esim actor's structural SIM-swap refusal. R0 admits\n no external connectivity.",
      "itonamiBlueprintOperations": "[{\":op/name\":\":subscriber/signup\",\":op/effect\":\":propose\",\":op/note\":\"creates a draft subscriber; eSIM issuance goes through esim actor's :euicc/register propose path\"},{\":op/name\":\":subscriber/bill\",\":op/effect\":\":propose\",\":op/note\":\"monthly settlement via x402/USDC; no custody of customer funds\"},{\":op/name\":\":subscriber/support\",\":op/effect\":\":propose\",\":op/note\":\"first-line support; human work outsourced via cloud-itonami-app ADR-0084 marketplace when beyond bot capability\"},{\":op/name\":\":network/observe\",\":op/effect\":\":observe\",\":op/note\":\"read-only observation; coverage truth is external (wholesale partner + Starlink map), never self-computed\"},{\":op/name\":\":outage/notify\",\":op/effect\":\":propose\",\":op/note\":\"customer notification on observed outage; content reviewed by governor\"}]",
      "itonamiBlueprintBoundaries": "{\":esim\":\"cloud-itonami-esim owns profile lifecycle; this repo calls it, never reimplements\",\":app\":\"cloud-itonami-app owns the human work environment\",\":spectrum\":\"no spectrum of our own; wholesale + Starlink coverage map is the only truth\"}"
    }
  },
  {
    "objectApiName": "CloudItonamiCarrierBlueprintItonamiBlueprintOperationsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[0]",
      "opName": ":subscriber/signup",
      "opEffect": ":propose",
      "opNote": "creates a draft subscriber; eSIM issuance goes through esim actor's :euicc/register propose path"
    }
  },
  {
    "objectApiName": "CloudItonamiCarrierBlueprintItonamiBlueprintOperationsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[1]",
      "opName": ":subscriber/bill",
      "opEffect": ":propose",
      "opNote": "monthly settlement via x402/USDC; no custody of customer funds"
    }
  },
  {
    "objectApiName": "CloudItonamiCarrierBlueprintItonamiBlueprintOperationsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[2]",
      "opName": ":subscriber/support",
      "opEffect": ":propose",
      "opNote": "first-line support; human work outsourced via cloud-itonami-app ADR-0084 marketplace when beyond bot capability"
    }
  },
  {
    "objectApiName": "CloudItonamiCarrierBlueprintItonamiBlueprintOperationsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[3]",
      "opName": ":network/observe",
      "opEffect": ":observe",
      "opNote": "read-only observation; coverage truth is external (wholesale partner + Starlink map), never self-computed"
    }
  },
  {
    "objectApiName": "CloudItonamiCarrierBlueprintItonamiBlueprintOperationsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/cloud-itonami-carrier/blueprint.edn#:itonami.blueprint/operations[4]",
      "opName": ":outage/notify",
      "opEffect": ":propose",
      "opNote": "customer notification on observed outage; content reviewed by governor"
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
          "ns": "itonami.blueprint",
          "name": "id"
        },
        "cloud-itonami-carrier"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Mobile Carrier Service Operations (Starlink Direct-to-Cell wholesale)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "ns": "communication",
          "name": "carrier-service"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "license"
        },
        "AGPL-3.0-or-later"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "social-impact"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "connectivity"
            },
            {
              "$edn": "kw",
              "name": "remote-area-inclusion"
            },
            {
              "$edn": "kw",
              "name": "disaster-resilience"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "governor"
        },
        {
          "$edn": "kw",
          "name": "carrier-service-governor"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "robotics"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "required-technologies"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "identity"
            },
            {
              "$edn": "kw",
              "name": "forms"
            },
            {
              "$edn": "kw",
              "name": "dmn"
            },
            {
              "$edn": "kw",
              "name": "audit-ledger"
            },
            {
              "$edn": "kw",
              "name": "esim"
            },
            {
              "$edn": "kw",
              "name": "x402"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "optional-technologies"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "phone"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "public-oss"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "maturity"
        },
        {
          "$edn": "kw",
          "name": "scaffolded"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "implemented-slice"
        },
        "R0 scaffold: Carrier Service Governor ⊣ Advisor actor skeleton. The actor\n reuses cloud-itonami-esim's eSIM Provisioning Advisor ⊣ Governor as the\n provisioning authority (no reimplementation of profile lifecycle) and\n delegates payment to network-awai/nexus-x402 (x402/USDC). Spectrum/coverage\n truth is intentionally external: wholesale partner + Starlink public coverage\n map. This repo owns only the subscriber service plane: signup, billing,\n support, outage notification. Ops that mutate a real person's line\n (:profile/download, :profile/lifecycle, :ownership/transfer) remain\n :effect :propose only and ABSENT from every phase's :auto set — inherited\n permanently from the esim actor's structural SIM-swap refusal. R0 admits\n no external connectivity."
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "operations"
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
                    "ns": "op",
                    "name": "name"
                  },
                  {
                    "$edn": "kw",
                    "ns": "subscriber",
                    "name": "signup"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "propose"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "note"
                  },
                  "creates a draft subscriber; eSIM issuance goes through esim actor's :euicc/register propose path"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "name"
                  },
                  {
                    "$edn": "kw",
                    "ns": "subscriber",
                    "name": "bill"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "propose"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "note"
                  },
                  "monthly settlement via x402/USDC; no custody of customer funds"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "name"
                  },
                  {
                    "$edn": "kw",
                    "ns": "subscriber",
                    "name": "support"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "propose"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "note"
                  },
                  "first-line support; human work outsourced via cloud-itonami-app ADR-0084 marketplace when beyond bot capability"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "name"
                  },
                  {
                    "$edn": "kw",
                    "ns": "network",
                    "name": "observe"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "observe"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "note"
                  },
                  "read-only observation; coverage truth is external (wholesale partner + Starlink map), never self-computed"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "name"
                  },
                  {
                    "$edn": "kw",
                    "ns": "outage",
                    "name": "notify"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "propose"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "op",
                    "name": "note"
                  },
                  "customer notification on observed outage; content reviewed by governor"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "boundaries"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "esim"
              },
              "cloud-itonami-esim owns profile lifecycle; this repo calls it, never reimplements"
            ],
            [
              {
                "$edn": "kw",
                "name": "app"
              },
              "cloud-itonami-app owns the human work environment"
            ],
            [
              {
                "$edn": "kw",
                "name": "spectrum"
              },
              "no spectrum of our own; wholesale + Starlink coverage map is the only truth"
            ]
          ]
        }
      ]
    ]
  }
] as const;
