// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/gtm-guatemala-city/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/gtm-guatemala-city/organization.edn",
  "sourceSha256": "da7c4aac626a26203977bbf92828b78db3e3e4dcecb57b18e9ee1598e04e8534",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "GtmGuatemalaCityOrganizationRecord"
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
    "objectApiName": "GtmGuatemalaCityOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/gtm-guatemala-city/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/gtm-guatemala-city/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/gtm-guatemala-city/organization.edn#root",
      "nameEn": "Guatemala City (Ciudad de Guatemala / Nueva Guatemala de la Asunción)",
      "officialUrl": "https://muniguate.com/",
      "wikidata": "Q1555",
      "headRoleNote": "institutional office title only (Mayor of Guatemala City / Alcalde); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Guatemala City\",\":country\":\"gtm\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1555\",\":last-verified\":\"2026-07-18\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read) 2026-07-18 -- Guatemala City is Guatemala's stable capital, with no ongoing ambiguity about its CURRENT status (Wikidata Q1555), though its history involves a capital relocation (the earlier colonial capital, Antigua Guatemala, was destroyed by earthquakes in 1773). This catalog's entries directly cite the official Guatemalan government gazette (Diario de Centro América, read via the PDF saved-path fallback, for the current national municipal law, Código Municipal / Decreto 12-2002) and Wikipedia (for the 1776 relocation of the seat of government to the current site of Guatemala City)."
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
        "Guatemala City (Ciudad de Guatemala / Nueva Guatemala de la Asunción)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://muniguate.com/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1555"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of Guatemala City / Alcalde); personal names of current office-holders are intentionally NOT stored"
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
              "Guatemala City"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "gtm"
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
              "https://www.wikidata.org/wiki/Q1555"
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
        "verified directly (WebFetch/Read) 2026-07-18 -- Guatemala City is Guatemala's stable capital, with no ongoing ambiguity about its CURRENT status (Wikidata Q1555), though its history involves a capital relocation (the earlier colonial capital, Antigua Guatemala, was destroyed by earthquakes in 1773). This catalog's entries directly cite the official Guatemalan government gazette (Diario de Centro América, read via the PDF saved-path fallback, for the current national municipal law, Código Municipal / Decreto 12-2002) and Wikipedia (for the 1776 relocation of the seat of government to the current site of Guatemala City)."
      ]
    ]
  }
] as const;
