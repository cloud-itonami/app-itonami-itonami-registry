// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/5110-usa-a4a/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/5110-usa-a4a/organization.edn",
  "sourceSha256": "ff4174b28f61a0ce43737ea73b8013c71781080b409de9f2d74eabf3a05d707e",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj5110UsaA4aOrganizationRecord"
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
    "objectApiName": "Obj5110UsaA4aOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5110-usa-a4a/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5110-usa-a4a/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5110-usa-a4a/organization.edn#root",
      "nameEn": "Airlines for America",
      "nameLocal": "Airlines for America",
      "abbreviation": "A4A",
      "legalForm": "trade association (formerly Air Transport Association of America, ATA)",
      "officialUrl": "https://www.airlines.org/",
      "wikidata": "Q408816",
      "isic": "5110",
      "country": "USA",
      "establishedDate": "1936",
      "headRoleNote": "institutional office title only (President and CEO); personal names of current office-holders are intentionally NOT stored",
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
        "Airlines for America"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Airlines for America"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "A4A"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "trade association (formerly Air Transport Association of America, ATA)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.airlines.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q408816"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "5110"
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
        "1936"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President and CEO); personal names of current office-holders are intentionally NOT stored"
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
