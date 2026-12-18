// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-jpn-zenginkyo/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-jpn-zenginkyo/organization.edn",
  "sourceSha256": "ca113d6451b748cdcf747c36ff7211c0e39d6bfa112b0ca79fab233839fd02b0",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419JpnZenginkyoOrganizationRecord"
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
    "ednKey": ":official-url-en",
    "keyKind": "keyword",
    "localName": "official-url-en",
    "osdkProperty": "officialUrlEn",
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
    "objectApiName": "Obj6419JpnZenginkyoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/organization.edn#root",
      "nameEn": "Japanese Bankers Association",
      "nameLocal": "一般社団法人 全国銀行協会",
      "legalForm": "一般社団法人 (general incorporated association)",
      "officialUrl": "https://www.zenginkyo.or.jp/",
      "officialUrlEn": "https://www.zenginkyo.or.jp/en/",
      "wikidata": "Q11389610",
      "isic": "6419",
      "country": "JPN",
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
        "Japanese Bankers Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "一般社団法人 全国銀行協会"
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
        "https://www.zenginkyo.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url-en"
        },
        "https://www.zenginkyo.or.jp/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q11389610"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6419"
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
