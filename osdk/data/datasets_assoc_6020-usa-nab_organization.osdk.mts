// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6020-usa-nab/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6020-usa-nab/organization.edn",
  "sourceSha256": "8b2454508648ca9c6664d20cda1fde8f957886e7e9ae82f097d68c43ffdd72c2",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6020UsaNabOrganizationRecord"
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
    "objectApiName": "Obj6020UsaNabOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6020-usa-nab/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6020-usa-nab/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6020-usa-nab/organization.edn#root",
      "nameEn": "National Association of Broadcasters",
      "nameLocal": "National Association of Broadcasters",
      "abbreviation": "NAB",
      "legalForm": "trade association",
      "officialUrl": "https://www.nab.org/",
      "wikidata": "Q1759624",
      "isic": "6020",
      "country": "USA",
      "establishedDate": "1923",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding confirmed directly on NAB's own centennial mission page ('NAB's first organizational meeting held in Chicago with 16 radio stations represented', 1923, originally as the National Association of Radio Broadcasters)"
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
        "National Association of Broadcasters"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "National Association of Broadcasters"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "NAB"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "trade association"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.nab.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1759624"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6020"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "USA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1923"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding confirmed directly on NAB's own centennial mission page ('NAB's first organizational meeting held in Chicago with 16 radio stations represented', 1923, originally as the National Association of Radio Broadcasters)"
      ]
    ]
  }
] as const;
