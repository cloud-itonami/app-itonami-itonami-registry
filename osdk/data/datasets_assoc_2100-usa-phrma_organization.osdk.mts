// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/2100-usa-phrma/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/2100-usa-phrma/organization.edn",
  "sourceSha256": "c3d6e92708075cb07d9287e7fe171d159a4dbac7a87b4e99c1b6c061e60e8af6",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj2100UsaPhrmaOrganizationRecord"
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
    "objectApiName": "Obj2100UsaPhrmaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2100-usa-phrma/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2100-usa-phrma/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2100-usa-phrma/organization.edn#root",
      "nameEn": "Pharmaceutical Research and Manufacturers of America",
      "nameLocal": "Pharmaceutical Research and Manufacturers of America",
      "abbreviation": "PhRMA",
      "legalForm": "trade association",
      "officialUrl": "https://www.phrma.org/",
      "wikidata": "Q5683113",
      "isic": "2100",
      "country": "USA",
      "establishedDate": "1958",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- full name confirmed directly in the Code on Interactions with Health Care Professionals' own Preamble text; founding year (1958) is WebSearch/Wikipedia-corroborated, not stated in either primary document read"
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
        "Pharmaceutical Research and Manufacturers of America"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Pharmaceutical Research and Manufacturers of America"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "PhRMA"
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
        "https://www.phrma.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5683113"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "2100"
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
        "1958"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- full name confirmed directly in the Code on Interactions with Health Care Professionals' own Preamble text; founding year (1958) is WebSearch/Wikipedia-corroborated, not stated in either primary document read"
      ]
    ]
  }
] as const;
