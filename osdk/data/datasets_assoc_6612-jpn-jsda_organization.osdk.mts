// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6612-jpn-jsda/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6612-jpn-jsda/organization.edn",
  "sourceSha256": "297b8bfc22ccbf020f8e45ef65fe8047888a77a797614ac3ca123f25d26e6d13",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6612JpnJsdaOrganizationRecord"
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
    "objectApiName": "Obj6612JpnJsdaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6612-jpn-jsda/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6612-jpn-jsda/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6612-jpn-jsda/organization.edn#root",
      "nameEn": "Japan Securities Dealers Association",
      "nameLocal": "日本証券業協会",
      "abbreviation": "JSDA",
      "legalForm": "認可金融商品取引業協会 (FIEA-authorized self-regulatory organization)",
      "officialUrl": "https://www.jsda.or.jp/",
      "wikidata": "Q11509109",
      "isic": "6612",
      "country": "JPN",
      "establishedDate": "1973-07-01",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-14"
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
        "Japan Securities Dealers Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "日本証券業協会"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "JSDA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "認可金融商品取引業協会 (FIEA-authorized self-regulatory organization)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.jsda.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q11509109"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6612"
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
        "1973-07-01"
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
        "verified directly (WebFetch/WebSearch) 2026-07-14"
      ]
    ]
  }
] as const;
