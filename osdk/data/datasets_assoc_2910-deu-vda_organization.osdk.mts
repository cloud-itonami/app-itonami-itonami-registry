// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/2910-deu-vda/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/2910-deu-vda/organization.edn",
  "sourceSha256": "fe61a5053780853b3da1c4470f45b0b8448eb9ddfd2b161a845d8cb88d27b9a2",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj2910DeuVdaOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":abbreviation",
    "keyKind": "keyword",
    "localName": "abbreviation",
    "osdkProperty": "abbreviation",
    "occurrences": 1
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":established-date",
    "keyKind": "keyword",
    "localName": "established-date",
    "osdkProperty": "establishedDate",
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
    "ednKey": ":isic",
    "keyKind": "keyword",
    "localName": "isic",
    "osdkProperty": "isic",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-form",
    "keyKind": "keyword",
    "localName": "legal-form",
    "osdkProperty": "legalForm",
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
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj2910DeuVdaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-deu-vda/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-deu-vda/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-deu-vda/organization.edn#root",
      "nameEn": "German Association of the Automotive Industry",
      "nameLocal": "Verband der Automobilindustrie",
      "abbreviation": "VDA",
      "legalForm": "eingetragener Verein (e.V., registered association)",
      "officialUrl": "https://www.vda.de/",
      "isic": "2910",
      "country": "DEU",
      "establishedDate": "1901",
      "headRoleNote": "institutional office title only (President); personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding year corroborated via WebSearch and the association's own '125 Jahre VDA' (125 Years VDA) reference on its Organization page, not a single primary-page date statement"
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
        "German Association of the Automotive Industry"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Verband der Automobilindustrie"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "VDA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "eingetragener Verein (e.V., registered association)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.vda.de/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "2910"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "DEU"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1901"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding year corroborated via WebSearch and the association's own '125 Jahre VDA' (125 Years VDA) reference on its Organization page, not a single primary-page date statement"
      ]
    ]
  }
] as const;
