// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/5010-nor-rederiforbundet/blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/5010-nor-rederiforbundet/blueprint.edn",
  "sourceSha256": "f5611497adcbbcd7d9153ba6b139ea82a6bd336506cdf2049114203a20e166f0",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj5010NorRederiforbundetBlueprintRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":itonami.blueprint/adr",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "adr",
    "osdkProperty": "itonamiBlueprintAdr",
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
    "ednKey": ":itonami.blueprint/wave",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "wave",
    "osdkProperty": "itonamiBlueprintWave",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj5010NorRederiforbundetBlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5010-nor-rederiforbundet/blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5010-nor-rederiforbundet/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5010-nor-rederiforbundet/blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-assoc-5010-nor-rederiforbundet",
      "itonamiBlueprintName": "Sea and Coastal Water Transport Rule Catalog — Norwegian Shipowners' Association (Norges Rederiforbund)",
      "itonamiBlueprintIsic": "5010",
      "itonamiBlueprintIso3166": "NOR",
      "itonamiBlueprintDomain": ":public-sector/industry-association-compliance",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":regulatory-transparency\",\":compliance-cost-reduction\"]",
      "itonamiBlueprintGovernor": ":association-compliance-governor",
      "itonamiBlueprintRobotics": false,
      "itonamiBlueprintRequiredTechnologies": "[\":ontology\",\":audit-ledger\"]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintWave": 0,
      "itonamiBlueprintIsic8291Linked": true,
      "itonamiBlueprintAdr": "com-junkawasaki/root 90-docs/adr/2607141700-cloud-itonami-compliance-fact-federation.md"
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
        "cloud-itonami-assoc-5010-nor-rederiforbundet"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Sea and Coastal Water Transport Rule Catalog — Norwegian Shipowners' Association (Norges Rederiforbund)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "isic"
        },
        "5010"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "iso3166"
        },
        "NOR"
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
          "name": "adr"
        },
        "com-junkawasaki/root 90-docs/adr/2607141700-cloud-itonami-compliance-fact-federation.md"
      ]
    ]
  }
] as const;
