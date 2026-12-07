// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/egy-cairo/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/egy-cairo/organization.edn",
  "sourceSha256": "c70c29fcef7e28213f35bd2fbf4e8462fc7476028d982ea1bf08be7c6d95548b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EgyCairoOrganizationRecord"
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
    "objectApiName": "EgyCairoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/egy-cairo/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/egy-cairo/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/egy-cairo/organization.edn#root",
      "nameEn": "Cairo Governorate",
      "officialUrl": "https://www.cairo.gov.eg/en/",
      "wikidata": "Q85",
      "headRoleNote": "institutional office title only (Governor of Cairo); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Cairo\",\":country\":\"egy\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q85\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-16 -- Egypt's 'New Capital' (formerly New Administrative Capital, inaugurated as the seat of government in April 2024, with the Cabinet, House of Representatives, and Central Bank already relocated there) is undergoing an active, unresolved transition; as of this tick a February 2026 draft law proposing 'special status' for the New Capital (and a possible rename to 'Memphis') remains pending, and Wikidata's own P36 (capital) property for Egypt (Q79) still lists Cairo -- this catalog follows that current Wikidata designation and documents the ongoing ambiguity transparently rather than guessing which way it will resolve"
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
        "Cairo Governorate"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.cairo.gov.eg/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q85"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Governor of Cairo); personal names of current office-holders are intentionally NOT stored"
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
              "Cairo"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "egy"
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
              "https://www.wikidata.org/wiki/Q85"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-16"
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
        "verified directly (WebFetch/WebSearch) 2026-07-16 -- Egypt's 'New Capital' (formerly New Administrative Capital, inaugurated as the seat of government in April 2024, with the Cabinet, House of Representatives, and Central Bank already relocated there) is undergoing an active, unresolved transition; as of this tick a February 2026 draft law proposing 'special status' for the New Capital (and a possible rename to 'Memphis') remains pending, and Wikidata's own P36 (capital) property for Egypt (Q79) still lists Cairo -- this catalog follows that current Wikidata designation and documents the ongoing ambiguity transparently rather than guessing which way it will resolve"
      ]
    ]
  }
] as const;
