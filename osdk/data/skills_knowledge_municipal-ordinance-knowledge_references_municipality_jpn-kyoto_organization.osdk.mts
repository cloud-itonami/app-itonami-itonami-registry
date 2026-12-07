// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-kyoto/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-kyoto/organization.edn",
  "sourceSha256": "c4024dede2333743b3e1baa4943ba64b4fb4a37a5915b016fbacddc4143c88aa",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "JpnKyotoOrganizationRecord"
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
    "objectApiName": "JpnKyotoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-kyoto/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-kyoto/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-kyoto/organization.edn#root",
      "nameEn": "City of Kyoto",
      "nameLocal": "京都市",
      "officialUrl": "https://www.city.kyoto.lg.jp/",
      "wikidata": "Q34600",
      "ordinanceDatabaseUrl": "https://www.city.kyoto.lg.jp/menu5/category/75-2-0-0-0-0-0-0-0-0.html",
      "headRoleNote": "institutional office title only (京都市長 / Mayor of Kyoto, and 京都市会 / Kyoto City Council); personal names of current or past office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Kyoto\",\":country\":\"jpn\",\":kind\":\"capital of Kyoto Prefecture; designated city and former national capital (not current national capital; Tokyo is)\",\":provenance\":\"https://www.wikidata.org/wiki/Q34600\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-17"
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
        "City of Kyoto"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "京都市"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.city.kyoto.lg.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q34600"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://www.city.kyoto.lg.jp/menu5/category/75-2-0-0-0-0-0-0-0-0.html"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (京都市長 / Mayor of Kyoto, and 京都市会 / Kyoto City Council); personal names of current or past office-holders are intentionally NOT stored"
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
              "Kyoto"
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
              "capital of Kyoto Prefecture; designated city and former national capital (not current national capital; Tokyo is)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q34600"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-17"
      ]
    ]
  }
] as const;
