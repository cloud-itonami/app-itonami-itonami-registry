// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6810-jpn-recaj/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6810-jpn-recaj/organization.edn",
  "sourceSha256": "0e5da09721d41eecb29d5e6e1b2055b575c2cae50beccfd4a345b2a0af06980c",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6810JpnRecajOrganizationRecord"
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
    "objectApiName": "Obj6810JpnRecajOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/organization.edn#root",
      "nameEn": "The Real Estate Companies Association of Japan",
      "nameLocal": "一般社団法人 不動産協会",
      "abbreviation": "RECAJ",
      "legalForm": "一般社団法人 (general incorporated association)",
      "officialUrl": "https://www.fdk.or.jp/",
      "wikidata": "Q11361630",
      "isic": "6810",
      "country": "JPN",
      "establishedDate": "1963-03-04",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15"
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
        "The Real Estate Companies Association of Japan"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "一般社団法人 不動産協会"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "RECAJ"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "一般社団法人 (general incorporated association)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.fdk.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q11361630"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6810"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "JPN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1963-03-04"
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
          "name": "sourced-from"
        },
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15"
      ]
    ]
  }
] as const;
