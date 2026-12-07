// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6910-jpn-nichibenren/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6910-jpn-nichibenren/organization.edn",
  "sourceSha256": "e9b2675d0f0eb5660d804bfaace13e2bc004a911d0123584d4bd821864090100",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6910JpnNichibenrenOrganizationRecord"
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
    "objectApiName": "Obj6910JpnNichibenrenOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6910-jpn-nichibenren/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6910-jpn-nichibenren/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6910-jpn-nichibenren/organization.edn#root",
      "nameEn": "Japan Federation of Bar Associations",
      "nameLocal": "日本弁護士連合会",
      "abbreviation": "JFBA / 日弁連",
      "legalForm": "強制加入団体 (mandatory-membership association under the Attorney Act, Arts. 45-50)",
      "officialUrl": "https://www.nichibenren.or.jp/",
      "officialUrlEn": "https://www.nichibenren.or.jp/en/",
      "wikidata": "Q11508095",
      "isic": "6910",
      "country": "JPN",
      "establishedDate": "1949-09-01",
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
        "Japan Federation of Bar Associations"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "日本弁護士連合会"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "JFBA / 日弁連"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "強制加入団体 (mandatory-membership association under the Attorney Act, Arts. 45-50)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.nichibenren.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url-en"
        },
        "https://www.nichibenren.or.jp/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q11508095"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6910"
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
        "1949-09-01"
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
