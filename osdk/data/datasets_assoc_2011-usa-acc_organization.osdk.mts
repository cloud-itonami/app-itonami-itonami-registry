// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/2011-usa-acc/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/2011-usa-acc/organization.edn",
  "sourceSha256": "811467b113948e765d2da202fee3a0b81f8f2451960ce2e0cf0dc15d6dc35510",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj2011UsaAccOrganizationRecord"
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
    "objectApiName": "Obj2011UsaAccOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2011-usa-acc/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2011-usa-acc/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2011-usa-acc/organization.edn#root",
      "nameEn": "American Chemistry Council",
      "nameLocal": "American Chemistry Council",
      "abbreviation": "ACC",
      "legalForm": "national trade association; originally founded as the Manufacturing Chemists Association of the United States (1872), renamed Chemical Manufacturers Association (1978), renamed American Chemistry Council (2000)",
      "officialUrl": "https://www.americanchemistry.com/",
      "wikidata": "Q4743356",
      "isic": "2011",
      "country": "USA",
      "establishedDate": "1872",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding year directly confirmed on ACC's own 'Our 150 Years History' page ('The ACC was founded in 1872 (originally called the Manufacturing Chemist Association of the United States)') -- no specific month/day is stated anywhere found, so :established-date is deliberately year-only rather than an invented full date"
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
        "American Chemistry Council"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "American Chemistry Council"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "ACC"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "national trade association; originally founded as the Manufacturing Chemists Association of the United States (1872), renamed Chemical Manufacturers Association (1978), renamed American Chemistry Council (2000)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.americanchemistry.com/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q4743356"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "2011"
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
        "1872"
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
        "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding year directly confirmed on ACC's own 'Our 150 Years History' page ('The ACC was founded in 1872 (originally called the Manufacturing Chemist Association of the United States)') -- no specific month/day is stated anywhere found, so :established-date is deliberately year-only rather than an invented full date"
      ]
    ]
  }
] as const;
