// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/sau-riyadh/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/sau-riyadh/organization.edn",
  "sourceSha256": "9157d71b2a65d77e8978cf3a6438c301447656d5b6e94e975aa7caecd34a7a5c",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SauRiyadhOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":head-role-note",
    "keyKind": "keyword",
    "localName": "head-role-note",
    "osdkProperty": "headRoleNote",
    "occurrences": 1
  },
  {
    "ednKey": ":hq",
    "keyKind": "keyword",
    "localName": "hq",
    "osdkProperty": "hq",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":last-verified",
    "keyKind": "keyword",
    "localName": "last-verified",
    "osdkProperty": "lastVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":line-en",
    "keyKind": "keyword",
    "localName": "line-en",
    "osdkProperty": "lineEn",
    "occurrences": 1
  },
  {
    "ednKey": ":name-en",
    "keyKind": "keyword",
    "localName": "name-en",
    "osdkProperty": "nameEn",
    "occurrences": 1
  },
  {
    "ednKey": ":official-url",
    "keyKind": "keyword",
    "localName": "official-url",
    "osdkProperty": "officialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":provenance",
    "keyKind": "keyword",
    "localName": "provenance",
    "osdkProperty": "provenance",
    "occurrences": 1
  },
  {
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
    "occurrences": 1
  },
  {
    "ednKey": ":sourcing",
    "keyKind": "keyword",
    "localName": "sourcing",
    "osdkProperty": "sourcing",
    "occurrences": 1
  },
  {
    "ednKey": ":wikidata",
    "keyKind": "keyword",
    "localName": "wikidata",
    "osdkProperty": "wikidata",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SauRiyadhOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/sau-riyadh/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/sau-riyadh/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/sau-riyadh/organization.edn#root",
      "nameEn": "Riyadh Municipality (Amanat al-Riyadh) / Royal Commission for Riyadh City",
      "officialUrl": "https://www.alriyadh.gov.sa/en",
      "wikidata": "Q3692",
      "headRoleNote": "institutional office title only (Mayor of Riyadh / President of the Royal Commission for Riyadh City); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Riyadh\",\":country\":\"sau\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3692\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-17 -- Riyadh is Saudi Arabia's stable capital, with no ongoing ambiguity. alriyadh.gov.sa's own homepage offered only a portal/navigation hub with no specific regulation numbers or founding dates; balady.gov.sa's own hosted PDF of the national Law of Municipalities and Villages rendered entirely illegible via Arabic-script font-subsetting. This catalog's entries instead cite the Lexis Middle East legal database (for the national founding-charter law) and rcrc.gov.sa (the Royal Commission for Riyadh City's own official domain, for the Riyadh-specific development-authority founding decree)."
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
          "name": "name-en"
        },
        "Riyadh Municipality (Amanat al-Riyadh) / Royal Commission for Riyadh City"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.alriyadh.gov.sa/en"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3692"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of Riyadh / President of the Royal Commission for Riyadh City); personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "hq"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "line-en"
              },
              "Riyadh"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "sau"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "capital"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q3692"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-17"
            ],
            [
              {
                "$edn": "kw",
                "name": "sourcing"
              },
              "authoritative"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch/WebSearch) 2026-07-17 -- Riyadh is Saudi Arabia's stable capital, with no ongoing ambiguity. alriyadh.gov.sa's own homepage offered only a portal/navigation hub with no specific regulation numbers or founding dates; balady.gov.sa's own hosted PDF of the national Law of Municipalities and Villages rendered entirely illegible via Arabic-script font-subsetting. This catalog's entries instead cite the Lexis Middle East legal database (for the national founding-charter law) and rcrc.gov.sa (the Royal Commission for Riyadh City's own official domain, for the Riyadh-specific development-authority founding decree)."
      ]
    ]
  }
] as const;
