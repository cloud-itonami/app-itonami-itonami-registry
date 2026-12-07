// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/blueprint.edn",
  "sourceSha256": "96484c95c09b8c0f97f90a63bceb99e5f57911dc15a72d94921a098062818df1",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ChnShanghaiBlueprintRecord"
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
    "ednKey": ":itonami.blueprint/municipality",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "municipality",
    "osdkProperty": "itonamiBlueprintMunicipality",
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
    "objectApiName": "ChnShanghaiBlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/blueprint.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-municipality-chn-shanghai",
      "itonamiBlueprintName": "Municipal Ordinance Compliance Catalog — Shanghai (上海市)",
      "itonamiBlueprintIso3166": "CHN",
      "itonamiBlueprintMunicipality": "shanghai",
      "itonamiBlueprintDomain": ":public-sector/municipal-ordinance-compliance",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":regulatory-transparency\",\":compliance-cost-reduction\"]",
      "itonamiBlueprintGovernor": ":municipal-compliance-governor",
      "itonamiBlueprintRobotics": false,
      "itonamiBlueprintRequiredTechnologies": "[\":ontology\",\":audit-ledger\"]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintWave": 1,
      "itonamiBlueprintAdr": "com-junkawasaki/root 90-docs/adr/2607141700-cloud-itonami-compliance-fact-federation.md",
      "itonamiBlueprintCoverageNote": "The second CHN member of the municipality family, after\n cloud-itonami-municipality-chn-beijing (gap recorded in ADR-2607277000).\n 2 ordinance entries and 6 culture entries, all read 2026-07-27. Unlike the\n Beijing sibling, BOTH ordinance entries are the consolidated ordinance\n text: the waste one was read from the official cgzf.sh.gov.cn PDF, whose\n header and 第六十五条 supply the 通过 and 施行 dates verbatim. No\n :performing-art culture entry — the Huju (沪剧) source returned HTTP 404 and\n nothing was recorded from a page that was not read."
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
        "cloud-itonami-municipality-chn-shanghai"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Municipal Ordinance Compliance Catalog — Shanghai (上海市)"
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
          "name": "municipality"
        },
        "shanghai"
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
          "name": "municipal-ordinance-compliance"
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
          "name": "municipal-compliance-governor"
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
        1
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
        "The second CHN member of the municipality family, after\n cloud-itonami-municipality-chn-beijing (gap recorded in ADR-2607277000).\n 2 ordinance entries and 6 culture entries, all read 2026-07-27. Unlike the\n Beijing sibling, BOTH ordinance entries are the consolidated ordinance\n text: the waste one was read from the official cgzf.sh.gov.cn PDF, whose\n header and 第六十五条 supply the 通过 and 施行 dates verbatim. No\n :performing-art culture entry — the Huju (沪剧) source returned HTTP 404 and\n nothing was recorded from a page that was not read."
      ]
    ]
  }
] as const;
