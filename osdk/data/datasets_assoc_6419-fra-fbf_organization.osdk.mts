// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-fra-fbf/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-fra-fbf/organization.edn",
  "sourceSha256": "089ab48aa9c7b2456d92202f6706c3310b6414c8cd80d8c603e852a71d353dab",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419FraFbfOrganizationRecord"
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
    "objectApiName": "Obj6419FraFbfOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-fra-fbf/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-fra-fbf/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-fra-fbf/organization.edn#root",
      "nameEn": "French Banking Federation",
      "nameLocal": "Fédération bancaire française",
      "abbreviation": "FBF",
      "legalForm": "association loi 1901",
      "officialUrl": "https://www.fbf.fr/fr/",
      "officialUrlEn": "https://www.fbf.fr/en/",
      "wikidata": "Q3091456",
      "isic": "6419",
      "country": "FRA",
      "establishedDate": "2000-11",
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
        "French Banking Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Fédération bancaire française"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "FBF"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "association loi 1901"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.fbf.fr/fr/"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url-en"
        },
        "https://www.fbf.fr/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3091456"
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
        "FRA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "2000-11"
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
