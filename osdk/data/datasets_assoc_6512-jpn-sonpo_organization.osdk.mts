// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6512-jpn-sonpo/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6512-jpn-sonpo/organization.edn",
  "sourceSha256": "d3078c5f919970ab9aa706bb743bd49cd07490da5fc1dd2a7830b5b4233f73e1",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6512JpnSonpoOrganizationRecord"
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
    "objectApiName": "Obj6512JpnSonpoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6512-jpn-sonpo/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6512-jpn-sonpo/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6512-jpn-sonpo/organization.edn#root",
      "nameEn": "General Insurance Association of Japan",
      "nameLocal": "一般社団法人 日本損害保険協会",
      "abbreviation": "GIAJ / SONPO",
      "legalForm": "一般社団法人 (general incorporated association)",
      "officialUrl": "https://www.sonpo.or.jp/",
      "officialUrlEn": "https://www.sonpo.or.jp/en/",
      "wikidata": "Q11508145",
      "isic": "6512",
      "country": "JPN",
      "establishedDate": "1946-01-18",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-14"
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
        "General Insurance Association of Japan"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "一般社団法人 日本損害保険協会"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "GIAJ / SONPO"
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
        "https://www.sonpo.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url-en"
        },
        "https://www.sonpo.or.jp/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q11508145"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6512"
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
        "1946-01-18"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-14"
      ]
    ]
  }
] as const;
