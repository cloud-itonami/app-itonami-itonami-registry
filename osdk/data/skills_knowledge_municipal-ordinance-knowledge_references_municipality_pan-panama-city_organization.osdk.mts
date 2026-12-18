// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/organization.edn",
  "sourceSha256": "6d9468fd79c3c8a0121603cd2d50c794112892249bd76e7553b95fa254f98b56",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PanPanamaCityOrganizationRecord"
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
    "objectApiName": "PanPanamaCityOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/organization.edn#root",
      "nameEn": "Panama City (Ciudad de Panamá)",
      "officialUrl": "https://mupa.gob.pa/",
      "wikidata": "Q3306",
      "headRoleNote": "institutional office title only (Mayor of Panama City / Alcalde); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Panama City\",\":country\":\"pan\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3306\",\":last-verified\":\"2026-07-18\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read) 2026-07-18 -- Panama City is Panama's stable capital, with no ongoing ambiguity (Wikidata Q3306). This catalog's entries directly cite the official Panamanian National Assembly LEGISPAN system (read via the PDF saved-path fallback, for the current national municipal-regime law, Ley N.° 106 de 1973) and Wikipedia (for the 1519 founding, with a documented 10-day date discrepancy between Wikipedia's cross-language-corroborated 15 August and Wikidata's own 25 August)."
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
        "Panama City (Ciudad de Panamá)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://mupa.gob.pa/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3306"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of Panama City / Alcalde); personal names of current office-holders are intentionally NOT stored"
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
              "Panama City"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "pan"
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
              "https://www.wikidata.org/wiki/Q3306"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-18"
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
        "verified directly (WebFetch/Read) 2026-07-18 -- Panama City is Panama's stable capital, with no ongoing ambiguity (Wikidata Q3306). This catalog's entries directly cite the official Panamanian National Assembly LEGISPAN system (read via the PDF saved-path fallback, for the current national municipal-regime law, Ley N.° 106 de 1973) and Wikipedia (for the 1519 founding, with a documented 10-day date discrepancy between Wikipedia's cross-language-corroborated 15 August and Wikidata's own 25 August)."
      ]
    ]
  }
] as const;
