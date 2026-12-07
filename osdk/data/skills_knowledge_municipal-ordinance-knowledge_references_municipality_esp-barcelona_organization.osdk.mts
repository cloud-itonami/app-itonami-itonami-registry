// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/esp-barcelona/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/esp-barcelona/organization.edn",
  "sourceSha256": "b77576cfbb390f639a2316e720f8fee505cdd8df48b1a968f5d8408dbaaaf31b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EspBarcelonaOrganizationRecord"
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
    "objectApiName": "EspBarcelonaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/esp-barcelona/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/esp-barcelona/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/esp-barcelona/organization.edn#root",
      "nameEn": "Barcelona City Council",
      "nameLocal": "Ajuntament de Barcelona",
      "officialUrl": "https://www.barcelona.cat/",
      "wikidata": "Q1492",
      "ordinanceDatabaseUrl": "https://w123.bcn.cat/APPS/egaseta/",
      "headRoleNote": "institutional office title only (Alcalde/Alcaldessa de Barcelona, and Plenari del Consell Municipal); personal names of current or past office-holders are intentionally NOT stored, including names appearing incidentally in primary-source Gaseta Municipal documents cited here",
      "hq": "{\":line-en\":\"Barcelona\",\":country\":\"esp\",\":kind\":\"capital of the province of Barcelona (not national capital; Madrid is)\",\":provenance\":\"https://www.wikidata.org/wiki/Q1492\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-17 -- note: ajuntament.barcelona.cat refused automated fetches (HTTP 418), so verification used barcelona.cat, seuelectronica.ajuntament.barcelona.cat and the Gaseta Municipal on w123.bcn.cat"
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
        "Barcelona City Council"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Ajuntament de Barcelona"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.barcelona.cat/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1492"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://w123.bcn.cat/APPS/egaseta/"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Alcalde/Alcaldessa de Barcelona, and Plenari del Consell Municipal); personal names of current or past office-holders are intentionally NOT stored, including names appearing incidentally in primary-source Gaseta Municipal documents cited here"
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
              "Barcelona"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "esp"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "capital of the province of Barcelona (not national capital; Madrid is)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q1492"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-17 -- note: ajuntament.barcelona.cat refused automated fetches (HTTP 418), so verification used barcelona.cat, seuelectronica.ajuntament.barcelona.cat and the Gaseta Municipal on w123.bcn.cat"
      ]
    ]
  }
] as const;
