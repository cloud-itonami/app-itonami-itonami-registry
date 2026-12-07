// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6492-eu-emf/blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6492-eu-emf/blueprint.edn",
  "sourceSha256": "2f7c424c89e34cf309d54a51df1e36740138c19818296f1a73b094d066b9b41f",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6492EuEmfBlueprintRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":entries",
    "keyKind": "keyword",
    "localName": "entries",
    "osdkProperty": "entries",
    "occurrences": 1
  },
  {
    "ednKey": ":fetched-and-quoted",
    "keyKind": "keyword",
    "localName": "fetched-and-quoted",
    "osdkProperty": "fetchedAndQuoted",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/adr",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "adr",
    "osdkProperty": "itonamiBlueprintAdr",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/coverage",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "coverage",
    "osdkProperty": "itonamiBlueprintCoverage",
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
    "ednKey": ":itonami.blueprint/isic",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "isic",
    "osdkProperty": "itonamiBlueprintIsic",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/isic-8291-linked",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "isic-8291-linked",
    "osdkProperty": "itonamiBlueprintIsic8291Linked",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/iso3166",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "iso3166",
    "osdkProperty": "itonamiBlueprintIso3166",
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
    "ednKey": ":itonami.blueprint/name",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "name",
    "osdkProperty": "itonamiBlueprintName",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/prior-adr",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "prior-adr",
    "osdkProperty": "itonamiBlueprintPriorAdr",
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
    "ednKey": ":itonami.blueprint/siblings",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "siblings",
    "osdkProperty": "itonamiBlueprintSiblings",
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
    "ednKey": ":itonami.blueprint/wave",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "wave",
    "osdkProperty": "itonamiBlueprintWave",
    "occurrences": 1
  },
  {
    "ednKey": ":located-not-complete",
    "keyKind": "keyword",
    "localName": "located-not-complete",
    "osdkProperty": "locatedNotComplete",
    "occurrences": 1
  },
  {
    "ednKey": ":self-regulatory-codes",
    "keyKind": "keyword",
    "localName": "self-regulatory-codes",
    "osdkProperty": "selfRegulatoryCodes",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj6492EuEmfBlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-assoc-6492-eu-emf",
      "itonamiBlueprintName": "Industry Source Catalog — European Mortgage Federation (EMF/EMF-ECBC)",
      "itonamiBlueprintIsic": "6492",
      "itonamiBlueprintIso3166": "EU",
      "itonamiBlueprintDomain": ":public-sector/industry-association-compliance",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":regulatory-transparency\",\":compliance-cost-reduction\"]",
      "itonamiBlueprintGovernor": ":association-compliance-governor",
      "itonamiBlueprintRobotics": false,
      "itonamiBlueprintRequiredTechnologies": "[\":ontology\",\":audit-ledger\"]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintWave": 0,
      "itonamiBlueprintIsic8291Linked": true,
      "itonamiBlueprintCoverage": "{\":entries\":7,\":fetched-and-quoted\":2,\":self-regulatory-codes\":0,\":located-not-complete\":true}",
      "itonamiBlueprintAdr": "com-junkawasaki/root 90-docs/adr/2608011200-mortgage-registry-procedure-support-organizations.edn",
      "itonamiBlueprintPriorAdr": "com-junkawasaki/root 90-docs/adr/2607141700-cloud-itonami-compliance-fact-federation",
      "itonamiBlueprintSiblings": "[\"mortgage-registry\",\"cloud-itonami-isic-6492\",\"cloud-itonami-assoc-6810-jpn-recaj\",\"cloud-itonami-assoc-6419-jpn-zenginkyo\"]"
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
        "cloud-itonami-assoc-6492-eu-emf"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Industry Source Catalog — European Mortgage Federation (EMF/EMF-ECBC)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "isic"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "iso3166"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "ns": "public-sector",
          "name": "industry-association-compliance"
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
              "name": "regulatory-transparency"
            },
            {
              "$edn": "kw",
              "name": "compliance-cost-reduction"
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
          "name": "association-compliance-governor"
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
              "name": "ontology"
            },
            {
              "$edn": "kw",
              "name": "audit-ledger"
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
          "name": "wave"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "isic-8291-linked"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "coverage"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "entries"
              },
              7
            ],
            [
              {
                "$edn": "kw",
                "name": "fetched-and-quoted"
              },
              2
            ],
            [
              {
                "$edn": "kw",
                "name": "self-regulatory-codes"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "located-not-complete"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "adr"
        },
        "com-junkawasaki/root 90-docs/adr/2608011200-mortgage-registry-procedure-support-organizations.edn"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "prior-adr"
        },
        "com-junkawasaki/root 90-docs/adr/2607141700-cloud-itonami-compliance-fact-federation"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "siblings"
        },
        {
          "$edn": "vec",
          "items": [
            "mortgage-registry",
            "cloud-itonami-isic-6492",
            "cloud-itonami-assoc-6810-jpn-recaj",
            "cloud-itonami-assoc-6419-jpn-zenginkyo"
          ]
        }
      ]
    ]
  }
] as const;
