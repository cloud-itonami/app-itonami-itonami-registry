// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/arg-buenos-aires/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/arg-buenos-aires/organization.edn",
  "sourceSha256": "e5c372d753442518aea496dfb0bdec559942d5adb92784fc6354bd9ea7230b18",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ArgBuenosAiresOrganizationRecord"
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
    "objectApiName": "ArgBuenosAiresOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/arg-buenos-aires/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/arg-buenos-aires/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/arg-buenos-aires/organization.edn#root",
      "nameEn": "Autonomous City of Buenos Aires",
      "nameLocal": "Ciudad Autónoma de Buenos Aires",
      "officialUrl": "https://buenosaires.gob.ar/",
      "wikidata": "Q1486",
      "ordinanceDatabaseUrl": "https://boletinoficial.buenosaires.gob.ar/",
      "headRoleNote": "institutional office title only (Jefe/Jefa de Gobierno de la Ciudad); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Buenos Aires\",\":country\":\"arg\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1486\",\":last-verified\":\"2026-07-15\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15 -- the direct PDF republication rendered with a font-subsetting artifact worse than usual (even the title itself illegible), so both entries cite boletinoficial.buenosaires.gob.ar's own HTML norm pages instead, which rendered cleanly"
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
        "Autonomous City of Buenos Aires"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Ciudad Autónoma de Buenos Aires"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://buenosaires.gob.ar/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1486"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://boletinoficial.buenosaires.gob.ar/"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Jefe/Jefa de Gobierno de la Ciudad); personal names of current office-holders are intentionally NOT stored"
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
              "Buenos Aires"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "arg"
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
              "https://www.wikidata.org/wiki/Q1486"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-15"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15 -- the direct PDF republication rendered with a font-subsetting artifact worse than usual (even the title itself illegible), so both entries cite boletinoficial.buenosaires.gob.ar's own HTML norm pages instead, which rendered cleanly"
      ]
    ]
  }
] as const;
