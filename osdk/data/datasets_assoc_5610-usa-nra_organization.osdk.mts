// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/5610-usa-nra/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/5610-usa-nra/organization.edn",
  "sourceSha256": "db527784b08b8dfdc9b47339eeabd8d49094d24e0adc20fa9c86b9cbcf28ae32",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj5610UsaNraOrganizationRecord"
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
    "objectApiName": "Obj5610UsaNraOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5610-usa-nra/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5610-usa-nra/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5610-usa-nra/organization.edn#root",
      "nameEn": "National Restaurant Association",
      "nameLocal": "National Restaurant Association",
      "abbreviation": "NRA",
      "legalForm": "national trade association",
      "officialUrl": "https://restaurant.org/",
      "wikidata": "Q6978094",
      "isic": "5610",
      "country": "USA",
      "establishedDate": "1919-03-13",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding directly confirmed on NRA's own 'Who We Are / Our History' page ('Kansas City restaurateurs launch a national organization, holding the first meeting of what is today's National Restaurant Association on March 13 in Kansas City')"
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
        "National Restaurant Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "National Restaurant Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "NRA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "national trade association"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://restaurant.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q6978094"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "5610"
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
        "1919-03-13"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding directly confirmed on NRA's own 'Who We Are / Our History' page ('Kansas City restaurateurs launch a national organization, holding the first meeting of what is today's National Restaurant Association on March 13 in Kansas City')"
      ]
    ]
  }
] as const;
