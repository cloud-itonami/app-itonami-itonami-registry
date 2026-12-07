// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/3600-usa-awwa/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/3600-usa-awwa/organization.edn",
  "sourceSha256": "3f9b7d5e94ead381da6f2c0d14d33b8c04ed3e05e0b53fe8a795968804defce9",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj3600UsaAwwaOrganizationRecord"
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
    "objectApiName": "Obj3600UsaAwwaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3600-usa-awwa/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3600-usa-awwa/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3600-usa-awwa/organization.edn#root",
      "nameEn": "American Water Works Association",
      "nameLocal": "American Water Works Association",
      "abbreviation": "AWWA",
      "legalForm": "501(c)(3) nonprofit scientific and educational association",
      "officialUrl": "https://www.awwa.org/",
      "wikidata": "Q4745366",
      "isic": "3600",
      "country": "USA",
      "establishedDate": "1881-03-29",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding directly confirmed on AWWA's own Who We Are page ('On March 29, 1881, 22 water utility managers, engineers, and operators gathered at the Campus of Washington University in St. Louis, Missouri... marked the founding of AWWA')"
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
        "American Water Works Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "American Water Works Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "AWWA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "501(c)(3) nonprofit scientific and educational association"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.awwa.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q4745366"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "3600"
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
        "1881-03-29"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding directly confirmed on AWWA's own Who We Are page ('On March 29, 1881, 22 water utility managers, engineers, and operators gathered at the Campus of Washington University in St. Louis, Missouri... marked the founding of AWWA')"
      ]
    ]
  }
] as const;
