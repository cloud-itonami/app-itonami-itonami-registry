// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/4100-usa-agc/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/4100-usa-agc/organization.edn",
  "sourceSha256": "1d85d4ad98c37f11e51174469d1f952f8a94248954afea23d5601fcce13ce9c8",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj4100UsaAgcOrganizationRecord"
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
    "objectApiName": "Obj4100UsaAgcOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4100-usa-agc/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4100-usa-agc/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4100-usa-agc/organization.edn#root",
      "nameEn": "Associated General Contractors of America",
      "nameLocal": "Associated General Contractors of America",
      "abbreviation": "AGC",
      "legalForm": "trade association",
      "officialUrl": "https://www.agc.org/",
      "wikidata": "Q21015616",
      "isic": "4100",
      "country": "USA",
      "establishedDate": "1918",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding directly confirmed on AGC's own centennial history page ('Over 250 general contractors representing 165 firms establish the AGC at a meeting in Chicago', 1918)"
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
        "Associated General Contractors of America"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Associated General Contractors of America"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "AGC"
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
        "https://www.agc.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q21015616"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "4100"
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
        "1918"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding directly confirmed on AGC's own centennial history page ('Over 250 general contractors representing 165 firms establish the AGC at a meeting in Chicago', 1918)"
      ]
    ]
  }
] as const;
