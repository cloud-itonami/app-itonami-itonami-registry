// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/0150-usa-afbf/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/0150-usa-afbf/organization.edn",
  "sourceSha256": "a3fd82512ccf97cbee222f0032e5022343f46e1da69ad0a2dcf5646422bda2a9",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj0150UsaAfbfOrganizationRecord"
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
    "objectApiName": "Obj0150UsaAfbfOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0150-usa-afbf/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0150-usa-afbf/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0150-usa-afbf/organization.edn#root",
      "nameEn": "American Farm Bureau Federation",
      "nameLocal": "American Farm Bureau Federation",
      "abbreviation": "AFBF",
      "legalForm": "501(c)(5) tax-exempt agricultural organization and lobbying group; federation with affiliates in all 50 states and Puerto Rico",
      "officialUrl": "https://www.fb.org/",
      "wikidata": "Q4743741",
      "isic": "0150",
      "country": "USA",
      "establishedDate": "1919-11-12",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding directly confirmed on AFBF's own 'Who We Are' page ('AFBF was organized on November 12, 1919, in Chicago by Farm Bureau leaders from 34 states')"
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
        "American Farm Bureau Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "American Farm Bureau Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "AFBF"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "501(c)(5) tax-exempt agricultural organization and lobbying group; federation with affiliates in all 50 states and Puerto Rico"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.fb.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q4743741"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "0150"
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
        "1919-11-12"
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
        "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding directly confirmed on AFBF's own 'Who We Are' page ('AFBF was organized on November 12, 1919, in Chicago by Farm Bureau leaders from 34 states')"
      ]
    ]
  }
] as const;
