// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6411-jpn-boj/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6411-jpn-boj/organization.edn",
  "sourceSha256": "82929fd99280e7f93951365ca0d7f501a5870c1c7f8875947b937bee137d28bf",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6411JpnBojOrganizationRecord"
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
    "objectApiName": "Obj6411JpnBojOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6411-jpn-boj/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6411-jpn-boj/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6411-jpn-boj/organization.edn#root",
      "nameEn": "Bank of Japan",
      "nameLocal": "日本銀行",
      "abbreviation": "BOJ",
      "legalForm": "認可法人 (juridical person established under the Bank of Japan Act)",
      "officialUrl": "https://www.boj.or.jp/",
      "wikidata": "Q333101",
      "isic": "6411",
      "country": "JPN",
      "establishedDate": "1882-06-27",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15"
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
        "Bank of Japan"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "日本銀行"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "BOJ"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "認可法人 (juridical person established under the Bank of Japan Act)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.boj.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q333101"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6411"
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
        "1882-06-27"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15"
      ]
    ]
  }
] as const;
