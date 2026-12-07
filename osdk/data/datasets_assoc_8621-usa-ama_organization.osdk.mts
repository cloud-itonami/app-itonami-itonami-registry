// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/8621-usa-ama/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/8621-usa-ama/organization.edn",
  "sourceSha256": "d74ee63bfeaf47d480911de87729d06bc7c2a35f5d220baa5f8071833bb35ae9",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj8621UsaAmaOrganizationRecord"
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
    "objectApiName": "Obj8621UsaAmaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/organization.edn#root",
      "nameEn": "American Medical Association",
      "nameLocal": "American Medical Association",
      "abbreviation": "AMA",
      "legalForm": "national professional/trade association for physicians",
      "officialUrl": "https://www.ama-assn.org/",
      "wikidata": "Q465697",
      "isic": "8621",
      "country": "USA",
      "establishedDate": "1847",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding year directly confirmed on AMA's own 'AMA History' page ('An 1845 resolution to the New York Medical Association by Dr. Nathan S. Davis, calling for a national medical convention, led to the establishment of the American Medical Association (AMA) in 1847') -- no specific month/day is stated on that page, so :established-date is deliberately year-only (secondary sources place it at May 7, 1847 in Philadelphia, but that was not directly confirmed on ama-assn.org itself)"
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
        "American Medical Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "American Medical Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "AMA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "national professional/trade association for physicians"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ama-assn.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q465697"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "8621"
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
        "1847"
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
        "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding year directly confirmed on AMA's own 'AMA History' page ('An 1845 resolution to the New York Medical Association by Dr. Nathan S. Davis, calling for a national medical convention, led to the establishment of the American Medical Association (AMA) in 1847') -- no specific month/day is stated on that page, so :established-date is deliberately year-only (secondary sources place it at May 7, 1847 in Philadelphia, but that was not directly confirmed on ama-assn.org itself)"
      ]
    ]
  }
] as const;
