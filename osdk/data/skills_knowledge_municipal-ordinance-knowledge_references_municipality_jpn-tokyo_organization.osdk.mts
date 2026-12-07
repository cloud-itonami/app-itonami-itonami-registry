// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-tokyo/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-tokyo/organization.edn",
  "sourceSha256": "9b1dbebc087326e5eb5415a8d443ee65bb685d6901c6236ee20fb5332949eaec",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "JpnTokyoOrganizationRecord"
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
    "ednKey": ":name-local",
    "keyKind": "keyword",
    "localName": "name-local",
    "osdkProperty": "nameLocal",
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
    "ednKey": ":ordinance-database-url",
    "keyKind": "keyword",
    "localName": "ordinance-database-url",
    "osdkProperty": "ordinanceDatabaseUrl",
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
    "objectApiName": "JpnTokyoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-tokyo/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-tokyo/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-tokyo/organization.edn#root",
      "nameEn": "Tokyo Metropolitan Government",
      "nameLocal": "東京都",
      "officialUrl": "https://www.metro.tokyo.lg.jp/",
      "wikidata": "Q1490",
      "ordinanceDatabaseUrl": "https://www.reiki.metro.tokyo.lg.jp/",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Tokyo\",\":country\":\"jpn\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1490\",\":last-verified\":\"2026-07-14\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-14, NOT via com-etzhayyim-ooyake -- see cloud-itonami-iso3166-jpn organization.edn commit 15252d7 for the P36 ingestion bug this avoids"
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
        "Tokyo Metropolitan Government"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "東京都"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.metro.tokyo.lg.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1490"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://www.reiki.metro.tokyo.lg.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current office-holders are intentionally NOT stored"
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
              "Tokyo"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "jpn"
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
              "https://www.wikidata.org/wiki/Q1490"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-14"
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
        "verified directly (WebFetch/WebSearch) 2026-07-14, NOT via com-etzhayyim-ooyake -- see cloud-itonami-iso3166-jpn organization.edn commit 15252d7 for the P36 ingestion bug this avoids"
      ]
    ]
  }
] as const;
