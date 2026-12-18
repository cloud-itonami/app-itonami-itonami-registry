// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/5510-usa-ahla/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/5510-usa-ahla/organization.edn",
  "sourceSha256": "6dc38fb92a01343003d8f3c54957461f1915bd93c354236b2c11a8185b985f63",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj5510UsaAhlaOrganizationRecord"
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
    "objectApiName": "Obj5510UsaAhlaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5510-usa-ahla/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5510-usa-ahla/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5510-usa-ahla/organization.edn#root",
      "nameEn": "American Hotel & Lodging Association",
      "nameLocal": "American Hotel & Lodging Association",
      "abbreviation": "AHLA",
      "legalForm": "trade association",
      "officialUrl": "https://www.ahla.com/",
      "wikidata": "Q19872202",
      "isic": "5510",
      "country": "USA",
      "establishedDate": "1910",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding year (as the American Hotel Protective Association, 1910, later renamed) corroborated via WebSearch/Wikipedia, not stated on the association's own About page"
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
        "American Hotel & Lodging Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "American Hotel & Lodging Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "AHLA"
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
        "https://www.ahla.com/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q19872202"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "5510"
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
        "1910"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- founding year (as the American Hotel Protective Association, 1910, later renamed) corroborated via WebSearch/Wikipedia, not stated on the association's own About page"
      ]
    ]
  }
] as const;
