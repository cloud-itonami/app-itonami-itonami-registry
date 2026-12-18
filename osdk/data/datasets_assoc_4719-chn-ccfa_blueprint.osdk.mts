// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/4719-chn-ccfa/blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/4719-chn-ccfa/blueprint.edn",
  "sourceSha256": "7ff6de6f9d6489e44db81061970dd53a536d65d52876bde3b5eae4de8a0b1d61",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj4719ChnCcfaBlueprintRecord"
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
    "ednKey": ":itonami.blueprint/coverage-note",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "coverage-note",
    "osdkProperty": "itonamiBlueprintCoverageNote",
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
    "objectApiName": "Obj4719ChnCcfaBlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-chn-ccfa/blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-chn-ccfa/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-chn-ccfa/blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-assoc-4719-chn-ccfa",
      "itonamiBlueprintName": "Retail / Chain-Store Rule Catalog — 中国连锁经营协会 (China Chain Store & Franchise Association, CCFA)",
      "itonamiBlueprintIsic": "4719",
      "itonamiBlueprintIso3166": "CHN",
      "itonamiBlueprintDomain": ":public-sector/industry-association-compliance",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":regulatory-transparency\",\":compliance-cost-reduction\"]",
      "itonamiBlueprintGovernor": ":association-compliance-governor",
      "itonamiBlueprintRobotics": false,
      "itonamiBlueprintRequiredTechnologies": "[\":ontology\",\":audit-ledger\"]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintWave": 0,
      "itonamiBlueprintIsic8291Linked": true,
      "itonamiBlueprintAdr": "com-junkawasaki/root 90-docs/adr/2607141700-cloud-itonami-compliance-fact-federation.md",
      "itonamiBlueprintCoverageNote": "The second CHN member of the assoc family, after\n cloud-itonami-assoc-2910-chn-caam, and the CHN peer of\n cloud-itonami-assoc-4719-usa-nrf. Seeded from CCFA's own 简介 page\n (发布 2025/01/01), read 2026-07-27. NOTE the scope mismatch, recorded\n rather than hidden: CCFA's own membership spans 零售・餐饮・服务・供应商,\n which is wider than ISIC 4719; 4719 follows the assignment the usa-nrf\n peer already uses so the two join, and the coverage-note says the code is\n narrower than the association."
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
        "cloud-itonami-assoc-4719-chn-ccfa"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Retail / Chain-Store Rule Catalog — 中国连锁经营协会 (China Chain Store & Franchise Association, CCFA)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "isic"
        },
        "4719"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "iso3166"
        },
        "CHN"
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
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "coverage-note"
        },
        "The second CHN member of the assoc family, after\n cloud-itonami-assoc-2910-chn-caam, and the CHN peer of\n cloud-itonami-assoc-4719-usa-nrf. Seeded from CCFA's own 简介 page\n (发布 2025/01/01), read 2026-07-27. NOTE the scope mismatch, recorded\n rather than hidden: CCFA's own membership spans 零售・餐饮・服务・供应商,\n which is wider than ISIC 4719; 4719 follows the assignment the usa-nrf\n peer already uses so the two join, and the coverage-note says the code is\n narrower than the association."
      ]
    ]
  }
] as const;
